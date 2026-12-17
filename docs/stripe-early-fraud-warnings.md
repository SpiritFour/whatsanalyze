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

Only an administrator can opt in. Use the test account and a mail sink
first. Set the following fields in `fraudSettings/current`, including at
least one of the two independent liability confirmations.

| Field | Value |
| --- | --- |
| `inbox` | One monitored team email address |
| `autoRefunds` | Boolean `true` |
| `accountId` | Exact Stripe account ID verified against the secret key |
| `livemode` | Boolean matching the intended environment |
| `maxEurCents` | Optional positive integer, default `1000` (€10 inclusive) |
| `plainCardLiability` | Optional `merchant` for eligible ordinary cards only |
| `linkCardLiability` | Optional `merchant` for eligible card-funded Link payments only, including both forms below |

Confirm with Stripe that the merchant bears fraud liability for **every**
eligible payment in each selected class on this account and mode. Omit the
field if coverage is unknown, may vary by payment or could shift to another
party. Existing ordinary-card settings leave Link on manual review. A
missing confirmation for the payment's class or an invalid configuration
still queues a private alert. Disable automatic refunds before changing
accounts or protection arrangements and reassess both confirmations.
Every edit starts a new window. Both the charge and the warning must be
newer than that edit. Redelivery cannot upgrade a previous review decision.

### Recognizing card-funded Link

The [Charge](https://docs.stripe.com/api/charges/object?api-version=2026-08-26.dahlia)
on the pinned Stripe API (`2026-08-26.dahlia`) identifies the
[funding group](https://docs.stripe.com/payments/link/link-payment-methods)
in `payment_method_details`. Only `lfsg_000` identifies cards.
Neither that code nor an [actionable warning](https://docs.stripe.com/api/radar/early_fraud_warnings/object)
establishes merchant liability. The direct Link response can hide the
underlying card and authentication details. Leave `linkCardLiability`
unset unless the independent confirmation covers that uncertainty across
both [Link integrations](https://docs.stripe.com/payments/link/link-payment-integrations).

- For `type=link`, a `link` object with just `funding_source_group=lfsg_000`
  and `country` can qualify. Country does not establish coverage.
- For `type=card` with `card.wallet.type=link`, require
  `card.wallet.link.funding_source_group=lfsg_000`, no tokenized wallet
  number and all the card checks below. A card type or brand alone is
  insufficient.
- Review missing, unfamiliar or non-card groups, conflicting details,
  possible protection and other wallets in Stripe. Removing
  `linkCardLiability` stops new Link attempts independently of plain cards.

### Checks for both classes

- Check read access to the account, warnings, Checkout sessions, invoices,
  [invoice payments](https://docs.stripe.com/api/invoice-payment/list),
  PaymentIntents with their charges, refunds and disputes. Refund creation
  requires write permission. Verify the web origin and the configured prices.
- Only a fully captured EUR payment for a known direct PDF Checkout or a
  tracked current subscription invoice can qualify. Review payments with
  [currency conversion](https://docs.stripe.com/payments/currencies/localize-prices/adaptive-pricing?payment-ui=stripe-hosted),
  partial or split payments, disputes and any ambiguity. Any refund on
  the charge, even a pending one, blocks automatic action.
- Ordinary cards and Link wallets require Visa or Mastercard credit or
  debit, a matching network, explicit non-use of network tokens and null
  [3D Secure](https://docs.stripe.com/payments/3d-secure/authentication-flow#disputed-payments)
  details. Ordinary cards must also have a null wallet.
- Test both Link forms before and after the separate opt-in. Confirm that
  an earlier alert stays review-only. Test both sides of the limit, an
  existing customer request, a pending refund, a dispute, a delayed failure
  and a newer renewal. Verify access, the billing portal and mail delivery
  before any separately authorized live opt-in.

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
