# WhatsAnalyze

- Analyze your WhatsApp Chat in Seconds
- Reveal insights & get statistics, while all data stays on your device.
- No chat data is sent to a server it runs only locally in your browser.
 
This is an open-source tool to analyze your WhatsApp Chat and create pdfs from your chat. You can run the code locally on your device or visit whatsanalyze.com to see the hosted "main" branch. The website is hosted on github pages and all code is visible. 

No data about your chat is transferred to any server at all.

![Bildschirmfoto 2021-03-09 um 21 31 28](https://user-images.githubusercontent.com/32100482/110533954-d192e880-811e-11eb-9a0f-ba630014f350.png)

Dev deployment: https://whatsanalyze-80665.web.app

## Maintainer documentation

Read [`docs/modernization-runbook.md`](docs/modernization-runbook.md) before
upgrading dependencies or changing the frontend, PDF, localization, Firebase,
or PayPal integrations. It records the current architecture, migration
decisions, deployment procedure, verification commands, and known follow-up
work.

## Encountered an issue?

Please report bugs in the github issues.

# Running whatsanalyze locally

## Build Setup
Use Node.js 22.22.3 or a later 22.x release with pnpm 8.15.8. The project also needs Python 3.11 because some legacy build dependencies compile native modules.

### With Nix (recommended)

A Nix flake is provided with all dependencies pre-configured:

```bash
# Enter development shell
$ nix develop

# Install dependencies
$ pnpm install --frozen-lockfile
```

### Standard setup

```bash
# install dependencies
$ pnpm install

# serve with hot reload at localhost:3000
$ pnpm dev

# build for production and launch server (recommended for low-memory environments)
$ pnpm build
$ pnpm start

# generate static project
$ pnpm generate
```

### Tests

| Check | Command |
| --- | --- |
| Frontend utilities and importer fixtures | `pnpm test` |
| Coverage for the core analytics, sharing and evidence utilities | `pnpm test:coverage` |
| Release and review scripts | `pnpm test:scripts` |
| Firebase Functions | `npm --prefix functions run build && npm --prefix functions test` |
| Generated HTML and static assets | `pnpm build:e2e && pnpm test:generated` |

Run a single Jest file with `pnpm test path/to/file.spec.js`. Use
`pnpm run test --runInBand` when debugging or running on a constrained machine.

### End-to-end tests

```bash
$ pnpm test:e2e
```

The suite runs against the **built** site, not `pnpm dev`: the app is a static
SPA, and `nuxt dev` compiles each route the first time it is asked for, which
used to cost the suite minutes of waiting. Playwright builds it and serves
`dist` on port 4173 for you, so `pnpm test:e2e` on its own is all you need.

GitHub Actions generates and verifies the site once. Three Chromium shards and
one iPhone WebKit job use that build and upload JSON timings, retries and
available traces. After `pnpm build:e2e`, replay a Chromium shard with
`E2E_PREBUILT=1 pnpm test:e2e --project=desktop --project=mobile --shard=1/3`
or the WebKit job with `E2E_PREBUILT=1 pnpm test:e2e --project=iphone-webkit`.
For concurrent local shards, start one server and give each shard a separate
`--output` directory for its traces.

Between runs it reuses a server that is already listening on 4173, which keeps
the loop short while you are writing a test. That server is serving the `dist`
from whenever it started — after changing app code, restart it:

```bash
$ pnpm build:e2e && pnpm serve:e2e
```

`tests/e2e/payments.spec.js` is the one to keep green: it is the checkout,
the paywall and what a payment unlocks. Stripe, PayPal and the Firebase
callables are all stubbed through `tests/e2e/fixtures.js`, so the tests never
leave the machine.

### Exposing via Tailscale

If running on a remote server or VM, expose the instance to your tailnet:

```bash
# For production preview (HTTP on port 3000):
$ tailscale serve --bg 3000

# For dev server (HTTPS on port 3000):
$ tailscale serve --bg https+insecure://localhost:3000
```

Search for prettier and eslint in pycharm to set it up on saving a file. 
You can also add .vue there for running stuff on Vue files as well.

For detailed explanation on how things work, check out [Nuxt.js docs](https://nuxtjs.org).

## HTTPS Certificate

https://letsencrypt.org/docs/certificates-for-localhost/
```bash
openssl req -x509 -out 0.0.0.0.crt -keyout 0.0.0.0.key -newkey rsa:2048 -nodes -sha256 -subj '/CN=localhost' -extensions EXT -config <( printf "[dn]\nCN=localhost\n[req]\ndistinguished_name = dn\n[EXT]\nsubjectAltName=DNS:localhost\nkeyUsage=digitalSignature\nextendedKeyUsage=serverAuth")
```
Also need to install the .crt file and trust it in your system settings

Code to generate certificate installable on android:
```bash
openssl pkcs12 -export -legacy -in localhost.pem -inkey localhost-key.pem -out 0.0.0.0.p12
```
Rename it to .txt and then send per bluetooth. (somehow .p12 is rejected as file format).
On phone need to accept, and then find the file in file app as most recent in downloads section.
Rename again to .p12 and tap to install.

brew install mkcert

mkcert localhost

to install on your mac:
mkcert -install

on android we have to install the root CA to trust the certificate:
- find root ca with mkcert -CAROOT
- transfer the rootCA.pem file to android device
  - might need to rename to .txt for bluetooth transfer
- go to settings > security > encryption and credentials > install certificate > CA certificate
- yes
- select the copied rootCA.pem file

forward port 3000 to android device with chrome on
chrome://inspect/#devices

on android go to https://localhost:3000
