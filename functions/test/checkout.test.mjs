// Run with `npm test` in functions/ (Node 22 strips the TypeScript types).
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  buildCheckoutSessionParams,
  invoiceRevenueMinorUnits,
  managedPaymentsActive,
  sessionRevenueMinorUnits,
  soldThroughManagedPayments,
} from "../src/stripe/checkoutParams.ts";

const START = "2027-01-01T00:00:00+01:00";
const beforeStart = new Date("2026-12-31T22:59:59Z");
const atStart = new Date("2026-12-31T23:00:00Z");

test("the switch is off unless it says on or a time that has come", () => {
  assert.equal(managedPaymentsActive(undefined), false);
  assert.equal(managedPaymentsActive(""), false);
  assert.equal(managedPaymentsActive("off"), false);
  assert.equal(managedPaymentsActive("FALSE"), false);
  assert.equal(managedPaymentsActive("on"), true);
  assert.equal(managedPaymentsActive(" On "), true);
  assert.equal(managedPaymentsActive("true"), true);
  // A typo stays on direct sales rather than switching the merchant of record.
  assert.equal(managedPaymentsActive("onn"), false);
  assert.equal(managedPaymentsActive("2027-13-45"), false);
  assert.equal(managedPaymentsActive("1"), false);
});

test("a scheduled start needs a real calendar date and an explicit time zone", () => {
  for (const invalid of [
    "2026-02-31T12:00:00Z",
    "2026-02-29T00:00:00+01:00",
    "2026-01-01 (off)",
    "2026-01-01",
    "2026-01-01T12:00:00",
  ]) {
    assert.equal(managedPaymentsActive(invalid, atStart), false, invalid);
  }
  assert.equal(managedPaymentsActive("2024-02-29T00:00:00Z", atStart), true);
});

test("a start time switches on at that instant, German midnight", () => {
  assert.equal(managedPaymentsActive(START, beforeStart), false);
  assert.equal(managedPaymentsActive(START, atStart), true);
  assert.equal(
    managedPaymentsActive(START, new Date("2027-06-01T00:00:00Z")),
    true,
  );
});

const base = {
  price: "price_pro",
  introCoupon: "coupon_intro",
  successUrl:
    "https://whatsanalyze.com/subscribe?session_id={CHECKOUT_SESSION_ID}",
  cancelUrl: "https://whatsanalyze.com/subscribe",
  metadata: { ga_client_id: "123.456" },
};

test("direct sales build the same session as before, tagged direct", () => {
  const params = buildCheckoutSessionParams({
    ...base,
    mode: "subscription",
    managedPayments: false,
  });
  assert.equal(params.managed_payments, undefined);
  assert.equal(params.mode, "subscription");
  assert.deepEqual(params.line_items, [{ price: "price_pro", quantity: 1 }]);
  assert.deepEqual(params.discounts, [{ coupon: "coupon_intro" }]);
  assert.deepEqual(params.metadata, {
    ga_client_id: "123.456",
    sales_model: "direct",
  });
  assert.deepEqual(params.subscription_data, { metadata: params.metadata });
});

test("managed payments enables Stripe as merchant of record", () => {
  const params = buildCheckoutSessionParams({
    ...base,
    mode: "subscription",
    managedPayments: true,
  });
  assert.deepEqual(params.managed_payments, { enabled: true });
  assert.equal(params.metadata.sales_model, "managed_payments");
  // Renewals carry the tag too, for reconciliation months later.
  assert.equal(
    params.subscription_data.metadata.sales_model,
    "managed_payments",
  );
});

test("a one-time purchase has no subscription data and no coupon", () => {
  const params = buildCheckoutSessionParams({
    ...base,
    introCoupon: "",
    price: "price_pdf",
    mode: "payment",
    managedPayments: true,
  });
  assert.equal(params.mode, "payment");
  assert.equal(params.subscription_data, undefined);
  assert.equal(params.discounts, undefined);
  assert.deepEqual(params.managed_payments, { enabled: true });
});

test("every plan goes through the switch: Ultra, a year, an upgrade", () => {
  // What createCheckoutSession passes for each subscription it sells.
  const sales = [
    { price: "price_ultra", introCoupon: "coupon_ultra_intro" },
    { price: "price_pro_yearly", introCoupon: "" },
    { price: "price_ultra_yearly", introCoupon: "" },
    {
      price: "price_ultra",
      introCoupon: "coupon_ultra_upgrade",
      customer: "cus_pro",
    },
  ];
  for (const sale of sales) {
    const [direct, managed] = [false, true].map((managedPayments) =>
      buildCheckoutSessionParams({
        ...base,
        ...sale,
        mode: "subscription",
        managedPayments,
      }),
    );
    assert.equal(direct.managed_payments, undefined);
    assert.deepEqual(managed.managed_payments, { enabled: true });
    for (const params of [direct, managed]) {
      assert.deepEqual(params.line_items, [{ price: sale.price, quantity: 1 }]);
      // The upgrade keeps the Stripe customer; everyone else gets a new one.
      assert.equal(params.customer, sale.customer);
      // A year has no first-month coupon.
      assert.deepEqual(
        params.discounts,
        sale.introCoupon ? [{ coupon: sale.introCoupon }] : undefined,
      );
    }
  }
});

test("no parameter Managed Payments rejects is ever set", () => {
  // From docs.stripe.com/payments/managed-payments/update-checkout.
  const unsupported = [
    "automatic_tax",
    "tax_id_collection",
    "payment_method_types",
    "payment_method_configuration",
    "excluded_payment_method_types",
    "invoice_creation",
    "shipping_address_collection",
    "shipping_options",
    "customer_update",
    "adaptive_pricing",
    "payment_intent_data",
  ];
  for (const mode of ["payment", "subscription"]) {
    for (const managedPayments of [true, false]) {
      const params = buildCheckoutSessionParams({
        ...base,
        customer: "cus_pro",
        mode,
        managedPayments,
      });
      for (const key of unsupported) {
        assert.equal(params[key], undefined, `${mode}: ${key}`);
      }
      const sub = params.subscription_data ?? {};
      for (const key of [
        "default_tax_rates",
        "invoice_settings",
        "application_fee_percent",
        "on_behalf_of",
        "transfer_data",
      ]) {
        assert.equal(sub[key], undefined, `${mode}: subscription_data.${key}`);
      }
    }
  }
});

test("the webhook can tell a managed sale from a direct one", () => {
  assert.equal(
    soldThroughManagedPayments({ managed_payments: { enabled: true } }),
    true,
  );
  assert.equal(
    soldThroughManagedPayments({
      metadata: { sales_model: "managed_payments" },
    }),
    true,
  );
  assert.equal(
    soldThroughManagedPayments({
      managed_payments: { enabled: false },
      metadata: { sales_model: "direct" },
    }),
    false,
  );
  assert.equal(soldThroughManagedPayments({}), false);
});

test("revenue leaves out the tax Stripe collected", () => {
  assert.equal(
    sessionRevenueMinorUnits({
      amount_total: 499,
      total_details: { amount_tax: 80 },
    }),
    419,
  );
  assert.equal(sessionRevenueMinorUnits({ amount_total: 499 }), 499);
  assert.equal(sessionRevenueMinorUnits({ amount_total: null }), null);
  assert.equal(
    invoiceRevenueMinorUnits({
      amount_paid: 999,
      total_taxes: [{ amount: 160 }, { amount: 0 }],
    }),
    839,
  );
  assert.equal(
    invoiceRevenueMinorUnits({ amount_paid: 999, total_taxes: null }),
    999,
  );
});
