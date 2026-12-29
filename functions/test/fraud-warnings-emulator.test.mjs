// Optional integration checks. Run only on a dedicated local Firestore emulator
// with this repository's rules. No Functions emulator or SMTP worker.
import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import {
  emulator,
  bothSettings,
  cardSettings,
  warnedLink,
  warnedSale,
} from "./fixtures/warnings.mjs";

const require = createRequire(import.meta.url);
const { db } = require("../lib/firebase");
const { digest } = require("../lib/fraud/outcomes");
const { stripeWebhook, persistCustomer } = require("../lib/stripe/webhook");
const { fraudSettings } = require("../lib/fraud/policy");
const { handleWarning } = require("../lib/fraud/warnings");
const { SUPPORT } = require("../lib/mailMessages");
const { consentMetadata } = require("../lib/legal/checkoutConsent");
const {
  lookupSubscription,
  lookupActiveSubscriptionByEmail,
} = require("../lib/stripe/verifySubscription");
const { getCheckoutSession } = require("../lib/stripe/getCheckoutSession");

const local = (name, fn) => test(name, { skip: !emulator }, fn);
const mailTo = async (to) =>
  (await db.collection("mail").where("to", "==", to).get()).docs.map(
    (doc) => doc.data().message,
  );

const claim = (f) => db.collection("warningRefunds").doc(digest(f.pi.id));

local(
  "client reads, lists and writes are denied, including guessed document IDs",
  async () => {
    const base = `http://${process.env.FIRESTORE_EMULATOR_HOST}/v1/projects/demo-refunds/databases/(default)/documents`;
    for (const path of [
      "warningRefunds",
      "fraudSettings",
      "earlyFraudWarnings",
    ]) {
      for (const [suffix, opts] of [
        ["", {}],
        ["/current", {}],
        ["/current", { method: "PATCH", body: '{"fields":{}}' }],
      ]) {
        const res = await fetch(`${base}/${path}${suffix}`, opts);
        assert.equal(res.status, 403, path + suffix);
      }
    }
  },
);

function signedWebhook(t, current) {
  const Stripe = require("stripe");
  const { webhooks } = new Stripe("offline-tests-only");
  const common = require("../lib/stripe/common");
  t.mock.method(common, "getStripe", () => ({ ...current().stripe, webhooks }));
  return async function deliver(
    type,
    object,
    {
      method = "POST",
      secret = process.env.STRIPE_WEBHOOK_SECRET,
      ...event
    } = {},
  ) {
    const payload = JSON.stringify({
      object: "event",
      api_version: "2025-11-17.clover",
      livemode: false,
      ...event,
      type,
      data: { object },
    });
    const signature = webhooks.generateTestHeaderString({ payload, secret });
    const req = {
      method,
      headers: { "stripe-signature": signature },
      rawBody: Buffer.from(payload),
    };
    const res = {
      on() {},
      send() {},
      status(code) {
        this.code = code;
        return this;
      },
      sendStatus(code) {
        this.code = code;
      },
    };
    await stripeWebhook(req, res);
    return res.code;
  };
}

