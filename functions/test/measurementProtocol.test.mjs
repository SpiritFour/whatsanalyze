// Run with `npm test` in functions/ (Node 22 strips the TypeScript types).
import { test, beforeEach } from "node:test";
import assert from "node:assert/strict";

// What the deployed function reads its params from.
process.env.GA_API_SECRET = "test-secret";
process.env.GA_MEASUREMENT_ID = "G-TEST";

const { ITEM_FULL_PDF, sendPurchaseEvent } =
  await import("../src/analytics/measurementProtocol.ts");

let sent = [];
beforeEach(() => {
  sent = [];
  globalThis.fetch = async (url, init) => {
    sent.push({ url: String(url), body: JSON.parse(init.body) });
    return { ok: true, status: 204 };
  };
});

const purchase = {
  transactionId: "cs_test_1",
  amountMinorUnits: 799,
  currency: "eur",
  item: ITEM_FULL_PDF,
};

test("reports a purchase under the buyer's GA client id", async () => {
  await sendPurchaseEvent({
    ...purchase,
    clientId: "1234567890.1700000000",
    sessionId: "1700000123",
    contentGroup: "/",
  });

  assert.equal(sent.length, 1);
  assert.match(sent[0].url, /measurement_id=G-TEST/);
  assert.equal(sent[0].body.client_id, "1234567890.1700000000");
  const [event] = sent[0].body.events;
  assert.equal(event.name, "purchase");
  assert.equal(event.params.transaction_id, "cs_test_1");
  assert.equal(event.params.value, 7.99);
  assert.equal(event.params.currency, "EUR");
  assert.equal(event.params.session_id, "1700000123");
});

test("sends nothing without a client id: no consent, no event, no made-up id", async () => {
  await sendPurchaseEvent(purchase);
  await sendPurchaseEvent({ ...purchase, clientId: "" });
  // A session or content group alone is not consent either.
  await sendPurchaseEvent({
    ...purchase,
    sessionId: "1700000123",
    contentGroup: "/",
  });

  assert.deepEqual(sent, []);
});
