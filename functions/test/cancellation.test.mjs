// Run with `npm run build && npm test` in functions/. The part that stores a
// cancellation needs a Firestore emulator, as in withdrawal.test.mjs. Stripe
// is a stand-in throughout.
import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { emulator } from "./fixtures/warnings.mjs";

process.env.APP_ENTITLEMENT_SECRET = "offline-only-".repeat(4);
process.env.CANCELLATIONS_PER_IP = "50";
process.env.CANCELLATIONS_PER_EMAIL = "3";
process.env.CANCELLATIONS_DAILY_LIMIT = "300";

const require = createRequire(import.meta.url);
const {
  CANCELLATION_LANGUAGES,
  CONTRACTS,
  KINDS,
  berlinDay,
  cancellationNotice,
  cancellationReceipt,
  cancellationRecord,
} = require("../lib/cancellation/cancellationMail");
const {
  WITHDRAWAL_LANGUAGES,
  formatReceived,
  withdrawalExpiry,
} = require("../lib/withdrawal/withdrawalMail");
const { SUPPORT } = require("../lib/mailMessages");

const cancellation = {
  kind: "ordinary",
  reason: "",
  name: "Mia $& <b>Muster</b>",
  email: "mia@example.test",
  contract: "ultra",
  reference: "sub_1",
  endDate: "",
  locale: "de",
  receivedAt: new Date("2027-01-02T13:04:05.000Z"),
};
const endsAt = new Date("2027-01-20T10:00:00.000Z");
/** The day, month and year of 20 January 2027 as `locale` writes them. */
const inWords = (at, locale) =>
  new Intl.DateTimeFormat(locale === "zh-hant" ? "zh-Hant" : locale, {
    dateStyle: "long",
    timeZone: "Europe/Berlin",
  }).format(at);

test("the confirmation has the content, the time and the end in every language", () => {
  assert.deepEqual(CANCELLATION_LANGUAGES, WITHDRAWAL_LANGUAGES);
  const subjects = new Set();
  for (const locale of CANCELLATION_LANGUAGES) {
    for (const kind of KINDS) {
      const c = {
        ...cancellation,
        locale,
        kind,
        reason: kind === "good_cause" ? "It never worked" : "",
      };
      const m = cancellationReceipt(c, endsAt);
      subjects.add(m.subject);
      const record = cancellationRecord(c);
      assert.ok(m.text.includes(c.name), locale);
      assert.ok(!m.html.includes("<b>Muster"), locale);
      for (const body of [m.text, m.html]) {
        for (const fact of [
          c.email,
          "sub_1",
          "WhatsAnalyze Ultra",
          c.reason,
          record.via,
          formatReceived(c.receivedAt, locale),
          inWords(endsAt, locale),
        ]) {
          assert.ok(body.includes(fact), `${locale}: ${fact}`);
        }
        assert.ok(body.includes(record.declaration), locale);
        assert.doesNotMatch(body, /[{}]|undefined/, locale);
        // Stripe has it, so there is nothing to say about Apple or PayPal.
        assert.doesNotMatch(body, /Apple|PayPal/, locale);
      }
    }
    const [ordinary, goodCause] = KINDS.map(
      (kind) =>
        cancellationRecord({ ...cancellation, locale, kind }).declaration,
    );
    assert.notEqual(ordinary, goodCause, locale);
  }
  assert.equal(subjects.size, CANCELLATION_LANGUAGES.length);
});

test("without a match the mail promises the date and says how Apple and PayPal end", () => {
  for (const locale of CANCELLATION_LANGUAGES) {
    for (const endDate of ["", "2027-06-30"]) {
      const m = cancellationReceipt({ ...cancellation, locale, endDate });
      for (const body of [m.text, m.html]) {
        assert.ok(
          body.includes("https://apps.apple.com/account/subscriptions"),
        );
        assert.match(body, /PayPal/, locale);
        assert.doesNotMatch(body, /[{}]|undefined/, locale);
        const wanted = inWords(new Date("2027-06-30T12:00:00Z"), locale);
        assert.equal(body.includes(wanted), Boolean(endDate), locale);
      }
    }
  }
});

test("nobody is asked to stay, and the portal isn't mentioned", () => {
  const mails = [undefined, endsAt].map((end) =>
    cancellationReceipt({ ...cancellation, locale: "en" }, end),
  );
  for (const { text } of mails) {
    assert.doesNotMatch(text, /stay|pause|discount|offer|manage|portal/i);
  }
});

test("a reason can't be used to mail strangers links", () => {
  const c = {
    ...cancellation,
    kind: "good_cause",
    reason: "Look at https://evil.test and www.evil.test",
  };
  const { text, html } = cancellationReceipt(c, endsAt);
  for (const body of [text, html]) {
    assert.ok(body.includes("Look at evil.test and evil.test"));
  }
  // The team reads what was written.
  assert.ok(cancellationNotice(c, { endsAt }).text.includes(c.reason));
});