local(
  "Clover purchase events report paid purchases and confirm each one once",
  async (t) => {
    const reporting = require("../lib/analytics/measurementProtocol");
    const reports = t.mock.method(
      reporting,
      "sendPurchaseEvent",
      async () => {},
    );
    let f = warnedSale();
    const deliver = signedWebhook(t, () => f);
    const completed = "checkout.session.completed";
    assert.equal(await deliver(completed, f.session, { secret: "wrong" }), 400);
    assert.equal(
      await deliver(completed, { ...f.session, payment_status: "unpaid" }),
      200,
    );
    assert.equal(reports.mock.callCount(), 0);
    assert.deepEqual(await mailTo(f.email), [], "nothing for an unpaid PDF");
    f.session.metadata = consentMetadata(
      { kind: "pdf", locale: "de" },
      "payment",
    );
    assert.equal(await deliver(completed, f.session), 200);
    assert.equal(reports.mock.callCount(), 1);
    // Stripe may deliver an event again: still one mail.
    assert.equal(await deliver(completed, f.session), 200);
    reports.mock.resetCalls();
    const pdfMails = await mailTo(f.email);
    assert.equal(pdfMails.length, 1);
    assert.match(pdfMails[0].subject, /PDF export/);
    assert.ok(pdfMails[0].text.includes(f.pi.id));
    assert.ok(pdfMails[0].text.includes("mein Widerrufsrecht verliere"));
    assert.ok(pdfMails[0].text.includes("Muster-Widerrufsformular"));
    for (const kind of ["subscription", "renewal"]) {
      f = warnedSale(kind);
      f.stripe.customers = {
        retrieve: async () => ({ email: f.email, name: "Sample" }),
      };
      f.invoice.parent.subscription_details.metadata = {
        ga_client_id: "mock",
        ...consentMetadata(
          { kind: "subscription", locale: "en" },
          "subscription",
        ),
      };
      f.invoice.subtotal = f.invoice.amount_paid;
      const periodEnd = f.invoice.created + 31 * 86_400;
      f.invoice.lines.data[0].period = { end: periodEnd };
      assert.equal(await deliver("invoice.payment_succeeded", f.invoice), 200);
      const emails = await mailTo(f.email);
      assert.equal(emails.length, kind === "subscription" ? 1 : 0);
      if (emails.length) {
        assert.ok(emails[0].text.includes(f.subscription));
        assert.match(emails[0].subject, /WhatsAnalyze Pro$/);
        assert.ok(emails[0].text.includes("I want the subscription to start"));
      }
      assert.equal(f.calls.length, 0);
      const found = await lookupSubscription(f.email, f.subscription);
      assert.equal(found.isValid, true);
      // Open for the whole month paid for, not 30 days.
      assert.ok(Date.parse(found.expiresAt) > periodEnd * 1000);
    }
    assert.equal(reports.mock.callCount(), 2);
  },
);

local(
  "the mail worker redacts private messages on success and failure",
  async (t) => {
    // Replace the transport before loading the worker. No SMTP connection.
    let fail = false;
    const transport = t.mock.method(
      require("nodemailer"),
      "createTransport",
      () => ({
        sendMail: async () => {
          if (fail) throw Error("synthetic private message");
          return {
            accepted: ["buyer@example.test"],
            rejected: [],
            response: "synthetic private message",
          };
        },
      }),
    );
    const { sendQueuedMail } = require("../lib/sendMail");
    for (const result of ["SUCCESS", "ERROR"]) {
      fail = result === "ERROR";

      const f = warnedSale();
      await fraudSettings().set({ ...cardSettings, autoRefunds: false });
      await warn(f);
      const docs = await db
        .collection("mail")
        .where("to", "==", cardSettings.inbox)
        .get();
      const ref = docs.docs.find((d) =>
        d.data().message.text.includes(f.pi.id),
      ).ref;
      const event = { data: { ref } };
      await sendQueuedMail.run(event);
      await sendQueuedMail.run(event);
      const data = (await ref.get()).data();
      assert.equal(data.delivery.state, result);
      assert.equal(data.delivery.attempts, 1);
      assert.equal(data.to, undefined);
      assert.equal(data.message, undefined);
      assert.doesNotMatch(
        JSON.stringify(data),
        /radar@example|synthetic private|dashboard.stripe.com/,
      );
    }
    assert.equal(transport.mock.callCount(), 2);
  },
);

const warn = (f) => handleWarning(f.stripe, f.event);
const notices = async (f, inbox = cardSettings.inbox) =>
  (await mailTo(inbox)).filter((m) => m.text.includes(f.pi.id));
const warningRecord = (f) =>
  db.collection("earlyFraudWarnings").doc(digest(f.warning.id));

