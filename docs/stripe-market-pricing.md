# Market pricing under Managed Payments

Proposal, as of 08.12.2026, for the prices WhatsAnalyze charges in each market
once Stripe Managed Payments is on (see `docs/stripe-managed-payments.md`).
Prices live in Stripe, not in code, so nothing here changes until the Stripe
steps at the end are run. This is not tax advice. Rates come from public
tables, and Stripe calculates the actual tax at checkout.

## What changes

Today the GbR (as a Kleinunternehmer) charges no VAT. A €9.99 month leaves
**€9.59** after card fees.

Under Managed Payments, Stripe is the seller and collects VAT/GST in every
country it covers. Unlike a Kleinunternehmer, it has no small-business
exemption. With tax-inclusive prices (required, see step 4 in the
Managed Payments doc), the same €9.99 leaves about **€7.65** in Germany and
**€7.12** in Hungary. About 19–27 % of that drop is VAT, 3.5 % is the Managed
Payments fee and the rest is card fees.

| EUR price (incl. VAT) | Net DE (19 %) | Net IT (22 %) | Net HU (27 %) |
| --- | --- | --- | --- |
| €9.99 (today) | €7.65 | €7.44 | €7.12 |
| €10.99 | €8.44 | €8.21 | €7.85 |
| €11.99 | €9.23 | €8.98 | €8.59 |
| €12.49 | €9.62 | €9.36 | €8.96 |