test("the team hears why Stripe wasn't touched and what to do", () => {
  const why = "no subscription ID was given";
  const found = {
    subscriptionId: "sub_9",
    plan: "pro",
    expiresAt: new Date("2027-02-01T12:00:00Z"),
  };
  const m = cancellationNotice(cancellation, { why }, found);
  assert.equal(m.subject, "Cancellation (Kündigung): WhatsAnalyze Ultra");
  assert.ok(m.html.includes("&lt;b&gt;Muster"));
  assert.ok(m.text.includes(`Nothing was changed in Stripe: ${why}.`));
  assert.ok(m.text.includes("sub_9 (WhatsAnalyze Pro, paid until 1 February"));
  assert.ok(m.text.includes("until 31 December 2033, then delete"));
  assert.ok(m.text.includes("refund a payment that went through after it"));
  assert.ok(!m.text.includes("Check the reason"));

  const none = cancellationNotice(
    { ...cancellation, endDate: "2027-06-30" },
    { why },
  );
  assert.ok(none.text.includes("No paid-up Stripe subscription under this"));
  assert.ok(none.text.includes("Contract ends: June 30, 2027"));
  // It goes on until that day, so payments until then are right.
  assert.ok(!none.text.includes("refund a payment"));

  const cause = { ...cancellation, kind: "good_cause", reason: "Broken" };
  const stopped = cancellationNotice(cause, { endsAt }).text;
  assert.ok(stopped.includes("the subscription ends on 20 January 2027"));
  assert.ok(stopped.includes("Check the reason"));
  assert.ok(!stopped.includes("Nothing was changed"));
});

test("a day is a day in Germany", () => {
  assert.equal(berlinDay(new Date("2027-01-31T22:59:59Z")), "2027-01-31");
  assert.equal(berlinDay(new Date("2027-01-31T23:00:00Z")), "2027-02-01");
  assert.equal(CONTRACTS.length, 2);
});

/** A subscription in Firestore and at Stripe, paid until `days` from now. */
const subscriber = async (t, { plan = "ultra", days = 20, ...stripe } = {}) => {
  const { db } = require("../lib/firebase");
  const common = require("../lib/stripe/common");
  const suffix = `${Date.now()}${Math.random().toString(36).slice(2, 8)}`;
  const period = Math.floor(Date.now() / 1000) + days * 24 * 3600;
  const subscription = {
    id: `sub_${suffix}`,
    status: "active",
    schedule: null,
    cancel_at: null,
    cancel_at_period_end: false,
    items: { data: [{ current_period_end: period }] },
    ...stripe,
  };
  const email = `Mia${suffix}@example.test`;
  await db
    .collection("subscriptions")
    .doc(`cus_${suffix}`)
    .set({
      customerId: `cus_${suffix}`,
      subscriptionId: subscription.id,
      email,
      emailLower: email.toLowerCase(),
      plan,
      expiresAt: new Date(period * 1000),
    });
  const changes = [];
  const api = {
    subscriptions: {
      retrieve: async (id) => {
        assert.equal(id, subscription.id);
        return structuredClone(subscription);
      },
      update: async (id, params) => {
        assert.equal(id, subscription.id);
        assert.equal(subscription.schedule, null, "Stripe refuses that");
        changes.push(params);
        Object.assign(subscription, params, { cancel_at: period });
        return structuredClone(subscription);
      },
    },
    subscriptionSchedules: {
      release: async (id) => {
        assert.equal(id, subscription.schedule, "released already");
        subscription.schedule = null;
      },
    },
  };
  t.mock.method(common, "getStripe", () => api);
  return {
    email,
    id: subscription.id,
    paidUntil: new Date(period * 1000),
    changes,
    api,
    subscription,
  };
};

let calls = 0;
const send = (
  data,
  ip = `2001:db8::${process.pid.toString(16)}:${++calls}`,
) => {
  const {
    submitCancellation,
  } = require("../lib/cancellation/submitCancellation");
  return submitCancellation.run({
    data: {
      kind: "ordinary",
      reason: null,
      name: "  Mia\n Muster ",
      contract: "ultra",
      reference: null,
      endDate: null,
      locale: "de",
      ...data,
    },
    rawRequest: { headers: { "x-forwarded-for": ip }, ip },
  });
};

/** What one address left behind: documents, and mails to it and the team. */
const stored = async (email) => {
  const { db } = require("../lib/firebase");
  const { docs } = await db
    .collection("cancellations")
    .where("email", "==", email)
    .get();
  return Promise.all(
    docs.map(async (doc) => {
      const mail = async (id) =>
        (await db.collection("mail").doc(id).get()).data();
      return {
        id: doc.id,
        ...doc.data(),
        confirmation: await mail(`cancellation_${doc.id}`),
        notice: await mail(`cancellation_${doc.id}_team`),
      };
    }),
  );
};