local(
  "without settings, only signed warning POSTs queue one private alert and no refund",
  async (t) => {
    await fraudSettings().delete();
    const f = warnedSale();
    const deliver = signedWebhook(t, () => f);
    const post = (opts) =>
      deliver(f.event.type, f.event.data.object, { ...f.event, ...opts });
    assert.equal(await post({ method: "GET" }), 405);
    assert.equal(await post({ secret: "wrong" }), 400);
    assert.equal((await warningRecord(f).get()).exists, false);
    assert.deepEqual(await notices(f, SUPPORT), []);
    assert.deepEqual(
      await Promise.all([post(), post({ id: "evt_again" })]),
      [200, 200],
    );
    const alerts = await notices(f, SUPPORT);
    assert.equal(alerts.length, 1);
    assert.ok(
      alerts[0].text.includes(
        "https://dashboard.stripe.com/test/payments/" + f.pi.id,
      ),
    );
    assert.ok(!JSON.stringify(alerts).includes(f.email));
    assert.ok(!JSON.stringify(alerts).includes(f.source));
    await fraudSettings().set(cardSettings);
    assert.equal(await post(), 200);
    assert.equal(f.calls.length, 0);
    assert.equal((await claim(f).get()).exists, false);
    assert.deepEqual(await notices(f), []);
  },
);

local(
  "signed warnings refund eligible cards and Link by default and with explicit true",
  async (t) => {
    let f;
    const deliver = signedWebhook(t, () => f);
    for (const settings of [
      bothSettings,
      { ...bothSettings, autoRefunds: true },
    ]) {
      await fraudSettings().set(settings);
      for (f of [warnedSale(), warnedLink(), warnedLink("wallet")]) {
        const post = (opts) =>
          deliver(f.event.type, f.warning, { ...f.event, ...opts });
        assert.equal(await post({ secret: "wrong" }), 400);
        assert.equal(f.calls.length, 0);
        assert.equal((await warningRecord(f).get()).exists, false);
        assert.equal(await post(), 200);
        assert.equal(await post({ id: "evt_redelivered" }), 200);
        assert.equal((await claim(f).get()).get("status"), "pending");
        assert.equal(f.calls.length, 1);
        assert.equal(f.calls[0].params.amount, 1000);
        assert.equal(f.calls[0].params.charge, f.charge.id);
        assert.equal((await notices(f)).length, 1);
        assert.deepEqual(await mailTo(f.email), []);
      }
    }
  },
);

local(
  "false, malformed or incomplete settings queue review without a refund, even on replay",
  async (t) => {
    let f;
    const deliver = signedWebhook(t, () => f);
    for (const settings of [
      { ...bothSettings, autoRefunds: false },
      { ...bothSettings, autoRefunds: "true" },
      { ...bothSettings, autoRefunds: null },
      { ...bothSettings, maxEurCents: "1000" },
      {
        inbox: cardSettings.inbox,
        accountId: cardSettings.accountId,
        livemode: false,
      },
      {
        inbox: cardSettings.inbox,
        plainCardLiability: "merchant",
        linkCardLiability: "merchant",
      },
    ]) {
      await fraudSettings().set(settings);
      const sales = [warnedSale(), warnedLink()];
      for (f of sales) {
        assert.equal(await deliver(f.event.type, f.warning, f.event), 200);
        assert.equal((await warningRecord(f).get()).get("decision"), "review");
      }
      await fraudSettings().set(bothSettings);
      for (f of sales) {
        assert.equal(await deliver(f.event.type, f.warning, f.event), 200);
        assert.equal(f.calls.length, 0);
        assert.equal((await claim(f).get()).exists, false);
        assert.equal((await notices(f)).length, 1);
      }
    }
  },
);

local(
  "a high risk score or warning update alone cannot start a refund",
  async (t) => {
    await fraudSettings().set(bothSettings);
    const f = warnedSale();
    const deliver = signedWebhook(t, () => f);
    f.charge.outcome = { risk_level: "highest", risk_score: 99 };
    assert.equal(await deliver("charge.succeeded", f.charge, f.event), 200);
    assert.equal(
      await deliver("radar.early_fraud_warning.updated", f.warning, f.event),
      200,
    );
    assert.equal(f.calls.length, 0);
    assert.equal((await warningRecord(f).get()).exists, false);
    assert.equal((await claim(f).get()).exists, false);
    assert.deepEqual(await notices(f), []);
  },
);

