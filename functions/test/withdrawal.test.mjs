// Run with `npm run build && npm test` in functions/. The part that stores a
// withdrawal needs a Firestore emulator, as in fraud-warnings-emulator.test.mjs.
import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { emulator } from "./fixtures/warnings.mjs";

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
  withdrawalNotice,
  withdrawalReceipt,
} = require("../lib/withdrawal/withdrawalMail");
const { CONSENT_COPY } = require("../lib/legal/checkoutConsent");
const { SUPPORT } = require("../lib/mailMessages");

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
    const m = withdrawalReceipt({ ...withdrawal, locale });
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
  const m = withdrawalReceipt({ ...withdrawal, reference: "" });
  assert.ok(!m.text.includes("Abo-ID"));
});

test("the team hears by when the money is due, in its own language", () => {
  const m = withdrawalNotice(withdrawal);
  assert.equal(
    m.subject,
    "Withdrawal (Widerruf): WhatsAnalyze Ultra (subscription)",
  );
  assert.ok(m.text.includes("16 January 2027"));
  assert.ok(m.text.includes("Nothing was cancelled or refunded"));
  assert.ok(m.html.includes("&lt;b&gt;Muster"));
  // A subscription goes back in full; for a PDF it depends on the consent.
  assert.ok(m.text.includes("refund it in full"));
  const pdf = withdrawalNotice({ ...withdrawal, purchase: "pdf" });
  assert.ok(pdf.text.includes("refund what is due by 16 January 2027"));
  assert.ok(!pdf.text.includes("subscription;"));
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
    const m = withdrawalNotice({
      ...withdrawal,
      receivedAt: new Date(arrived),
    });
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
