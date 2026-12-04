// Run with `npm test` in functions/ (Node 22 strips the TypeScript types).
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  CODE_LIFETIME_MS,
  REFRESH_WINDOW_MS,
  TOKEN_GRACE_MS,
  TOKEN_LIFETIME_MS,
  cleanCode,
  codesMatch,
  hashCode,
  newCode,
  opaqueId,
  refreshable,
  signEntitlement,
  tokenExpiry,
  verifyEntitlement,
} from "../src/app/entitlement.ts";
import { unlockCodeMessage } from "../src/app/unlockMail.ts";

const SECRET = "test-secret-that-is-long-enough-0123456789";
const OTHER = "another-secret-that-is-long-enough-987654321";
const DAY = 24 * 60 * 60 * 1000;
const now = new Date("2026-12-03T10:00:00Z");
const later = (ms) => new Date(now.getTime() + ms);

const issue = (
  expiresAt = later(TOKEN_LIFETIME_MS),
  email = "Ana@Example.com ",
) => signEntitlement(SECRET, { email, sid: "sub_123" }, now, expiresAt);

test("a token we signed is valid until it expires, then expired", () => {
  const token = issue();
  const check = verifyEntitlement(SECRET, token, later(DAY));
  assert.equal(check.status, "valid");
  assert.equal(check.payload.email, "Ana@Example.com");
  assert.equal(check.payload.sid, "sub_123");
  assert.equal(check.payload.kind, "web-pro");
  assert.equal(
    verifyEntitlement(SECRET, token, later(TOKEN_LIFETIME_MS + 1000)).status,
    "expired",
  );
});

test("a token signed with another secret, changed, or cut is invalid", () => {
  const token = issue();
  assert.equal(verifyEntitlement(OTHER, token, now).status, "invalid");
  const [head, payload, signature] = token.split(".");
  const forged = Buffer.from(
    JSON.stringify({
      ...JSON.parse(Buffer.from(payload, "base64url")),
      exp: 9_999_999_999,
    }),
  ).toString("base64url");
  assert.equal(
    verifyEntitlement(SECRET, `${head}.${forged}.${signature}`, now).status,
    "invalid",
  );
  assert.equal(
    verifyEntitlement(SECRET, `${head}.${payload}`, now).status,
    "invalid",
  );
  assert.equal(
    verifyEntitlement(
      SECRET,
      `${head}.${payload}.${signature.slice(0, -2)}`,
      now,
    ).status,
    "invalid",
  );
  for (const junk of [undefined, null, 42, "", "a.b.c", "x".repeat(5000)]) {
    assert.equal(verifyEntitlement(SECRET, junk, now).status, "invalid");
  }
});

test("a short secret is refused rather than used", () => {
  assert.throws(() =>
    signEntitlement("short", { email: "a@b.co", sid: "s" }, now, later(DAY)),
  );
});

test("tokens run a week, or to the paid-until date plus grace if that's sooner", () => {
  assert.equal(
    tokenExpiry(now, later(30 * DAY)).getTime(),
    later(TOKEN_LIFETIME_MS).getTime(),
  );
  assert.equal(
    tokenExpiry(now, later(DAY)).getTime(),
    later(DAY + TOKEN_GRACE_MS).getTime(),
  );
});

test("an expired token can be refreshed for a while, then not", () => {
  const expiresAt = later(DAY);
  const token = issue(expiresAt);
  const { payload } = verifyEntitlement(SECRET, token, later(2 * DAY));
  assert.equal(refreshable(payload, later(2 * DAY)), true);
  assert.equal(
    refreshable(
      payload,
      new Date(expiresAt.getTime() + REFRESH_WINDOW_MS + 1000),
    ),
    false,
  );
});

test("codes: six digits, stored hashed per address, compared exactly", () => {
  const seen = new Set();
  for (let i = 0; i < 500; i++) {
    const code = newCode();
    assert.match(code, /^\d{6}$/);
    seen.add(code);
  }
  assert.ok(seen.size > 450, "codes repeat too often");
  const stored = hashCode(SECRET, "Ana@Example.com", "012345");
  assert.ok(!stored.includes("012345"));
  assert.equal(
    codesMatch(stored, hashCode(SECRET, " ana@example.com", "012345")),
    true,
  );
  assert.equal(
    codesMatch(stored, hashCode(SECRET, "ana@example.com", "012346")),
    false,
  );
  assert.equal(
    codesMatch(stored, hashCode(SECRET, "bob@example.com", "012345")),
    false,
  );
  assert.equal(
    codesMatch(stored, hashCode(OTHER, "ana@example.com", "012345")),
    false,
  );
  assert.equal(cleanCode(" 012 345 "), "012345");
  assert.equal(cleanCode("012-345"), "012345");
  assert.ok(CODE_LIFETIME_MS <= 15 * 60 * 1000);
});

test("stored ids can't be matched to an address without the secret", () => {
  const id = opaqueId(SECRET, "email", "ana@example.com");
  assert.match(id, /^[0-9a-f]{64}$/);
  assert.notEqual(id, opaqueId(OTHER, "email", "ana@example.com"));
  assert.notEqual(id, opaqueId(SECRET, "email", "bob@example.com"));
});

test("the code email: the code in the subject and body, in the reader's language", () => {
  const en = unlockCodeMessage("012345", "en");
  assert.equal(en.subject, "Your WhatsAnalyze code: 012345");
  assert.match(en.text, /012 345/);
  assert.match(en.html, /012 345/);
  assert.match(
    unlockCodeMessage("012345", "de").subject,
    /Dein WhatsAnalyze-Code: 012345/,
  );
  for (const language of ["es", "fr", "pt", "it"]) {
    assert.match(unlockCodeMessage("012345", language).subject, /012345/);
  }
  assert.equal(unlockCodeMessage("012345", "xx").subject, en.subject);
  assert.equal(unlockCodeMessage("012345", undefined).subject, en.subject);
});
