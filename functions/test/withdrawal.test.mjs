// Run with `npm run build && npm test` in functions/. The part that stores a
// withdrawal needs a Firestore emulator, as in fraud-warnings-emulator.test.mjs.
import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { emulator, signedWebhook, warnedSale } from "./fixtures/warnings.mjs";

process.env.APP_ENTITLEMENT_SECRET = "offline-only-".repeat(4);
process.env.WITHDRAWALS_PER_IP = "3";
process.env.WITHDRAWALS_PER_EMAIL = "2";
process.env.WITHDRAWALS_DAILY_LIMIT = "300";

const require = createRequire(import.meta.url);
const {
  PURCHASES,
  WITHDRAWAL_LANGUAGES,
  formatReceived,
  withdrawalDeclaration,
  withdrawalExpiry,
} = require("../lib/withdrawal/withdrawalMail");
const {
  daysSincePurchase,
  withdrawalNotice,
  withdrawalReceipt,
} = require("../lib/withdrawal/withdrawalMessages");
const { CONSENT_COPY } = require("../lib/legal/checkoutConsent");
const { SUPPORT } = require("../lib/mailMessages");

// The limit on checking the purchase never runs out here, except in one test,
// and the wait that makes every answer take as long as the others is skipped.
const unlock = require("../lib/app/unlock");
const waits = [];
unlock.sleep = (ms) =>
  ms === 20_000 ? new Promise(() => {}) : Promise.resolve(waits.push(ms));

const withdrawal = {
  name: "Mia $& <b>Muster</b>",
  email: "mia@example.test",
  purchase: "ultra",
  reference: "sub_1",
  locale: "de",
  receivedAt: new Date("2027-01-02T13:04:05.000Z"),
};

test("the receipt has the content, date and time in every language", () => {
  assert.deepEqual(WITHDRAWAL_LANGUAGES, Object.keys(CONSENT_COPY));
  const subjects = new Set();
  for (const locale of WITHDRAWAL_LANGUAGES) {
    const m = withdrawalReceipt({ ...withdrawal, locale }, {}, "r1");
    subjects.add(m.subject);
    const time = formatReceived(withdrawal.receivedAt, locale);
    assert.match(time, /2027/);
    // 13:04 UTC is 14:04 in Berlin.
    assert.match(time, /(14|0?2):04/);
    assert.ok(m.text.includes(withdrawal.name), locale);
    assert.ok(!m.html.includes("<b>Muster"), locale);
    for (const body of [m.text, m.html]) {
      for (const fact of [
        withdrawal.email,
        "sub_1",
        "WhatsAnalyze Ultra",
        time,
        withdrawalDeclaration("ultra", locale),
      ]) {
        assert.ok(body.includes(fact), `${locale}: ${fact}`);
      }
      assert.doesNotMatch(body, /[{}]/, locale);
    }
    for (const purchase of PURCHASES) {
      assert.doesNotMatch(withdrawalDeclaration(purchase, locale), /[{}]/);
    }
  }
  assert.equal(subjects.size, WITHDRAWAL_LANGUAGES.length);
});

test("a receipt without a reference doesn't list one", () => {
  const m = withdrawalReceipt({ ...withdrawal, reference: "" }, {}, "r1");
  assert.ok(!m.text.includes("Abo-ID"));
});

test("the team hears by when the money is due, in its own language", () => {
  const m = withdrawalNotice(withdrawal, {}, "r1");
  assert.equal(
    m.subject,
    "Withdrawal (Widerruf): WhatsAnalyze Ultra (subscription)",
  );
  assert.ok(m.text.includes("16 January 2027"));
  assert.ok(m.text.includes("Nothing was cancelled or refunded"));
  assert.ok(m.html.includes("&lt;b&gt;Muster"));
  // A subscription goes back in full; for a PDF it depends on the consent.
  assert.ok(m.text.includes("refund it in full"));
  const pdf = withdrawalNotice({ ...withdrawal, purchase: "pdf" }, {}, "r1");
  assert.ok(pdf.text.includes("refund what is due by 16 January 2027"));
  assert.ok(!pdf.text.includes("subscription;"));
});