local(
  "Link stays review-only for plain card settings, redeliveries and charges predating confirmation",
  async () => {
    await fraudSettings().set(cardSettings);
    const direct = warnedLink();
    const wallet = warnedLink("wallet");
    await warn(direct);
    await warn(wallet);
    const enabled = await fraudSettings().set(bothSettings);
    const earlier = warnedLink();
    earlier.charge.created = enabled.writeTime.seconds - 1;
    const ambiguous = warnedLink();
    delete ambiguous.link.funding_source_group;
    for (const f of [direct, wallet, earlier, ambiguous]) {
      await warn(f);
      assert.equal((await warningRecord(f).get()).get("decision"), "review");
      assert.equal((await notices(f)).length, 1);
      assert.equal((await claim(f).get()).exists, false);
      assert.equal(f.calls.length, 0);
    }
  },
);

local(
  "signed card-funded Link warnings issue one full refund and reconcile a lost response",
  async (t) => {
    let f;
    const deliver = signedWebhook(t, () => f);
    for (const form of ["direct", "wallet"]) {
      await fraudSettings().set(bothSettings);
      f = warnedLink(form);
      const post = () => deliver(f.event.type, f.warning, { livemode: false });
      const create = f.stripe.refunds.create;
      f.stripe.refunds.create = async (...args) => {
        await create(...args);
        throw Error("interrupted");
      };
      assert.equal(await post(), 200);
      assert.equal((await claim(f).get()).get("status"), "check");
      await fraudSettings().set(cardSettings);
      f.refunds[0].status = "succeeded";
      assert.deepEqual(await Promise.all([post(), post()]), [200, 200]);
      assert.equal((await claim(f).get()).get("status"), "succeeded");
      assert.deepEqual(f.calls, [
        {
          params: {
            charge: f.charge.id,
            amount: 1000,
            metadata: { wa_refund: claim(f).id },
          },
          options: { idempotencyKey: "wa-refund-" + claim(f).id },
        },
      ]);
      assert.equal((await notices(f)).length, 3);
      assert.deepEqual(await mailTo(f.email), []);
    }
  },
);

local(
  "lookup failures, inactive warnings and a switch changed mid-check go to review",
  async () => {
    for (const change of [
      (f) => {
        f.stripe.radar.earlyFraudWarnings.retrieve = async () => {
          throw Error("offline");
        };
      },
      (f) => {
        f.warning.actionable = false;
      },
      (f) => {
        f.stripe.disputes.list = async () => {
          await fraudSettings().update({ autoRefunds: false });
          return { data: [], has_more: false };
        };
      },
      (f) => {
        f.card.wallet = { type: "link" };
      },
    ]) {
      await fraudSettings().set(cardSettings);
      const f = warnedSale();
      change(f);
      await warn(f);
      assert.equal((await warningRecord(f).get()).get("decision"), "review");
      assert.equal((await notices(f)).length, 1);
      assert.equal(f.calls.length, 0);
      assert.equal((await claim(f).get()).exists, false);
    }
  },
);

local(
  "concurrent deliveries and separate warnings share a single payment claim",
  async () => {
    await fraudSettings().set(cardSettings);
    const f = warnedSale();
    const second = {
      ...f,
      event: {
        ...f.event,
        data: {
          object: { ...f.warning, id: "issfr_another" + f.warning.id.slice(6) },
        },
      },
    };
    second.stripe = {
      ...f.stripe,
      radar: {
        earlyFraudWarnings: { retrieve: async () => second.event.data.object },
      },
    };
    await Promise.all([warn(f), warn(f), warn(second)]);
    await warn(f);
    assert.equal(f.calls.length, 1);
    assert.deepEqual(f.calls[0], {
      params: {
        charge: f.charge.id,
        amount: 1000,
        metadata: { wa_refund: claim(f).id },
      },
      options: { idempotencyKey: "wa-refund-" + claim(f).id },
    });
    const record = (await claim(f).get()).data();
    assert.equal(record.status, "pending");
    assert.ok(!JSON.stringify(record).includes(f.email));
    assert.ok(!JSON.stringify(record).includes(f.source));
    assert.equal((await notices(f)).length, 2);
    assert.deepEqual(await mailTo(f.email), []);
  },
);