Assumptions: EEA standard card 1.5 % + €0.25 and Managed Payments 3.5 % of
the charge ([stripe.com/de/pricing](https://stripe.com/de/pricing)). Premium
cards (2.8 %) cost about €0.13 more per €9.99 charge.

Holding today's net in Germany takes about €12.49.

## Which countries Stripe covers

From [tax-compliance](https://docs.stripe.com/payments/managed-payments/tax-compliance):

- **Covered** (Stripe owes the tax):
  - all 27 EU states, UK, CH, NO, IS, LI
  - US, CA, MX
  - IN, ID, IL, TR, ZA, AU, NZ, SG, JP, KR, HK, MY, PH, TH, VN, SA, plus others
  - Within a covered country, Stripe may treat a sale as `not_subject_to_tax`
    below local thresholds. It still handles compliance for those sales.
- **Not covered, and among WhatsAnalyze's traffic:**
  - **Brazil, Colombia, Chile, Argentina, Peru, Ecuador, Venezuela, Pakistan.**
  - Stripe: "you're responsible for handling all compliance requirements for
    indirect taxes" there. The invoice carries the GbR's name, while Stripe
    still handles payment, fraud and disputes.
  - Brazil is the open risk Adrian already raised. Since 2026, the CBS/IBS
    reform has pulled non-resident digital suppliers into registration
    ([vatcalc](https://www.vatcalc.com/brazil/brazil-vat-non-resident-digital-services-providers-marketplaces-2026/),
    [Fonoa](https://www.fonoa.com/resources/blog/brazil-cbs-ibs-regulations-digital-platforms)).
    The sources disagree on dates.
  - Brazil, Venezuela, Colombia, Peru and Argentina together account for
    about 18 % of sessions (GA4 snapshot 2026-12-01). Revenue by country has
    not been pulled.
  - Decided 08.12.2026: keep selling there and check revenue per country
    each quarter. The trigger and the reasons are in
    `docs/stripe-managed-payments.md`, "Tax decisions without an advisor".

## Rates used

Standard VAT/GST on B2C electronically supplied services, December 2026:

| Market | Rate | Note |
| --- | --- | --- |
| Germany | 19 % | |
| Italy | 22 % | |
| Spain, Netherlands, Belgium | 21 % | |
| France, Austria | 20 % | |
| Hungary | 27 % | the EU's highest |
| Finland | 25.5 % | since Sept 2024 |
| Estonia | 24 % | since 1 July 2025 |
| Romania | 21 % | since 1 Aug 2025 |
| Slovakia | 23 % | since 1 Jan 2025 |
| Luxembourg | 17 % | the EU's lowest |
| UK | 20 % | no threshold for non-UK sellers |
| Switzerland | 8.1 % | |
| India | 18 % | GST on online services |
| Mexico | 16 % | |
| Israel | 18 % | since 2025 |
| Türkiye | 20 % | |
| South Africa | 15 % | |
| US | 0–~10 % | sales tax by state; many states don't tax SaaS |

Sources: [Tax Foundation](https://taxfoundation.org/data/all/global/value-added-tax-vat/),
[PwC quick charts](https://taxsummaries.pwc.com/quick-charts/value-added-tax-vat-rates),
[EY on Romania](https://taxnews.ey.com/news/2025-1622-romanian-tax-changes-introduced-by-new-fiscal-and-budgetary-measures),
[vatupdate on Estonia/Slovakia](https://www.vatupdate.com/2024/12/02/changes-in-standard-vat-rates-in-estonia-indonesia-and-slovakia-per-jan-1-2025-switzerland-may-increase-in-2026/),
[Avalara on e-services](https://www.avalara.com/us/en/vatlive/global-vat-gst-on-e-services.html).

No standard-rate change on 01.01.2027 was found for these markets.

## How Stripe shows prices abroad

- **Adaptive Pricing** is always on under Managed Payments. A customer
  outside the price's currencies sees the EUR price converted to their
  currency. *They* pay a 2–4 % conversion fee, and the GbR pays nothing
  extra.
- **Manual local prices** (`currency_options` on the price) override that
  for the currencies set. They give round local prices with their own
  `tax_behavior`, but the GbR pays a 2 % conversion fee on settlement into
  EUR.
- An `amount_off` coupon needs the same currencies in its
  `currency_options`. Otherwise Checkout falls back to EUR for that customer.

## Proposal

Keep the EUR prices. Add local prices only where a round, familiar price
matters and the volume is real. Let Adaptive Pricing handle everything else.

| Currency | Pro month | Intro month | PDF | Tax | Net per month |
| --- | --- | --- | --- | --- | --- |
| EUR (EU and others) | €9.99 | €4.99 | €7.99 | inclusive | €7.12–7.65 |
| GBP (UK) | £8.99 | £4.49 | £6.99 | inclusive | ≈ €7.62 |
| CHF (Switzerland) | CHF 9.90 | CHF 4.90 | CHF 7.90 | inclusive | ≈ €8.68 |
| USD (US, and other USD countries) | $9.99 | $4.99 | $7.99 | **exclusive**, sales tax added at checkout as US buyers expect | ≈ €7.69 |
| everything else | Adaptive Pricing from EUR | | | inclusive | like EUR, less any local VAT difference |

Net figures assume rates of about €1 = £0.86 = CHF 0.93 = $1.15, include
the 2 % conversion fee on manual prices, and use international card fees
(3.15 % + €0.25) for CH and US.

Why:

- **EUR unchanged.** The founders decided in November to keep €9.99 with a
  €4.99 intro. Changing the price on the same day as the merchant of record
  would also blur which change moved conversion. If the ~20 % lower net
  matters, €11.99 gets back to about €9.20 in Germany. Test that on its own
  after the switch.
- **GBP £8.99** is the UK's usual price point and close to €9.99 converted.
  The UK always owes VAT, so the inclusive price must cover it.
- **USD $9.99 exclusive** follows how US prices are shown, and adds the tax
  only in states that tax SaaS. It is about 13 % under the EUR price. $11.99
  would match it, but is a less common price point.
- **INR and MXN**, the large traffic markets (India 9.5k sessions, Mexico
  2.9k), get no manual price for now. A purchasing-power price (e.g.
  ₹499/month ≈ €5) is a separate experiment, not a tax question.

## Stripe steps (Adrian, test mode first)

In live mode these commands need a key with write access to products,
prices and coupons. The key from `stripe login` is read-only there. For the
live account, make the same settings in the Dashboard instead: the price →
"Add currency", and the coupon's currency amounts. If the Dashboard won't
let you change an existing coupon's currencies, create a new coupon with
them and update `INTRO_COUPON_ID`.

Do these together with the steps in `docs/stripe-managed-payments.md`. The
price ids are in `nuxt.config.js`: test is `local`, live is the other one.

```bash
# Pro (monthly)
stripe prices update <PRO_PRICE_ID> \
  -d tax_behavior=inclusive \
  -d "currency_options[gbp][unit_amount]=899" -d "currency_options[gbp][tax_behavior]=inclusive" \
  -d "currency_options[chf][unit_amount]=990" -d "currency_options[chf][tax_behavior]=inclusive" \
  -d "currency_options[usd][unit_amount]=999" -d "currency_options[usd][tax_behavior]=exclusive"

# Full PDF (one-time)
stripe prices update <ONE_TIME_PRICE_ID> \
  -d tax_behavior=inclusive \
  -d "currency_options[gbp][unit_amount]=699" -d "currency_options[gbp][tax_behavior]=inclusive" \
  -d "currency_options[chf][unit_amount]=790" -d "currency_options[chf][tax_behavior]=inclusive" \
  -d "currency_options[usd][unit_amount]=799" -d "currency_options[usd][tax_behavior]=exclusive"

# Intro coupon: €5 off becomes £4.50 / CHF 5.00 / $5.00 off
stripe coupons update <INTRO_COUPON_ID> \
  -d "currency_options[gbp][amount_off]=450" \
  -d "currency_options[chf][amount_off]=500" \
  -d "currency_options[usd][amount_off]=500"
```

- `tax_behavior` can be set only on a price that has none yet. If Stripe
  refuses, create a new price with these values and update the ids, as
  `functions/src/stripe/common.ts` describes.
- The site keeps quoting EUR (`utils/pricing.ts`). Checkout shows the local
  price. If UK and US visitors should see £/$ on the site too, that needs
  separate frontend work with geo-detection.
- After the changes, run `functions/scripts/check-managed-payments.sh` (test
  mode) and check that the session amounts match the table.
