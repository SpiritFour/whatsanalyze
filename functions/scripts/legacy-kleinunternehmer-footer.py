#!/usr/bin/env python3
"""Put the § 19 UStG note on the invoices of subscribers sold directly.

Subscriptions sold before Stripe Managed Payments keep renewing as direct
sales by the WhatsAnalyze GbR, a Kleinunternehmer. For EU customers those
renewals are taxed in Germany and exempt under § 19, so their invoices need
the note. The note is set per customer (`invoice_settings.footer`), not as
the account's default footer, so it never appears on invoices that Link
issues under Managed Payments. See docs/stripe-managed-payments.md,
"Tax decisions without an advisor".

Uses the Stripe CLI's login and never prints a key. It only lists by default.

    python3 functions/scripts/legacy-kleinunternehmer-footer.py            # test mode, list
    python3 functions/scripts/legacy-kleinunternehmer-footer.py --live     # live, list
    python3 functions/scripts/legacy-kleinunternehmer-footer.py --live --apply
"""

import json
import subprocess
import sys

FOOTER = "Gemäß § 19 UStG wird keine Umsatzsteuer berechnet."
API_VERSION = "2026-08-26.dahlia"
EU = set(
    "AT BE BG CY CZ DE DK EE ES FI FR GR HR HU IE IT LT LU LV MT NL PL PT RO SE SI SK".split()
)

live = "--live" in sys.argv
apply = "--apply" in sys.argv


def stripe(*args):
    cmd = ["stripe", *args, "--stripe-version", API_VERSION]
    if live:
        cmd.append("--live")
    out = subprocess.run(cmd, capture_output=True, text=True).stdout
    try:
        data = json.loads(out)
    except json.JSONDecodeError:
        sys.exit("Stripe CLI said: " + (out.strip().splitlines() or ["nothing"])[0])
    if "error" in data:
        sys.exit("Stripe error: " + data["error"].get("message", "unknown"))
    return data


def subscriptions():
    after = None
    while True:
        args = ["subscriptions", "list", "--status", "active", "--limit", "100",
                "--expand", "data.customer", "--expand", "data.default_payment_method"]
        if after:
            args += ["--starting-after", after]
        page = stripe(*args)
        yield from page["data"]
        if not page.get("has_more"):
            return
        after = page["data"][-1]["id"]


def country(sub, customer):
    """The billing address if Stripe has one, else the card's country.

    Direct checkouts never asked for an address, so for most of these
    customers the card is all there is.
    """
    address = customer.get("address") or {}
    if address.get("country"):
        return address["country"]
    pm = sub.get("default_payment_method")
    if isinstance(pm, dict):
        return (pm.get("card") or {}).get("country")
    return None


rows = {"set": [], "already": [], "non_eu": [], "unknown": []}
for sub in subscriptions():
    if (sub.get("managed_payments") or {}).get("enabled"):
        continue  # sold by Link: its invoices must not carry the note
    customer = sub["customer"]
    if not isinstance(customer, dict) or customer.get("deleted"):
        continue
    cc = country(sub, customer)
    footer = (customer.get("invoice_settings") or {}).get("footer")
    if cc is None:
        rows["unknown"].append((customer["id"], sub["id"], cc))
    elif cc not in EU:
        rows["non_eu"].append((customer["id"], sub["id"], cc))
    elif footer == FOOTER:
        rows["already"].append((customer["id"], sub["id"], cc))
    else:
        rows["set"].append((customer["id"], sub["id"], cc))

mode = "LIVE" if live else "test"
print(f"Direct-sale subscriptions ({mode} mode):")
for key, label in [
    ("set", "EU, note to set"),
    ("already", "EU, note already set"),
    ("non_eu", "outside the EU, left alone"),
    ("unknown", "no address country, check by hand"),
]:
    print(f"  {label}: {len(rows[key])}")
    for cid, sid, cc in rows[key]:
        print(f"    {cid}  {sid}  {cc or '-'}")

if not apply:
    print("\nNothing changed. Add --apply to set the note on the first group.")
    sys.exit(0)

for cid, _, _ in rows["set"]:
    stripe("customers", "update", cid, "-d", f"invoice_settings[footer]={FOOTER}")
    print(f"note set on {cid}")
