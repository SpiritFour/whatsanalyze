// Run with `npm run build && npm test` in functions/. The part that stores a
// cancellation needs a Firestore emulator, as in withdrawal.test.mjs. Stripe
// and PayPal are stand-ins throughout.
import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { emulator } from "./fixtures/warnings.mjs";

process.env.APP_ENTITLEMENT_SECRET = "offline-only-".repeat(4);
process.env.CANCELLATIONS_PER_IP = "50";
process.env.CANCELLATIONS_PER_EMAIL = "3";
process.env.CANCELLATIONS_DAILY_LIMIT = "300";
process.env.PAYPAL_CLIENT_ID = "offline-only";
process.env.PAYPAL_SECRET = "offline-only";
process.env.PAYPAL_API_BASE = "https://paypal.example.test";

const require = createRequire(import.meta.url);
const {
  CANCELLATION_LANGUAGES,
  CONTRACTS,
  KINDS,
  berlinDay,
  cancellationNotice,
  cancellationReceipt,
  cancellationRecord,
  endsText,
} = require("../lib/cancellation/cancellationMail");
const {
  WITHDRAWAL_LANGUAGES,
  formatReceived,
  withdrawalExpiry,
} = require("../lib/withdrawal/withdrawalMail");
const { SUPPORT } = require("../lib/mailMessages");

// The wait that makes every answer take as long as the others.
const waits = [];
require("../lib/app/unlock").sleep = async (ms) => void waits.push(ms);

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
      const m = cancellationReceipt(c, { endsAt });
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