local(
  "a lost response never retries a create, even after rollback",
  async () => {
    await fraudSettings().set(cardSettings);
    const f = warnedSale();
    const create = f.stripe.refunds.create;
    f.stripe.refunds.create = async (...args) => {
      await create(...args);
      throw Error("interrupted");
    };
    await warn(f);
    assert.equal((await claim(f).get()).get("status"), "check");
    await fraudSettings().update({ autoRefunds: false });
    f.refunds[0].status = "succeeded";
    await Promise.all([warn(f), warn(f)]);
    assert.equal((await claim(f).get()).get("status"), "succeeded");
    assert.equal(f.calls.length, 1);
    assert.equal((await notices(f)).length, 3);
  },
);

local(
  "signed outcomes reconcile the exact paid period, including late failure and a newer invoice",
  async (t) => {
    await fraudSettings().set(bothSettings);
    let f;
    const deliver = signedWebhook(t, () => f);
    for (f of [
      warnedSale("subscription"),
      warnedSale("renewal"),
      warnedLink("direct", "renewal"),
    ]) {
      const renewal = f.invoice.billing_reason === "subscription_cycle";
      const customer = {
        id: f.customer,
        email: f.email,
        name: "Sample",
        subscriptionId: f.subscription,
      };
      const mirror = db.collection("subscriptions").doc(f.customer);
      await persistCustomer(customer, "pro", f.invoice);
      assert.equal(
        await deliver(f.event.type, f.warning, { livemode: false }),
        200,
      );
      assert.equal(f.calls.length, 1);
      assert.equal((await mirror.get()).get("refunded"), false);
      const refund = f.refunds[0];
      refund.status = "succeeded";
      const retrieve = f.stripe.refunds.retrieve;
      f.stripe.refunds.retrieve = async () => {
        throw Error("offline");
      };
      assert.equal(
        await deliver("refund.updated", refund, { livemode: false }),
        500,
      );
      f.stripe.refunds.retrieve = retrieve;
      assert.equal(
        await deliver("refund.updated", refund, { secret: "wrong" }),
        400,
      );
      await deliver("refund.updated", refund, { livemode: true });
      await deliver("refund.updated", refund, { account: "acct_other" });
      assert.equal((await claim(f).get()).get("status"), "pending");
      await deliver("refund.updated", refund, { livemode: false });
      await deliver(
        "refund.created",
        { ...refund, status: "pending" },
        { livemode: false },
      );
      assert.equal((await mirror.get()).get("refunded"), true);
      assert.equal(
        (await lookupSubscription(f.email, f.subscription)).isValid,
        false,
      );
      assert.equal(await lookupActiveSubscriptionByEmail(f.email), null);
      assert.equal(await persistCustomer(customer, "pro", f.invoice), false);
      assert.equal((await mirror.get()).get("refunded"), true);
      if (renewal) {
        await persistCustomer(customer, "pro", {
          ...f.invoice,
          id: "in_new",
          created: f.invoice.created + 1,
        });
        await mirror.update({ refunded: true }); // A separate refund on the new period.
      }
      refund.status = "failed";
      await deliver("refund.failed", refund, { livemode: false });
      await deliver("refund.failed", refund, { livemode: false });
      assert.equal((await claim(f).get()).get("status"), "failed");
      assert.equal((await mirror.get()).get("refunded"), renewal);
      assert.equal((await notices(f)).length, 3);
      assert.deepEqual(await mailTo(f.email), []);
      assert.equal(f.calls.length, 1);
    }
  },
);

local("an untracked or superseded subscription is review-only", async () => {
  await fraudSettings().set(cardSettings);
  for (const change of [
    { refunded: true },
    { invoiceId: "in_other" },
    { subscriptionId: "sub_other" },
  ]) {
    const f = warnedSale("subscription");
    await db
      .collection("subscriptions")
      .doc(f.customer)
      .set({
        refunded: false,
        invoiceId: f.invoice.id,
        subscriptionId: f.subscription,
        customerId: f.customer,
        ...change,
      });
    await warn(f);
    assert.equal(f.calls.length, 0);
    assert.equal((await warningRecord(f).get()).get("decision"), "review");
  }
});

