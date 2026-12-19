# Customer refund requests

Off by default. A direct Stripe web buyer can ask for a full refund of a
specific PDF payment, first subscription invoice or renewal. A team member
decides each request. Requesting or issuing a refund never cancels a
subscription. Use **Manage Subscription** separately to stop renewal.
App Store purchases, legacy PayPal, payment links, split payments, credits,
unrecognized prices and disputed or previously refunded charges need support
or the original payment provider.

## Before enabling in each project

1. Follow the [release process](release-process.md). The web build, Functions
   and Firestore rules must match. A Hosting preview on its own does not
   update the shared backend. Keep the switch off during rollout.
2. Check the existing per-project Checkout price IDs, `STRIPE_SECRET_KEY`,
   `STRIPE_WEBHOOK_SECRET`, `APP_ENTITLEMENT_SECRET` (random, at least 32
   characters), `EMAIL_BASE_URL` (one canonical HTTPS origin without a
   trailing slash, listed in `ALLOWED_ORIGINS`), and the `sendQueuedMail`
   SMTP configuration. Only the active webhook deployment should have
   `SEND_CONFIRMATION_EMAIL=true`. No client receives these secrets. The
   app secret derives separate keys for links, codes and limits. Rotating it
   also invalidates existing app tokens and outstanding links.
3. The same signed `stripeWebhook` endpoint must receive
   `checkout.session.completed`, `checkout.session.async_payment_succeeded`,
   `invoice.payment_succeeded`, `refund.created`, `refund.updated` and
   `refund.failed`. Check the endpoint's API version against
   `functions/src/stripe/common.ts`. Check permission to read Checkout
   sessions, invoices, invoice payments, PaymentIntents and refunds, and
   create refunds on this account.
