# Firebase and payments

What the backend looks like now that Wrapped's separate Firebase project and
the PayPal-era functions are gone. This replaces the migration runbook that
described the move — the move is done, and every "current state" in it was
wrong by the end.

## Projects

Two, both in `.firebaserc`:

| Alias | Project | Role |
| --- | --- | --- |
| `default` | `whatsanalyze-80665` | production: the live site, live Stripe mode |
| `dev` | `whatsanalyze-wrapped` | development, test Stripe mode |

The dev project's id is frozen from when Wrapped was a separate product. Only
its display name says dev.

Firestore and the functions have to come from the same project: the functions
charge in the Stripe mode of the project they run in, so a local build paying
in test mode must not write into the database real customers read from.

## Functions

One codebase, `functions/`, TypeScript, deployed to `us-central1`:

| Function | What it does |
| --- | --- |
| `createCheckoutSession` | starts a Stripe Checkout, subscription or one-time |
| `getCheckoutSession` | reads back a session the browser just returned from |
| `stripeWebhook` | records paid periods, sends receipts, reports the purchase to GA4, handles [early fraud warnings](stripe-early-fraud-warnings.md) and reconciles refunds |
| `requestRefund`, `reviewRefund` | optional [customer refund requests](refund-requests.md) with inbox verification and authenticated team review |
| `verifySubscription` | the "login": email + subscription id against the mirror |
| `createCustomerPortal` | Stripe's own subscription management |
| `verifyPaypalSubscription` | read-only legacy login, see below |
| `analyzeChatAi`, `coachChatAi`, `getAiAllowance` | the cloud AI, for the site and the iOS app (website login, App Store Pro, or the app's web entitlement token) |
| `requestAppUnlockCode`, `verifyAppUnlockCode`, `refreshAppEntitlement` | the iOS app's "Already Pro on the web?": email code → entitlement token, see `docs/ios-app-pro.md` |

Config is per project in `functions/.env.whatsanalyze-80665` and
`functions/.env.whatsanalyze-wrapped`. Secrets (`STRIPE_SECRET_KEY`,
`STRIPE_WEBHOOK_SECRET`, `PAYPAL_SECRET`, `GA_API_SECRET`) live in Secret
Manager and are set with `functions:secrets:set`.

See the [release process](release-process.md) for backend rollout. Production
Functions and rules follow the site. PR previews share the dev backend.

## Firestore collections

| Collection | Written by | Purpose |
| --- | --- | --- |
| `data` | the browser, `utils/wrapped/sharing/firestore.ts` | encrypted share payloads that public share links resolve against |
| `subscriptions` | the Stripe webhook and refund reconciliation, keyed by Stripe customer id | the mirror `verifySubscription` and `createCustomerPortal` read |
| `mail` | `functions/src/mail.ts`, `app/unlock.ts`, `wrappedReminders.ts`, the feedback form | outgoing mail, sent by `sendQueuedMail` (`functions/src/sendMail.ts`) as app@whatsanalyze.com through Purelymail; `delivery.state` says how it went |
| `aiUsage`, `aiUsageGlobal`, `aiPreviewUsage`, `aiFreeCoachUsage`, `aiAppPreviewUsage`, `aiAppFreeCoachUsage` | `functions/src/ai/analyzeChatAi.ts` | the cloud AI's daily counts; App Store Pro counts as `aiUsage/appstore_<original transaction id>` |
| `refundSettings`, `refundChallenges`, `refundLimits`, `refundRequests` | administrator configuration and `functions/src/refunds/` | private reviewer list, verification, rate limits and decisions |
| `fraudSettings`, `earlyFraudWarnings` | administrators and the signed Stripe webhook | private warning policy and deduplication markers |
| `appUnlockCodes`, `appUnlockLimits` | `functions/src/app/unlock.ts` | the app's pending email codes (hashed) and the unlock's rate limits, keyed-hashed ids, `expireAt` for a TTL policy |

Refund review uses Firebase Authentication for team accounts. See the
[setup and retention guide](refund-requests.md) before enabling it.

## PayPal

Subscriptions were sold through PayPal until the move to Stripe. Nothing new
can be bought through it — the plan, the webhook and the Firestore mirror are
all deleted — but those customers still log in with a PayPal subscription id
(`I-...`, which is how `stores/subscription.ts` tells the two apart).

`verifyPaypalSubscription` is what is left: one read of PayPal's own API,
asking whether the subscription is still `ACTIVE`. It needs no database.

When the last of these lapses, delete `functions/src/paypal/`, `verifyPaypal`
in `stores/subscription.ts`, and the `PAYPAL_*` entries in both env files.

## Analytics

One GA4 property, `G-XYC2EWGZZ3`. Wrapped's old standalone property was not
carried over; its traffic is segmented on the `/wrapped` path prefix instead.

`purchase` is sent only from `stripeWebhook`, over the Measurement Protocol —
it sees every paid cent plus the renewals no browser is around for, and GA4
does not deduplicate by transaction id, so exactly one sender may exist. The
browser sends `begin_checkout` and `checkout_completed`; see
`composables/useAnalytics.ts`, which is the whole list of events the site
sends.