local(
  "a fresh PDF checkout lookup only blocks a confirmed full warning refund",
  async (t) => {
    await fraudSettings().set(cardSettings);
    const f = warnedSale();
    t.mock.method(require("../lib/stripe/common"), "getStripe", () => f.stripe);
    const access = () =>
      getCheckoutSession.run({
        rawRequest: { get: () => process.env.EMAIL_BASE_URL },
        data: { sessionId: f.session.id },
      });
    f.session.payment_intent = f.pi;
    const paid = await access();
    assert.equal(paid.payment_status, "paid");
    await warn(f);
    f.charge.refunded = true;
    f.charge.refunds = { data: f.refunds };
    assert.equal((await access()).payment_status, "paid");
    f.refunds[0].status = "succeeded";
    assert.equal((await access()).payment_status, "refunded");
    f.refunds[0].metadata = {};
    assert.equal((await access()).payment_status, "paid");
    f.refunds[0].metadata = { wa_refund: claim(f).id };
    f.refunds[0].amount--;
    assert.equal((await access()).payment_status, "paid");
    f.refunds[0].amount++;
    f.refunds[0].status = "failed";
    assert.equal((await access()).payment_status, "paid");
    await fraudSettings().delete();
  },
);

local(
  "a changed Link funding group, wallet or confirmation after the claim blocks a refund",
  async () => {
    for (const change of [
      (f) => (f.link.funding_source_group = "lfsg_003"),
      (f) => (f.card.wallet = null),
      (f) => (f.card.network_token.used = true),
      () => fraudSettings().update({ autoRefunds: false }),
      () => fraudSettings().set(cardSettings),
    ]) {
      await fraudSettings().set(bothSettings);
      const f = warnedLink("wallet");
      const read = f.stripe.paymentIntents.retrieve;
      f.stripe.paymentIntents.retrieve = async (...args) => {
        if ((await claim(f).get()).exists) await change(f);
        return read(...args);
      };
      await warn(f);
      await warn(f);
      assert.equal(f.calls.length, 0, String(change));
      assert.equal((await claim(f).get()).get("status"), "check");
      assert.equal((await notices(f)).length, 2);
    }
  },
);

local(
  "a changed warning, liability, dispute, pending refund or switch after the claim stops creation",
  async () => {
    for (const change of [
      (f) => {
        f.warning.actionable = false;
      },
      (f) => {
        f.card.three_d_secure = { result: "authenticated" };
      },
      (f) => {
        f.charge.disputed = true;
      },
      (f) => f.refunds.push({ status: "pending" }),
      () => fraudSettings().update({ autoRefunds: false }),
    ]) {
      await fraudSettings().set(cardSettings);
      const f = warnedSale();
      const read = f.stripe.accounts.retrieve;
      f.stripe.accounts.retrieve = async (...args) => {
        if ((await claim(f).get()).exists) await change(f);
        return read(...args);
      };
      await warn(f);
      assert.equal(f.calls.length, 0, String(change));
      assert.equal((await claim(f).get()).get("status"), "check");
      assert.ok(
        (await notices(f)).some((m) => m.text.includes("could not confirm")),
      );
    }
  },
);

local(
  "a new invoice during the final checks stops the old refund",
  async () => {
    await fraudSettings().set(cardSettings);
    const f = warnedSale("renewal");
    const customer = {
      id: f.customer,
      email: f.email,
      name: "Sample",
      subscriptionId: f.subscription,
    };
    await persistCustomer(customer, "pro", f.invoice);
    const read = f.stripe.paymentIntents.retrieve;
    f.stripe.paymentIntents.retrieve = async (...args) => {
      if ((await claim(f).get()).exists) {
        const newer = {
          ...f.invoice,
          id: "in_later",
          created: f.invoice.created + 1,
        };
        assert.equal(await persistCustomer(customer, "pro", newer), true);
        assert.equal(await persistCustomer(customer, "pro", f.invoice), false);
      }
      return read(...args);
    };
    await warn(f);
    assert.equal(f.calls.length, 0);
    assert.equal((await claim(f).get()).get("status"), "check");
    assert.equal(
      (await lookupSubscription(f.email, f.subscription)).isValid,
      true,
    );
  },
);
