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
- `createCheckoutSession` uses it. Prices, the intro coupon, URLs and the GA
  metadata stay as before.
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
- Tests: `functions/test/checkout.test.mjs`.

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
| `off` (default, also when unset) | direct sales, as before |
| `on` or `true` | every new checkout goes through Managed Payments |
| an ISO 8601 timestamp with seconds and a time zone, e.g. `2027-01-01T00:00:00+01:00` | direct until that instant, Managed Payments after |

A typo or any other value means `off`. To roll back, set `off` and redeploy
the functions.

The switch affects only new checkouts. Stripe can't move an existing
subscription into Managed Payments
([update-checkout](https://docs.stripe.com/payments/managed-payments/update-checkout)),
so a subscription keeps the model it was sold under.

## What Stripe needs before the switch is turned on

- Managed Payments activated on the account, and its terms accepted.
- An [eligible tax code](https://docs.stripe.com/payments/managed-payments/eligibility)
  on every product sold, e.g. `txcd_10103000` (SaaS, personal use).
- A tax behaviour on every price. Without one, Stripe adds tax on top of
  the price. To keep the advertised prices final, set the prices to
  inclusive.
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
  refund eligible customer requests on its own.
- **Disputes:** Stripe answers them.
- **Subscriptions:** customers can manage them at link.com. The Customer
  Portal (`createCustomerPortal`) keeps working.
- **Adaptive Pricing** is always on: customers outside the price's
  currencies see a converted price.

The webhook events stay the same: `checkout.session.*` and
`invoice.payment_succeeded`.

## Checking in test mode

`functions/scripts/check-managed-payments.sh` uses the Stripe CLI's test
login or a test key from `STRIPE_API_KEY`. It checks that both prices are
in test mode before creating sessions. If it cannot find a valid intro
coupon with duration `once`, pass the test coupon ID explicitly. It creates the
Checkout Sessions that `createCheckoutSession` would create with the switch
on. It prints what each would charge, or Stripe's error.

```bash
functions/scripts/check-managed-payments.sh [intro coupon id]
```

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