const local = (name, fn) => test(name, { skip: !emulator }, fn);

local(
  "email and ID that match end the subscription with its paid period",
  async (t) => {
    const s = await subscriber(t);
    // Typed in another case than at the checkout.
    const email = s.email.toLowerCase();
    const answer = await send({ email, reference: ` ${s.id} ` });
    assert.deepEqual(Object.keys(answer), ["receivedAt"]);
    assert.ok(Math.abs(Date.now() - new Date(answer.receivedAt)) < 60_000);
    assert.deepEqual(s.changes, [{ cancel_at_period_end: true }]);

    const [doc] = await stored(email);
    assert.equal(doc.name, "Mia Muster");
    assert.equal(doc.receivedAt.toDate().toISOString(), answer.receivedAt);
    assert.equal(doc.endsAt.toDate().getTime(), s.paidUntil.getTime());
    assert.equal(
      doc.expireAt.toDate().toISOString(),
      withdrawalExpiry(new Date(answer.receivedAt)).toISOString(),
    );
    assert.equal(doc.confirmation.to, email);
    assert.equal(doc.confirmation.cancellation, doc.id);
    for (const at of [
      formatReceived(new Date(answer.receivedAt), "de"),
      inWords(s.paidUntil, "de"),
    ]) {
      assert.ok(doc.confirmation.message.text.includes(at), at);
    }
    // Done by itself, so nobody has to do anything.
    assert.equal(doc.notice, undefined);

    // Sent again: the same end, and Stripe isn't changed twice.
    await send({ email, reference: s.id });
    assert.equal(s.changes.length, 1);
    const again = await stored(email);
    assert.equal(again.length, 2);
    for (const { endsAt: end } of again) {
      assert.equal(end.toDate().getTime(), s.paidUntil.getTime());
    }
  },
);

local(
  "a yearly plan ends with the year, its schedule released first",
  async (t) => {
    const s = await subscriber(t, { days: 200, schedule: "sub_sched_1" });
    await send({ email: s.email, reference: s.id });
    assert.equal(s.subscription.schedule, null);
    assert.deepEqual(s.changes, [{ cancel_at_period_end: true }]);
    const [doc] = await stored(s.email);
    assert.equal(doc.endsAt.toDate().getTime(), s.paidUntil.getTime());
  },
);

local(
  "what isn't clear is left to a person, and the page answers the same",
  async (t) => {
    const later = (days) => berlinDay(new Date(Date.now() + days * 86_400_000));
    for (const [name, setup, change, why] of [
      ["no ID", {}, { reference: null }, "no subscription ID"],
      ["another ID", {}, { reference: "sub_other" }, "ID and email don't name"],
      ["PayPal", {}, { reference: "I-ABC123" }, "ID and email don't name"],
      ["other plan", {}, { contract: "pro" }, "the other plan"],
      ["past due", { status: "past_due" }, {}, 'is "past_due"'],
      ["ended", { status: "canceled" }, {}, 'is "canceled"'],
      ["later date", {}, { endDate: later(40) }, "beyond the period"],
    ]) {
      const s = await subscriber(t, setup);
      const answer = await send({ email: s.email, reference: s.id, ...change });
      assert.deepEqual(Object.keys(answer), ["receivedAt"], name);
      assert.deepEqual(s.changes, [], name);
      const [doc] = await stored(s.email);
      assert.equal(doc.endsAt, null, name);
      assert.ok(doc.notice.message.text.includes(why), name);
      assert.ok(doc.notice.message.text.includes(s.id), name);
      assert.equal(doc.notice.to, SUPPORT);
      assert.equal(doc.notice.replyTo, s.email);
      assert.equal(doc.notice.cancellation, doc.id);
      assert.match(doc.confirmation.message.text, /PayPal/, name);
      // The customer isn't told whether we found something.
      assert.ok(!doc.confirmation.message.text.includes(why), name);
    }

    // Somebody else's ID with one's own address, and an address nobody has.
    const s = await subscriber(t);
    const stranger = `x${s.email}`;
    const answer = await send({ email: stranger, reference: s.id });
    assert.deepEqual(Object.keys(answer), ["receivedAt"]);
    assert.deepEqual(s.changes, []);
    const [doc] = await stored(stranger);
    assert.ok(
      doc.notice.message.text.includes("No paid-up Stripe subscription"),
    );
  },
);

local("a date within the paid period ends it with the period", async (t) => {
  const s = await subscriber(t);
  for (const endDate of [berlinDay(new Date()), berlinDay(s.paidUntil)]) {
    await send({ email: s.email, reference: s.id, endDate });
  }
  assert.equal(s.changes.length, 1);
  for (const doc of await stored(s.email)) {
    assert.equal(doc.endsAt.toDate().getTime(), s.paidUntil.getTime());
    assert.equal(doc.notice, undefined);
  }
});