test("with a matching ID the mail promises the date and says how Apple and PayPal end", () => {
  for (const locale of CANCELLATION_LANGUAGES) {
    for (const endDate of ["", "2027-06-30"]) {
      const m = cancellationReceipt(
        { ...cancellation, locale, endDate },
        { proven: true },
      );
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

test("without proof no mail promises an end, and those without an ID ask for it", () => {
  // What a mail with a matching ID says, sentence by sentence.
  const paragraphs = (...args) =>
    cancellationReceipt(...args).text.split("\n\n");
  const promises = (c) =>
    paragraphs(c, { proven: true })
      .filter((l) => !paragraphs(c, { endsAt }).includes(l))
      .filter((l) => !l.includes("apps.apple.com"));
  for (const locale of CANCELLATION_LANGUAGES) {
    for (const endDate of ["", "2027-06-30"]) {
      for (const kind of KINDS) {
        const c = { ...cancellation, locale, endDate, kind, reason: "Broken" };
        // The end, PayPal's payments, and a look at the reason.
        assert.equal(promises(c).length, kind === "good_cause" ? 3 : 2, locale);
        const none = { ...c, reference: "" };
        const mails = [
          [none, {}],
          [none, { ask: true }],
          [c, { ask: true }],
          [{ ...c, reference: "I-ABC123" }, { ask: true }],
          [{ ...c, reference: "I-ABC123" }, {}],
        ].map(([data, ending]) => cancellationReceipt(data, ending, "", "r1"));
        assert.equal(new Set(mails.map(({ text }) => text)).size, 5);
        for (const [i, m] of mails.entries()) {
          for (const promise of promises(c)) {
            assert.ok(!m.text.split("\n\n").includes(promise), promise);
          }
          // The receipt stays: what arrived, and when.
          for (const body of [m.text, m.html]) {
            assert.ok(body.includes(cancellationRecord(c).declaration), locale);
            assert.ok(body.includes(formatReceived(c.receivedAt, locale)));
            assert.ok(body.includes("Ref: r1"), locale);
            assert.doesNotMatch(body, /[{}]|undefined/, locale);
          }
          // Asked before anything else, and in the subject. An ID we couldn't
          // look up isn't asked for again, and PayPal's is described as such.
          const asked = m.text.search(/Subscription Confirmation|[“„«「] ?I-/);
          const unchecked = i === 4;
          assert.equal(asked > 0, !unchecked, locale);
          assert.equal(/sub_[^1]/.test(m.text), i < 3, locale);
          assert.ok(asked < m.text.indexOf(cancellationRecord(c).declaration));
          assert.equal(
            m.subject === cancellationReceipt(c, { endsAt }).subject,
            unchecked,
            locale,
          );
        }
      }
    }
  }

  // The same in the words of two languages.
  const text = (locale, ending) =>
    cancellationReceipt({ ...cancellation, locale, reference: "" }, ending)
      .text;
  assert.match(text("de"), /nenn uns deine Abo-ID[^]*erst, wenn du uns so/);
  assert.match(text("en"), /with your subscription ID[^]*only end your/);

  // It ends already, but nobody checks a reason before the proof.
  const cause = { ...cancellation, reference: "", kind: "good_cause" };
  const ends = cancellationReceipt(cause, { endsAt }).text;
  assert.match(ends, /nenn uns deine Abo-ID[^]*endet am 20\. Januar 2027/);
  assert.match(ends, /Grund prüfen wir, sobald feststeht/);
  assert.doesNotMatch(ends, /läuft unverändert weiter/);
});

test("every mail to the customer and to the team has the reference", () => {
  for (const ending of [
    { endsAt },
    { endsAt, proven: true },
    { why: "x", proven: true },
    { why: "x" },
    { why: "x", ask: true },
    { why: "x", link: { until: endsAt } },
  ]) {
    for (const kind of KINDS) {
      const c = { ...cancellation, kind };
      const team = cancellationNotice(c, ending, null, { reference: "r1" });
      for (const m of [cancellationReceipt(c, ending, LINK, "r1"), team]) {
        assert.match(m.text, /^Ref: r1$/m);
        assert.match(m.html, /<(p|li)>Ref: r1</);
      }
    }
  }
});

const LINK = "https://shop.example.test/cancel-confirm/?token=a.b";

test("the mail has the link, or asks for the ID, in every language", () => {
  const pages = new Set();
  for (const locale of CANCELLATION_LANGUAGES) {
    const c = { ...cancellation, locale };
    const until = new Date("2027-01-09T13:04:05.000Z");
    const link = cancellationReceipt(c, { link: { until } }, LINK, "r1");
    assert.ok(link.html.includes(`<a href="${LINK}">`), locale);
    assert.ok(link.text.includes(`\n\n${LINK}\n\n`), locale);
    // Asks for the tap, and says so before anything else.
    assert.notEqual(link.subject, cancellationReceipt(c).subject, locale);
    assert.ok(
      link.text.indexOf(LINK) <
        link.text.indexOf(cancellationRecord(c).declaration),
    );
    const ask = cancellationReceipt(c, { ask: true }, "", "r1");
    for (const body of [link.text, link.html]) {
      assert.ok(body.includes(formatReceived(until, locale)), locale);
      // We know it is at Stripe.
      assert.doesNotMatch(body, /Apple|PayPal/, locale);
      // The other two ways: a reply that names the mail, or the ID.
      assert.ok(body.includes("Ref: r1"), locale);
      assert.match(body, /sub_[^1]/, locale);
      assert.match(body, /Subscription Confirmation - WhatsAnalyze Ultra/);
    }
    for (const body of [ask.text, ask.html]) {
      // They may have bought the other plan.
      assert.match(body, /Subscription Confirmation(?! - )/);
      assert.match(body, /sub_[^1]/, locale);
      assert.match(body, /Apple[^]*PayPal/, locale);
      assert.ok(!body.includes(LINK));
    }
    for (const body of [link.text, link.html, ask.text, ask.html]) {
      assert.ok(body.includes(formatReceived(c.receivedAt, locale)), locale);
      assert.ok(body.includes(cancellationRecord(c).declaration), locale);
      assert.doesNotMatch(body, /[{}]|undefined/, locale);
    }
    pages.add(endsText(endsAt, locale));
  }
  assert.equal(pages.size, CANCELLATION_LANGUAGES.length);
});

test("nobody is asked to stay, and the portal isn't mentioned", () => {
  const c = { ...cancellation, locale: "en" };
  const mails = [
    cancellationReceipt(c),
    cancellationReceipt(c, { proven: true }),
    cancellationReceipt({ ...c, reference: "" }),
    cancellationReceipt(c, { endsAt }),
    cancellationReceipt(c, { ask: true }),
    cancellationReceipt(c, { link: { until: endsAt } }, LINK),
  ];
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
  const { text, html } = cancellationReceipt(c, { endsAt });
  for (const body of [text, html]) {
    assert.ok(body.includes("Look at evil.test and evil.test"));
  }
  // The team reads what was written.
  assert.ok(cancellationNotice(c, { endsAt }).text.includes(c.reason));
});

test("the team hears why Stripe wasn't touched and what to do", () => {
  const why = "the ID belongs to the other plan";
  const found = {
    subscriptionId: "sub_9",
    plan: "pro",
    expiresAt: new Date("2027-02-01T12:00:00Z"),
  };
  const m = cancellationNotice(cancellation, { why, proven: true }, found);
  assert.equal(m.subject, "Cancellation (Kündigung): WhatsAnalyze Ultra");
  assert.ok(m.html.includes("&lt;b&gt;Muster"));
  assert.ok(
    m.text.includes(
      `Nothing was changed in Stripe: ${why}. End it by hand before the next payment.`,
    ),
  );
  assert.doesNotMatch(m.text, /Do not end it|proof|proven/);
  assert.ok(m.text.includes("sub_9 (WhatsAnalyze Pro, paid until 1 February"));
  assert.ok(m.text.includes("until 31 December 2033, then delete"));
  assert.ok(m.text.includes("refund a payment that went through after it"));
  assert.ok(!m.text.includes("Check the reason"));

  const none = cancellationNotice(
    { ...cancellation, endDate: "2027-06-30" },
    { why, proven: true },
  );
  assert.ok(none.text.includes("No paid-up Stripe subscription under this"));
  assert.ok(none.text.includes("Contract ends: June 30, 2027"));
  // It goes on until that day, so payments until then are right.
  assert.ok(!none.text.includes("refund a payment"));

  const cause = { ...cancellation, kind: "good_cause", reason: "Broken" };
  const stopped = cancellationNotice(cause, { endsAt, proven: true }).text;
  assert.ok(stopped.includes("the subscription ends on 20 January 2027"));
  assert.ok(stopped.includes("Check the reason"));
  assert.ok(!stopped.includes("Nothing was changed"));
  assert.ok(!stopped.includes("proven"));
});

test("without proof the team is told not to end it, and what proof is", () => {
  const why = "no subscription ID was given, and the address has several";
  const c = { ...cancellation, reference: "" };
  const cause = { ...c, kind: "good_cause", reason: "Broken" };
  const paypal = { ...c, reference: "I-ABC123" };
  for (const [data, ending] of [
    [c, { why }],
    [c, { why, ask: true }],
    [cause, { why }],
    [cause, { endsAt }],
    [paypal, { why }],
    [paypal, { why, ask: true }],
  ]) {
    const { text } = cancellationNotice(data, ending, null, {
      reference: "r1",
    });
    // First the proof, then everything that ends or refunds something.
    assert.match(
      text,
      /Do not end it[^]*until the customer has proven it is them[^]*reply that comes from mia@example\.test and quotes our mail or "Ref: r1"[^]*Once (it|that) is proven:[^]*Answer the customer with the end date/,
    );
    assert.doesNotMatch(
      text.split(/Once (?:it|that) is proven:/)[0],
      /cancel it/,
    );
    assert.doesNotMatch(text, /by hand/);
    // What it says about our mail is true.
    const unchecked = data === paypal && !ending.ask;
    const asked = !unchecked;
    const mail = cancellationReceipt(data, ending).text;
    assert.equal(mail.includes("deine Abo-ID. Lass den Text"), asked);
    assert.equal(text.includes("The customer was asked for"), asked);
    assert.equal(text.includes("so ask for it"), !asked);
    assert.equal(
      text.includes("Look up I-ABC123 in the PayPal account first"),
      unchecked,
    );
    assert.ok(
      text.includes(
        `Nothing was changed in ${data === paypal ? "PayPal" : "Stripe"}`,
      ) || ending.endsAt,
    );
  }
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
        endMail: await mail(`cancellation_${doc.id}_confirmed`),
        endNotice: await mail(`cancellation_${doc.id}_confirmed_team`),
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
    assert.ok(doc.confirmation.message.text.includes(`\nRef: ${doc.id}\n`));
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
      [
        "no ID, other plan",
        {},
        { reference: null, contract: "pro" },
        "has the other plan",
      ],
      [
        "no ID, paid up no more",
        { days: -1 },
        { reference: null },
        "has none paid up",
      ],
      [
        "no ID, past due",
        { status: "past_due" },
        { reference: null },
        'is "past_due"',
      ],
      [
        "no ID, later date",
        {},
        { reference: null, endDate: later(40) },
        "beyond the period",
      ],
      ["another ID", {}, { reference: "sub_other" }, "ID and email don't name"],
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
      assert.equal(
        doc.notice.message.text.includes(s.id),
        setup.days !== -1,
        name,
      );
      assert.equal(doc.link, undefined, name);
      // Without proof it is asked for.
      assert.equal(
        doc.confirmation.message.text.includes("Betreff"),
        name === "another ID" || name.startsWith("no ID"),
        name,
      );
      // The customer and the team have the same one.
      for (const { message } of [doc.confirmation, doc.notice]) {
        assert.match(message.text, new RegExp(`^Ref: ${doc.id}$`, "m"), name);
      }
      // Only an ID that matches the email is proof.
      const proven = ["other plan", "past due", "ended", "later date"];
      assert.match(
        doc.notice.message.text,
        proven.includes(name) ? /End it by hand before/ : /Do not end it until/,
        name,
      );
      assert.equal(doc.notice.to, SUPPORT);
      assert.equal(doc.notice.replyTo, s.email);
      assert.equal(doc.notice.cancellation, doc.id);
      assert.match(doc.confirmation.message.text, /PayPal/, name);
      assert.equal(
        /Dein Vertrag (endet|soll)/.test(doc.confirmation.message.text),
        proven.includes(name),
        name,
      );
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
    assert.ok(doc.notice.message.text.includes("The customer was asked for"));
    // The same question whether the ID exists or not, and no word about it.
    assert.match(doc.confirmation.message.text, /nicht gefunden[^]*Betreff/);
    // An answer reaches support (sendMail.ts), as no other address is set.
    assert.equal(doc.confirmation.replyTo, undefined);
  },
);

/** A subscription at PayPal, paid until `days` from now. */
const paypalSubscriber = (t, { days = 20, status = "ACTIVE" } = {}) => {
  const suffix = `${Date.now()}${Math.random().toString(36).slice(2, 8)}`;
  const paidUntil = new Date(
    Math.floor(Date.now() / 1000 + days * 86_400) * 1000,
  );
  const s = {
    id: `I-${suffix.toUpperCase()}`,
    email: `Pia${suffix}@example.test`,
    paidUntil,
    status,
    cancels: 0,
    // What a request is answered with instead, by method.
    fails: {},
  };
  t.mock.method(globalThis, "fetch", async (url, { method = "GET" } = {}) => {
    const { origin, pathname } = new URL(url);
    assert.equal(origin, "https://paypal.example.test");
    if (pathname === "/v1/oauth2/token")
      return Response.json({ access_token: "token" });
    if (s.fails[method]) return new Response("", { status: s.fails[method] });
    const [, id, cancel] = pathname.match(/subscriptions\/([^/]+)(\/cancel)?$/);
    if (id.toUpperCase() !== s.id) return new Response("", { status: 404 });
    if (!cancel)
      return Response.json({
        id: s.id,
        status: s.status,
        subscriber: { email_address: s.email },
        // PayPal leaves the date out once nothing will be charged.
        billing_info:
          s.status === "ACTIVE"
            ? { next_billing_time: paidUntil.toISOString() }
            : {},
      });
    assert.equal(method, "POST");
    if (s.status !== "ACTIVE") return new Response("", { status: 422 });
    s.cancels++;
    s.status = "CANCELLED";
    return new Response(null, { status: 204 });
  });
  return s;
};
const paypal = { contract: "pro" };
const paypalLogin = (id) =>
  require("../lib/paypal/verifyPaypalSubscription").lookupPaypalSubscription(
    id,
  );

local(
  "a PayPal ID that matches ends it there, and access lasts as paid",
  async (t) => {
    const s = paypalSubscriber(t);
    const email = s.email.toLowerCase();
    // Twice at once, and again later.
    const data = { ...paypal, email, reference: s.id.toLowerCase() };
    await Promise.all([send(data), send(data)]);
    await send(data);
    assert.equal(s.cancels, 1);
    const docs = await stored(email);
    assert.equal(docs.length, 3);
    for (const doc of docs) {
      assert.equal(doc.endsAt.toDate().getTime(), s.paidUntil.getTime());
      const { text } = doc.confirmation.message;
      assert.ok(text.includes(endsText(s.paidUntil, "de")));
      assert.doesNotMatch(text, /PayPal/);
      assert.equal(doc.notice, undefined);
    }
    const login = await paypalLogin(s.id);
    assert.equal(login.isValid, true);
    assert.equal(login.expiresAt, s.paidUntil.toISOString());

    // Over once the paid period is.
    const { db } = require("../lib/firebase");
    const kept = db.collection("paypalPaidUntil").doc(s.id);
    await kept.update({ expireAt: new Date(Date.now() - 1000) });
    assert.equal((await paypalLogin(s.id)).isValid, false);
    const { deleteExpiredWithdrawals } = require("../lib/withdrawal/retention");
    await deleteExpiredWithdrawals.run({});
    assert.equal((await kept.get()).exists, false);
  },
);

local("good cause at PayPal: a person still checks the reason", async (t) => {
  const s = paypalSubscriber(t);
  const cause = { kind: "good_cause", reason: "Kaputt" };
  await send({ ...paypal, ...cause, email: s.email, reference: s.id });
  assert.equal(s.cancels, 1);
  const [doc] = await stored(s.email);
  assert.match(doc.notice.message.text, /refund the rest[^.]*in PayPal/);
  assert.doesNotMatch(doc.notice.message.text, /Stripe|proven/);
  assert.match(doc.confirmation.message.text, /ob der Vertrag früher/);
});

local("a PayPal ID that doesn't match ends nothing, and asks", async (t) => {
  const s = paypalSubscriber(t);
  const texts = [];
  for (const [email, reference] of [
    [`x${s.email}`, s.id],
    [`y${s.email}`, "I-NOBODYS"],
    [`z${s.email}`, "I-../wrong"],
  ]) {
    await send({ ...paypal, email, reference });
    const [doc] = await stored(email);
    assert.equal(doc.endsAt, null);
    const { text } = doc.confirmation.message;
    assert.match(text, /nicht gefunden[^]*„I-“[^]*beenden wir nichts/);
    assert.doesNotMatch(text, /Betreff|Wir prüfen zuerst/);
    assert.match(doc.notice.message.text, /Do not end it until/);
    assert.ok(doc.notice.message.text.includes("The customer was asked for"));
    texts.push(
      [email, reference, doc.id].reduce(
        (all, own) => all.replaceAll(own, ""),
        text,
      ),
    );
  }
  // Nobody learns that the ID exists under another address.
  const sameTime = (text) => text.replace(/\d\d:\d\d(:\d\d)?/g, "");
  assert.equal(new Set(texts.map(sameTime)).size, 1);
  assert.equal(s.cancels, 0);
});

local("what isn't clear at PayPal is left to a person", async (t) => {
  const later = berlinDay(new Date(Date.now() + 40 * 86_400_000));
  for (const [setup, change, why] of [
    [{}, { contract: "ultra" }, "the other plan"],
    [{}, { endDate: later }, "beyond the period"],
    [{ status: "SUSPENDED" }, {}, 'is "SUSPENDED"'],
    // By the customer, in the PayPal account.
    [{ status: "CANCELLED" }, {}, 'is "CANCELLED"'],
    [{ days: -1 }, {}, "until when it is paid"],
  ]) {
    const s = paypalSubscriber(t, setup);
    await send({ ...paypal, email: s.email, reference: s.id, ...change });
    assert.equal(s.cancels, 0, why);
    const [doc] = await stored(s.email);
    assert.equal(doc.endsAt, null, why);
    assert.ok(doc.notice.message.text.includes(why), why);
    assert.match(doc.notice.message.text, /in PayPal: .*End it by hand/, why);
    // Or the next stand-in for `fetch` would outlive the test.
    t.mock.restoreAll();
  }
});

local("PayPal not answering goes to a person", async (t) => {
  t.mock.method(console, "error", () => {});
  const s = paypalSubscriber(t);
  const data = { ...paypal, email: s.email, reference: s.id };
  s.fails = { GET: 503 };
  await send(data);
  const [down] = await stored(s.email);
  assert.equal(down.endsAt, null);
  assert.match(down.confirmation.message.text, /Wir prüfen zuerst, ob deine/);
  assert.match(down.notice.message.text, /PayPal refused or didn't answer/);
  assert.match(down.notice.message.text, /Look up I-/);

  // It knows the ID, but doesn't let us cancel: access stays as it is.
  s.fails = { POST: 403 };
  await send(data);
  const refused = (await stored(s.email)).find(({ id }) => id !== down.id);
  assert.equal(refused.endsAt, null);
  assert.match(refused.notice.message.text, /didn't answer\. End it by hand/);
  assert.equal(s.status, "ACTIVE");
  assert.equal((await paypalLogin(s.id)).isValid, true);
});

/** A queued mail as sendQueuedMail hands it to the mail server. */
const sentMail = async (t, data) => {
  const { db } = require("../lib/firebase");
  const sent = [];
  t.mock.method(require("nodemailer"), "createTransport", () => ({
    sendMail: async (mail) => {
      sent.push(mail);
      return { accepted: [mail.to], rejected: [] };
    },
  }));
  const ref = db.collection("mail").doc();
  await ref.set(data);
  const { sendQueuedMail } = require("../lib/sendMail");
  await sendQueuedMail.run({ data: { ref } });
  await ref.delete();
  return sent[0];
};

/** The link in the mail of the one cancellation under an address. */
const linkOf = async (email) => {
  const [doc] = await stored(email);
  const [url] = doc.confirmation.message.text.match(/https:\S+token=\S+/);
  return { doc, url, token: new URL(url).searchParams.get("token") };
};
const confirm = (token) => {
  const {
    confirmCancellation,
  } = require("../lib/cancellation/submitCancellation");
  return confirmCancellation.run({ data: { token }, rawRequest: {} });
};

local("without an ID nothing is found: the mail asks for it", async (t) => {
  const s = await subscriber(t);
  const email = `nobody-${s.email}`;
  const before = waits.length;
  const answer = await send({ email });
  assert.deepEqual(Object.keys(answer), ["receivedAt"]);
  // It waits, so the time doesn't tell either.
  assert.equal(waits.length, before + 1);
  const [doc] = await stored(email);
  assert.equal(doc.endsAt, null);
  assert.equal(doc.link, undefined);
  assert.match(doc.confirmation.message.text, /Antworte[^]*Betreff[^]*PayPal/);
  assert.ok(doc.notice.message.text.includes("no subscription found"));
  assert.ok(doc.notice.message.text.includes("The customer was asked for"));
});

local("the link in the mail ends the subscription, once", async (t) => {
  const s = await subscriber(t, { schedule: "sub_sched_1" });
  const email = s.email.toLowerCase();
  const answer = await send({ email });
  assert.deepEqual(Object.keys(answer), ["receivedAt"]);
  const { doc, url, token } = await linkOf(email);
  assert.match(url, /^https:\/\/shop\.example\.test\/de\/cancel-confirm\/\?/);
  // Nothing has happened yet, and the team knows a link is out.
  assert.deepEqual(s.changes, []);
  assert.equal(doc.endsAt, null);
  assert.match(doc.confirmation.message.text, /erst, wenn du das bestätigst/);
  assert.match(doc.confirmation.message.text, /läuft unverändert weiter/);
  assert.match(doc.notice.message.text, /Nothing unless[^]*Don't end it\./);
  assert.doesNotMatch(doc.notice.message.text, /by hand|Answer the/);
  // What makes a reply proof is in both mails, and a reply reaches support.
  const ref = `Ref: ${doc.id}`;
  assert.ok(doc.confirmation.message.text.includes(ref));
  assert.ok(doc.notice.message.text.includes(`from ${email} and quotes`));
  assert.ok(doc.notice.message.text.includes(ref));
  assert.equal((await sentMail(t, doc.confirmation)).replyTo, SUPPORT);
  assert.ok(doc.notice.message.text.includes(s.id));
  // The token is nobody else's business.
  assert.ok(!doc.notice.message.text.includes(token));

  // Tapped twice at once, and again later.
  const answers = await Promise.all([confirm(token), confirm(token)]);
  answers.push(await confirm(token));
  for (const { endsAt: end } of answers) {
    assert.equal(end, s.paidUntil.toISOString());
  }
  assert.ok(s.changes.length >= 1);
  const changes = s.changes.length;
  await confirm(token);
  assert.equal(s.changes.length, changes);
  for (const change of s.changes) {
    assert.deepEqual(change, { cancel_at_period_end: true });
  }

  const [done] = await stored(email);
  assert.equal(done.endsAt.toDate().getTime(), s.paidUntil.getTime());
  assert.ok(done.confirmedAt);
  for (const mail of [done.endMail, done.endNotice]) {
    assert.equal(mail.cancellation, done.id); // deleted with it
    assert.ok(mail.message.text.includes(ref));
  }
  assert.equal(done.endMail.to, email);
  // From when it arrived, not from the tap.
  for (const at of [
    formatReceived(new Date(answer.receivedAt), "de"),
    inWords(s.paidUntil, "de"),
  ]) {
    assert.ok(done.endMail.message.text.includes(at), at);
  }
  assert.equal(done.endNotice.to, SUPPORT);
  assert.match(done.endNotice.message.subject, /^Confirmed: Cancellation/);
  assert.ok(done.endNotice.message.text.includes("Nothing is left to do"));
});

local("a wrong link does nothing, and says nothing", async (t) => {
  const s = await subscriber(t);
  await send({ email: s.email });
  const { doc, token } = await linkOf(s.email);
  const other = await subscriber(t);
  await send({ email: other.email });
  const { token: another } = await linkOf(other.email);
  const signature = another.split(".")[1];
  for (const wrong of [
    undefined,
    "",
    doc.id,
    `${doc.id}.`,
    `${doc.id}.${signature}`,
    `${token.slice(0, -2)}`,
    `nobody.${signature}`,
  ]) {
    await assert.rejects(confirm(wrong), { message: "invalid_link" }, wrong);
  }
  assert.deepEqual([...s.changes, ...other.changes], []);
});

local("an expired link ends nothing", async (t) => {
  const { db } = require("../lib/firebase");
  const s = await subscriber(t);
  await send({ email: s.email });
  const { doc, token } = await linkOf(s.email);
  const day = 86_400_000;
  assert.equal(doc.link.until.toDate() - doc.receivedAt.toDate(), 7 * day);
  await db
    .collection("cancellations")
    .doc(doc.id)
    .update({ "link.until": new Date(Date.now() - 1000) });
  await assert.rejects(confirm(token), { message: "expired_link" });
  assert.deepEqual(s.changes, []);

  // Never beyond the next payment.
  const soon = await subscriber(t, { days: 2 });
  await send({ email: soon.email });
  const { doc: short } = await linkOf(soon.email);
  assert.equal(short.link.until.toDate().getTime(), soon.paidUntil.getTime());
});

local("what has changed since the mail isn't ended by its link", async (t) => {
  t.mock.method(console, "warn", () => {});
  t.mock.method(console, "error", () => {});
  const s = await subscriber(t);
  await send({ email: s.email });
  const { token } = await linkOf(s.email);
  s.subscription.status = "canceled";
  await assert.rejects(confirm(token), { message: "changed" });
  // Stripe down: nothing is written, so the button works again later.
  s.subscription.status = "active";
  const { retrieve } = s.api.subscriptions;
  s.api.subscriptions.retrieve = async () => {
    throw new Error("down");
  };
  await assert.rejects(confirm(token), { message: "stripe_failed" });
  assert.equal((await stored(s.email))[0].endsAt, null);
  s.api.subscriptions.retrieve = retrieve;
  await confirm(token);
  assert.equal(s.changes.length, 1);
});

local("no link when several fit, or when it ends already", async (t) => {
  const { db } = require("../lib/firebase");
  const s = await subscriber(t);
  const second = db.collection("subscriptions").doc(`cus_2${s.id}`);
  await second.set({
    subscriptionId: `${s.id}_2`,
    email: s.email,
    emailLower: s.email.toLowerCase(),
    plan: "ultra",
    expiresAt: s.paidUntil,
  });
  await send({ email: s.email });
  const [several] = await stored(s.email);
  assert.equal(several.link, undefined);
  assert.ok(several.notice.message.text.includes("the address has several"));
  assert.ok(several.notice.message.text.includes("Do not end it until"));
  assert.match(several.confirmation.message.subject, /^Bitte bestätige/);
  assert.match(several.confirmation.message.text, /nenn uns deine Abo-ID/);
  // One of each plan: the chosen one is clear.
  await second.update({ plan: "pro" });
  await send({ email: s.email });
  const links = (await stored(s.email)).map(({ link }) => link).filter(Boolean);
  assert.deepEqual(
    links.map(({ subscriptionId }) => subscriptionId),
    [s.id],
  );

  const ending = await subscriber(t, { cancel_at_period_end: true });
  await send({ email: ending.email });
  const [doc] = await stored(ending.email);
  assert.equal(doc.endsAt.toDate().getTime(), ending.paidUntil.getTime());
  assert.equal(doc.notice, undefined);
  assert.deepEqual(ending.changes, []);
  // A reason is checked only once it is clear who wrote it.
  await send({ email: ending.email, kind: "good_cause", reason: "Kaputt" });
  const cause = (await stored(ending.email)).find(({ reason }) => reason);
  assert.match(cause.notice.message.text, /Do not end it sooner or refund/);
});

local("good cause by link: a person still checks the reason", async (t) => {
  const s = await subscriber(t);
  await send({ email: s.email, kind: "good_cause", reason: "Kaputt" });
  const { doc, token } = await linkOf(s.email);
  assert.match(doc.notice.message.text, /Check the reason then, not before/);
  assert.doesNotMatch(doc.confirmation.message.text, /prüfen deinen Grund/);
  await confirm(token);
  const [done] = await stored(s.email);
  assert.ok(done.endNotice.message.text.includes("Check the reason"));
  assert.ok(!done.endNotice.message.text.includes("proven"));
  assert.ok(done.endMail.message.text.includes("ob der Vertrag früher"));
});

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
    assert.ok(!doc.notice.message.text.includes("proven"));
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
    // The ID did match, unlike with an email alone.
    assert.ok(doc.notice.message.text.includes("End it by hand before"));
    await send({ email: other.email });
    const alone = (await stored(other.email)).find((d) => !d.reference);
    assert.match(
      alone.notice.message.text,
      /Do not end it until[^]*refused or didn't answer/,
    );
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
