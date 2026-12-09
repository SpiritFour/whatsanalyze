# The iOS app and Pro

The iOS app (SpiritFour/whatsanalyze-ios) uses the same cloud AI as the site:
`analyzeChatAi` and `coachChatAi`, with the same anonymized digest (the app
runs the site's own `utils/ai/digest.js` in its web view). Pro in the app is
either of:

- **App Store Pro**: `com.whatsanalyze.pro.month` or `com.whatsanalyze.pro.yearly`,
  bought in the app. The app sends the StoreKit 2 signed transaction.
- **Pro from the website**: a Stripe subscriber types their email in the app
  ("Already Pro on the web?"), gets a 6-digit code by email, and the app gets
  an entitlement token for it. Web → app only: App Store Pro never unlocks the
  website.

Both get the same daily cloud allowance as a website subscriber
(`AI_DAILY_LIMIT`). Without either, the app gets the free preview, counted
apart from the site's (`AI_APP_PREVIEW_*`, `AI_APP_FREE_COACH_*`).

## What Adrian has to set up

Before merging: every merge into `main` deploys the functions to production
and to the dev project, and a deploy fails while a secret the functions name
doesn't exist. Set the secrets in both projects first: the dev project
before testing on the PR preview, production before the merge.

1. **`APP_ENTITLEMENT_SECRET`** (secret, both projects): signs the app's
   entitlement tokens and keys the stored code hashes. Random, 32+ characters,
   different per project. Changing it signs everyone out of web Pro in the
   app (they ask for a new code).

   ```bash
   openssl rand -base64 48 | firebase --project dev functions:secrets:set APP_ENTITLEMENT_SECRET --data-file=-
   openssl rand -base64 48 | firebase --project default functions:secrets:set APP_ENTITLEMENT_SECRET --data-file=-
   ```

2. **`APPSTORE_PRIVATE_KEY`** (secret, both projects): the App Store Server
   API key, optional in effect but the secret has to exist. Either:
   - an **In-App Purchase key** (App Store Connect → Users and Access →
     Integrations → **In-App Purchase** → Generate; not the "App Store Connect
     API" team key the TestFlight workflow uses). Store the downloaded
     `SubscriptionKey_XXXXXXXXXX.p8` as the secret and put its key id in
     `APPSTORE_KEY_ID` and the issuer id (shown on the App Store Connect API
     page) in `APPSTORE_ISSUER_ID`, in both env files;

     ```bash
     firebase --project default functions:secrets:set APPSTORE_PRIVATE_KEY --data-file=SubscriptionKey_XXXXXXXXXX.p8
     ```

   - or, for now, a placeholder (`echo none | firebase … secrets:set APPSTORE_PRIVATE_KEY --data-file=-`)
     with `APPSTORE_KEY_ID` left empty. The signed transaction alone then
     decides: it is verified against Apple's root, but a refund only shows
     once the refunded period ends.

3. **`APPSTORE_APP_APPLE_ID`** (env files): App Store Connect → the app → App
   Information → Apple ID (a number). Apple's verifier needs it for
   production purchases; until it is set, they are refused and logged as
   "APPSTORE_APP_APPLE_ID is not set". Sandbox purchases (TestFlight, App
   Review) don't need it.

4. **Firestore TTL** (optional, tidiness): a TTL policy on `expireAt` for
   `appUnlockCodes`, `appUnlockLimits`, `aiAppPreviewUsage` and
   `aiAppFreeCoachUsage`, as for the existing free-use counters.

Nothing else: no new mail template (the code email carries its own text,
`functions/src/app/unlockMail.ts`), no Stripe change, no App Store Server
Notifications endpoint.

## How App Store Pro is checked

`functions/src/appstore/transaction.ts`, with Apple's
`@apple/app-store-server-library`:

1. The app sends `Transaction.jwsRepresentation` of its current Pro
   transaction as `appStoreTransaction`.
2. `SignedDataVerifier` checks the x5c chain up to Apple Root CA - G3
   (`appleRoots.ts`, the certificate's published fingerprint is tested),
   with OCSP revocation checks (`APPSTORE_ONLINE_CHECKS`), the signature,
   the bundle id (`APPSTORE_BUNDLE_ID`) and the environment.
3. It must be one of the two Pro products, not revoked, not expired.
4. If an In-App Purchase key is set, the App Store Server API's Get All
   Subscription Statuses must also say active or billing grace period
   (cached 10 minutes per instance; Apple being down doesn't lock anyone
   out).

Sandbox transactions are accepted in production too: App Review and
TestFlight buy in the sandbox. Transactions made with the app's StoreKit
configuration file in Xcode aren't signed by Apple and are accepted only
where `APPSTORE_ALLOW_XCODE=true` (the dev project).

## The email code

`functions/src/app/unlock.ts`; the cryptography in `app/entitlement.ts`.

| Callable | Takes | Gives |
| --- | --- | --- |
| `requestAppUnlockCode` | `{ email, language? }` | `{ sent: true }`, always, after at least 1.5 s |
| `verifyAppUnlockCode` | `{ email, code }` | `{ token, expiresAt, email }` or `invalid_code` |
| `refreshAppEntitlement` | `{ token }` | a new `{ token, expiresAt, email }`, or `not_subscribed` / `entitlement_expired` |

- A code is sent only if the Firestore mirror has a paid-up Stripe
  subscription for the address (`lookupActiveSubscriptionByEmail`). Stripe
  keeps the address as typed at checkout, so the webhook now also writes
  `emailLower` and the look-up matches it in any case. A subscription not
  renewed since this change has no `emailLower` yet and is found only by the
  address typed exactly as at checkout, or all lower-case; every monthly
  renewal rewrites the document, so this is gone within a month. The answer and its timing are the same
  either way, and a wrong code takes as long whether or not one was sent,
  so neither step tells who is a customer.
- Codes last 15 minutes, allow 5 guesses, work once, and a new one replaces
  the last. They're stored as an HMAC keyed to the address, never in clear.
- Rate limits: code emails per IP per day, per address per hour, and across
  everyone per day; guesses and refreshes per IP per day (`APP_UNLOCK_*`).
- The token is HMAC-SHA256 signed (`APP_ENTITLEMENT_SECRET`), runs a week at
  most and never past the subscription's paid-until date plus 3 days. The
  app refreshes it at launch; an expired one can be refreshed for 60 days.
- Every cloud AI call with a token checks the subscription again, so a
  cancelled one stops at once for the AI. Offline Pro features in the app
  (PDF, Wrapped) last until the token expires.
- No account is made. What is kept: the pending code's hash for 15 minutes,
  the rate-limit counters for a day, and the usual `mail` document the
  Trigger Email extension sends from.

## The app's requests

The app calls the callables over HTTPS like the Firebase SDK does
(`POST https://us-central1-<project>.cloudfunctions.net/<name>`, body
`{"data": {...}}`, answer `{"result": ...}` or `{"error": {"message", "status"}}`),
adding to the site's request:

- `client: "ios"`: its free uses are counted apart;
- `appStoreTransaction` or `appEntitlement`: Pro, as above.

Errors the app handles: `not_subscribed` (drop Pro, ask StoreKit again),
`entitlement_expired` (refresh the token and retry), `daily_limit`,
`preview_used`, `coach_free_used`, `preview_cap`, `analysis_failed`,
`too_many_requests`, `invalid_code`.

## Testing

```bash
cd functions && npm test
```

`test/appstore.test.mjs` signs transactions with a made-up chain that has
Apple's certificate extensions (`test/fixtures/appstore/make-chain.sh`, made
fresh in a temp folder, needs `openssl`) and runs Apple's verifier on them.

End to end, without deploying: the functions emulator against the dev
project's config, with the app pointed at it (the iOS repo's
`docs/cloud-ai.md`).
