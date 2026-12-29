#!/bin/bash
# Test-mode checks for Stripe Managed Payments (docs/stripe-managed-payments.md).
#
# Uses the Stripe CLI's login or STRIPE_API_KEY, always in test mode, and
# never prints a key. It reads every price and coupon createCheckoutSession
# sells with, then creates the Checkout Sessions it would create with
# STRIPE_MANAGED_PAYMENTS=on and reads them back. It creates test-mode
# Checkout Sessions only, which expire unpaid after 24 hours.
#
#   functions/scripts/check-managed-payments.sh
#
# The ids come from the dev project's functions/.env.whatsanalyze-wrapped. For
# another test account, set the same names in the environment, e.g.
# PRO_PRICE_ID=price_... ULTRA_PRICE_ID=price_...

set -uo pipefail

ENV_FILE="$(dirname "$0")/../.env.whatsanalyze-wrapped"
API_VERSION="2026-08-26.dahlia"
ORIGIN="http://localhost:3000"

# The CLI uses this environment variable ahead of its test-mode login.
case "${STRIPE_API_KEY:-}" in
  ""|sk_test_?*|rk_test_?*) ;;
  *) echo "Use a Stripe test key for this check." >&2; exit 1 ;;
esac

id() { echo "${!1:-$(sed -n "s/^$1=//p" "$ENV_FILE")}"; }

PRO=$(id PRO_PRICE_ID)
PRO_YEARLY=$(id PRO_YEARLY_PRICE_ID)
ULTRA=$(id ULTRA_PRICE_ID)
ULTRA_YEARLY=$(id ULTRA_YEARLY_PRICE_ID)
PDF=$(id ONE_TIME_PRICE_ID)
PRO_INTRO=$(id INTRO_COUPON_ID)
ULTRA_INTRO=$(id ULTRA_INTRO_COUPON_ID)
ULTRA_UPGRADE=$(id ULTRA_UPGRADE_COUPON_ID)

# No stdin: without a login the CLI would wait for one instead of failing.
stripe_test() {
  stripe "$@" --stripe-version "$API_VERSION" 2>&1 </dev/null |
    sed -E 's/(sk|rk|pk)_(test|live)_[A-Za-z0-9]+/\1_\2_REDACTED/g'
}

# Prints the named fields; fails unless Stripe answered from test mode.
# `field=value` also has to match, and `field~value` warns when it doesn't.
field() { python3 -c "import json,re,sys
raw=sys.stdin.read()
try: d=json.loads(raw)
except ValueError: sys.exit('  stripe said: ' + raw.strip().splitlines()[0] if raw.strip() else '  no output')
bad=False
for arg in sys.argv[1:]:
    k,op,want=re.match(r'([^=~]+)([=~]?)(.*)',arg).groups()
    v=d
    for p in k.split('.'):
        v = v.get(p) if isinstance(v, dict) else None
    ok = not op or str(v).lower()==want
    note = '' if ok else f'   <- expected {want}'
    print(f'  {k}: {json.dumps(v)}{note}')
    bad = bad or (op=='=' and not ok)
if d.get('livemode') is not False:
    sys.exit('Stripe did not confirm test mode. Stopping.')
if bad: sys.exit('This would not sell as advertised. Stopping.')" "$@"; }

echo "== Prices (test mode)"
for price in "$PRO" "$PRO_YEARLY" "$ULTRA" "$ULTRA_YEARLY" "$PDF"; do
  echo "$price"
  stripe_test prices retrieve "$price" --expand product |
    field active=true currency=eur unit_amount tax_behavior~inclusive \
      recurring.interval product.id product.tax_code error.message || exit 1
done

echo "== Coupons (first invoice only)"
for coupon in "$PRO_INTRO" "$ULTRA_INTRO" "$ULTRA_UPGRADE"; do
  echo "$coupon"
  stripe_test coupons retrieve "$coupon" |
    field valid=true duration=once currency=eur amount_off error.message || exit 1
done

create_session() {
  local label="$1" mode="$2" price="$3" coupon="${4:-}"
  local args=(-d "mode=$mode" -d "line_items[0][price]=$price")
  [ "$mode" = subscription ] &&
    args+=(-d "subscription_data[metadata][sales_model]=managed_payments")
  [ -n "$coupon" ] && args+=(-d "discounts[0][coupon]=$coupon")
  echo "== $label"
  stripe_test checkout sessions create \
    -d "line_items[0][quantity]=1" \
    -d "success_url=$ORIGIN/?session_id={CHECKOUT_SESSION_ID}" \
    -d "cancel_url=$ORIGIN/subscribe" \
    -d "managed_payments[enabled]=true" \
    -d "metadata[sales_model]=managed_payments" \
    "${args[@]}" |
    field id mode currency amount_subtotal amount_total \
      total_details.amount_discount managed_payments.enabled=true url \
      error.message error.param || exit 1
}

create_session "Pro, first month with coupon" subscription "$PRO" "$PRO_INTRO"
create_session "Pro for a year" subscription "$PRO_YEARLY"
create_session "Ultra, first month with coupon" subscription "$ULTRA" "$ULTRA_INTRO"
create_session "Ultra for a year" subscription "$ULTRA_YEARLY"
create_session "Ultra, upgrade from Pro" subscription "$ULTRA" "$ULTRA_UPGRADE"
create_session "One-time PDF" payment "$PDF"

echo
echo "Open a session url and pay with Stripe's test card 4242 4242 4242 4242 to"
echo "see the Link-branded checkout, the tax line and the receipt."
