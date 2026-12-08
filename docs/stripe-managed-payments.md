# Stripe Managed Payments

From the WhatsAnalyze GbR's start on 01.01.2027, new web purchases are meant
to go through [Stripe Managed Payments](https://docs.stripe.com/payments/managed-payments).
There, Stripe sells "through Link" as merchant of record. Stripe calculates,
collects and remits sales tax and VAT in 80+ countries and sends the customer
the receipts and invoices. The GbR's own sales tax exposure abroad (EU OSS
above €10,000, the UK, US states, Brazil) then falls away for new sales.

This is not tax advice. The German treatment of the GbR's supply to Stripe
(see "For the tax advisor") is for the tax advisor to confirm.

## What changed in the code

- `functions/src/stripe/checkoutParams.ts` (new): builds the Checkout Session
  for both models and reads the switch. With Managed Payments on, it adds
  `managed_payments: { enabled: true }`. Every session and subscription is
  tagged with `metadata.sales_model` = `managed_payments` or `direct`.
- `createCheckoutSession` uses it. Prices, the intro coupon, URLs and GA
  metadata stay as before.
- `stripeWebhook`:
  - Fulfilment is unchanged. Subscriptions still unlock on
    `invoice.payment_succeeded` (`subscription_create` / `subscription_cycle`).
    One-time PDF purchases still unlock in the browser, after
    `getCheckoutSession` reports `payment_status: "paid"`.
  - One-time purchases are now also reported to GA4 on
    `checkout.session.async_payment_succeeded`. Managed Payments offers more
    local payment methods, and some of them settle after the redirect.
  - GA4 revenue is net of the tax in the charge (`total_details.amount_tax`,
    `total_taxes`). Under direct sales there is no tax line, so the numbers
    are unchanged.
- Tests: `functions/test/checkout.test.mjs`.

The Stripe API version (`2026-08-26.dahlia`) is already newer than the
`2025-03-31.basil` Managed Payments needs. No preview header is required.

No Kleinunternehmer / § 19 UStG text is added anywhere. Under Managed
Payments, Stripe/Link is the seller on the receipt, and the text must not go
there. It belongs only in the fallback below.

## The switch

`STRIPE_MANAGED_PAYMENTS`, a functions param, set per project in
`functions/.env.whatsanalyze-80665` (prod) and `functions/.env.whatsanalyze-wrapped`
(dev):

| Value | Effect |
| --- | --- |
| `off` (default, also when unset) | direct sales, as today |
| `on` | every new checkout goes through Managed Payments |
| `2027-01-01T00:00:00+01:00` | direct until that instant, Managed Payments after |

Use the timestamp for go-live. Deploy the functions with it in December, and
the switch happens at midnight on its own. A typo or any other value means
`off`.

To roll back, set `off` and run `pnpm deploy-functions:prod`. This affects only
new checkouts. A subscription stays in the model it was sold under.

## What the switch does not move