const payment = { intent: "pi_1", amount: 1299, currency: "eur", live: true };

test("only a finished refund is promised to the customer, in every language", () => {
  const subjects = new Set();
  for (const locale of WITHDRAWAL_LANGUAGES) {
    const w = { ...withdrawal, locale };
    const plain = withdrawalReceipt(w, {}, "r1");
    const done = withdrawalReceipt(w, { payment, state: "done" }, "r1");
    subjects.add(done.subject);
    assert.notEqual(done.subject, plain.subject, locale);
    for (const body of [done.text, done.html]) {
      assert.match(body, /12[.,]99/, locale);
      // Still the receipt the law asks for.
      assert.ok(body.includes(formatReceived(w.receivedAt, locale)), locale);
      assert.ok(body.includes(withdrawalDeclaration("ultra", locale)), locale);
      assert.doesNotMatch(body, /[{}]|undefined/, locale);
    }
    for (const state of ["notEnded", "pending", "approval", "unconfirmed"])
      assert.deepEqual(withdrawalReceipt(w, { payment, state }, "r1"), plain);
    assert.deepEqual(withdrawalReceipt(w, { why: "because" }, "r1"), plain);
  }
  assert.equal(subjects.size, WITHDRAWAL_LANGUAGES.length);
});

const LINK = "https://shop.example.test/cancel-confirm/?token=w.a.b";

test("without proof the mail has the link or asks, and promises nothing", () => {
  const subjects = new Set();
  for (const locale of WITHDRAWAL_LANGUAGES) {
    const w = { ...withdrawal, reference: "", locale };
    const until = new Date("2027-01-09T13:04:05.000Z");
    const link = withdrawalReceipt(w, { link: { until } }, "r1", LINK);
    const askId = withdrawalReceipt(w, { ask: "id" }, "r1");
    const askAll = withdrawalReceipt(w, { ask: "address and id" }, "r1");
    const plain = withdrawalReceipt(w, {}, "r1");
    subjects.add(link.subject);
    assert.equal(link.subject, askId.subject);
    assert.notEqual(link.subject, plain.subject, locale);
    assert.notEqual(askId.text, askAll.text, locale);
    assert.ok(link.html.includes(`<a href="${LINK}">`), locale);
    assert.ok(link.text.includes(`\n\n${LINK}\n\n`), locale);
    assert.ok(link.text.includes(formatReceived(until, locale)), locale);
    const [next] = plain.text.split("\n\n").slice(-4);
    for (const m of [link, askId, askAll, plain])
      for (const body of [m.text, m.html]) {
        assert.ok(body.includes(formatReceived(w.receivedAt, locale)), locale);
        assert.ok(body.includes(withdrawalDeclaration("ultra", locale)));
        assert.ok(body.includes("Ref: r1"), locale);
        assert.doesNotMatch(body, /[{}]|undefined/, locale);
        // When money comes back is only said once it is clear who asks.
        if (m !== plain) {
          assert.ok(!body.includes(next), locale);
          assert.match(body, /sub_[^1]/, locale);
        }
      }
  }
  assert.equal(subjects.size, WITHDRAWAL_LANGUAGES.length);
});

