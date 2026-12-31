// Run with `npm test` in functions/ (Node 22 strips the TypeScript types).
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  CONSENT_COPY,
  CONSENT_VERSION,
  consentFromMetadata,
  consentMetadata,
} from "../src/legal/checkoutConsent.ts";

const now = new Date("2027-01-02T03:04:05.000Z");

test("the consent survives the way through Stripe's metadata", () => {
  for (const locale of Object.keys(CONSENT_COPY)) {
    const metadata = consentMetadata({ kind: "pdf", locale }, "payment", now);
    assert.equal(metadata.consent_version, CONSENT_VERSION);
    // Stripe takes strings of up to 500 characters.
    for (const value of Object.values(metadata)) {
      assert.equal(typeof value, "string");
      assert.ok(value.length < 500);
    }
    assert.deepEqual(consentFromMetadata(metadata), {
      text: CONSENT_COPY[locale],
      at: now,
    });
  }
});

test("a subscription never carries a consent", () => {
  for (const kind of ["pdf", "subscription"]) {
    const consent = { kind, locale: "en" };
    assert.deepEqual(consentMetadata(consent, "subscription", now), {});
  }
  assert.equal(
    consentFromMetadata({
      consent: "subscription",
      consent_at: now.toISOString(),
    }),
    undefined,
  );
});

test("no consent, the wrong one or a made-up one is never claimed", () => {
  for (const consent of [
    undefined,
    null,
    "pdf",
    {},
    { kind: "subscription", locale: "en" },
    { kind: "everything" },
  ]) {
    assert.deepEqual(consentMetadata(consent, "payment", now), {});
  }
  assert.equal(consentFromMetadata(undefined), undefined);
  assert.equal(consentFromMetadata({}), undefined);
  assert.equal(consentFromMetadata({ consent: "pdf" }), undefined);
  assert.equal(
    consentFromMetadata({ consent: "all", consent_at: now.toISOString() }),
    undefined,
  );
});

test("an unknown language falls back to English", () => {
  for (const locale of ["xx", "toString", 7, undefined]) {
    const metadata = consentMetadata({ kind: "pdf", locale }, "payment", now);
    assert.equal(metadata.consent_locale, "en");
  }
});
