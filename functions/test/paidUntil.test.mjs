import { test } from "node:test";
import assert from "node:assert/strict";
import {
  RENEWAL_GRACE_MS,
  paidUntil,
  periodEnd,
} from "../src/stripe/paidUntil.ts";

const seconds = (iso) => Date.parse(iso) / 1000;
const invoice = (...ends) => ({
  lines: { data: ends.map((end) => ({ period: { end: seconds(end) } })) },
});
const paidAt = new Date("2026-12-23T10:00:00Z");

test("a 31-day month stays open to its last day and past the renewal", () => {
  const end = "2027-01-23T10:00:00Z";
  assert.equal(
    periodEnd(invoice(end), paidAt).toISOString(),
    "2027-01-23T10:00:00.000Z",
  );
  const until = paidUntil(invoice(end), paidAt);
  // Stripe charges the renewal about an hour after the period ends.
  assert.ok(until > new Date("2027-01-23T11:30:00Z"));
  assert.equal(until - new Date(end), RENEWAL_GRACE_MS);
});

test("a webhook delivered late doesn't extend the paid period", () => {
  const paid = invoice("2027-01-23T10:00:00Z");
  assert.deepEqual(
    paidUntil(paid, new Date("2026-12-26T10:00:00Z")),
    paidUntil(paid, paidAt),
  );
});

test("the line that runs longest counts", () => {
  assert.equal(
    periodEnd(
      invoice("2026-12-23T10:00:00Z", "2027-01-23T10:00:00Z"),
    ).toISOString(),
    "2027-01-23T10:00:00.000Z",
  );
});

test("an invoice without a period still opens the subscription for 30 days", () => {
  for (const bare of [{}, { lines: null }, { lines: { data: [{}] } }]) {
    assert.equal(
      periodEnd(bare, paidAt).toISOString(),
      "2027-01-22T10:00:00.000Z",
    );
  }
});
