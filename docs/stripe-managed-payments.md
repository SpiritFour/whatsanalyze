# Stripe Managed Payments

New web checkouts can go through
[Stripe Managed Payments](https://docs.stripe.com/payments/managed-payments)
instead of direct Stripe sales. Stripe then sells "through Link" as merchant
of record. It calculates, collects and remits sales tax and VAT, handles
fraud and disputes, and sends the customer the receipts and invoices.

A switch turns it on. It is off by default. The business context, the go-live
checklist and the date live in the private `whatsanalyze-internal` repo.

## What changed in the code

- `functions/src/stripe/checkoutParams.ts` builds the Checkout Session for
  both models. With Managed Payments on, it adds
  `managed_payments: { enabled: true }`. Every session and subscription gets
  a `metadata.sales_model` tag, `managed_payments` or `direct`.
- `createCheckoutSession` uses it for everything the site sells: Pro and
  Ultra by the month with their first-month coupons, both for a year, the
  upgrade from Pro to Ultra, and the one-time PDF. It is the only place that
  starts a sale. Prices, coupons, URLs and the GA metadata stay as before.
- `stripeWebhook`:
  - Fulfilment is unchanged. Subscriptions unlock on
    `invoice.payment_succeeded` (`subscription_create` /
    `subscription_cycle`). One-time PDF purchases unlock in the browser,
    after `getCheckoutSession` reports `payment_status: "paid"`.
  - One-time purchases are also reported to GA4 on
    `checkout.session.async_payment_succeeded`. Managed Payments offers more
    local payment methods, and some of them settle after the redirect.
  - GA4 revenue leaves out any tax inside the charge
    (`total_details.amount_tax`, `total_taxes`). Without a tax line the
    numbers are as before.
  - A yearly plan still gets its schedule (`yearThenMonthly.ts`): one year,
    then the monthly price. Stripe keeps the subscription in Managed
    Payments.
  - A full refund ends the access and the renewal, whoever made it: us, or
    Link's support.
  - [Early fraud warnings](stripe-early-fraud-warnings.md) never refund a
    Managed Payments sale automatically. They go to review, because Stripe
    handles fraud there.
- Tests: `functions/test/checkout.test.mjs`,
  `functions/test/managedPaymentsScript.test.mjs`, and the Managed Payments
  cases in `functions/test/fraud-warnings.test.mjs`.

The Stripe API version (`2026-08-26.dahlia`) is newer than the
`2025-03-31.basil` Managed Payments needs. No preview header is required.

Managed Payments rejects some Checkout parameters (`automatic_tax`,
`tax_id_collection`, `payment_method_types`, `invoice_creation`, shipping
and others, see
[update-checkout](https://docs.stripe.com/payments/managed-payments/update-checkout)).
The builder sets none of them, and a test guards that.

## The switch

`STRIPE_MANAGED_PAYMENTS` is a functions param, set per project in
`functions/.env.<project>`:

| Value | Effect |
| --- | --- |
| `off` (default) | direct sales, as before |
| `on` or `true` | every new checkout goes through Managed Payments |
| an ISO 8601 timestamp with seconds and a time zone, e.g. `2027-01-01T00:00:00+01:00` | direct until that instant, Managed Payments after |

A typo or any other value means `off`. To roll back, set `off` and redeploy
the functions.

Keep the line in both files, also for `off`: the deploy runs without prompts
and fails when a param has no value there.

The switch affects only new checkouts. Stripe can't move an existing
subscription into Managed Payments
([update-checkout](https://docs.stripe.com/payments/managed-payments/update-checkout)),
so a subscription keeps the model it was sold under.

## What Stripe needs before the switch is turned on

- Managed Payments activated on the account, and its terms accepted.
- An [eligible tax code](https://docs.stripe.com/payments/managed-payments/eligibility)
  on every product sold, e.g. `txcd_10103000` (SaaS, personal use).
- `tax_behavior: inclusive` on every price, so the advertised prices stay
  final. A price without one follows the account's default (Settings → Tax),
  which can put tax on top. Each entry in a price's `currency_options` has
  its own `tax_behavior` and needs the same setting.
- `checkout.session.async_payment_succeeded` on the webhook endpoint, next
  to the events it already gets.
- An amount-off coupon needs the same currencies as the price in its
  `currency_options`. Otherwise Checkout falls back to the price's default
  currency.

The live key that `stripe login` creates is read-only for products and
prices, so set these in the Dashboard.

## What changes for customers and webhooks

From Stripe's docs
([how-it-works](https://docs.stripe.com/payments/managed-payments/how-it-works)):

- **Receipts and invoices** come from Link ("Sold through Link"), not from
  the account's own receipt settings.
- **Statement descriptor:** `LINK.COM* <descriptor>`.
- **Refunds:** still possible in the Dashboard and the API. Stripe may also
  refund eligible customer requests on its own. Either way a full refund
  [ends the access it paid for and the renewal](firebase-and-payments.md#refunds).
- **Disputes:** Stripe answers them.
- **Subscriptions:** customers can manage them at link.com. The Customer
  Portal (`createCustomerPortal`) keeps working.
- **Adaptive Pricing** is always on: customers outside the price's
  currencies see a converted price.

The webhook events stay the same: `checkout.session.*` and
`invoice.payment_succeeded`. A customer who asks Link to delete their data
loses the subscription at Stripe; the `subscriptions` document in Firestore
stays until someone deletes it.

## Checking in test mode

`functions/scripts/check-managed-payments.sh` uses the Stripe CLI's test
login or a test key from `STRIPE_API_KEY`. It reads the dev project's price
and coupon ids from `functions/.env.whatsanalyze-wrapped` and checks that
they are in test mode, active and, for coupons, limited to the first
invoice. It warns about a price that isn't tax-inclusive. Then it creates the
six Checkout Sessions that `createCheckoutSession` would create with the
switch on, and prints what each would charge, or Stripe's error.

```bash
functions/scripts/check-managed-payments.sh
```

For another test account, pass its ids under the names in the `.env` file,
e.g. `PRO_PRICE_ID=price_… functions/scripts/check-managed-payments.sh`.

Results on 29.12.2026, test mode, with copies of today's products:

- Stripe accepted all six sessions, each at the price the site shows.
- **Yearly plan:** paid with a test card, then given the schedule. After the
  year (test clock), Stripe billed the monthly price as a
  `subscription_cycle`, tax included, issued by Link, still in Managed
  Payments. Releasing the schedule and cancelling at period end works.
- **Upgrade:** a customer with a direct Pro subscription bought Ultra
  through Managed Payments. The old subscription could still be ended with
  its paid month.
- **Refund** through the API, opening the **Customer Portal** and redeeming a
  coupon offer in its cancel flow work.
- **Customers outside the euro** see the price converted by Adaptive
  Pricing, with the euro price one tap away. A price with its own USD entry
  set to `exclusive` got tax on top.

Results on 08.12.2026, test mode:

- Stripe accepted every Managed Payments session, **including `discounts`**
  (the intro coupon), in EUR, GBP, USD and CHF, and the one-time PDF
  session.
- A paid test subscription with an inclusive price:
  - The customer paid exactly the advertised intro price, with the VAT
    inside it (`total_taxes`: `inclusive`, `standard_rated`).
  - The invoice was issued by Stripe (`issuer.type: stripe`,
    `account_name: "Link"`).
  - It carried every field `stripeWebhook` reads: `billing_reason:
    subscription_create`, `parent.subscription_details` with the
    `sales_model` metadata, the customer's email, and the line's
    `unit_amount_decimal`.
- Not checked end to end: the webhook writing Firestore and sending the
  confirmation mail with the switch on in a deployed project.
