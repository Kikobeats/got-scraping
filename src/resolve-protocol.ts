import { createHash } from 'node:crypto';
import { isIPv6 } from 'node:net';
import tls, { TLSSocket } from 'node:tls';
import { URL } from 'node:url';
import { type Headers } from 'got';
import { auto, type ResolveProtocolConnectFunction, type ResolveProtocolFunction } from 'http2-wrapper';
import QuickLRU from 'quick-lru';
import { ProxyError } from './hooks/proxy.js';
import { buildBasicAuthHeader } from './auth.js';

const connect = async (proxyUrl: string, options: tls.ConnectionOptions, callback: () => void) => new Promise<TLSSocket>((resolve, reject) => {
    let host = `${options.host}:${options.port}`;

    if (isIPv6(options.host!)) {
        host = `[${options.host}]:${options.port}`;
    }

    void (async () => {
        try {
            const headers: Headers = {
                host,
            };

            const url = new URL(proxyUrl);
            const basic = buildBasicAuthHeader(url);

            if (basic) {
                headers.authorization = basic;
                headers['proxy-authorization'] = basic;
            }

            const request = await auto(url, {
                method: 'CONNECT',
                headers,
                path: host,
                // TODO: this property doesn't exist according to the types
                pathname: host,
                rejectUnauthorized: false,
            } as never);

            request.end();

            request.once('error', reject);

            request.once('connect', (response, socket, head) => {
                if (response.statusCode !== 200 || head.length > 0) {
                    reject(new ProxyError(`Proxy responded with ${response.statusCode} ${response.statusMessage}: ${head.length} bytes.

Below is the first 100 bytes of the proxy response body:
${head.toString('utf8', 0, 100)}`, { cause: head.toString('utf8') }));
                    socket.destroy();
                    return;
                }

                const tlsSocket = tls.connect({
                    ...options,
                    socket,
                }, callback);

                resolve(tlsSocket);
            });
        } catch (error) {
            reject(error);
        }
    })();
});

const createCaches = () => ({
    protocolCache: new QuickLRU<string, string>({ maxSize: 1000 }),
    resolveAlpnQueue: new Map(),
});

type ProtocolCaches = ReturnType<typeof createCaches>;
type ProtocolCacheStore = QuickLRU<string, ProtocolCaches>;

// http2-wrapper's ALPN resolve queue is keyed by target host/port only (no proxy URL).
// A hanging CONNECT/ALPN resolve must not poison later requests that rotate to another proxy.
//
// Scope caches by a hash of the raw proxyUrl string (including credentials, since some
// providers rotate upstreams based on username/password/session) without storing secrets
// in cleartext. Keep this intentionally simple (got-scraping is EOL).
const PROTOCOL_CACHE_BY_PROXY_URL: ProtocolCacheStore = new QuickLRU({ maxSize: 100 });

export interface ProtocolCache {
    /**
     * Per-proxy ALPN caches for this session.
     * Always keyed by proxyUrl hash — never share one resolveAlpnQueue across proxies.
     */
    protocolCachesByProxyUrl?: ProtocolCacheStore;
    /** @deprecated Kept for backwards compatibility; unused after per-proxy isolation. */
    protocolCache?: QuickLRU<string, string>;
    /** @deprecated Kept for backwards compatibility; unused after per-proxy isolation. */
    resolveAlpnQueue?: Map<string, Promise<unknown>>;
}

const getCachesForProxyUrl = (proxyUrl: string, store: ProtocolCacheStore): ProtocolCaches => {
    // Use the raw input string to avoid throwing here when `proxyUrl` is invalid.
    // (Invalid `proxyUrl` will still fail later when we actually try to use it.)
    const cacheKey = createHash('sha256').update(proxyUrl).digest('hex');
    const perProxyCaches = store.get(cacheKey) ?? createCaches();
    store.set(cacheKey, perProxyCaches);
    return perProxyCaches;
};

export const createResolveProtocol = (proxyUrl: string, sessionData?: ProtocolCache, timeout?: number): ResolveProtocolFunction => {
    let store = PROTOCOL_CACHE_BY_PROXY_URL;

    if (sessionData) {
        // sessionToken path: sessionData is a truthy `{}`. #170 only isolated the nullish path,
        // so sticky sessions still shared one resolveAlpnQueue across rotated proxyUrls.
        if (!sessionData.protocolCachesByProxyUrl) {
            sessionData.protocolCachesByProxyUrl = new QuickLRU({ maxSize: 100 });
        }
        store = sessionData.protocolCachesByProxyUrl;
    }

    const { protocolCache, resolveAlpnQueue } = getCachesForProxyUrl(proxyUrl, store);

    const connectWithProxy: ResolveProtocolConnectFunction = async (pOptions, pCallback) => {
        return connect(proxyUrl, pOptions, pCallback);
    };

    const resolveProtocol: ResolveProtocolFunction = auto.createResolveProtocol(
        protocolCache as unknown as Map<string, string>,
        resolveAlpnQueue,
        connectWithProxy,
    );

    return async (...args: Parameters<ResolveProtocolFunction>) => resolveProtocol({
        ...args[0],
        timeout,
    });
};
