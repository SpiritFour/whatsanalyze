// Run with `npm test` in functions/ (Node 22 strips the TypeScript types).
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  ITEM_PRO_SUBSCRIPTION,
  invoiceBillingReason,
  purchasePayload,
} from "../src/analytics/measurementProtocol.ts";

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