test("without proof the team is told to wait for it", () => {
  const w = { ...withdrawal, reference: "" };
  const until = new Date("2027-01-09T13:04:05.000Z");
  const link = withdrawalNotice(w, { why: "no ID", link: { until } }, "r1");
  assert.match(link.text, /Do nothing unless the customer replies/);
  for (const ask of ["id", "address and id"]) {
    const { text } = withdrawalNotice(w, { why: "no ID", ask }, "r1");
    assert.match(text, /Do not refund or end anything until/);
    assert.match(text, /quotes our mail or "Ref: r1"[^]*Then: Find the/);
  }
  const proven = withdrawalNotice(w, { why: "x", proven: true }, "r1");
  assert.doesNotMatch(proven.text, /Do not refund or end|isn't verified/);
  const confirmed = withdrawalNotice(
    w,
    { payment, state: "done", detail: "re_1" },
    "r1",
    until,
  );
  assert.match(confirmed.subject, /^Confirmed: Withdrawal \(Widerruf\), refu/);
  assert.match(confirmed.text, /Confirmed with the link: January 9, 2027/);
});

test("the team hears what was done and what is left", () => {
  const note = (state, detail = "x") =>
    withdrawalNotice(withdrawal, { payment, state, detail }, "r1");
  for (const [state, subject, text] of [
    ["started", /refund started/, /the refund may have gone through/],
    ["done", /refunded and ended/, /Nothing left to do\. €12\.99/],
    ["notEnded", /CHECK THE END/, /don't refund it again/],
    ["pending", /refund pending/, /don't refund it again/],
    ["approval", /WAITS FOR APPROVAL/, /NOT refunded yet.*Approvals/],
    ["unconfirmed", /NOT CONFIRMED/, /if it was refunded, don't do it again/],
  ]) {
    const m = note(state);
    assert.match(m.subject, /^Withdrawal \(Widerruf\), /);
    assert.match(m.subject, subject);
    for (const body of [m.text, m.html]) {
      assert.ok(body.includes("dashboard.stripe.com/payments/pi_1"), state);
      assert.ok(!body.includes("Nothing was cancelled or refunded"), state);
      assert.ok(body.includes("until 31 December 2033, then delete"), state);
    }
    assert.match(m.text, text);
  }
});

test("the 14 days are German calendar days, the purchase's not counted", () => {
  for (const [bought, received, days] of [
    ["2027-01-02T00:01:00+01:00", "2027-01-16T23:59:59+01:00", 14],
    ["2027-01-02T23:59:00+01:00", "2027-01-17T00:00:00+01:00", 15],
    // Over the change to summer time.
    ["2027-03-20T12:00:00+01:00", "2027-04-03T23:30:00+02:00", 14],
    ["2027-03-20T12:00:00+01:00", "2027-04-04T00:10:00+02:00", 15],
  ])
    assert.equal(daysSincePurchase(new Date(bought), new Date(received)), days);
});

test("a withdrawal is kept for six years after the German year it arrived in", () => {
  for (const [arrived, kept] of [
    ["2027-03-10T12:00:00+01:00", 2033],
    ["2027-07-01T00:30:00+02:00", 2033],
    ["2027-01-01T00:00:00+01:00", 2033],
    // New Year's Eve: UTC is an hour behind, so its year ends later than ours.
    ["2027-12-31T12:00:00+01:00", 2033],
    ["2027-12-31T23:59:59+01:00", 2033],
    ["2028-01-01T00:00:00+01:00", 2034],
    ["2028-01-01T00:10:00+01:00", 2034],
    ["2028-01-01T01:00:00+01:00", 2034],
  ]) {
    const expiry = withdrawalExpiry(new Date(arrived));
    // Deleted once that year is over in Germany, not a second earlier.
    const over = new Date(`${kept + 1}-01-01T00:00:00+01:00`);
    assert.equal(expiry.toISOString(), over.toISOString(), arrived);
    assert.match(formatReceived(expiry, "en"), /^January 1, .*12:00/);
    const m = withdrawalNotice(
      { ...withdrawal, receivedAt: new Date(arrived) },
      {},
      "r1",
    );
    assert.ok(m.text.includes(`until 31 December ${kept}, then delete`));
  }
});

test(
  "a withdrawal is stored, confirmed and passed on, and never lost silently",
  { skip: !emulator },
  async () => {
    const { db } = require("../lib/firebase");
    const { submitWithdrawal } = require("../lib/withdrawal/submitWithdrawal");
    // Its own address each run: an emulator that stays up keeps the counts.
    const ip = `2001:db8::${Date.now().toString(16).slice(-4)}:${process.pid.toString(16).slice(-4)}`;
    const send = (data) =>
      submitWithdrawal.run({
        data,
        rawRequest: { headers: { "x-forwarded-for": ip }, ip },
      });
    const email = `mia${Date.now()}@example.test`;
    const form = {
      name: "  Mia\n Muster ",
      email,
      purchase: "pdf",
      reference: null,
      locale: "fr",
    };

    for (const [change, code] of [
      [{ name: " " }, "invalid_name"],
      [{ name: "Win at https://evil.test" }, "invalid_name"],
      [{ name: "x".repeat(200) }, "invalid_name"],
      [{ email: "mia" }, "invalid_email"],
      [{ purchase: "house" }, "invalid_purchase"],
      [{ reference: "www.evil.test" }, "invalid_reference"],
    ]) {
      await assert.rejects(send({ ...form, ...change }), { message: code });
    }

    const { receivedAt } = await send(form);
    assert.ok(Math.abs(Date.now() - new Date(receivedAt)) < 60_000);
    const [stored] = (
      await db.collection("withdrawals").where("email", "==", email).get()
    ).docs;
    assert.equal(stored.data().name, "Mia Muster");
    assert.equal(stored.data().receivedAt.toDate().toISOString(), receivedAt);
    assert.equal(
      stored.data().expireAt.toDate().toISOString(),
      withdrawalExpiry(new Date(receivedAt)).toISOString(),
    );
    const mail = (id) => db.collection("mail").doc(`withdrawal_${id}`).get();
    const receipt = (await mail(stored.id)).data();
    assert.equal(receipt.withdrawal, stored.id);
    assert.equal(receipt.to, email);
    assert.ok(receipt.message.text.includes("l'export PDF"));
    assert.ok(
      receipt.message.text.includes(formatReceived(new Date(receivedAt), "fr")),
    );
    const notice = (await mail(`${stored.id}_team`)).data();
    assert.equal(notice.to, SUPPORT);
    assert.equal(notice.withdrawal, stored.id);
    assert.equal(notice.replyTo, email);

    // Too many: an error the page can show, not a quiet drop.
    await send(form);
    await assert.rejects(send(form), { code: "resource-exhausted" });
    const all = await db
      .collection("withdrawals")
      .where("email", "==", email)
      .get();
    assert.equal(all.size, 2);
  },
);

/** A subscription bought `days` ago, at Stripe and in Firestore. */
async function bought(t, { days = 3, kind = "subscription", ...doc } = {}) {
  const { db } = require("../lib/firebase");
  const common = require("../lib/stripe/common");
  const f = warnedSale(kind);
  f.charge.created = Math.floor(Date.now() / 1000) - days * 86_400;
  f.status = "succeeded";
  const { create } = f.stripe.refunds;
  f.stripe.refunds.create = async (params, options) => {
    // As Stripe does: the same key gets the same answer.
    const same = f.refunds.find((r) => r.key === options.idempotencyKey);
    if (same) return same;
    const refund = await create(params, options);
    f.charge.refunded = f.status === "succeeded";
    return Object.assign(refund, {
      status: f.status,
      key: options.idempotencyKey,
    });
  };
  f.others = [];
  f.stripe.subscriptions.list = async ({ customer, status }) => {
    assert.deepEqual([customer, status], [f.customer, "all"]);
    return { data: [f.plan, ...f.others] };
  };
  t.mock.method(common, "getStripe", () => f.stripe);
  f.mirror = db.collection("subscriptions").doc(f.customer);
  await f.mirror.set({
    invoiceId: f.invoice.id,
    customerId: f.customer,
    subscriptionId: f.subscription,
    email: f.email,
    emailLower: f.email.toLowerCase(),
    expiresAt: new Date(Date.now() + 20 * 86_400_000),
    plan: "pro",
    refunded: false,
    ...doc,
  });
  return f;
}

let senders = 0;
const submit = (f, change = {}) => {
  const ip = `2001:db8:1:${process.pid.toString(16)}:${Date.now().toString(16).slice(-4)}::${++senders}`;
  const { submitWithdrawal } = require("../lib/withdrawal/submitWithdrawal");
  return submitWithdrawal.run({
    data: {
      name: "Mia Muster",
      email: f.email,
      purchase: "pro",
      reference: f.subscription,
      locale: "de",
      ...change,
    },
    rawRequest: { headers: { "x-forwarded-for": ip }, ip },
  });
};

/** Every withdrawal of an address with its mails, the oldest first. */
const storedFor = async (email) => {
  const { db } = require("../lib/firebase");
  const { docs } = await db
    .collection("withdrawals")
    .where("email", "==", email)
    .get();
  docs.sort((a, b) => a.get("receivedAt") - b.get("receivedAt"));
  const mail = async (id) =>
    (await db.collection("mail").doc(`withdrawal_${id}`).get()).data()?.message;
  return Promise.all(
    docs.map(async ({ id }) => ({
      id,
      receipt: await mail(id),
      started: await mail(`${id}_refund`),
      notice: await mail(`${id}_team`),
      confirmed: await mail(`${id}_confirmed`),
      confirmedStarted: await mail(`${id}_confirmed_refund`),
      confirmedNotice: await mail(`${id}_confirmed_team`),
    })),
  );
};

const local = (name, fn) => test(name, { skip: !emulator }, fn);
const REFUNDED = "Geld erstattet, Abo beendet - WhatsAnalyze";
const PROOF = "Bitte bestätige deinen Widerruf - WhatsAnalyze";
const RECEIVED = "Dein Widerruf ist eingegangen - WhatsAnalyze";

local(
  "a matching subscription is refunded in full and ended, once",
  async (t) => {
    const f = await bought(t, { days: 14 });
    f.plan.schedule = "sub_sched_1";
    // Typed in another case than at the checkout.
    const answer = await submit(f, { email: f.email.toUpperCase() });
    assert.deepEqual(Object.keys(answer), ["receivedAt"]);
    assert.equal(f.calls.length, 1);
    const { params, options } = f.calls[0];
    assert.equal(params.payment_intent, f.pi.id);
    assert.equal(params.amount, f.invoice.amount_paid);
    assert.ok(options.idempotencyKey.includes(f.pi.id));
    assert.equal((await f.mirror.get()).get("refunded"), true);
    assert.deepEqual(f.planChanges, [{ cancel_at_period_end: true }]);

    const [first] = await storedFor(f.email.toUpperCase());
    assert.equal(first.receipt.subject, REFUNDED);
    assert.match(first.receipt.text, /10,00/);
    assert.match(first.started.subject, /refund started/);
    assert.match(first.notice.text, /Nothing left to do/);

    // Stripe's event about it changes nothing more.
    const deliver = signedWebhook(t, () => f);
    assert.equal(await deliver("refund.created", f.refunds[0]), 200);
    assert.equal(f.planChanges.length, 1);

    // Sent again: no second refund, and a person looks.
    await submit(f);
    assert.equal(f.calls.length, 1);
    const [second] = await storedFor(f.email);
    assert.equal(second.receipt.subject, RECEIVED);
    assert.equal(second.started, undefined);
    assert.match(second.notice.text, /refunded already, don't do it twice/);
  },
);

local("sent twice at the same moment, it is refunded once", async (t) => {
  const f = await bought(t);
  const key = [];
  const { create } = f.stripe.refunds;
  f.stripe.refunds.create = async (params, options) => {
    key.push(JSON.stringify([params, options.idempotencyKey]));
    return create(params, options);
  };
  await Promise.all([submit(f), submit(f)]);
  assert.equal(new Set(key).size, 1);
  assert.equal(f.refunds.length, 1);
  assert.equal(f.planChanges.length, 1);
});

local("everything else leaves Stripe alone and answers the same", async (t) => {
  for (const [name, setup, change, why, adjust, subject = RECEIVED] of [
    // No proof: the mail asks for it.
    [
      "another ID",
      {},
      { reference: "sub_other" },
      /don't name one/,
      undefined,
      PROOF,
    ],
    [
      "PayPal",
      {},
      { reference: "I-ABC123" },
      /don't name one/,
      undefined,
      PROOF,
    ],
    [
      "no ID, other plan",
      {},
      { reference: null, purchase: "ultra" },
      /has the other plan/,
      undefined,
      PROOF,
    ],
    [
      "no ID, ran out",
      { expiresAt: new Date(0) },
      { reference: null },
      /has none paid up/,
      undefined,
      PROOF,
    ],
    [
      "no ID, day 15",
      { days: 15 },
      { reference: null },
      /14 days/,
      undefined,
      PROOF,
    ],
    [
      "no ID, renewed",
      { kind: "renewal" },
      { reference: null },
      /has renewed/,
      undefined,
      PROOF,
    ],
    [
      "no ID, Stripe down",
      {},
      { reference: null },
      /couldn't be checked/,
      (f) => (f.stripe.invoices.retrieve = async () => Promise.reject(Error())),
      PROOF,
    ],
    ["other plan", {}, { purchase: "ultra" }, /the other plan/],
    ["PDF", {}, { purchase: "pdf" }, /automatically\. Find the purchase/],
    ["day 15", { days: 15 }, {}, /more than 14 days/],
    ["renewed", { kind: "renewal" }, {}, /has renewed/],
    ["refunded", { refunded: true }, {}, /refunded already/],
    ["no invoice", { invoiceId: null }, {}, /no payment is stored/],
    ["newer invoice", { customerId: "cus_x" }, {}, /isn't a plain one/],
    [
      "disputed",
      {},
      {},
      /isn't a plain one/,
      (f) => (f.charge.disputed = true),
    ],
    [
      "refunded in part",
      {},
      {},
      /isn't a plain one/,
      (f) => f.refunds.push({ id: "re_1", amount: 1 }),
    ],
    ["upgrade", {}, {}, /more than one/, (f) => f.others.push({ id: "sub_2" })],
    ["ended", {}, {}, /is "canceled"/, (f) => (f.plan.status = "canceled")],
    [
      "Stripe down",
      {},
      {},
      /couldn't be checked/,
      (f) => (f.stripe.invoices.retrieve = async () => Promise.reject(Error())),
    ],
  ]) {
    const f = await bought(t, setup);
    adjust?.(f);
    const answer = await submit(f, change);
    assert.deepEqual(Object.keys(answer), ["receivedAt"], name);
    assert.equal(f.calls.length, 0, name);
    assert.deepEqual(f.planChanges, [], name);
    const [{ receipt, started, notice }] = await storedFor(f.email);
    assert.equal(receipt.subject, subject, name);
    assert.ok(!receipt.text.includes("token="), name);
    assert.equal(started, undefined, name);
    assert.match(notice.text, why, name);
    assert.match(notice.text, /Nothing was cancelled or refunded/, name);
  }
  // Somebody else's address with a real ID.
  const f = await bought(t);
  const email = `other${Date.now()}@example.test`;
  await submit(f, { email });
  assert.equal(f.calls.length, 0);
  assert.match((await storedFor(email))[0].notice.text, /don't name one/);
  // An address nobody knows, without an ID. It waits as long as the others.
  const nobody = `nobody${Date.now()}@example.test`;
  waits.length = 0;
  await submit(f, { email: nobody, reference: null });
  assert.ok(waits[0] > 4_000 && waits[0] <= 5_000);
  const [{ receipt, notice }] = await storedFor(nobody);
  assert.equal(receipt.subject, PROOF);
  assert.match(receipt.text, /E-Mail-Adresse, mit der du gekauft hast/);
  assert.match(notice.text, /no subscription found/);
});

const confirm = (token) => {
  const { confirmWithdrawal } = require("../lib/withdrawal/submitWithdrawal");
  return confirmWithdrawal.run({ data: { token }, rawRequest: {} });
};

/** Sends the form without an ID and reads the token in the mail. */
const linked = async (f) => {
  await submit(f, { reference: null });
  const [{ receipt, notice, id }] = await storedFor(f.email);
  assert.equal(f.calls.length, 0);
  assert.equal(receipt.subject, PROOF);
  assert.match(notice.text, /Do nothing unless the customer replies/);
  const [, token] = receipt.text.match(
    /shop\.example\.test\/de\/cancel-confirm\/\?token=(\S+)/,
  );
  assert.ok(token.startsWith(`w.${id}.`));
  return { token, id };
};

local("without an ID the link refunds and ends it, once", async (t) => {
  const f = await bought(t);
  const { token } = await linked(f);
  // Two taps at once, and one later.
  await Promise.all([confirm(token), confirm(token)]);
  assert.equal(f.calls.length, 1);
  assert.equal(f.planChanges.length, 1);
  assert.deepEqual(await confirm(token), { refunded: true });
  assert.equal(f.calls.length, 1);
  assert.equal((await f.mirror.get()).get("refunded"), true);
  const [stored] = await storedFor(f.email);
  assert.equal(stored.confirmed.subject, REFUNDED);
  assert.match(stored.confirmedStarted.subject, /refund started/);
  assert.match(stored.confirmedNotice.text, /Nothing left to do/);
});

local(
  "the link counts from when the form arrived, and checks again",
  async (t) => {
    const { db } = require("../lib/firebase");
    // Form on day 13, tapped on day 16: still in time.
    const late = await bought(t, { days: 13 });
    const first = await linked(late);
    const doc = db.collection("withdrawals").doc(first.id);
    const shift = 3 * 86_400_000;
    late.charge.created -= shift / 1000;
    const receivedAt = (await doc.get()).get("receivedAt").toDate();
    await doc.update({ receivedAt: new Date(receivedAt - shift) });
    assert.deepEqual(await confirm(first.token), { refunded: true });

    // Disputed in between: proven now, but a person has to look.
    const f = await bought(t);
    const { token, id } = await linked(f);
    f.charge.disputed = true;
    assert.deepEqual(await confirm(token), { refunded: false });
    assert.deepEqual(await confirm(token), { refunded: false });
    assert.equal(f.calls.length, 0);
    const stored = (await storedFor(f.email)).find((s) => s.id === id);
    assert.equal(stored.confirmed.subject, RECEIVED);
    assert.match(stored.confirmedNotice.text, /isn't a plain one.*is proven/);

    // Held for approval after the tap: the page doesn't claim a refund either.
    const held = await bought(t);
    const { token: heldToken } = await linked(held);
    held.stripe.refunds.create = async () =>
      Promise.reject(Object.assign(Error(), { code: "approval_required" }));
    assert.deepEqual(await confirm(heldToken), { refunded: false });
  },
);

local(
  "a link that is wrong, too old or can't be checked does nothing",
  async (t) => {
    const { confirmUrl } = require("../lib/mailLink");
    const { db } = require("../lib/firebase");
    const f = await bought(t);
    const { token, id } = await linked(f);
    for (const bad of [
      undefined,
      "",
      "w.",
      token.slice(2),
      token.slice(0, -1),
      `w.x${token.slice(2)}`,
    ])
      await assert.rejects(confirm(bad), { code: "permission-denied" });
    // Neither form's button takes the other one's link, whatever is put before it.
    const {
      confirmCancellation,
    } = require("../lib/cancellation/submitCancellation");
    await assert.rejects(
      confirmCancellation.run({ data: { token }, rawRequest: {} }),
      { code: "permission-denied" },
    );
    const cancelling = confirmUrl("cancellation", id, "en").split("token=")[1];
    for (const bad of [cancelling, `w.${cancelling}`])
      await assert.rejects(confirm(bad), { code: "permission-denied" });
    // Stripe is down: nothing is used up, and it works the next time.
    const { retrieve } = f.stripe.invoices;
    f.stripe.invoices.retrieve = async () => Promise.reject(Error());
    await assert.rejects(confirm(token), { code: "unavailable" });
    const doc = db.collection("withdrawals").doc(id);
    const { until } = (await doc.get()).get("link");
    await doc.update({ "link.until": new Date(0) });
    f.stripe.invoices.retrieve = retrieve;
    await assert.rejects(confirm(token), { code: "failed-precondition" });
    assert.equal(f.calls.length, 0);
    await doc.update({ "link.until": until });
    assert.deepEqual(await confirm(token), { refunded: true });
  },
);

local("a check that takes too long goes to a person", async (t) => {
  const f = await bought(t);
  f.stripe.invoices.retrieve = () => new Promise(() => {});
  t.mock.method(unlock, "sleep", async () => {});
  await submit(f);
  assert.equal(f.calls.length, 0);
  assert.match(
    (await storedFor(f.email))[0].notice.text,
    /Stripe didn't answer/,
  );
});

local("no refund is claimed that Stripe hasn't made", async (t) => {
  const refuse = (error) => (f) =>
    (f.stripe.refunds.create = async () =>
      Promise.reject(Object.assign(new Error("no"), error)));
  for (const [name, adjust, subject] of [
    [
      "held for approval",
      refuse({ code: "approval_required" }),
      /WAITS FOR APPROVAL/,
    ],
    [
      "held, named as the type",
      refuse({ rawType: "approval_required" }),
      /WAITS FOR APPROVAL/,
    ],
    ["no answer", refuse({ type: "StripeConnectionError" }), /NOT CONFIRMED/],
    ["pending", (f) => (f.status = "pending"), /refund pending/],
    [
      "not ended",
      (f) =>
        (f.stripe.subscriptions.update = async () => Promise.reject(Error())),
      /CHECK THE END/,
    ],
  ]) {
    const f = await bought(t);
    adjust(f);
    await submit(f);
    const [{ receipt, started, notice }] = await storedFor(f.email);
    assert.equal(receipt.subject, RECEIVED, name);
    assert.ok(started, name);
    assert.match(notice.subject, subject, name);
    assert.equal((await f.mirror.get()).get("refunded"), false, name);
  }
});

local(
  "when the last step fails, the team still knows of the refund",
  async (t) => {
    const { db } = require("../lib/firebase");
    const f = await bought(t);
    const { create } = f.stripe.refunds;
    const { runTransaction } = db;
    let paid = 0;
    f.stripe.refunds.create = async (...args) => {
      const refund = await create(...args);
      paid = 1;
      return refund;
    };
    t.mock.method(db, "runTransaction", (run) =>
      // The first one after the refund ends the access, the second has the mails.
      paid && ++paid === 3
        ? Promise.reject(Error())
        : runTransaction.call(db, run),
    );
    await assert.rejects(submit(f));
    assert.equal(f.refunds.length, 1);
    const [{ receipt, started, notice }] = await storedFor(f.email);
    assert.deepEqual([receipt, notice], [undefined, undefined]);
    assert.match(started.text, /the refund may have gone through/);
    // The page says to try again: no second refund, and the receipt arrives.
    await submit(f);
    assert.equal(f.calls.length, 1);
    const again = (await storedFor(f.email))[1];
    assert.equal(again.receipt.subject, RECEIVED);
    assert.match(again.notice.text, /refunded already/);
  },
);

test(
  "an expired withdrawal goes with its mails, and nothing else does",
  { skip: !emulator },
  async () => {
    const { db } = require("../lib/firebase");
    const { deleteExpiredWithdrawals } = require("../lib/withdrawal/retention");
    const run = `ret${Date.now()}`;
    const past = new Date(Date.now() - 60_000);
    const later = new Date(Date.now() + 3_600_000);
    const [withdrawals, mail] = ["withdrawals", "mail"].map((c) =>
      db.collection(c),
    );
    await withdrawals.doc(`${run}_old`).set({ expireAt: past });
    await withdrawals.doc(`${run}_kept`).set({ expireAt: later });
    for (const [id, data] of [
      ["receipt_old", { withdrawal: `${run}_old` }],
      ["team_old", { withdrawal: `${run}_old` }],
      ["resent_old", { withdrawal: `${run}_old` }],
      ["receipt_kept", { withdrawal: `${run}_kept` }],
      // Another feature's mail with a date of its own.
      ["other", { expireAt: past }],
    ]) {
      // Already sent, so no worker picks them up.
      await mail
        .doc(`${run}_${id}`)
        .set({ ...data, delivery: { state: "SUCCESS" } });
    }
    await deleteExpiredWithdrawals.run({});
    // Again: nothing left to do, and nothing breaks.
    await deleteExpiredWithdrawals.run({});
    const left = async (collection) =>
      (await collection.get()).docs
        .map((d) => d.id)
        .filter((id) => id.startsWith(run))
        .map((id) => id.slice(run.length + 1))
        .sort();
    assert.deepEqual(await left(withdrawals), ["kept"]);
    assert.deepEqual(await left(mail), ["other", "receipt_kept"]);
  },
);

test(
  "nobody can read or write withdrawals from a browser",
  { skip: !emulator },
  async () => {
    const base = `http://${process.env.FIRESTORE_EMULATOR_HOST}/v1/projects/demo-refunds/databases/(default)/documents/withdrawals`;
    assert.equal((await fetch(base)).status, 403);
    const write = await fetch(base, { method: "POST", body: '{"fields":{}}' });
    assert.equal(write.status, 403);
  },
);
