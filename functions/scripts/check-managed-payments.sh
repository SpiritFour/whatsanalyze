#!/bin/bash
# Test-mode checks for Stripe Managed Payments (docs/stripe-managed-payments.md).
#
# Uses the Stripe CLI's own login (`stripe login`), always in test mode, and
# never prints a key. It reads the Pro and PDF test prices and their products,
# finds the intro coupon, and creates the Checkout Sessions createCheckoutSession
# would create with STRIPE_MANAGED_PAYMENTS=on, then reads them back. It creates
# test-mode Checkout Sessions only, which expire unpaid after 24 hours.
#
#   functions/scripts/check-managed-payments.sh [intro coupon id]
#
# Defaults are the test-mode prices in nuxt.config.js. Override with
# PRO_PRICE / PDF_PRICE.

set -uo pipefail

PRO_PRICE="${PRO_PRICE:-price_1UGehh74KJ57kF2woEzDq1UR}"
PDF_PRICE="${PDF_PRICE:-price_1UEjOz74KJ57kF2wXRhOyf05}"
API_VERSION="2026-08-26.dahlia"
ORIGIN="http://localhost:3000"
COUPON="${1:-}"

stripe_test() {
  # --live is never passed: the CLI defaults to test mode.
  stripe "$@" --stripe-version "$API_VERSION" 2>&1 |
    sed -E 's/(sk|rk|pk)_(test|live)_[A-Za-z0-9]+/\1_\2_REDACTED/g'
}

field() { python3 -c "import json,sys
raw=sys.stdin.read()
try: d=json.loads(raw)
except Exception: print('  stripe said: ' + raw.strip().splitlines()[0] if raw.strip() else '  no output'); sys.exit()
for k in sys.argv[1:]:
    v=d
    for p in k.split('.'):
        v = v.get(p) if isinstance(v, dict) else None
    print(f'  {k}: {json.dumps(v)}')" "$@"; }

echo "== Prices (test mode)"
for price in "$PRO_PRICE" "$PDF_PRICE"; do
  echo "$price"
  json=$(stripe_test prices retrieve "$price" --expand product)
  echo "$json" | field livemode currency unit_amount tax_behavior \
    recurring.interval product.id product.tax_code currency_options
done

if [ -z "$COUPON" ]; then
  echo "== Looking for the intro coupon (amount_off 500 EUR, once)"
  COUPON=$(stripe_test coupons list --limit 100 | python3 -c "import json,sys
try: d=json.load(sys.stdin)
except Exception: d={}
c=[x for x in d.get('data',[]) if x.get('amount_off')==500 and x.get('currency')=='eur' and x.get('valid')]
print(c[0]['id'] if c else '')")
fi
echo "intro coupon: ${COUPON:-none found}"

create_session() {
  local label="$1"; shift
  echo "== $label"
  json=$(stripe_test checkout sessions create \
    -d "line_items[0][quantity]=1" \
    -d "success_url=$ORIGIN/?session_id={CHECKOUT_SESSION_ID}" \
    -d "cancel_url=$ORIGIN/subscribe" \
    -d "managed_payments[enabled]=true" \
    -d "metadata[sales_model]=managed_payments" \
    "$@")
  echo "$json" | field id livemode mode currency amount_subtotal amount_total \
    total_details.amount_discount total_details.amount_tax \
    managed_payments.enabled adaptive_pricing.enabled url error.message error.param
}

create_session "Subscription with intro coupon (the go-live case)" \
  -d mode=subscription -d "line_items[0][price]=$PRO_PRICE" \
  ${COUPON:+-d "discounts[0][coupon]=$COUPON"} \
  -d "subscription_data[metadata][sales_model]=managed_payments"

create_session "Subscription without coupon" \
  -d mode=subscription -d "line_items[0][price]=$PRO_PRICE" \
  -d "subscription_data[metadata][sales_model]=managed_payments"

create_session "One-time PDF" \
  -d mode=payment -d "line_items[0][price]=$PDF_PRICE"

echo
echo "Open a session url and pay with Stripe's test card 4242 4242 4242 4242 to"
echo "see the Link-branded checkout, the tax line and the receipt."
