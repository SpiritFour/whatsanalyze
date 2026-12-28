// Run with `npm test` in functions/ (Node 22 strips the TypeScript types).
import { test, beforeEach } from "node:test";
import assert from "node:assert/strict";

// What the deployed function reads its params from.
process.env.GA_API_SECRET = "test-secret";
process.env.GA_MEASUREMENT_ID = "G-TEST";

const {
  ITEM_FULL_PDF,
  ITEM_PRO_SUBSCRIPTION,
  invoiceBillingReason,
  purchasePayload,
  sendPurchaseEvent,
} = await import("../src/analytics/measurementProtocol.ts");

let sent = [];
beforeEach(() => {
  sent = [];
  globalThis.fetch = async (url, init) => {
    sent.push({ url: String(url), body: JSON.parse(init.body) });
    return { ok: true, status: 204 };
  };
});

const pdfPurchase = {
  transactionId: "cs_test_1",
  amountMinorUnits: 799,
  currency: "eur",
  item: ITEM_FULL_PDF,
  billingReason: "one_time",
};

test("reports a purchase under the buyer's GA client id", async () => {
  await sendPurchaseEvent({
    ...pdfPurchase,
    clientId: "1234567890.1700000000",
    sessionId: "1700000123",
    contentGroup: "/",
  });

  assert.equal(sent.length, 1);
  assert.match(sent[0].url, /measurement_id=G-TEST/);
  assert.equal(sent[0].body.client_id, "1234567890.1700000000");
  const [event] = sent[0].body.events;
  assert.equal(event.name, "purchase");
  assert.equal(event.params.billing_reason, "one_time");
  assert.equal(event.params.transaction_id, "cs_test_1");
  assert.equal(event.params.value, 7.99);
  assert.equal(event.params.currency, "EUR");
  assert.equal(event.params.session_id, "1700000123");
});

test("sends nothing without a client id: no consent, no event, no made-up id", async () => {
  await sendPurchaseEvent(pdfPurchase);
  await sendPurchaseEvent({ ...pdfPurchase, clientId: "" });
  // A session or content group alone is not consent either.
  await sendPurchaseEvent({
    ...pdfPurchase,
    sessionId: "1700000123",
    contentGroup: "/",
  });

  assert.deepEqual(sent, []);
});

const purchase = (extra) =>
  purchasePayload({
    transactionId: "in_1",
    amountMinorUnits: 499,
    currency: "eur",
    item: ITEM_PRO_SUBSCRIPTION,
    clientId: "123.456",
    billingReason: "new",
    ...extra,
  });

test("says where checkout started, and first_landing as a user property", () => {
  const body = purchase({
    sourcePage: "/tools/ai-chat-analyzer/",
    firstLanding: "/wrapped/",
  });
  const { params } = body.events[0];
  assert.equal(params.source_page, "/tools/ai-chat-analyzer/");
  assert.equal(params.billing_reason, "new");
  assert.equal("first_landing" in params, false);
  assert.deepEqual(body.user_properties, {
    first_landing: { value: "/wrapped/" },
  });
});

test("says which share first brought the buyer, as user properties", () => {
  const body = purchase({
    cameViaShare: "s_link",
    cameViaShareId: "abcDEF123_-x",
  });
  assert.deepEqual(body.user_properties, {
    came_via_share: { value: "s_link" },
    came_via_share_id: { value: "abcDEF123_-x" },
  });
});

test("leaves out what checkout did not know", () => {
  const body = purchase({});
  assert.equal("source_page" in body.events[0].params, false);
  assert.equal("user_properties" in body, false);
});

test("carries each billing reason as given", () => {
  for (const reason of ["new", "renewal", "one_time"]) {
    assert.equal(
      purchase({ billingReason: reason }).events[0].params.billing_reason,
      reason,
    );
  }
});

test("a first subscription invoice is new, a cycle a renewal", () => {
  assert.equal(invoiceBillingReason("subscription_create"), "new");
  assert.equal(invoiceBillingReason("subscription_cycle"), "renewal");
});