**Existing subscriptions.** Stripe: "You can only enable Managed Payments for
new subscriptions purchased through a Managed Payments Checkout Session.
Existing subscriptions aren't eligible."
([update-checkout](https://docs.stripe.com/payments/managed-payments/update-checkout)).
Subscribers from before the switch keep renewing as direct sales by the account
holder. From 01.01.2027 that is the GbR, so those renewals still count toward
the Kleinunternehmer limit and the foreign VAT thresholds. The terms mention
transferring existing subscriptions, but the docs give no way to do it. If
that volume matters, ask Stripe support. Otherwise let them run out.

**Countries Stripe doesn't cover for tax.** These include Brazil, Colombia,
Chile, Argentina, Peru, Ecuador, Venezuela and Pakistan. Stripe still acts as
merchant of record there, but the tax stays with the GbR. See
`docs/stripe-market-pricing.md`.

**The iOS app.** It sells through the App Store and is out of scope.

## Manual steps in the Stripe Dashboard (Adrian)

Do these in **test mode first**, then in live mode, before 01.01.2027.

1. **Business details → GbR.** Found on 08.12.2026:
   - The live account (`acct_1SWEboL4rDqbYflo`) is registered as Paul
     Kehnel's sole proprietorship ("Einzelunternehmen / Natürliche Person").
   - Tax details → Type of business offers no GbR, only Einzelunternehmen,
     Kapitalgesellschaft or Verein / Genossenschaft.
   - So the change has to go through **Stripe support**. A support request
     to move the account to WhatsAnalyze GbR and to ask about the Managed
     Payments timing was drafted on 08.12.2026, for Adrian to send.
   - **Don't activate Managed Payments before Stripe has answered.**
     Otherwise its terms would be accepted by Paul as a sole proprietor.

   Once Stripe allows the change, set: Settings → Business → Account details / Public
   details:
   - Legal entity: partnership (GbR)
   - Name: WhatsAnalyze GbR
   - Address: c/o Spirit Four, Bavariafilmplatz 7, Gebäude 49, 82031 Grünwald
   - Tax number: to follow, after the ELSTER registration
   - Statement descriptor: under Managed Payments it shows as
     `LINK.COM* <descriptor>`, so keep it short, e.g. `WHATSANALYZE`.
   - Stripe will likely re-verify the representative and the owners. All
     four partners hold 25 %, and each may have to be listed.
2. **Activate Managed Payments**: Settings → Managed Payments (or the
   [product page](https://stripe.com/managed-payments)). Stripe reviews
   eligibility "by business type and region". Read and accept the
   Managed Payments terms ([SSA service terms, section "Stripe Managed
   Payments"](https://stripe.com/legal/ssa-service-terms)). Pay attention to
   the self-billing clause (4.5) and its opt-out. See "For the tax advisor".
3. **Product tax codes.** Every product sold needs an eligible tax code:
   - Pro subscription: `txcd_10103000` (SaaS, personal use)
   - Full PDF (one-time): `txcd_10103000` too, or ask the advisor whether
     `txcd_10103100` (SaaS, electronic download, personal use) fits better
   Products → each product → Tax code. These are the products behind the
   prices in `nuxt.config.js` and `PRO_PRICE_ID` / `ONE_TIME_PRICE_ID`, live
   and test.

   Live state on 08.12.2026:
   - Pro (`prod_TdgK8EkmF1Gk1o`) has `txcd_10000000`, which is eligible.
   - PDF (`prod_VFDrez9gFYUrvf`) has `txcd_10506002`, which is not on the
     list Stripe shows.
   - Both prices have no tax behaviour yet.

   Neither setting changes today's direct sales, because Stripe Tax is off.
   Make the changes **in the Dashboard (live mode)**:
   - Both products: Edit product → Tax code → "Software as a service (SaaS)
     – personal use" (`txcd_10103000`).
   - Both prices: Include tax in price → Yes. If the price form doesn't offer
     it, use Settings → Tax → Default tax behavior → Inclusive.

   The live key that `stripe login` creates is read-only for products and
   prices. CLI writes fail with `more_permissions_required` (tried on
   08.12.2026). Don't widen that key's permissions for this.

   Do **not** add the GBP/CHF/USD `currency_options` before go-live: they
   would change what UK, Swiss and US customers pay under direct sales
   straight away. Add them on 31.12, see `docs/stripe-market-pricing.md`.
4. **Price tax behaviour → inclusive.** Stripe adds tax on top of a price
   with no tax behaviour ("default is exclusive"). The site advertises
   €4.99 / €9.99 and the PDF price as final prices. On each price, set
   *Include tax in price* (`tax_behavior: inclusive`). This is a one-time
   setting on a price that has none, so no new price ids are needed. If a
   price already has `exclusive`, create a new inclusive price and update
   the ids in `nuxt.config.js`, `PRO_PRICE_ID` / `ONE_TIME_PRICE_ID` and
   `utils/pricing.ts`, as `common.ts` describes. Without this step, an EU
   customer pays 19–27 % more than the site shows.
5. **Managed Payments settings.** Refunds: Stripe approves eligible
   customer refund requests automatically, and you can change that.
   Disputes: Stripe responds for you. Klarna/Afterpay are off by default.
6. **Invoice settings** (for countries Stripe does not cover for tax, where
   the invoice shows your company): GbR name and address. Do not put the § 19
   text in the default footer while Managed Payments is on, because it would
   appear on Link-issued documents too. Ask the advisor first.
7. **Test in test mode** (dev project, `STRIPE_MANAGED_PAYMENTS=on` in
   `functions/.env.whatsanalyze-wrapped`, `pnpm deploy-functions:dev`):
   - **Subscription with the intro coupon:** checked on 08.12.2026, see
     "Test-mode results" below. Stripe accepts it.
   - The one-time PDF: pay, come back, and the download starts.
   - The webhook writes `subscriptions/<customer>`, the confirmation mail
     arrives, and "Manage Subscription" opens the Customer Portal.
   - The receipt comes from Link and says "Sold through Link".
   - The test prices (`price_…74KJ57kF2w…`) belong to a different Stripe
     account than the live ones (`price_…L4rDqbYflo…`). Activate Managed
     Payments in that test account too.
   - Without deploying anything, `functions/scripts/check-managed-payments.sh`
     creates the same sessions in test mode through the Stripe CLI (`stripe
     login` first). It prints whether Stripe accepts the coupon and what each
     session would charge, including tax.
8. **Go-live.** Set `STRIPE_MANAGED_PAYMENTS` in
   `functions/.env.whatsanalyze-80665` and run `pnpm deploy-functions:prod`
   in December. Which date:
   - `2027-01-01T00:00:00+01:00` only if Stripe has confirmed in writing
     that the account belongs to WhatsAnalyze GbR from then on **and** that
     Managed Payments is active for the GbR at that time.
   - Otherwise, the date Stripe confirms, or `off` until then. Until the
     switch, sales stay direct, under the fallback below.
   - A follow-up email asking Stripe to confirm the date was drafted on
     08.12.2026 for Adrian to send.

Also check the legal pages (Impressum/AGB/Widerruf). For new purchases they
should say the contract of sale is with Link/Stripe as merchant of record.
This code change does not touch those texts.

## Test-mode results (08.12.2026)

These ran in the **test mode of the live account** (`acct_…L4rDqbYflo`,
where the Stripe CLI is logged in), using
`functions/scripts/check-managed-payments.sh`. Test copies of the products
were created there for the run, all marked "MP check (test)": product
`prod_VljIYW8PRKXcqJ`, tax code `txcd_10103000`, prices
`price_1UkBqGL4rDqbYfloR6xkbyfZ` (Pro €9.99/month) and
`price_1UkBqHL4rDqbYfloCv0JXXWW` (PDF €7.99), both tax-inclusive with the
GBP/CHF/USD options from `docs/stripe-market-pricing.md`, and coupon
`nObB1W6z` (€5 off once, with £4.50/CHF 5/$5 options). Archive them when
you're done. They are test-mode only.

| Session (`managed_payments.enabled: true`) | Currency | Subtotal | Discount | Total |
| --- | --- | --- | --- | --- |
| Pro with intro coupon | EUR | 9.99 | 5.00 | **4.99** |
| Pro without coupon | EUR | 9.99 | 0 | 9.99 |
| One-time PDF | EUR | 7.99 | 0 | 7.99 |
| Pro with intro coupon | GBP | 8.99 | 4.50 | 4.49 |
| Pro with intro coupon | USD | 9.99 | 5.00 | 4.99 + sales tax |
| Pro with intro coupon | CHF | 9.90 | 5.00 | 4.90 |

- Stripe accepted every session, including `discounts` under Managed
  Payments, so the €4.99 intro month works.
- Managed Payments needed no separate activation in test mode. Live mode
  still does.
- Adaptive Pricing was on, as documented.
- `amount_tax` is 0 until the customer enters an address at checkout.

**Paid test (08.12.2026).** The intro checkout was paid with Stripe's test
card and a German billing address:

- Checkout showed "€4.99, then €9.99 per month", Link branding, and "Sold
  through Link". The consent text reads "authorize Link to charge you …
  This subscription is provided by whatsanalyze". The shop name is still
  the account's public name until the GbR details are set.
- **VAT:** €0.80 of the €4.99 (`total_taxes`: 80, `inclusive`,
  `standard_rated`), which is 19 % included. The customer paid exactly
  €4.99.
- **Invoice:** issued by Stripe (`issuer.type: stripe`) under the name
  `account_name: "Link"`. It has `billing_reason: subscription_create`,
  `parent.subscription_details` with the subscription and the
  `sales_model` metadata, the customer's email, and line
  `unit_amount_decimal` 999. Those are all the fields `stripeWebhook` reads,
  so unlocking Pro, the confirmation mail (€4.99 today, €9.99 on renewal)
  and GA4 revenue (€4.19 net of VAT) take the same path as today.
- **Statement descriptor:** `LINK.COM* WHATSANALYZE`.
- **Balance:** €4.99 charged. The fee (€1.21) is €0.80 withheld VAT plus
  €0.41 card processing (the test card is a US card: 3.15 % + €0.25). Net
  is €3.78. The 3.5 % Managed Payments fee (≈ €0.17) did not appear on
  this test transaction, so expect it in live mode or as a separate charge.
- **Not checked:** the webhook writing Firestore end to end, and the
  receipt email. That needs the dev functions deployed with the switch on
  and a webhook endpoint in this account's test mode.

## Fees

3.5 % per successful transaction, on top of the standard Stripe processing
fees. There are no setup or monthly fees. Disputes cost €20 each.
([stripe.com/managed-payments](https://stripe.com/managed-payments),
[pricing](https://stripe.com/pricing)). In reports, the `fee` column includes
the tax Stripe withheld. The `withheld_tax` and `fee_net_of_withheld_tax`
columns split it out.

## For the tax advisor

Quoted from the Managed Payments terms
([stripe.com/legal/ssa-service-terms](https://stripe.com/legal/ssa-service-terms),
section "Stripe Managed Payments", last modified 28.09.2026):

- Contracting party: "provided by Stripe's Affiliate, Sold through Link, LLC
  ("SMP")". No separate EEA entity is named for Managed Payments. Card
  acquiring in the EEA is done by Stripe Technology Europe, Limited.
- "SMP is the merchant of record for Transactions". "SMP is not the seller of
  record, SMP does not have or receive possession of the Product, and SMP will
  not book the revenue". SMP may be treated as "an electronic interface
  operator, marketplace operator, commissionaire, agent or deemed supplier".
- Self-billing (4.5): "User agrees to a self-billing arrangement for User's
  deemed provision of the Product to SMP … User must not issue its own
  invoices to SMP". "User must provide SMP its Indirect Tax registration
  number (e.g., VAT/GST number)". This can be opted out of in writing.
- Tax inclusive (4.1(d)): "the amounts payable by SMP to the User for the
  Product are inclusive of any Indirect Taxes that apply to the deemed supply".
- 5(a): "Failure to provide SMP a valid VAT or GST identification number may
  result in the assessment and applicability of Taxes".
- Refunds and disputes (3.3, 3.4): Stripe may refund within 60 days. The
  seller is liable for them, debited from the balance.

## Tax decisions without an advisor (08.12.2026)

The founders can't reach the tax advisor for this. These are working
decisions, based on the law as read on 08.12.2026, not a tax advisor's
opinion. Have them checked at the next chance, most usefully together with
the first EÜR.

**1. Managed Payments sales and the Kleinunternehmer limits.**

- For tax purposes, the GbR supplies the product to Sold through Link, LLC,
  which then sells it to the customer. In German law this is the
  "Leistungskommission" for electronic services (§ 3 Abs. 11a UStG).
- The GbR's supply is B2B to a US company, so it takes place at the
  recipient's seat (§ 3a Abs. 2 UStG), which is outside Germany. That makes
  it **not taxable in Germany** (nicht steuerbar).
- The § 19 limits (€25,000 / €100,000) count only the "Gesamtumsatz", the
  sales taxable in Germany (§ 19 Abs. 2 UStG). So Managed Payments sales
  should **not count toward the Kleinunternehmer limit**. That's a reason in
  favour of Managed Payments.
- Book them as revenue at the amount Link pays: the charge less the VAT
  Stripe withheld. Book Stripe's fees as an expense. In the EÜR they are
  non-taxable sales ("nicht steuerbar"). No VAT is due on them.
- Decision: **go ahead.**

**2. Self-billing and the VAT ID.**

- Decision: **accept self-billing** (the default, don't opt out). The GbR
  issues no invoices to Link; Stripe's statements and self-billed documents
  are the bookkeeping records. For a non-taxable supply to a US company
  there is no German invoice duty that self-billing would get in the way of.
  So opting out and writing your own § 19 invoices to Link would only add
  work.
- Decision: **apply for a USt-IdNr** at the Bundeszentralamt für Steuern as
  soon as the tax number arrives from ELSTER (online, free; Kleinunternehmer
  can get one), then enter it in Stripe. The terms warn that a missing
  number "may result in the assessment … of Taxes". The VAT ID doesn't end
  the Kleinunternehmer status.
- Until it arrives, go live without it. Enter the tax number in the business
  details once it exists.

**3. Countries Stripe doesn't cover for tax** (Brazil, Colombia, Chile,
Argentina, Peru, Ecuador, Venezuela, Pakistan).

- Decision: **keep selling there in 2027, and check revenue per country
  each quarter.**
- In Argentina, Ecuador and Colombia, and in Peru for listed providers,
  foreign digital services are largely taxed by the customer's card issuer
  (withholding/percepción). The GbR isn't asked to register there in
  practice.
- **Brazil and Chile** do expect a foreign supplier to register from the
  first sale. At today's volumes (total web revenue about €300/month, most
  of it EU), the tax at stake is a few euros a month.
- Trigger: if Brazil plus Chile pass **€1,000 in a calendar year**, either
  register in Chile (simplified online regime) and stop selling to Brazil,
  or stop selling to both. Revenue per country is in the Stripe Dashboard
  (Payments, filter by country) or in a Stripe report.

**4. Subscribers from before 2027** (their renewals stay direct sales by
the GbR).

- EU customers: the GbR's cross-border EU sales stay below €10,000 a year,
  so the place of supply stays Germany and § 19 applies. No VAT, but their
  invoices need the § 19 note.
  `functions/scripts/legacy-kleinunternehmer-footer.sh` sets the note on
  those customers only, so it never reaches Link-issued invoices.
- Non-EU customers (UK, US, …): no German VAT. In theory, UK VAT is due from
  the first pound. Decision: **let them run out.** Don't migrate them, since
  cancelling paying customers to win them back through Managed Payments
  costs more than the tax at stake. Check the count in the Dashboard
  (Subscriptions, active, created before 01.01.2027). If more than a handful
  of UK subscribers keep renewing for long, move them over with a
  "resubscribe" offer.

## Fallback: direct sales

If Managed Payments is not approved for the GbR, or is rolled back, leave
the switch `off`. Then:

- Turn on Stripe Tax in **monitoring only**: registrations and thresholds,
  no tax calculation (`automatic_tax` stays off, as in the code today).
- Add the Kleinunternehmer note to the invoice footer in the Dashboard
  (Settings → Billing → Invoices → Default footer):
  "Gemäß § 19 UStG wird keine Umsatzsteuer berechnet."
- Watch the €25,000 limit for the founding year and the €10,000 EU threshold
  for cross-border sales.
