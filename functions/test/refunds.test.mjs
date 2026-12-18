import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { origin, sale, secret, settings, uid } from "./fixtures/refunds.mjs";

const require = createRequire(import.meta.url);
const { getAuth } = require("firebase-admin/auth");
const { db } = require("../lib/firebase");
const {
  DAY,
  configuration,
  customerInput,
  digest,
  issueLink,
  ownerOf,
  readLink,
  reviewInput,
} = require("../lib/refunds/access");
const { eligiblePurchase, samePurchase } = require("../lib/refunds/payments");
const { reviewRefund, reviewAction } = require("../lib/refunds/review");
const {
  checkoutLink,
  secureConfiguration,
} = require("../lib/refunds/receipts");

test("opaque, authenticated, time-limited purchase links", () => {
  const { source, email } = sale();
  const now = Date.now();
  const make = () => issueLink(secret, source, email, now + 90 * DAY, now);
  const token = make();
  assert.notEqual(make(), token);
  for (const value of [email, source]) {
    assert.ok(!token.includes(value));
    assert.ok(!Buffer.from(token, "base64url").toString().includes(value));
  }
  assert.equal(readLink(secret, token).source, source);
  assert.equal(readLink(secret, token, now + 8 * DAY).expires, now + 7 * DAY);
  assert.equal(readLink(secret, token, now + 91 * DAY), null);
  assert.equal(readLink(secret + "x", token), null);
  assert.equal(readLink(secret, token + "="), null);
  assert.equal(
    readLink(secret, (token[0] === "a" ? "b" : "a") + token.slice(1)),
    null,
  );
  assert.throws(() => issueLink("short", source, email, now + DAY));
});

test("configuration and input validation fail closed", () => {
  assert.equal(secureConfiguration("short"), false);
  assert.equal(secureConfiguration(secret), true);
  for (const data of [
    null,
    {},
    { ...settings, enabled: false },
    { ...settings, reviewers: [] },
    { ...settings, inbox: "x@example.test, b@example.test" },
  ])
    assert.equal(configuration(data), undefined);
  const submit = {
    action: "submit",
    token: "a".repeat(90),
    grant: "x".repeat(43),
    reason: "unrecognized",
    note: "",
  };
  assert.ok(customerInput.safeParse(submit).success);
  for (const extra of [
    { email: "a@example.test" },
    { amount: 1 },
    { grant: "" },
    { reason: "unknown" },
    { note: "x".repeat(401) },
  ])
    assert.equal(
      customerInput.safeParse({ ...submit, ...extra }).success,
      false,
    );
  for (const action of ["approve", "reject", "reconcile"]) {
    const data = { action, id: digest("pi") };
    assert.equal(reviewInput.safeParse(data).success, false);
    assert.ok(reviewInput.safeParse({ ...data, confirm: true }).success);
    assert.equal(
      reviewInput.safeParse({ ...data, confirm: true, charge: "ch_other" })
        .success,
      false,
    );
  }
});

const check = (f) =>
  eligiblePurchase(f.stripe, secret, {
    source: f.source,
    owner: ownerOf(secret, f.email),
  });

test("only known direct paid Checkout sales and the exact payment of each invoice", async () => {
  for (const kind of ["pdf", "subscription", "renewal"]) {
    const f = sale(kind);
    const purchase = await check(f);
    assert.equal(purchase.kind, kind);
    assert.equal(purchase.source, f.source);
    assert.equal(purchase.charge, f.charge.id);
    assert.equal(purchase.intent, f.pi.id);
    assert.ok(samePurchase(purchase, await check(f)));
    assert.ok(!samePurchase({ ...purchase, amount: 1 }, await check(f)));
    assert.equal(
      await eligiblePurchase(f.stripe, secret, {
        source: f.source,
        owner: "other",
      }),
      null,
    );
  }
});

test("wrong owner, channel, price, capture, currency, prior refund or dispute all block payment", async () => {
  for (const change of [
    (f) => (f.session.payment_status = "unpaid"),
    (f) => (f.session.mode = "setup"),
    (f) => (f.session.payment_link = "plink"),
    (f) => (f.session.success_url = "https://other.example.test/"),
    (f) => (f.pi.payment_method = "pm_other"),
    (f) => (f.charge.payment_method_details.type = "unexpected"),
    (f) => (f.session.managed_payments = { enabled: true }),
    (f) => (f.session.customer_details.email = "other@example.test"),
    (f) => (f.session.line_items.data[0].price.id = "other"),
    (f) => (f.session.line_items.has_more = true),
    (f) => (f.pi.status = "requires_capture"),
    (f) => f.pi.amount_received--,
    (f) => (f.pi.currency = "usd"),
    (f) => (f.pi.customer = "cus_other"),
    (f) => (f.pi.transfer_data = {}),
    (f) => (f.charge.payment_intent = "pi_other"),
    (f) => (f.charge.payment_method_details = null),
    (f) => (f.charge.disputed = true),
    (f) => (f.charge.refunded = true),
    (f) => (f.charge.amount_refunded = 1),
    (f) => (f.charge.captured = false),
    (f) => f.charge.amount_captured--,
    (f) => (f.charge.livemode = true),
    (f) => f.refunds.push({ status: "pending" }),
  ]) {
    const f = sale();
    change(f);
    assert.equal(await check(f), null, String(change));
  }
});

