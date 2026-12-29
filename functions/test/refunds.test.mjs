// Which refunds end access. The signed webhook and real transactions are
// covered in refunds-emulator.test.mjs.
import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { managedSale, refundSale, warnedSale } from "./fixtures/warnings.mjs";

const require = createRequire(import.meta.url);
const { db } = require("../lib/firebase");
const { digest } = require("../lib/fraud/outcomes");
const { handleRefund } = require("../lib/stripe/refunds");

/** The `subscriptions` collection in memory, holding the sale's latest invoice. */
function mirrorOf(t, f, change = {}) {
  const docs = {
    [f.customer]: {
      invoiceId: f.invoice.id,
      subscriptionId: f.subscription,
      customerId: f.customer,
      refunded: false,
      ...change,
    },
  };
  t.mock.method(db, "collection", (name) => {
    assert.equal(name, "subscriptions");
    return { doc: (id) => id };
  });
  t.mock.method(db, "runTransaction", (run) =>
    run({
      get: async (id) => ({ data: () => docs[id] }),
      update: (id, data) => Object.assign(docs[id], data),
    }),
  );
  return docs[f.customer];
}

const receive = (f, refund, live = false) =>
  handleRefund(f.stripe, refund, live);

test("a full refund ends the access, from the Dashboard or under Managed Payments", async (t) => {
  for (const sale of [warnedSale, managedSale]) {
    for (const kind of ["subscription", "renewal"]) {
      const f = sale(kind);
      const mirror = mirrorOf(t, f);
      const refund = refundSale(f);
      await receive(f, refund);
      assert.equal(mirror.refunded, true);
      await receive(f, refund);
      assert.equal(mirror.refunded, true);
    }
  }
});

test("a refund ends nothing before it succeeded, and a failed one gives access back", async (t) => {
  const f = warnedSale("renewal");
  const mirror = mirrorOf(t, f);
  const refund = refundSale(f, { status: "pending" });
  const pending = { ...refund };
  for (const [status, refunded] of [
    ["pending", false],
    ["requires_action", false],
    ["succeeded", true],
    ["failed", false],
  ]) {
    refund.status = status;
    await receive(f, refund);
    assert.equal(mirror.refunded, refunded, status);
    // A late or repeated older event reads the same state from Stripe.
    await receive(f, pending);
    assert.equal(mirror.refunded, refunded, status);
  }
  // Refunded again, for good this time.
  await receive(f, refundSale(f));
  assert.equal(mirror.refunded, true);
});

test("a partial refund keeps the access until the whole payment went back", async (t) => {
  const f = managedSale();
  const mirror = mirrorOf(t, f);
  await receive(f, refundSale(f, { amount: 400 }));
  assert.equal(mirror.refunded, false);
  const rest = refundSale(f, { amount: 599 });
  await receive(f, rest);
  assert.equal(mirror.refunded, false);
  rest.amount = 600;
  await receive(f, rest);
  assert.equal(mirror.refunded, true);
  rest.status = "canceled";
  await receive(f, rest);
  assert.equal(mirror.refunded, false);
});

test("only the invoice, subscription and customer it paid for are closed", async (t) => {
  for (const change of [
    { invoiceId: "in_newer" },
    { invoiceId: undefined },
    { subscriptionId: "sub_upgrade" },
    { customerId: "cus_other" },
  ]) {
    const f = warnedSale("renewal");
    const mirror = mirrorOf(t, f, change);
    await receive(f, refundSale(f));
    assert.equal(mirror.refunded, false, JSON.stringify(change));
  }
  const f = warnedSale("renewal");
  const mirror = mirrorOf(t, f);
  await receive(f, refundSale(f), true);
  assert.equal(mirror.refunded, false, "live event for a test invoice");
  f.payment.invoice = null;
  await receive(f, f.refunds[0]);
  assert.equal(mirror.refunded, false, "no invoice");
});

test("PDF refunds and our own fraud refunds don't reach the mirror here", async (t) => {
  const pdf = warnedSale("pdf");
  const fraud = warnedSale("subscription");
  mirrorOf(t, fraud);
  await receive(pdf, refundSale(pdf));
  const wa_refund = digest(fraud.pi.id);
  await receive(fraud, refundSale(fraud, { metadata: { wa_refund } }));
  assert.equal(db.runTransaction.mock.callCount(), 0);
});
