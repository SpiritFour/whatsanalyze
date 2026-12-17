# Stripe early fraud warnings

A signed [early fraud warning](https://docs.stripe.com/disputes/how-disputes-work#early-fraud-warnings)
queues a private team alert by default. Opening the link only opens the
Stripe Dashboard. A separate switch can allow a full refund to the original
payment. The [customer request form](refund-requests.md) keeps its own
switch and human decision. Neither path cancels a subscription.

## Start with notifications

1. Use the [release process](release-process.md). Hosting previews share a
   backend. Validate the matching Functions, site and Firestore rules in
   isolation first. Only the Admin SDK can access `fraudSettings`,
   `earlyFraudWarnings` and `refundRequests`. Limit administrator access.
   Configure Firestore TTL on `expireAt` in the latter two collections and
   `mail`.
2. Start in Stripe test mode with a mail sink. In `fraudSettings/current`,
   set `inbox` to a monitored team address and leave `autoRefunds` false.
   A missing or malformed inbox falls back to the existing support inbox
   and prevents automatic refunds. Check the private mail worker and
   `delivery.state`. It removes the recipient and body after delivery or error.
3. On the active account's existing `stripeWebhook` endpoint, subscribe to
   `radar.early_fraud_warning.created`, `refund.created`, `refund.updated`
   and `refund.failed`. Keep the purchase and invoice events. Verify the
   endpoint's [signing secret](https://docs.stripe.com/webhooks/signature),
   account, mode and API version against `functions/src/stripe/common.ts`.
   Use a single deployment for these warnings.
4. Redeliver one synthetic warning. Check for one initial alert, a
   sign-in-protected Dashboard link, no buyer message and no refund.
   An alert contains no buyer address, card data, chat data or receipt link.
   Review the payment and liability in Stripe before acting manually.

## Optional automatic refunds

Keep this off if the team cannot establish who bears fraud liability.
Only an administrator can opt in. In the same document, set exactly these
fields, using the test account and a sink first.

| Field | Value |
| --- | --- |
| `inbox` | One monitored team email address |
| `autoRefunds` | Boolean `true` |
| `accountId` | Exact Stripe account ID verified against the secret key |
| `livemode` | Boolean matching the intended environment |
| `maxEurCents` | Optional positive integer, default `1000` (€10 inclusive) |
| `plainCardLiability` | `merchant` only after independently confirming no applicable fraud coverage for the eligible card class on this account |

The last field is an explicit account-level attestation. Stripe's
[warning status](https://docs.stripe.com/api/radar/early_fraud_warnings/object)
alone cannot establish liability. If coverage varies within this class, is
unknown, or may change, leave automatic refunds off. Disable them before
changing protection arrangements. Every config edit starts a new window.
Only charges and warnings created after that edit qualify.

- Check read access to the account, warnings, Checkout sessions, invoices,
  [invoice payments](https://docs.stripe.com/api/invoice-payment/list),
  PaymentIntents with their charges, refunds and disputes. Refund creation
  requires write permission. Verify the web origin and the configured prices.
- Only a fully captured EUR payment for a known direct PDF Checkout or a
  tracked current subscription invoice can qualify. Review payments with
  [currency conversion](https://docs.stripe.com/payments/currencies/localize-prices/adaptive-pricing?payment-ui=stripe-hosted),
  partial or split payments, disputes and any ambiguity. Any refund on
  the charge, even a pending one, blocks automatic action.
- Only ordinary Visa or Mastercard credit or debit cards with matching
  network, explicit non-use of network tokens, and null wallet and
  [3D Secure](https://docs.stripe.com/payments/3d-secure/authentication-flow#disputed-payments)
  details qualify. Always review [Link](https://docs.stripe.com/payments/link/link-payment-methods),
  including card-wallet Link, other wallets and missing evidence.
- Test both sides of the limit, an existing customer request, a pending
  refund, a dispute, a delayed failure and a newer renewal. Verify access,
  the billing portal and mail delivery before any separately authorized
  live opt-in.

## Recovery and rollback

Each warning has a hashed deduplication marker. Both paths share a
PaymentIntent claim and [Stripe idempotency key](https://docs.stripe.com/api/idempotent_requests).
A prior claim sends the warning to review. After winning a claim, the
handler rechecks Stripe and configuration before issuing one full refund.
No retry can turn an earlier notification into an automatic refund.

Monitor webhook errors, private mail failures and `refundRequests` with
a `warning` field. Check stalled `processing`, `check` or `pending` records in
Stripe. Redelivery of the original warning can read back a matching refund
without creating one. Never clear a claim to retry, including after a
timeout. Reconcile only exact matches. Investigate any unresolved case
privately. The team gets separate outcome updates, including a
[late failure](https://docs.stripe.com/refunds#failed-refunds).

Only confirmed success closes access. Failure restores the matching paid
period, preserving newer purchases. Connected browsers recheck on return.
Downloaded files and offline copies cannot be recalled. The billing portal
remains available. Warning markers and terminal claims expire after 180
days. Unresolved claims stay for investigation.

Set `autoRefunds` false first. This cannot recall a submitted refund.
Keep the inbox, refund events, entitlement logic and mail worker until
outstanding cases are reconciled. To stop new alerts, remove only the
warning event from the endpoint. Keep existing claims and refund flags.

## Offline verification

Use Node 22 and [the local test commands](refund-requests.md#local-verification).
The Functions suite uses fake Stripe responses, locally signed requests,
a dedicated loopback Firestore emulator and queued mail with no sender.
The browser suite covers PDF access while customer requests are off.
