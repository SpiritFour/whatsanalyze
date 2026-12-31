# WhatsAnalyze

- Analyze your WhatsApp Chat in Seconds
- Reveal insights & get statistics, worked out in your browser.
- Your chat stays on your device unless you choose otherwise (see below).

This is an open-source tool to analyze your WhatsApp Chat and create pdfs from your chat. You can run the code locally on your device or visit whatsanalyze.com to see the hosted "main" branch. The website is hosted on github pages and all code is visible. 

## What leaves your device

The statistics, the PDF and Wrapped are made in your browser, and saved chats
stay in it. Something about a chat is sent only when you start it:

- **The cloud AI** gets excerpts of the chat with the participants' names
  replaced ("Person A") and phone numbers, emails, links and IBANs removed. They
  go through our Firebase functions to the AI provider (OpenAI). The AI cards
  and the illustrated picture of a Wrapped work the same way. The on-device AI
  sends nothing.
- **A share link** stores the result encrypted. The key is in the link itself
  and never reaches the server. A shared AI picture is public for 30 days, so
  messengers can show a preview.

The website itself uses analytics and error reports, which never contain chat
messages.

![Bildschirmfoto 2021-03-09 um 21 31 28](https://user-images.githubusercontent.com/32100482/110533954-d192e880-811e-11eb-9a0f-ba630014f350.png)

Dev deployment: https://whatsanalyze-80665.web.app

## Maintainer documentation

Read [`docs/modernization-runbook.md`](docs/modernization-runbook.md) before
upgrading dependencies or changing the frontend, PDF, localization, Firebase,
or PayPal integrations. It records the current architecture, migration
decisions, deployment procedure, verification commands, and known follow-up
work.

For private, temporary website Pro access and the optional survey, see [web trials](docs/web-trials.md).

## Encountered an issue?

Tell us with the feedback form on [whatsanalyze.com](https://whatsanalyze.com)
("Write us" at the bottom of every page).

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

## HTTPS

`pnpm dev` serves https with a certificate Nuxt makes itself, so the browser
warns once. To try the dev server on an Android phone, forward port 3000 in
`chrome://inspect/#devices` and open https://localhost:3000 there.
