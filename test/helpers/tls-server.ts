import https from 'node:https';
import type { AddressInfo } from 'node:net';
import type { TLSSocket } from 'node:tls';

export const TEST_TLS_KEY = `-----BEGIN PRIVATE KEY-----
MIIEvAIBADANBgkqhkiG9w0BAQEFAASCBKYwggSiAgEAAoIBAQC/5j1R+CwYt+eV
xUN2GFC0GV9gGNNT0at+44+ODYxmzJvVtfni2/7nt1SMDU5E05rIA/8HDWTqzlE1
89/tTLLTL112xAnvSk6hAOTnBBnJ6UStlDUHeqTgU6GxqiFcFayUIOKVS/ZDkWwx
FTieyp27tfBe9Lo+CnsZw8HUQ1r8RU50sXDmPJQ+J+piEh9GWxuHhF4AeSWNBqT3
zlSSbbDmJFm9OivF1vIAwxUpLFHEF90MAcHYMW7Xb2LBxH1H/LEhdUAEloLdbQyb
gvtaAWaaGn61D5tGUlZ6UshudXq/trJoD8VJbzZ9HSSlWht1mPGf94gipOpX3PpZ
9vxs55UpAgMBAAECggEAASKn2LkO67uE0YBICKYWriYbSBqFf5C1QswuYIEIhGAw
CNjpiFPUY4MUazq17JbS6t2JL/2+i9waI2dUuxbx1OmKFEaPJ30JT48Ni6dczrLE
XwGKOcfaO2CLS52N0nlnWr4CES+QnrA402aEff4FZmOqbylkA7N0rH+ZwTt/yY/N
yCGFp9lVl91Q4ODs4cFbvPkdxMYNolOmWFr9xICRRVZ5MiOHsUbmi+PuvjFQ5iBf
KQfgbu41zDgLe+Ov6l1cnYe0PgwOZgqfq6C/lw5leQLJ0wXESxCV/wQ+I0N6qgtW
BBvhkXOz6Ta2sbOyI2yS29XY+H35Lb3SfICHU89VgQKBgQDwbD1S6/+Xr9oDtm/S
YPFIGhXKcM0zJcj/2UwL3CXbgkH0LVZna9ggTpLhtCGTttZh8S+W2D5cT4kOc5gh
U08hGa4K1f+5G6vTnmK1dddTSv70/YhTn4KslHFtCUKfkkaDMqJtKOqe2voqZ8NC
d+XJImUv8QIODFCOd/vtuWiA6QKBgQDMVSsjgmo/7pda59fvr5yqxSwQlJNqJbER
4wg6MQZ05UqGKzjhsZP67sb5HDQcVggEfqebh4ei1ejWFPOLStGOyAVrJ3Wl4Bwx
ZSoISi1bf8qa16dsEyq70j8BmfBjAIsMayNIZFd1MSgnr7b5QzaFJXYVSZsnv5Ta
leFr5g/KQQKBgConoF0AujD7iWtrOpIVo1i0EiwLuT8FmgeaLyZJNG4Xmb7ZkDPU
CfIoNMLUVarTvSUxJ9n4En8XBv38sKjvNYmlOgn2Wb84JdmWBNKyVc3p8Wg9aADZ
kAz4fibTH9ZgzHJGl4oySWkPFhwHU4o9AZJRsJJGXMjfyeQhD5AwGS25AoGAGevs
DxMqW3XvKY8j67pBi8B7uJbApMSnU/eTQZ6ajRXRgHfXPXqDpV/JSizzx2x6k+dl
Z+unn1a3tQDvbIpPT2e8mD1nRWXK7dFBpc+TNXpev4oAKUu9Lhqb954JyuV0vlyR
G0vvdGSKDY7TDYgjUHzSIB04W7CIN7qv4DpNYoECgYBK3tAa/fN89BVjc30Utf+n
U2dnMum1wDAEQVM6rq1IYhsEzYKxmofN0UHlB6JcvfQtm4kUSsqv8NYhoHfE0F5B
edR2tRNY0oEa8l6SSUWL5/l09dqErRDw7xcw4/WiJDvr5RtIZ/6qDNRibi3n4YvY
s6waGKiuAltfN0VEH7PjGA==
-----END PRIVATE KEY-----`;

