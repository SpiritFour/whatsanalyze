# Modernization and operations runbook

This document describes the state established by the 2026 modernization work,
why the current architecture looks the way it does, and how to continue without
rediscovering the same migration issues.

## Modernization sequence

The work was deliberately split into reviewable stages:

1. [PR #378](https://github.com/SpiritFour/whatsanalyze/pull/378) established
   pnpm and a stable CI baseline.
2. [PR #380](https://github.com/SpiritFour/whatsanalyze/pull/380) moved the
   frontend to Node 22 and the final Nuxt 2 release.
3. [PR #381](https://github.com/SpiritFour/whatsanalyze/pull/381) migrates the
   frontend to Nuxt 4, Vue 3, and Vuetify 3.

The Nuxt 4 migration keeps `srcDir: "."`. Moving all application files into a
new directory at the same time would make the framework migration harder to
review without improving runtime behavior.

## Running a web experiment

Use [useExperiment](../composables/useExperiment.ts) in the component that
shows the choice. This example illustrates the API without starting a test.

```ts
const { variant, convert } = useExperiment("homepage_upload_v1", {
  control: 0.5,
  guided: 0.5,
});

// On a successful upload in this component
function onUploadComplete() {
  convert("upload_complete");
}
```

- Render a stable default while `variant.value` is null during prerender and
  hydration. For a conditional surface pass `{ eligible: isVisible }` as a
  third argument, using a Vue ref or getter. Only eligible mounts assign.
- Choose fixed lowercase snake_case labels up to 40 characters. Never use
  chat contents, filenames or user input. Weights must be finite,
  non-negative and sum to one. Use a new experiment ID for a new comparison.
- A browser keeps the assignment in local storage. With storage blocked,
  it lasts for the current page. Each mounted instance reports one
  `experiment_exposure` when first eligible. Each eligible `convert` sends
  `experiment_conversion`. Measure unique users per variant and goal over
  the experiment period. A repeated action or page load can send another event.
- Register the GA4 event dimensions `experiment_id`, `experiment_variant`
  and `experiment_goal` before launch. The first two accompany both events.
  Only conversions carry the goal. Keep the existing product events intact.
- [Wrapped](../pages/wrapped/results.vue) keeps its existing storage key,
  assignment record, GA4 events and referral links. Its QA and pre-test
  groups stay outside the standard events. Use the existing
  [browser tests](../tests/e2e/wrapped-picture-test.spec.js) as an example.

## Supported toolchain

- Node.js 22
- pnpm 8.15.8 for the root frontend project
- Python 3.11 for native legacy dependencies
- Firebase CLI from Nix
- Node.js 22 and npm for the independent `functions` package

Use the Nix shell as the source of truth:

```bash
direnv allow # once per worktree, if direnv is installed

# Either enter the shell:
nix develop
pnpm install --frozen-lockfile

# Or run one command in it:
nix develop --command pnpm install --frozen-lockfile
```

`flake.nix` provides a `pnpm` command that uses Corepack internally to pin pnpm
8.15.8. Callers should run `pnpm`, not invoke Corepack themselves. Commands run
outside the Nix shell may accidentally use another Node version. A
`better-sqlite3` ABI error almost always means dependencies were built with a
different Node version; repair it inside Nix:

```bash
nix develop --command pnpm rebuild better-sqlite3
```

The Firebase Functions package is separate from the frontend package. Its npm
lockfile is intentionally committed at `functions/package-lock.json`; the root
application continues to use only `pnpm-lock.yaml`.

## Frontend architecture

### Nuxt and static output

- Nuxt 4 runs as a client-side application with `ssr: false`.
- Nitro uses the static preset and writes the deployable site to `dist`.
- All supported localized routes are explicitly prerendered. A normal build
  currently produces 58 routes.
- Static assets remain in `static` through Nuxt's `dir.public` setting.
- Development uses the repository's local HTTPS certificate.

Relevant configuration is centralized in `nuxt.config.js`.

### Vue and Vuetify

The application still mostly uses the Vue Options API. Vue 3 supports that API,
so components should be converted to Composition API only when a change
benefits from it; a wholesale syntax rewrite is not required.

Important Vuetify 3 differences encountered during migration:

- Use `$vuetify.display`, not `$vuetify.breakpoint`.
- Use native scrolling helpers instead of Vuetify 2's `$vuetify.goTo`.
- Dialog activators receive `{ props }`; bind those props to the activator.
  The old `{ on, attrs }` pattern renders but does not open the dialog.
- Keep activator slots to a single root element that binds the activator props.
  With multiple roots, Vuetify cannot forward the props: its own dialog toggle
  still fires, but `@click` handlers on sibling elements silently never run.
- `v-btn` `dark`, `fab`, `depressed`, `outlined`, and `text` are gone. Use
  `variant="outlined"` / `variant="text"`, and `icon` plus `size="x-large"`
  for icon-only buttons.
- `v-alert dense` is gone; use `density="compact"`.
- `v-icon large` and `v-icon left` became `size="large"` and `start`.
- Vuetify 2 color helper classes (`cyan darken-2`, `white--text`,
  `grey lighten-2`) no longer exist. Use `bg-cyan-darken-2`, `text-white`,
  and `bg-grey-lighten-2`; component color props need the collapsed form
  (`color="red-darken-2"`, not `color="red darken-2"`).
- `v-card` lost `tile`. `v-slider`'s `ticks="always"` became
  `:show-ticks="'always'"` (a `ticks` prop is now tick data, not a mode).
- `v-data-table` headers want `title`/`key`, not Vuetify 2's `text`/`value`.
- `v-timeline-item` uses `dot-color` instead of `color`.
- Tabs use window items instead of `v-tabs-items` and `v-tab-item`.
- Expansion panels use the Vuetify 3 title/text components.
- Do not use Vue 2's `.native` event modifier.

### Localization

Localization is provided by `@nuxtjs/i18n`.

- Locale metadata belongs in the `i18n.locales` array in `nuxt.config.js`.
- Translation messages and Vuetify locale messages are combined in
  `i18n/i18n.config.js`.
- Use `useI18n()` and `useSwitchLocalePath()` for switching languages.
- Do not recreate route prefixes manually or call the removed Nuxt 2
  `switchLocalePath` component-instance method.
- The default locale is English and uses no URL prefix. Other locales use
  `/de/`, `/es/`, `/fr/`, `/pt/`, and `/it/`.

### Content, PWA, analytics, and error reporting

- Nuxt Content v3 uses `queryCollection` and `ContentRenderer`.
- PWA support comes from `@vite-pwa/nuxt`. The development service worker is
  disabled because it caused stale assets and browser-test navigation races.
- `@vite-pwa/nuxt` silently replaces workbox's default `globPatterns` with its
  own narrow list once payload extraction or the app manifest is active. The
  generated `sw.js` then precaches only a handful of build files while
  `NavigationRoute` falls back to `/`, and every navigation throws
  `non-precached-url: [{"url":"/"}]` from `createHandlerBoundToURL`. Keep the
  explicit `pwa.workbox.globPatterns: ["**/*.{js,wasm,css,html}"]` in
  `nuxt.config.js`, and confirm a build's `dist/sw.js` contains `/` in its
  precache manifest.
- Analytics scripts are configured through Nuxt Scripts. Application events
  are pushed to `dataLayer` by `utils/gtagValues.js`.
- Sentry uses `@sentry/nuxt`. Local builds without an auth token warn that no
  release or source maps will be uploaded; this is expected.

### Firebase client

`plugins/firebase.client.js` initializes the modular Firebase SDK and exposes a
small `$firebase` compatibility interface:

- `callFunction(name, data)`
- `sendFeedback(data)`
- `serverTimestamp()`

The production project is `whatsanalyze-80665`. Callable requests currently
target the default `us-central1` Functions region.

The backend endpoints are implemented with `onRequest`, while the frontend uses
Firebase's `httpsCallable` client. This works because the endpoints accept and
return the callable `{ data: ... }` envelope, but it is unconventional. A future
backend cleanup should choose one coherent model:

1. Convert the functions to `onCall`, or
2. Keep `onRequest` and use an explicit HTTP client.

Do not mix both models further.

## PDF generation

PDF generation runs on the main thread (`utils/pdf/`, see
`docs/pdf-export.md`): both exports are laid out as HTML in an offscreen frame,
which needs the DOM, so the old `assets/js/pdf.worker.js` is gone.

Two Vue 3 migration details are essential:

1. Chart canvases must be found with a descendant selector such as
   `#chat-timeline canvas`. Vue Chart.js no longer preserves the exact Vue 2 DOM
   nesting.
2. Vue 3 state is wrapped in reactive proxies. Pass `toRaw(...)` data to the
   exporter: it walks every message, and reading them through the proxy would
   make the component depend on all of them.

More pitfalls discovered the hard way:

- The worker instance lives in component `data()`, so Vue wraps it in a reactive
  proxy. `markRaw(new PDFWorker())` keeps the raw `Worker`; proxied receivers
  break native `postMessage` and `addEventListener` calls.
- `objectToDictionary` must convert `Date` objects to ISO strings. A proxied
  `Date` passes the `instanceof Date` check but cannot be structured-cloned,
  which stalls the worker with no visible error.
- `createImageBitmap` rejects with `InvalidStateError` for some WhatsApp
  attachment JPEGs. Decode failures are caught per attachment:
  `renderInPDF` becomes false and the message renders as text instead of
  killing the whole PDF run.
- The pricing cards and download dialog used to share the dialog activator
  slot. Because the slot had multiple roots, the activator props were lost and
  the buttons' own `@click` handlers never fired (the dialog toggle still
  worked, which made it look alive). The activator is now a single button;
  pricing cards render outside the overlay.

When a worker message is never processed, check these layers in order: data
cloneability (reactive proxies, proxied `Date`), a stuck `isLoading` flag (a
lost worker never resets it), and the service worker's precache manifest.
`zipLoadEndHandler` guards empty reader results and catches parse errors;
without that guard the failure surfaced only as node-side jszip messages such
as `Can't read the data of 'the loaded zip file'` with no UI feedback.

The PDF component must handle both preparation errors and worker errors,
release its loading state, and terminate completed or failed workers. A loading
indicator that never finishes usually means either a `DataCloneError` or a
worker exception; inspect the browser console before changing timeouts.

Chat parsing and PDF rendering remain local to the browser. Never send chat
contents to analytics, Firebase, or another backend.

## PayPal subscriptions

There are two separate PayPal flows:

### One-time PDF payment

`components/ChatVisualization/Payment.vue` loads the PayPal browser SDK using
the public runtime client ID. The paid-download button is a Vuetify dialog
activator; it must use Vuetify 3 activator props.

### Recurring subscription

1. `SubscribeBtn` calls the Firebase function currently named `helloworld`.
2. The function creates a PayPal subscription and returns its approval URL and
   subscription ID.
3. PayPal redirects to `/subscribe?subscription_id=...`.
4. `checksubscriberstatus` queries PayPal's subscription API by that ID.
5. Access is granted only when PayPal reports `ACTIVE`.
6. Active subscription data is cached in Firestore for later email lookup.

Firestore is not the authority for validity. Earlier code considered any
existing Firestore document valid, which delayed activation until a webhook and
could leave cancelled subscriptions active. PayPal's live status is now the
source of truth. The response includes `data.status` to distinguish
`APPROVAL_PENDING`, `ACTIVE`, `SUSPENDED`, `CANCELLED`, and `EXPIRED`.

PR previews are built with `NUXT_ENV_LOCAL=1`, so they intentionally use the
PayPal sandbox client and sandbox plan. Production builds use the production
client and plan. Sandbox buyer addresses such as
`sb-...@personal.example.com` are not real charges.

An `EXPIRED` subscription must not be treated as active. During migration,
sandbox subscriptions became `EXPIRED` one second after the first successful
payment. Root cause: the old sandbox plan (`P-28458220JT356632KM5K5HJI`) had
`total_cycles: 1` on its REGULAR billing cycle — PayPal's default when
`total_cycles` is omitted, as it was in `createPlan`. A recurring plan needs
`total_cycles: 0` (infinite). The sandbox now uses
`P-0KW41015GP654580PNKMT6EY`, created with `total_cycles: 0`, and `createPlan`
sets it explicitly. The production plan was always configured correctly.

Webhook registrations are per PayPal app: production is subscribed to `*`
(all events), and the sandbox app is now aligned to `*` as well — it was
previously missing `PAYMENT.SALE.COMPLETED`, the only event the webhook
handles, so sandbox payments never wrote Firestore documents or sent emails.

The webhook currently handles `PAYMENT.SALE.COMPLETED`, stores subscription
details, and sends the subscription email. Webhook delivery remains useful for
email indexing, but the return flow does not depend on it for activation.

## Firebase Functions deployment

Authenticate and deploy through Nix:

```bash
nix develop --command firebase login
nix develop --command firebase deploy --only functions:checksubscriberstatus
```

The repository declares Node 22 for Functions because Firebase stopped
accepting Node 18 deployments on October 30, 2025. `checksubscriberstatus`,
`helloworld`, and `paypalwebhook` all run on Node 22 in production; only the
`ext-firestore-send-email` extension remains on Node 18.

Deploy individual functions while validating changes:

```bash
nix develop --command firebase deploy --only functions:helloworld
nix develop --command firebase deploy --only functions:paypalwebhook
```

Secrets are managed by Google Secret Manager and must never be committed:

- `PAYPAL_PASSWORD_DEV`
- `PAYPAL_PASSWORD_PROD`

After the Node 22 deployment, Firebase was configured to remove container
images older than one day from the `us-central1` Artifact Registry repository.

## Verification

Run the required checks inside Nix:

```bash
nix develop --command pnpm install --frozen-lockfile
nix develop --command pnpm format:check
nix develop --command pnpm lint
nix develop --command pnpm test
nix develop --command pnpm test:scripts
nix develop --command npm --prefix functions ci
nix develop --command npm --prefix functions run build
nix develop --command npm --prefix functions test
NUXT_TELEMETRY_DISABLED=1 nix develop --command pnpm build:e2e
nix develop --command pnpm test:generated
git diff --check
```

Put parser and data variations in the Jest or Functions suite that owns the
code. The importer suite opens each fixture once per upload shape and selected
chat. Add another case when it represents a different format, upload path or
chat-selection behavior. Use `pnpm test:coverage` to inspect coverage for the
core analytics, sharing and evidence utilities.

`test:generated` verifies localized pages, SEO metadata, links and required PWA
assets in `dist`. Put assertions about emitted markup here. Use Playwright for
interactions, layout, browser APIs and other runtime behavior. The release-script
tests generate their own Git revisions and can run in a shallow checkout.

Run static generation through `pnpm generate` or `pnpm build:e2e`. These
commands give V8 enough stack space for Vite's WebLLM worker transform.

On PRs, merge queue runs and manual invocations, [CI](../.github/workflows/ci.yml)
shares the verified `dist` with three Chromium shards and one iPhone WebKit job.
Each checks that its browser can start before installing system packages, then
publishes JSON timings, retry results and available traces.
On pushes to `main`, CI runs lint, unit, Functions and build checks.

```bash
nix develop --command pnpm exec playwright install --only-shell chromium webkit
nix develop --command pnpm test:e2e
```

Playwright serves `dist` on port 4173. Set `E2E_PREBUILT=1` to test a `dist` you
just built and verified. Select `--project=desktop --project=mobile` with
`--shard=1/3` through `--shard=3/3` to replay a Chromium shard. Select
`--project=iphone-webkit` to replay the WebKit job.

Stripe, PayPal and the Firebase callables are stubbed in `fixtures.js`, which
also fails any test that produced an uncaught runtime error.

Tests tagged `@mobile` run in mobile Chromium and those tagged `@ios` run in
iPhone WebKit. Use `@phone-only` for cases that apply only to phone viewports.
When adding a Playwright project, update the CI matrix to run it. Use the JSON
reports to identify slow or retried cases and check which regression each covers
before changing the suite.

Visual snapshots were removed because Linux and macOS font/layout rendering
differed by a pixel and made CI unreliable. Functional browser assertions are
more useful here.

### PayPal sandbox integration suite (removed)

Checkout moved from PayPal to Stripe, so the suite that drove the PayPal
sandbox through the Functions emulator (`tests/e2e-sandbox`,
`playwright.sandbox.config.js`, the `PayPal Sandbox E2E` workflow) no longer
had a flow to exercise and was removed. Stripe checkout is covered by
`tests/e2e/payments.spec.js`, which stubs `createCheckoutSession` and asserts
the redirect to Stripe's hosted page.

## Local and remote operations (Nix & Tailscale)

### Running with Nix

The repository includes a Nix flake (`flake.nix`) providing Node.js 22, pnpm 8.15.8, and Python 3.11:

```bash
# Enter the nix dev environment:
nix develop

# Install dependencies:
pnpm install --frozen-lockfile
```

### Resource management: Dev mode vs. Production preview

WhatsAnalyze includes several large client-side dependencies (`@amcharts/amcharts4`, `firebase`, `html2canvas`, `jspdf`, `chart.js`).

- **Development (`pnpm dev`):** Vite compiles and bundles client dependencies on-demand as browser requests arrive. On memory-constrained machines (<= 2 GB RAM), this initial multi-threaded bundling spike can consume over 1 GB RSS and risk out-of-memory errors or blank pages before chunks finish compiling.
- **Production preview (`pnpm build && pnpm start`):** Compiles the static site into `dist/` once ahead of time and serves the prerendered assets using `nuxt preview` (`npx serve dist`). Runtime memory usage stays below 50 MB with 0% idle CPU and instant page delivery.

On systems with limited RAM, build and run using:

```bash
# Production build and preview (low runtime memory):
NUXT_TELEMETRY_DISABLED=1 nix develop --command pnpm build
nix develop --command pnpm start
```

### Exposing over Tailscale (Tailscale Serve)

To share the running instance with devices across your tailnet (desktops, phones) without certificate warnings:

1. **When serving production preview (`pnpm start`, HTTP on port 3000):**
   ```bash
   tailscale serve --bg 3000
   ```

2. **When running dev mode (`pnpm dev`, HTTPS with self-signed certificate on port 3000):**
   ```bash
   tailscale serve --bg https+insecure://localhost:3000
   ```

Tailscale automatically provisions a valid TLS certificate for your node's MagicDNS domain (e.g. `https://<node-name>.<tailnet>.ts.net/`), handles HTTPS termination, and proxies to your local port.

## Known follow-up work

- Rename `helloworld` to describe its purpose, with a compatibility period for
  the old endpoint.
- Decide whether Firebase functions use `onCall` or ordinary HTTP.
- Verify a full sandbox subscription end to end: approve as a sandbox buyer,
  confirm activation on `/subscribe`, and confirm the webhook writes the
  `subscriptions-dev` document and sends the email.
- Expand backend tests around PayPal status mapping and webhook events before
  changing payment behavior.
- Upgrade the legacy ESLint/Jest toolchain independently; do not combine it
  with another framework migration.
- Review dependency audit findings separately. Do not use forced automated
  upgrades as part of an unrelated change.
- Consider migrating Options API components incrementally when they are already
  being changed.
- Debugging the PDF worker from an automated browser is slow: Playwright
  worker `console` events do not surface reliably. The working approach was a
  raw CDP session (`Target.setAutoAttach` with `flatten: true`,
  `Runtime.enable` per session, `Page.downloadWillBegin` /
  `Page.downloadProgress` for the save path). Reuse this recipe before adding
  more `console.log` probes to worker code.
- The service worker precache manifest is easy to regress silently (see the
  PWA note above). Check `dist/sw.js` contains `/` in `precacheAndRoute` after
  any change to `pwa` or Nitro output configuration.