test("manual, split and mismatched subscription payments are ineligible", async () => {
  for (const change of [
    (f) => (f.invoice.billing_reason = "manual"),
    (f) => (f.invoice.lines = null),
    (f) => (f.invoice.amount_paid_off_stripe = 1),
    (f) => f.invoice.amount_paid--,
    (f) => (f.invoice.lines.data[0].pricing.price_details.price = "other"),
    (f) => (f.invoice.customer = "cus_other"),
    (f) => (f.invoice.parent.subscription_details.subscription = "sub_other"),
    (f) => (f.session.invoice = "in_other"),
    (f) => (f.payment.payment.type = "payment_record"),
    (f) => (f.payment.invoice = "in_wrong"),
    (f) => f.payment.amount_paid--,
    (f) => (f.payment.status = "open"),
    (f) =>
      (f.stripe.invoicePayments.list = async () => ({
        data: [f.payment, f.payment],
      })),
  ]) {
    const f = sale("subscription");
    change(f);
    assert.equal(await check(f), null, String(change));
  }
});

test("a reviewer needs a fresh verified Google identity, revocation check and a configured UID", async (t) => {
  t.mock.method(
    require("../lib/stripe/common"),
    "getStripe",
    () => sale().stripe,
  );
  const data = { id: digest("test"), action: "view" };
  const request = {
    data,
    rawRequest: { get: () => origin },
    auth: { rawToken: "synthetic" },
  };
  const claims = {
    uid,
    email_verified: true,
    firebase: { sign_in_provider: "google.com" },
    auth_time: Math.floor(Date.now() / 1000),
  };
  const verify = t.mock.method(getAuth(), "verifyIdToken", async () => {
    throw Error("revoked");
  });
  const read = t.mock.method(db, "runTransaction", async (cb) =>
    cb({ get: async () => ({ data: () => settings }) }),
  );
  const deny = (r) =>
    assert.rejects(reviewRefund.run(r), { code: "permission-denied" });
  await deny({ ...request, auth: undefined });
  await deny(request);
  assert.deepEqual(verify.mock.calls[0].arguments, ["synthetic", true]);
  for (const override of [
    { email_verified: false },
    { firebase: { sign_in_provider: "password" } },
    { auth_time: claims.auth_time - 700 },
    { auth_time: claims.auth_time + 700 },
  ]) {
    verify.mock.mockImplementation(async () => ({ ...claims, ...override }));
    await deny(request);
  }
  assert.equal(read.mock.callCount(), 0);
  verify.mock.mockImplementation(async () => ({
    ...claims,
    uid: "different-reviewer",
  }));
  await deny(request);
  assert.equal(read.mock.callCount(), 1);
});

test("the switch hides checkout links and refuses review when off", async (t) => {
  const f = sale();
  t.mock.method(settingsPrototype(), "get", async () => ({
    data: () => undefined,
  }));
  t.mock.method(db, "runTransaction", async (cb) =>
    cb({ get: async () => ({ data: () => undefined }) }),
  );
  assert.equal(await checkoutLink(f.session), undefined);
  await assert.rejects(
    reviewAction(f.stripe, secret, uid, {
      action: "approve",
      confirm: true,
      id: digest(f.pi.id),
    }),
    { code: "permission-denied" },
  );
  assert.equal(f.calls.length, 0);
});

function settingsPrototype() {
  return Object.getPrototypeOf(db.collection("refundSettings").doc("current"));
}

test("Checkout without an invoice ID uses the initial bill only", async (t) => {
  const f = sale("subscription");
  t.mock.method(settingsPrototype(), "get", async () => ({
    data: () => settings,
  }));
  f.session.invoice = null;
  f.stripe.invoices.list = async () => ({
    has_more: false,
    data: [
      { ...f.invoice, id: "in_next", billing_reason: "subscription_cycle" },
      f.invoice,
    ],
  });
  const link = await checkoutLink(f.session, f.stripe);
  assert.equal(readLink(secret, link.token).source, f.invoice.id);
  f.stripe.invoices.list = async () => ({ has_more: true, data: [f.invoice] });
  assert.equal(await checkoutLink(f.session, f.stripe), undefined);
});

test("approval rechecks the payment and can never submit twice after a decline, timeout or synchronous refund", async (t) => {
  let record;
  const notifications = [];
  // The emulator suite also exercises these branches under actual contention.
  t.mock.method(db, "runTransaction", async (cb) =>
    cb({
      get: async (ref) => ({
        data: () => (ref.parent.id === "refundSettings" ? settings : record),
      }),
      update: (_ref, fields) => Object.assign(record, fields),
      create: (_ref, value) => notifications.push(value),
    }),
  );
  for (const result of [
    "changed",
    "timeout",
    "succeeded",
    "failed",
    "pending",
    "reject",
  ]) {
    const f = sale();
    record = {
      purchase: await check(f),
      status: "requested",
      reason: "technical",
    };
    const create = f.stripe.refunds.create;
    f.stripe.refunds.create = async (...args) => {
      const refund = await create(...args);
      if (result === "timeout") throw Error("No response");
      refund.status = result;
      return refund;
    };
    if (result === "changed") f.charge.disputed = true;
    const id = digest(f.pi.id);
    const decide = (action) =>
      reviewAction(f.stripe, secret, uid, { action, confirm: true, id });
    const output = await decide(result === "reject" ? "reject" : "approve");
    assert.equal(
      output.status,
      { changed: "check", timeout: "check", reject: "rejected" }[result] ||
        result,
    );
    await assert.rejects(decide("approve"), { code: "failed-precondition" });
    assert.equal(
      f.calls.length,
      ["reject", "changed"].includes(result) ? 0 : 1,
    );
    if (f.calls.length) {
      assert.equal(f.calls[0].options.idempotencyKey, "wa-refund-" + id);
      assert.equal(f.calls[0].params.amount, f.charge.amount);
    }
    const mail = notifications.filter((n) => n.to === f.email);
    assert.equal(mail.length, 1);
    assert.equal(
      mail[0].message.text.includes("refund succeeded"),
      result === "succeeded",
    );
  }
});
