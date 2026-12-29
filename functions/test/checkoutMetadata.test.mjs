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

test("keeps the page checkout started on and the first landing page", () => {
  assert.deepEqual(
    analyticsMetadata({
      sourcePage: "/tools/whatsapp-to-pdf/",
      firstLanding: "/wrapped/",
    }),
    { source_page: "/tools/whatsapp-to-pdf/", first_landing: "/wrapped/" },
  );
  assert.deepEqual(
    analyticsMetadata({
      cameViaShare: "wrapped",
      cameViaShareId: "abcDEF123_-x",
    }),
    { came_via_share: "wrapped", came_via_share_id: "abcDEF123_-x" },
  );
  const long = analyticsMetadata({ sourcePage: "/x".repeat(400) });
  // Stripe caps a metadata value at 500 characters.
  assert.equal(long.source_page.length, 100);
});
