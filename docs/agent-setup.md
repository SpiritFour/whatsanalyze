# Agent setup: tools, data and MCP

So that every loot goblin's agent can check its own work the same way and look
at the numbers before changing a money page, without anyone passing keys
around. The rules for what agents may do with this access are under
"Guardrails" in CLAUDE.md.

## Basics

- Node 22 and pnpm (see `flake.nix` / `.tool-versions`), and `gh` signed in
  to GitHub.
- Claude Code in the desktop app: it has the iOS Simulator and a browser
  pane. iOS checks are described in docs/ios-validation.md.
- Port 4173 belongs to Playwright and the simulator site uses 4380.

## Data sources

All read-only for agents. Writes happen only in Stripe test mode and the dev
Firebase project (`whatsanalyze-wrapped`).

| Source | What it answers | Connect with | Access |
| --- | --- | --- | --- |
| GA4, property `262743198` | sessions, uploads, AI runs, checkouts, revenue by day and landing page | Google's Analytics MCP server | your own Google login, borrowing `ga4-reader` |
| Search Console, `https://whatsanalyze.com/` | queries, pages, clicks, positions | the review scripts or a community MCP server | same as GA4 |
| Sentry | errors and crashes | Sentry's MCP server | your own Sentry account |
| Stripe | subscriptions, cancellations, renewals | Stripe's MCP server | OAuth, or a read-only restricted key |
| Firebase | Firestore, functions, hosting | Firebase's MCP server | your own Google login |
| Cloud Functions logs | AI and checkout errors | `gcloud logging read … --project=whatsanalyze-80665` | your own Google login |

### Google Analytics and Search Console

There is no key file to share. The service account
`ga4-reader@whatsanalyze-80665.iam.gserviceaccount.com` can read GA4 and
Search Console, and each loot goblin borrows a one-hour token from it through
their own Google login. Adrian grants that once per person:

```bash
gcloud iam service-accounts add-iam-policy-binding \
  ga4-reader@whatsanalyze-80665.iam.gserviceaccount.com \
  --project=whatsanalyze-80665 \
  --member=user:<their Google email> \
  --role=roles/iam.serviceAccountTokenCreator
```

GA4 then works through Google's official server,
[googleanalytics/google-analytics-mcp](https://github.com/googleanalytics/google-analytics-mcp)
(read-only, runs locally with `pipx run analytics-mcp`, signs in with
Application Default Credentials). Point those credentials at the service
account:

```bash
gcloud auth application-default login \
  --impersonate-service-account=ga4-reader@whatsanalyze-80665.iam.gserviceaccount.com
```

and register the server as the README describes, with
`GOOGLE_PROJECT_ID=whatsanalyze-80665`. Not yet tried on our setup: if it
works, replace this paragraph with the exact commands. Signing in to gcloud
with the analytics scope directly is blocked by Google ("This app is
blocked"), which is why the token is borrowed instead.

Google has no official Search Console server. Either use the review scripts
or a community server such as
[AminForou/mcp-gsc](https://github.com/AminForou/mcp-gsc), after reading its
code. The release-review scripts (`google_data.py`, `analyze.py` and friends)
live in the private repo `SpiritFour/whatsanalyze-internal` under
`metrics/scripts/`, with how to run them in its `metrics/README.md`.

### Sentry

```bash
claude mcp add --transport http sentry https://mcp.sentry.dev/mcp
```

Start Claude Code and sign in when asked, or later through `/mcp`. Use your
own Sentry account in the org rather than the shared login in Bitwarden.

### Stripe

```bash
claude mcp add --transport http stripe https://mcp.stripe.com/
```

Sign in through `/mcp`. Stripe's server can also refund, cancel and create
payment links, so in live mode prefer a restricted key that can only read
(Customers, Subscriptions, Invoices, Charges: Read; everything else: None),
and keep approvals on for any call that writes. Stripe is changing which keys
its MCP server accepts; check [docs.stripe.com/mcp](https://docs.stripe.com/mcp)
before creating one. The sandbox behind the dev Firebase project is where
agents may write.

### Firebase

```bash
claude mcp add firebase -- npx -y firebase-tools@latest mcp
```

Run it from the repo folder. Anything that writes goes to
`whatsanalyze-wrapped`. Production (`whatsanalyze-80665`) changes only
through CI, as described in docs/release-process.md.

## Planning with numbers

Before building something that touches `/`, `/subscribe`, the paywall,
pricing texts, the PDF dialog or the AI analyzer:

1. Pull the last 28 days for that page: sessions by landing page, uploads,
   AI runs started and finished, `begin_checkout` by `source_page`,
   purchases, and search clicks for the page.
2. Write the hypothesis in a findings file in `../whatsanalyze-internal`
   (`metrics/findings/`): what should move, by
   how much, and when you will check. Two weeks after release is the usual.
   The repo is public, so the PR says in words what you expect, without the
   figures.
3. On that date, check and add the result to that findings file. If it
   calls for a decision, propose it to the loot goblins; only they add it to
   `decisions/decisions.md`.

Known limits of the numbers:

- Purchases are sent from the server and carry no landing page, so
  attribution stops at `begin_checkout`.
- Counts are small, so a single week rarely proves anything, and releases
  often overlap.
- Uploads record which messenger the chat came from only since 2026-12-08
  (`messenger` on `file_parsed_success`, `chat_analyzed`, `tool_analyzed`).
