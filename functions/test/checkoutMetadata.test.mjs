// Run with `npm test` in functions/ (Node 22 strips the TypeScript types).
import { test } from "node:test";
import assert from "node:assert/strict";
import { analyticsMetadata } from "../src/stripe/checkoutMetadata.ts";

test("keeps the GA ids and the device category", () => {
  assert.deepEqual(
    analyticsMetadata({
      clientId: "123.456",
      sessionId: "1700000000",
      contentGroup: "analyzer",
      device: "phone",
      app: "instagram",
    }),
    {
      ga_client_id: "123.456",
      ga_session_id: "1700000000",
      ga_content_group: "analyzer",
      checkout_device: "phone",
      checkout_app: "instagram",
    },
  );
});

test("drops a device or app outside the known lists", () => {
  assert.deepEqual(
    analyticsMetadata({ device: "fridge", app: "<script>", clientId: "" }),
    {},
  );
  assert.deepEqual(analyticsMetadata({ device: 3 }), {});
});

test("copes with no analytics at all", () => {
  assert.deepEqual(analyticsMetadata(undefined), {});
  assert.deepEqual(analyticsMetadata(null), {});
});

test("caps long values", () => {
  const { ga_client_id: id } = analyticsMetadata({ clientId: "x".repeat(500) });
  assert.equal(id.length, 100);
});
