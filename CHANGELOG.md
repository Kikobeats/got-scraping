# Changelog

All notable changes to this project will be documented in this file. See [standard-version](https://github.com/conventional-changelog/standard-version) for commit guidelines.

### [4.3.1](https://github.com/Kikobeats/got-scraping/compare/v4.3.0...v4.3.1) (2026-08-05)


### Bug Fixes

* default HTTPS proxy port for ALPN protocol detection ([#2](https://github.com/Kikobeats/got-scraping/issues/2)) ([a17dc0b](https://github.com/Kikobeats/got-scraping/commit/a17dc0b145ff156babbbacf4b5332715bdd4d40e))

## [4.3.0](https://github.com/Kikobeats/got-scraping/compare/v3.2.6-beta.0...v4.3.0) (2026-07-22)


### Features

* add Cloudflare blocking benchmarking ([#114](https://github.com/Kikobeats/got-scraping/issues/114)) ([0ed3fdc](https://github.com/Kikobeats/got-scraping/commit/0ed3fdc8e8bcf20eba3cf319d812ea7e389fddec))
* add export of hooks and TransformHeadersAgent ([#102](https://github.com/Kikobeats/got-scraping/issues/102)) ([845682b](https://github.com/Kikobeats/got-scraping/commit/845682b91905c557c4c1ca2258b7bd2930a01233)), closes [#101](https://github.com/Kikobeats/got-scraping/issues/101)
* display status message on proxy error ([3d8dd79](https://github.com/Kikobeats/got-scraping/commit/3d8dd793c1ba593014b43e0d15b66eeea0b9ac1d))
* ESM migration of got-scraping ([#109](https://github.com/Kikobeats/got-scraping/issues/109)) ([35f1920](https://github.com/Kikobeats/got-scraping/commit/35f192033706163c024d60ef29f812509f9f73e5)), closes [#90](https://github.com/Kikobeats/got-scraping/issues/90) [#106](https://github.com/Kikobeats/got-scraping/issues/106) [#108](https://github.com/Kikobeats/got-scraping/issues/108) [#105](https://github.com/Kikobeats/got-scraping/issues/105)
* export `getAgents` function for using proxied agents externally ([#151](https://github.com/Kikobeats/got-scraping/issues/151)) ([c4a7a36](https://github.com/Kikobeats/got-scraping/commit/c4a7a363ca251d3bb733c61eb987518dd4e9f6b9))
* log CONNECT error response body ([#139](https://github.com/Kikobeats/got-scraping/issues/139)) ([a8a5dfe](https://github.com/Kikobeats/got-scraping/commit/a8a5dfec45ab2b5f818599d2c4462a967ab64e37))
* referer ([#71](https://github.com/Kikobeats/got-scraping/issues/71)) ([b912763](https://github.com/Kikobeats/got-scraping/commit/b9127634e2a426e3a9ee609207db0ba01d5621a5))


### Bug Fixes

* accept default http ports for proxy ([130a3f0](https://github.com/Kikobeats/got-scraping/commit/130a3f02ab47c01a70fbc38cae7465fc10f86969))
* allow passing extra options like `proxyUrl` on type level ([#88](https://github.com/Kikobeats/got-scraping/issues/88)) ([aa1d997](https://github.com/Kikobeats/got-scraping/commit/aa1d9979db76ee8adf40a20c2f62c3e2fdf27e03))
* be more lenient when decompressing ([#64](https://github.com/Kikobeats/got-scraping/issues/64)) ([07ea3b4](https://github.com/Kikobeats/got-scraping/commit/07ea3b43f06aa05e64857d60208b9522c1193e45))
* compile module in one file and add missing ignores ([#117](https://github.com/Kikobeats/got-scraping/issues/117)) ([96a32dc](https://github.com/Kikobeats/got-scraping/commit/96a32dcd65bcda98235fab242e50b06bcd06c06a))
* compile to es2021 to properly support 16.x ([3672f62](https://github.com/Kikobeats/got-scraping/commit/3672f6227f08dd5583890143a65ba60cd7d724fb))
* consistent proxy auth handling ([#146](https://github.com/Kikobeats/got-scraping/issues/146)) ([eea94e5](https://github.com/Kikobeats/got-scraping/commit/eea94e539310882dab85dddbb2d6349f0ebde862))
* correct types for got scraping ([#122](https://github.com/Kikobeats/got-scraping/issues/122)) ([d72dc83](https://github.com/Kikobeats/got-scraping/commit/d72dc83ae67d4e97d5f99b7c686ed6696f4ccf3d))
* disable flaky tests ([6af794a](https://github.com/Kikobeats/got-scraping/commit/6af794a2c0bd645687adc4fe1c9cf122cc6a50d3))
* export getAgents ([#154](https://github.com/Kikobeats/got-scraping/issues/154)) ([2425822](https://github.com/Kikobeats/got-scraping/commit/2425822be1d82a8b60b5a340a47bbd44cef559c6))
* ffdhe belongs to Node 17 ([dcb6d45](https://github.com/Kikobeats/got-scraping/commit/dcb6d45a466cbe04840a8f2569e9018847c926c6))
* import in a test ([6295bc0](https://github.com/Kikobeats/got-scraping/commit/6295bc0d1f39fdd4ebccb63a2d4cd1ea534694b0))
* improve `EventEmitter` types for Node 25 ([#168](https://github.com/Kikobeats/got-scraping/issues/168)) ([aa7001f](https://github.com/Kikobeats/got-scraping/commit/aa7001fa52aeff4c4ce64d1ed05868830492ce79))
* improve TLS fingerprint ([4702eb1](https://github.com/Kikobeats/got-scraping/commit/4702eb1bd4a0fc743e0410b27f85299da653d2a9))
* isolate ALPN cache per proxy when sessionToken is set ([#1](https://github.com/Kikobeats/got-scraping/issues/1)) ([7d049a5](https://github.com/Kikobeats/got-scraping/commit/7d049a503833b635e531948d3451adf07e8bc8ee)), closes [#170](https://github.com/Kikobeats/got-scraping/issues/170)
* no Brotli decompression on an empty `HEAD` response ([#150](https://github.com/Kikobeats/got-scraping/issues/150)) ([8d9808a](https://github.com/Kikobeats/got-scraping/commit/8d9808acd5c37fe1f0050091f82b9a836299ffd8)), closes [#149](https://github.com/Kikobeats/got-scraping/issues/149)
* pass the timeout to the `resolveProtocol` calls ([#131](https://github.com/Kikobeats/got-scraping/issues/131)) ([22661df](https://github.com/Kikobeats/got-scraping/commit/22661dfc6f2e8b10f143cd417a1fe43338770659)), closes [#130](https://github.com/Kikobeats/got-scraping/issues/130)
* process http over https proxy correctly ([#129](https://github.com/Kikobeats/got-scraping/issues/129)) ([ed636cb](https://github.com/Kikobeats/got-scraping/commit/ed636cbb66b823cb9b52a2097698a4979e99ad5e))
* proxies work correctly in Node v18.17 ([#98](https://github.com/Kikobeats/got-scraping/issues/98)) ([a40b4e7](https://github.com/Kikobeats/got-scraping/commit/a40b4e74b027772f5caf5f1eb103d9b051b6662e))
* **resolve-protocol:** isolate ALPN resolve queue per proxy ([#170](https://github.com/Kikobeats/got-scraping/issues/170)) ([5ebef58](https://github.com/Kikobeats/got-scraping/commit/5ebef58220d39c523f33dbda945490b775ee6ae8))
* restore green build against got@14.6.6 and @types/node@24 ([fac460a](https://github.com/Kikobeats/got-scraping/commit/fac460a2ac52be8ba9882f6e976bbdf1b866fa35))
* update header-generator ([a6227bf](https://github.com/Kikobeats/got-scraping/commit/a6227bf28005f767074b8c683a43cfc4cab16261))
* upgrade to header-generator v2 ([9719ed9](https://github.com/Kikobeats/got-scraping/commit/9719ed9a17661b9b74ec8d5f5b1badbe00d327b3))

4.0.7 / 2024/10/23
====================
- Handles proxy authentication consistently throughout the codebase (solves e.g. this [`http2-wrapper`](https://github.com/szmarczak/http2-wrapper/issues/108) issue).

4.0.6 / 2024/05/22
====================
- Logging `CONNECT` error response body instead of the length only

4.0.5 / 2024/04/03
====================
- Fixed processing `http://` requests over `https://` proxies correctly

4.0.4 / 2024/02/16
====================
- Fixed passing the timeout to the `resolveProtocol` calls

4.0.3 / 2023/12/11
====================
- Fixed missing extended types for `gotScraping.stream` and `gotScraping.paginate`
- Fixed general type issues with `got-scraping`, including not reporting incorrect types for known properties like `proxyUrl`

4.0.2 / 2023/11/29
====================
- Fixed runtime exceptions when using `got-scraping` in a project with older versions of node.js 16

4.0.1 / 2023/11/16
====================
- Fix compilation errors when this module is used in TypeScript with a project that isn't using `Node16`/`NodeNext` `module`/`moduleResolution`

4.0.0 / 2023/11/07
====================
- **BREAKING**: This module is now ESM only.
  - You will need to either migrate your projects to ESM, or import `got-scraping` in an async context via `await import('got-scraping');`
- Update `got` to v13

3.1.0 / 2021/08/23
====================
- Add `sessionToken` option to persist generated headers

3.0.1 / 2021/08/20
====================
- Use own proxy agent

3.0.0 / 2021/08/19
====================
- Switch to TypeScript
- Enable insecure parser by default
- Use `header-generator` to order headers
- Remove `default` export in favor of `import { gotScraping }`
- Fix leaking ALPN negotiation

2.1.2 / 2021/08/06
====================
- Mimic `got` interface

2.1.1 / 2021/08/06
====================
- Use `header-generator` v1.0.0

2.1.0 / 2021/08/06
====================
- Add `TransfomHeadersAgent`
- Optimizations
- Use Got 12
- docs: fix instances anchor

2.0.2-beta / 2021/08/04
====================
- Use `TransfomHeadersAgent` internally to transform headers to `Pascal-Case`

2.0.1 / 2021/07/22
====================
- pin `http2-wrapper` version as the latest was causing random CI failures

2.0.0 / 2021/07/22
====================
- **BREAKING**: Require Node.js >=15.10.0 because HTTP2 support on lower Node.js versions is very buggy.
- Fix various issues by refactoring from got handlers to hooks.

1.0.4 / 2021/05/17
====================
- HTTP2 protocol resolving fix

1.0.3 / 2021/04/27
====================
- HTTP2 wrapper fix

1.0.2 / 2021/04/18
====================
- Fixed TLS

1.0.1 / 2021/04/15
====================
- Improved ciphers
- Fixed request payload sending

1.0.0 / 2021/04/07
====================
- Initial release
