# Stripe early fraud warnings

After setup, a new signed, actionable
[early fraud warning](https://docs.stripe.com/disputes/how-disputes-work#early-fraud-warnings)
automatically triggers one full refund to the original charge if every
check passes. The default limit is **€10 inclusive**. Each new warning
queues a private team alert. Its link opens the Stripe Dashboard. The
alert excludes buyer addresses, card details, chat data and receipt links.
A high risk score or a warning update alone cannot start a refund.
Customer requests remain manual. A warning never cancels a subscription.

## Before rollout

1. Test with synthetic payments, signed events and a mail sink. Inspect
   `fraudSettings/current` before deploying. An absent document means
   alerts only, sent to support. A complete policy with `autoRefunds`
   omitted enables eligible refunds. Set it to boolean `false` first if
   the policy needs review. Deployment alone does not reset the cutoff.
2. Follow the [release process](release-process.md). Confirm the deployed
   `stripeWebhook` revision handles the four events below before adding
   them. Use a single endpoint for the account and mode. Retain the URL,
   [signing secret](https://docs.stripe.com/webhooks/signature),
   API version and all current events, including `checkout.session.completed`
   and `invoice.payment_succeeded`.
3. [Update the existing endpoint](https://docs.stripe.com/api/webhook_endpoints/update?api-version=2025-11-17.clover)
   with the union of its subscriptions and these [event types](https://docs.stripe.com/api/events/types?api-version=2025-11-17.clover).
   Read it back and confirm the URL, version, status and complete list.
   - `radar.early_fraud_warning.created` starts the checks.
   - `refund.created`, `refund.updated` and `refund.failed` reconcile
     pending, completed and failed attempts, including after rollback.
4. The handler accepts signed `2025-11-17.clover` snapshots. It uses
   the existing Stripe client (`2026-08-26.dahlia`) to fetch current
   data. No version change or endpoint replacement is needed. A missing
   [PaymentIntent](https://docs.stripe.com/api/radar/early_fraud_warnings/object?api-version=2025-11-17.clover)
   goes to review. Verify the existing `STRIPE_SECRET_KEY`,
   `STRIPE_WEBHOOK_SECRET`, `GA_API_SECRET`, `APP_NAME`, `ALLOWED_ORIGINS`,
   `ONE_TIME_PRICE_ID`, `PRO_PRICE_ID` and, if offered, `ULTRA_PRICE_ID`,
   `PRO_YEARLY_PRICE_ID` and `ULTRA_YEARLY_PRICE_ID`.
   Confirm read access to the account, warnings, Checkout sessions,
   invoices, [invoice payments](https://docs.stripe.com/api/invoice-payment/list),
   PaymentIntents, charges, refunds and disputes, plus refund creation.
5. Keep `fraudSettings`, `earlyFraudWarnings` and `warningRefunds` private
   under the existing default-deny rules. Verify `sendQueuedMail`
   (`MAIL_REGION`, `SMTP_PASSWORD`) and `delivery.state` with a sink.
   The worker redacts warning recipients and bodies on success or error.
   Check Firestore TTL separately. An `expireAt` timestamp alone does
   not delete data.

## Configure the default

An administrator sets the protected `fraudSettings/current` document.
Include only the fields below and at least one liability confirmation.
No individual approval or additional opt-in is required.

| Field | Value |
| --- | --- |
| `inbox` | One monitored team email address |
| `autoRefunds` | Optional boolean. Omit for automatic refunds. Explicit `true` works too. Set `false` for alerts only. |
| `accountId` | Exact Stripe account ID verified against the secret key |
| `livemode` | Boolean matching the intended environment |
| `maxEurCents` | Optional positive integer, default `1000` (€10 inclusive) |
| `plainCardLiability` | Optional `merchant` for eligible ordinary cards only |
| `linkCardLiability` | Optional `merchant` for eligible card-funded Link payments only, including both forms below |

Confirm with Stripe that the merchant bears fraud liability for **every**
eligible payment in each selected class on this account and mode. Omit the
field if coverage is unknown, may vary by payment or could shift to another
party. Ordinary-card settings alone leave Link on manual review. Disable
automatic refunds before changing accounts or protection arrangements
and reassess both confirmations.

Missing settings, unconfirmed liability for the payment class, extra
fields, a mode or account mismatch and malformed values (including
`"true"`, `"false"` and `null` for the switch) send the warning to review.
A missing or invalid inbox blocks refunds. If the mailer cannot parse the
address, alerts go to support. The webhook rejects missing or invalid
signatures.

Write the verified policy at rollout. If you staged with `autoRefunds`
set to `false`, remove that field to activate. Every settings change
starts a new window for **both** classes. The charge and warning must
both be newer than the change, and the warning must be no more than
180 days old. Previously seen warnings cannot start a refund on replay.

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

- The signed warning and Stripe's current warning must both be actionable
  and identify the same charge and PaymentIntent. A connected account,
  failed lookup or ambiguous source goes to review.
- Only a fully captured EUR payment for a known direct PDF Checkout or a
  tracked current subscription invoice can qualify. Review payments with
  [currency conversion](https://docs.stripe.com/payments/currencies/localize-prices/adaptive-pricing?payment-ui=stripe-hosted),
  partial or split payments, disputes and any ambiguity. Any refund on
  the charge, even a pending one, blocks automatic action.
- Ordinary cards and Link wallets require Visa or Mastercard credit or
  debit, a matching network, explicit non-use of network tokens and null
  [3D Secure](https://docs.stripe.com/payments/3d-secure/authentication-flow#disputed-payments)
  details. Ordinary cards must also have a null wallet.
- Test ordinary cards and both Link forms with the switch omitted, then
  with `true` and `false`. Redeliver a synthetic warning. Check one initial
  alert, no buyer mail and at most one full refund. An earlier review
  must stay review-only. Check both sides of the limit, a pending
  refund, a dispute, a delayed failure and a newer renewal.

## Recovery and rollback

**Set `autoRefunds` to boolean `false` to stop new attempts. Deleting the
field restores automatic refunds.** A change before the final settings
check stops the attempt. It cannot recall a submitted refund. Keep the
inbox, refund events, entitlement logic and mail worker until outstanding
cases are reconciled. To stop new alerts, remove only the warning event
from the endpoint. Keep existing claims and refund flags.

Each warning has a hashed deduplication marker. All warnings for the same
PaymentIntent share one claim and [Stripe idempotency key](https://docs.stripe.com/api/idempotent_requests).
A prior claim sends the warning to review. After winning a claim, the
handler rechecks Stripe and configuration before issuing one full refund.
No retry can turn an earlier notification into an automatic refund.

Monitor webhook errors, private mail failures and `warningRefunds`.
Check stalled `processing`, `check` or `pending` records in
Stripe. Redelivery of the original warning can read back a matching refund
without creating one. Never clear a claim to retry, including after a
timeout. Reconcile only exact matches. Investigate any unresolved case
privately. The team gets separate outcome updates, including a
[late failure](https://docs.stripe.com/refunds#failed-refunds).

Only a confirmed full warning refund blocks a fresh PDF checkout
verification. It also closes the matching subscription period, as
[any other full refund](firebase-and-payments.md#refunds) does. A late failure
restores that period without touching newer purchases. Billing portal
access remains available. This backend does not invalidate cached browser
sessions, downloaded PDFs or offline copies. Warning markers and terminal
claims carry a 180-day expiry, private mail a one-day expiry. Unresolved
claims stay for investigation.

## Offline verification

Use Node 22 with a dedicated loopback Firestore emulator and Java installed.
Run from the repository root. Do not start a Functions emulator, mail
worker or real Stripe listener. The suite uses Stripe SDK signatures,
mock payment responses, the local Firestore queue and a stub mail transport.

```sh
npm --prefix functions ci
npm --prefix functions run build
npx firebase-tools emulators:exec --project demo-refunds --only firestore \
  'npm --prefix functions test'
```

Check that the emulator tests ran. They skip unless
`FIRESTORE_EMULATOR_HOST` points to `127.0.0.1` with a port.
