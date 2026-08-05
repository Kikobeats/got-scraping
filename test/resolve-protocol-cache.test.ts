import http from 'node:http';
import https from 'node:https';
import type { AddressInfo, Socket } from 'node:net';
import net from 'node:net';
import { setTimeout as delay } from 'node:timers/promises';

import { describe, test } from 'vitest';
import { gotScraping, type OptionsInit } from '../src/index.js';
import { TEST_TLS_CERT, TEST_TLS_KEY } from './helpers/tls-server.js';

describe('resolve-protocol cache', () => {
    test(
        'does not share a hung ALPN resolve across proxy URLs when sessionData is nullish',
        async (t) => {
            const hangingSockets = new Set<Socket>();
            const proxySockets = new Set<Socket>();

            let hangingProxyConnectCount = 0;
            let workingProxyConnectCount = 0;

            const trackSocket = (set: Set<Socket>) => {
                return (socket: Socket) => {
                    set.add(socket);
                    socket.on('close', () => set.delete(socket));
                };
            };

            const httpsServer = https.createServer({ key: TEST_TLS_KEY, cert: TEST_TLS_CERT }, (_req, res) => {
                res.statusCode = 200;
                res.setHeader('content-type', 'text/plain; charset=utf-8');
                res.end('ok');
            });

            const hangingAuth = `Basic ${Buffer.from('hanging:pw').toString('base64')}`;
            const workingAuth = `Basic ${Buffer.from('working:pw').toString('base64')}`;

            const proxy = http.createServer();
            proxy.on('connection', trackSocket(proxySockets));
            proxy.on('connect', (req, clientSocket, head) => {
                const proxyAuthorization = req.headers['proxy-authorization'];
                if (proxyAuthorization === hangingAuth) {
                    hangingProxyConnectCount += 1;
                    // Keep the socket open, but never respond.
                    clientSocket.on('data', () => {});
                    return;
                }

                if (proxyAuthorization === workingAuth) {
                    workingProxyConnectCount += 1;
                }

                const [host, portStr] = (req.url ?? '').split(':');
                const port = portStr ? Number(portStr) : 443;

                const upstreamSocket = net.connect(port, host ?? '127.0.0.1', () => {
                    clientSocket.write('HTTP/1.1 200 Connection Established\r\n\r\n');
                    if (head && head.length) upstreamSocket.write(head);
                    upstreamSocket.pipe(clientSocket);
                    clientSocket.pipe(upstreamSocket);
                });

                const destroyBoth = () => {
                    upstreamSocket.destroy();
                    clientSocket.destroy();
                };

                upstreamSocket.on('error', destroyBoth);
                clientSocket.on('error', destroyBoth);
            });

            try {
                await Promise.all([
                    // Bind on all interfaces so `localhost` can resolve to IPv4 or IPv6 without breaking the test.
                    new Promise<void>((resolve) => httpsServer.listen(0, resolve)),
                    new Promise<void>((resolve) => proxy.listen(0, '127.0.0.1', resolve)),
                ]);

                const httpsUrl = `https://localhost:${(httpsServer.address() as AddressInfo).port}/`;
                const proxyPort = (proxy.address() as AddressInfo).port;
                const hangingProxyUrl = `http://hanging:pw@127.0.0.1:${proxyPort}`;
                const workingProxyUrl = `http://working:pw@127.0.0.1:${proxyPort}`;

                const baseOptions: OptionsInit = {
                    url: httpsUrl,
                    responseType: 'text',
                    https: { rejectUnauthorized: false },
                    // Ensure the request itself won't self-timeout before our test assertions.
                    timeout: { request: 60_000 },
                };

                // Start a request through a proxy that hangs on CONNECT/ALPN resolution.
                const first = gotScraping({ ...baseOptions, proxyUrl: hangingProxyUrl });
                first.catch(() => {});

                // Do not abort the request; we want the internal resolve promise to remain pending
                // and stay queued in the global queue (this is what poisons retries in the buggy behavior).
                await t.expect(
                    Promise.race([
                        first,
                        delay(250).then(() => {
                            throw new Error('outer timeout');
                        }),
                    ]),
                ).rejects.toThrow('outer timeout');

                // The second request uses a different proxy. It should not be blocked by the first hung resolve.
                const second = Promise.race([
                    gotScraping({ ...baseOptions, proxyUrl: workingProxyUrl }),
                    delay(2_000).then(() => {
                        throw new Error('outer timeout');
                    }),
                ]);

                const response = await second;
                t.expect(response.statusCode).toBe(200);
                t.expect(hangingProxyConnectCount).toBeGreaterThan(0);
                t.expect(workingProxyConnectCount).toBeGreaterThan(0);
            } finally {
                for (const socket of hangingSockets) socket.destroy();
                for (const socket of proxySockets) socket.destroy();

                await Promise.all([
                    new Promise<void>((resolve) => httpsServer.close(() => resolve())),
                    new Promise<void>((resolve) => proxy.close(() => resolve())),
                ]);
            }
        },
        20_000,
    );

    test(
        'does not share a hung ALPN resolve across proxy URLs when sessionToken is set',
        async (t) => {
            const hangingSockets = new Set<Socket>();
            const proxySockets = new Set<Socket>();

            let hangingProxyConnectCount = 0;
            let workingProxyConnectCount = 0;

            const trackSocket = (set: Set<Socket>) => {
                return (socket: Socket) => {
                    set.add(socket);
                    socket.on('close', () => set.delete(socket));
                };
            };

            const httpsServer = https.createServer({ key: TEST_TLS_KEY, cert: TEST_TLS_CERT }, (_req, res) => {
                res.statusCode = 200;
                res.setHeader('content-type', 'text/plain; charset=utf-8');
                res.end('ok');
            });

            const hangingAuth = `Basic ${Buffer.from('hanging:pw').toString('base64')}`;
            const workingAuth = `Basic ${Buffer.from('working:pw').toString('base64')}`;

            const proxy = http.createServer();
            proxy.on('connection', trackSocket(proxySockets));
            proxy.on('connect', (req, clientSocket, head) => {
                const proxyAuthorization = req.headers['proxy-authorization'];
                if (proxyAuthorization === hangingAuth) {
                    hangingProxyConnectCount += 1;
                    // Keep the socket open, but never respond.
                    clientSocket.on('data', () => {});
                    return;
                }

                if (proxyAuthorization === workingAuth) {
                    workingProxyConnectCount += 1;
                }

                const [host, portStr] = (req.url ?? '').split(':');
                const port = portStr ? Number(portStr) : 443;

                const upstreamSocket = net.connect(port, host ?? '127.0.0.1', () => {
                    clientSocket.write('HTTP/1.1 200 Connection Established\r\n\r\n');
                    if (head && head.length) upstreamSocket.write(head);
                    upstreamSocket.pipe(clientSocket);
                    clientSocket.pipe(upstreamSocket);
                });

                const destroyBoth = () => {
                    upstreamSocket.destroy();
                    clientSocket.destroy();
                };

                upstreamSocket.on('error', destroyBoth);
                clientSocket.on('error', destroyBoth);
            });

            try {
                await Promise.all([
                    new Promise<void>((resolve) => httpsServer.listen(0, resolve)),
                    new Promise<void>((resolve) => proxy.listen(0, '127.0.0.1', resolve)),
                ]);

                const httpsUrl = `https://localhost:${(httpsServer.address() as AddressInfo).port}/`;
                const proxyPort = (proxy.address() as AddressInfo).port;
                const hangingProxyUrl = `http://hanging:pw@127.0.0.1:${proxyPort}`;
                const workingProxyUrl = `http://working:pw@127.0.0.1:${proxyPort}`;
                const sessionToken = {};

                const baseOptions: OptionsInit = {
                    url: httpsUrl,
                    responseType: 'text',
                    https: { rejectUnauthorized: false },
                    sessionToken,
                    // Ensure the request itself won't self-timeout before our test assertions.
                    timeout: { request: 60_000 },
                };

                // Start a request through a proxy that hangs on CONNECT/ALPN resolution.
                // With sessionToken, sessionData is a truthy {} — the incomplete #170 fix
                // still shared one resolveAlpnQueue across proxyUrls on that object.
                const first = gotScraping({ ...baseOptions, proxyUrl: hangingProxyUrl });
                first.catch(() => {});

                await t.expect(
                    Promise.race([
                        first,
                        delay(250).then(() => {
                            throw new Error('outer timeout');
                        }),
                    ]),
                ).rejects.toThrow('outer timeout');

                // Same sessionToken, different proxy. Must not await the hung pending resolve.
                const second = Promise.race([
                    gotScraping({ ...baseOptions, proxyUrl: workingProxyUrl }),
                    delay(2_000).then(() => {
                        throw new Error('outer timeout');
                    }),
                ]);

                const response = await second;
                t.expect(response.statusCode).toBe(200);
                t.expect(hangingProxyConnectCount).toBeGreaterThan(0);
                t.expect(workingProxyConnectCount).toBeGreaterThan(0);
            } finally {
                for (const socket of hangingSockets) socket.destroy();
                for (const socket of proxySockets) socket.destroy();

                await Promise.all([
                    new Promise<void>((resolve) => httpsServer.close(() => resolve())),
                    new Promise<void>((resolve) => proxy.close(() => resolve())),
                ]);
            }
        },
        20_000,
    );
});