export const TEST_TLS_CERT = `-----BEGIN CERTIFICATE-----
MIIDCTCCAfGgAwIBAgIUTY+m8VZQKxS/HuxrrHq5tPEkz1AwDQYJKoZIhvcNAQEL
BQAwFDESMBAGA1UEAwwJbG9jYWxob3N0MB4XDTI2MDExMzA3MTkwMloXDTM2MDEx
MTA3MTkwMlowFDESMBAGA1UEAwwJbG9jYWxob3N0MIIBIjANBgkqhkiG9w0BAQEF
AAOCAQ8AMIIBCgKCAQEAv+Y9UfgsGLfnlcVDdhhQtBlfYBjTU9GrfuOPjg2MZsyb
1bX54tv+57dUjA1ORNOayAP/Bw1k6s5RNfPf7Uyy0y9ddsQJ70pOoQDk5wQZyelE
rZQ1B3qk4FOhsaohXBWslCDilUv2Q5FsMRU4nsqdu7XwXvS6Pgp7GcPB1ENa/EVO
dLFw5jyUPifqYhIfRlsbh4ReAHkljQak985Ukm2w5iRZvTorxdbyAMMVKSxRxBfd
DAHB2DFu129iwcR9R/yxIXVABJaC3W0Mm4L7WgFmmhp+tQ+bRlJWelLIbnV6v7ay
aA/FSW82fR0kpVobdZjxn/eIIqTqV9z6Wfb8bOeVKQIDAQABo1MwUTAdBgNVHQ4E
FgQUI22Wfzhs03Dlvgj5a4hnKJ0y9NMwHwYDVR0jBBgwFoAUI22Wfzhs03Dlvgj5
a4hnKJ0y9NMwDwYDVR0TAQH/BAUwAwEB/zANBgkqhkiG9w0BAQsFAAOCAQEAt9tf
I1/+oI2+YEyaRUl+FZEtUJEsWytqA/kWLM8pfKHX+MJug6LKLiDE4Ph7L08QolGO
VxH2vwCRfBJdArewAcZzWskFnMDNE07Y3fg+LtGvRSQQ6BMeAsIuEWLrBE23sqWO
2DFFFfBZ4Mzawp5oQs3+Jr1YiteyVglulihAHhy6hJEHrIa23sWW2nv6jHXqKzL6
LkadTuGWBQVQPz2AJJZyAxDLEIWkWfJsecrMe3Z74FBR6fSXwJoIpoKzljUdJyNa
1AZsqJ8Rg1zxpRQRwaOjUU6MsjAThzpv0lrXuxKRsNqmT1t5R2cUm3rKukw708Ak
i0QiSp3NS/dFY94vgA==
-----END CERTIFICATE-----`;

export interface TlsServer {
    url: string;
    close: () => Promise<void>;
}

export const startTlsServer = async (options: https.ServerOptions = {}): Promise<TlsServer> => {
    const server = https.createServer({ key: TEST_TLS_KEY, cert: TEST_TLS_CERT, ...options }, (req, res) => {
        res.setHeader('content-type', 'application/json');
        res.end(JSON.stringify({ tlsVersion: (req.socket as TLSSocket).getProtocol() }));
    });

    // Listen on every interface: Node 18 resolves `localhost` to ::1 first and has no
    // autoSelectFamily fallback, so binding 127.0.0.1 only would refuse the connection.
    await new Promise<void>((resolve) => {
        server.listen(0, resolve);
    });

    return {
        url: `https://localhost:${(server.address() as AddressInfo).port}/`,
        close: async () => new Promise<void>((resolve, reject) => {
            server.closeAllConnections();
            server.close((error) => (error ? reject(error) : resolve()));
        }),
    };
};