local(
  "good cause stops the renewal, and a person checks the reason",
  async (t) => {
    const s = await subscriber(t);
    const reason =
      "Seit Montag geht nichts mehr.\nwww.whatsanalyze.com ist leer.";
    await send({ email: s.email, reference: s.id, kind: "good_cause", reason });
    assert.equal(s.changes.length, 1);
    const [doc] = await stored(s.email);
    assert.equal(doc.reason, reason);
    assert.ok(doc.notice.message.text.includes(reason));
    assert.ok(doc.notice.message.text.includes("The renewal is off"));
    assert.ok(doc.confirmation.message.text.includes("ob der Vertrag früher"));
  },
);

local(
  "Stripe failing once is tried again, failing twice goes to a person",
  async (t) => {
    t.mock.method(console, "error", () => {});
    const s = await subscriber(t);
    const { retrieve } = s.api.subscriptions;
    let failures = 1;
    s.api.subscriptions.retrieve = async (id) => {
      if (failures-- > 0) throw new Error("connection lost");
      return retrieve(id);
    };
    await send({ email: s.email, reference: s.id });
    assert.equal(s.changes.length, 1);

    const other = await subscriber(t);
    other.api.subscriptions.retrieve = async () => {
      throw new Error("down");
    };
    await send({ email: other.email, reference: other.id });
    const [doc] = await stored(other.email);
    assert.equal(doc.endsAt, null);
    assert.ok(doc.notice.message.text.includes("refused or didn't answer"));
  },
);

local(
  "asks for what the form asks for, and keeps no reason nobody needs",
  async (t) => {
    const s = await subscriber(t);
    const { email } = s;
    for (const [change, code] of [
      [{ kind: "whatever" }, "invalid_kind"],
      [{ kind: "good_cause" }, "invalid_reason"],
      [{ kind: "good_cause", reason: "  " }, "invalid_reason"],
      [{ name: " " }, "invalid_name"],
      [{ name: "Win at https://evil.test" }, "invalid_name"],
      [{ email: "mia" }, "invalid_email"],
      [{ contract: "pdf" }, "invalid_contract"],
      [{ reference: "www.evil.test" }, "invalid_reference"],
      [{ endDate: "2027-02-30" }, "invalid_endDate"],
      [{ endDate: "tomorrow" }, "invalid_endDate"],
    ]) {
      await assert.rejects(send({ email, ...change }), { message: code });
    }
    assert.deepEqual(await stored(email), []);

    await send({ email, reason: "none of your business", locale: "xx" });
    const [doc] = await stored(email);
    assert.equal(doc.reason, "");
    assert.equal(doc.locale, "en");

    // Too many: an error the page can show, not a quiet drop.
    await send({ email });
    await send({ email });
    await assert.rejects(send({ email }), { code: "resource-exhausted" });
    assert.equal((await stored(email)).length, 3);
  },
);

local(
  "an expired cancellation goes with its mails, and nothing else does",
  async () => {
    const { db } = require("../lib/firebase");
    const { deleteExpiredWithdrawals } = require("../lib/withdrawal/retention");
    const run = `cret${Date.now()}`;
    const cancellations = db.collection("cancellations");
    const mail = db.collection("mail");
    const at = (ms) => ({ expireAt: new Date(Date.now() + ms) });
    await cancellations.doc(`${run}_old`).set(at(-60_000));
    await cancellations.doc(`${run}_kept`).set(at(3_600_000));
    for (const [id, data] of [
      ["confirmation_old", { cancellation: `${run}_old` }],
      ["team_old", { cancellation: `${run}_old` }],
      ["confirmation_kept", { cancellation: `${run}_kept` }],
      ["other", at(-60_000)],
    ]) {
      // Already sent, so no worker picks them up.
      await mail
        .doc(`${run}_${id}`)
        .set({ ...data, delivery: { state: "SUCCESS" } });
    }
    await deleteExpiredWithdrawals.run({});
    const left = async (collection) =>
      (await collection.get()).docs
        .map((d) => d.id)
        .filter((id) => id.startsWith(run))
        .map((id) => id.slice(run.length + 1))
        .sort();
    assert.deepEqual(await left(cancellations), ["kept"]);
    assert.deepEqual(await left(mail), ["confirmation_kept", "other"]);
  },
);

local("nobody can read or write cancellations from a browser", async () => {
  const base = `http://${process.env.FIRESTORE_EMULATOR_HOST}/v1/projects/demo-refunds/databases/(default)/documents/cancellations`;
  assert.equal((await fetch(base)).status, 403);
  const write = await fetch(base, { method: "POST", body: '{"fields":{}}' });
  assert.equal(write.status, 403);
});