4. Enable Google sign-in in Firebase Authentication for the canonical
   domain. Require strong sign-in including MFA on managed team accounts.
   Give the review Function permission to read Auth users for
   [revocation checks](https://firebase.google.com/docs/auth/admin/manage-sessions).
   Each reviewer can sign in once at `/refund/#review=` followed by 64 zeros
   to establish their Firebase account. The request lookup must fail.
   Verify each account out of band and copy its immutable UID from the
   project's Authentication console. Never authorize by an email suffix or
   publish the list. A forwarded email grants no review rights.
5. Apply Firestore TTL on `expireAt` in `refundChallenges`, `refundLimits`,
   `refundRequests` and `mail`. Restrict Admin SDK and console access.
   Configure **only through an administrator** the private document
   `refundSettings/current` with `inbox` (one monitored team address),
   `reviewers` (array of verified Firebase UID strings), and `enabled`
   (boolean). Leave it missing or false until the checks below pass.
   A missing inbox, empty list or invalid configuration keeps it closed.
6. Verify with synthetic purchases in an isolated test project with a mail
   sink before authorizing a live trial. Check the exact canonical domain,
   an unauthorized Google user, a reviewer, delivery, webhooks, entitlement
   changes and the portal. Enable only the intended project. Remove a UID
   and revoke its sessions immediately when a reviewer leaves.

## Buyer and reviewer flow

- The PDF, first subscription and renewal receipts end with **Help with
  your purchase** in the checkout language, in both HTML and plain text.
  The same secondary link follows the main actions on the success screen.
  There is no separate invitation email. Help includes PDF download and
  subscription access tips, a support contact and **Request a refund**
  on the same page. Reading the tips requires no code.
- These links carry authenticated, encrypted purchase references in a
  fragment. The localized page strips it on load and skips analytics
  and error recording. A link works for seven days. For up to 90 days
  from Checkout or invoice creation an
  expired link can send its replacement to the original purchase address.
  These limits govern link access, not refund policy. Use support for
  missing or older links. Never forward a link, code, customer note or chat.
- Opening a link performs no action. The buyer requests a six-digit inbox
  code, verifies it, chooses a reason and optionally adds up to 400
  characters. Codes and one-use submission grants last up to 15 minutes.
  Five failed guesses invalidate a code. Hourly limits are 10 sends per IP,
  four per buyer, three per purchase for each of recovery and codes, and
  150 overall. Resends have a one-minute cooldown. Addresses and purchase
  IDs are never accepted as lookup fields on this form.
- A transaction creates one request per PaymentIntent and queues the
  acknowledgment and private review link. The reviewer signs in with
  Google in memory. Every call checks the verified provider, recent sign-in
  (under ten minutes), revocation and the live UID list. Read the amount,
  date and payment reference. Check the payment in Stripe if in doubt.
  Select a decision, check the confirmation box and confirm. Only the
  first decision can claim the request. Rejection sends a decision and
  makes no change in Stripe.
- Approval re-reads the exact Checkout or invoice, its single paid amount,
  owner, price, currency, customer, payment method and captured charge.
  Any mismatch, dispute or earlier refund blocks submission. The server
  sends a full refund to the original charge with a stable
  [idempotency key](https://docs.stripe.com/api/idempotent_requests).
  No action retries a create after an uncertain result, even after
  Stripe's key retention expires.
- A confirmed success stops the PDF unlock or marks only the matching
  paid subscription period refunded. A later paid invoice remains valid.
  A late failure restores the matching period. Already downloaded files
  and offline unlocks cannot be recalled remotely. Connected browsers
  recheck linked access on return. The subscription portal remains available.

## Operations and rollback

Watch mail delivery errors, webhook failures and unresolved requests.
`requested` awaits review. For a stalled `processing`, `check` or `pending`
request, inspect the charge in Stripe and use **Check Stripe status**.
This only reads Stripe and reconciles a matching refund. It cannot issue
another one. Signed events re-read [Stripe's current refund state](https://docs.stripe.com/refunds).
A pending refund leaves access intact. For an unmatched payment, a failed
or canceled refund, or an undelivered message, investigate privately and
follow up with the buyer. Never reset a claim to force a retry. The review
page and transactional mail bodies use English. Receipt help links, the
help page and the buyer form follow the site language.

Set `enabled=false` first to stop new links, requests and decisions.
Keep the inbox, webhook, entitlement checks and mail worker running for
already claimed payments. Inspect those in Stripe and reconcile outstanding
requests before rolling code back. Keep the refund flags on paid periods.
Disabling requests cannot reverse a submitted refund.

The private request stores the payment snapshot needed to compare and
notify, the category, status, timestamps and reviewer UID. A decision
removes the optional note. Request expiry is 180 days from creation or
the final decision. Mail bodies and recipients are redacted on delivery
or error. Unprocessed private mail expires after a day. Redacted receipt
markers expire after 90 days. TTL removal is asynchronous. Expired
challenges are refused independently of deletion.

For private aggregate reporting, use Admin SDK count queries over the
retained window, for example
`(await db.collection("refundRequests").where("status", "==", "succeeded").count().get()).data().count`.
Group separately by the fixed `reason` or `purchase.kind` values. Suppress
small groups and never export documents, notes, identifiers or addresses.

## Local verification

Use Node 22, the existing lockfiles, a dedicated loopback Firestore emulator
and the repository rules. The tests use fake Stripe objects, a local signing
key and queued synthetic mail. Do not start a mail worker.

```sh
pnpm install --frozen-lockfile
npm --prefix functions ci
npm --prefix functions run build
npm --prefix functions test
firebase emulators:exec --only firestore --project demo-refunds 'npm --prefix functions test'
pnpm build:e2e
pnpm test:generated
E2E_PREBUILT=1 pnpm exec playwright test tests/e2e/refunds.spec.js
```

The mail tests check the last link in both formats for each purchase type.
The integration suite runs only with a `127.0.0.1` Firestore emulator host.
It exercises client denials, rate limiting, code and grant reuse, concurrent
decisions, signed events, interrupted approvals, duplicate notifications,
later failures and newer renewals. The browser suite stubs the sign-in popup
and callable responses. It checks private navigation, supported entry points,
translation changes, the form, explicit review decisions and refreshed access.
