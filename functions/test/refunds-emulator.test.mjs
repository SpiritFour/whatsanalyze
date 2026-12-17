// Optional integration checks. Run only on a dedicated local Firestore emulator
// with this repository's rules. No Functions emulator or SMTP worker.
import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { emulator, sale, secret, settings, uid } from "./fixtures/refunds.mjs";
import {
  linkOptIn,
  optIn,
  warnedLink,
  warnedSale,
} from "./fixtures/warnings.mjs";

const require = createRequire(import.meta.url);
const { db } = require("../lib/firebase");
const { DAY, digest, issueLink } = require("../lib/refunds/access");
const { customerAction } = require("../lib/refunds/customer");
const {
  reviewAction,
  reconcileRefund,
  settle,
} = require("../lib/refunds/review");
const {
  checkoutLink,
  invoiceLink,
  sendPdfReceipt,
  settingsRef,
} = require("../lib/refunds/receipts");
const { stripeWebhook, persistCustomer } = require("../lib/stripe/webhook");
const { fraudSettings } = require("../lib/refunds/warningPolicy");
const { handleWarning } = require("../lib/refunds/warnings");
const { SUPPORT } = require("../lib/mailMessages");
const {
  lookupSubscription,
  lookupActiveSubscriptionByEmail,
} = require("../lib/stripe/verifySubscription");
const { getCheckoutSession } = require("../lib/stripe/getCheckoutSession");

const local = (name, fn) =>
  test(name, { skip: !emulator }, async (t) => {
    await settingsRef().set(settings);
    await fn(t);
  });
const mailTo = async (to) =>
  (await db.collection("mail").where("to", "==", to).get()).docs.map(
    (doc) => doc.data().message,
  );
const request = (f) => db.collection("refundRequests").doc(digest(f.pi.id));
const buyer = (f, data) => customerAction(f.stripe, secret, data, f.source);
const review = (f, action) =>
  reviewAction(f.stripe, secret, uid, {
    id: request(f).id,
    action,
    confirm: true,
  });
const submit = {
  action: "submit",
  reason: "technical",
  note: "<b>Sample text</b>",
};

async function challenge(f) {
  const { token, url } = await checkoutLink(f.session);
  assert.match(url, /\/de\/refund\/#purchase=/);
  assert.equal(
    (await buyer(f, { token, action: "code", locale: "de" })).status,
    "sent",
  );
  const code = (await mailTo(f.email))
    .find((m) => m.subject.includes("code"))
    .text.match(/\b\d{6}\b/)[0];
  return { token, code, action: "verify" };
}

async function submitted(f) {
  const input = await challenge(f);
  const proof = await buyer(f, input);
  assert.equal(proof.status, "verified");
  assert.equal(
    proof.kind,
    f.session.mode === "payment" ? "pdf" : "subscription",
  );
  assert.deepEqual(
    await buyer(f, { ...submit, token: input.token, grant: proof.grant }),
    { status: "received" },
  );
}

local(
  "client reads, lists and writes are denied, including guessed document IDs",
  async () => {
    const base = `http://${process.env.FIRESTORE_EMULATOR_HOST}/v1/projects/demo-refunds/databases/(default)/documents`;
    for (const path of [
      "refundSettings",
      "refundLimits",
      "refundChallenges",
      "refundRequests",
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

local(
  "receipt delivery is deduplicated and expired links can only send replacements",
  async () => {
    const f = sale();
    await Promise.all([
      sendPdfReceipt(f.stripe, f.session),
      sendPdfReceipt(f.stripe, f.session),
    ]);
    const emails = await mailTo(f.email);
    assert.equal(emails.length, 1);
    assert.match(emails[0].html, /\/de\/refund\/#purchase=/);
    const token = issueLink(
      secret,
      f.source,
      f.email,
      Date.now() + DAY,
      Date.now() - 8 * DAY,
    );
    assert.equal(
      (await buyer(f, { action: "code", token, locale: "fr" })).status,
      "recovered",
    );
    const fresh = (await mailTo(f.email)).find((m) =>
      m.subject.includes("new"),
    );
    assert.match(fresh.text, /\/fr\/refund\/#purchase=/);
    const replacement = fresh.text.split("#purchase=")[1];
    assert.equal(
      (await buyer(f, { action: "code", token: replacement, locale: "fr" }))
        .status,
      "sent",
    );
    await assert.rejects(
      buyer(f, { action: "verify", token, code: "123456" }),
      { code: "failed-precondition" },
    );
    assert.equal((await request(f).get()).exists, false);
  },
);

local(
  "the challenge limits mail and guesses, then refuses even a correct code",
  async () => {
    const f = sale();
    const proof = await challenge(f);
    await assert.rejects(
      buyer(f, { action: "code", token: proof.token, locale: "en" }),
      { code: "resource-exhausted" },
    );
    const wrong = proof.code === "000000" ? "111111" : "000000";
    for (let i = 0; i < 5; i++)
      await assert.rejects(buyer(f, { ...proof, code: wrong }), {
        code: "permission-denied",
      });
    await assert.rejects(buyer(f, proof), { code: "permission-denied" });
    assert.equal((await mailTo(f.email)).length, 1);
  },
);

local(
  "racing submissions, approval and rejection can each commit only once",
  async () => {
    const f = sale();
    const input = await challenge(f);
    const { grant } = await buyer(f, input);
    await assert.rejects(buyer(f, input), { code: "permission-denied" });
    const send = () => buyer(f, { ...submit, token: input.token, grant });
    const first = await Promise.allSettled([send(), send()]);
    assert.equal(first.filter((r) => r.status === "fulfilled").length, 1);
    assert.equal(f.calls.length, 0);
    const notices = (await mailTo(settings.inbox)).filter((m) =>
      m.text.includes(request(f).id),
    );
    assert.equal(notices.length, 1);
    assert.ok(
      !notices[0].text.includes(f.email) &&
        !notices[0].text.includes(submit.note),
    );
    assert.equal((await review(f, "view")).note, submit.note);
    const race = await Promise.allSettled([
      review(f, "approve"),
      review(f, "reject"),
      review(f, "approve"),
    ]);
    assert.equal(race.filter((r) => r.status === "fulfilled").length, 1);
    const final = (await request(f).get()).data();
    assert.equal(final.note, undefined);
    assert.equal(f.calls.length, final.status === "rejected" ? 0 : 1);
  },
);

local(
  "rejection never calls Stripe, later approvals and unrelated refunds do nothing",
  async () => {
    const f = sale();
    await submitted(f);
    assert.equal((await review(f, "reject")).status, "rejected");
    await assert.rejects(review(f, "approve"), { code: "failed-precondition" });
    await settle(request(f).id);
    assert.equal((await review(f, "view")).status, "rejected");
    assert.equal(f.calls.length, 0);
    assert.ok((await mailTo(f.email)).some((m) => m.text.includes("declined")));
  },
);

local(
  "the same invoice is rechecked at approval, a new dispute stops the refund",
  async () => {
    const f = sale("subscription");
    await submitted(f);
    f.charge.disputed = true;
    assert.equal((await review(f, "approve")).status, "check");
    assert.equal(f.calls.length, 0);
  },
);

local(
  "a lost Stripe response is recoverable without a second create",
  async () => {
    const f = sale();
    await submitted(f);
    const create = f.stripe.refunds.create;
    f.stripe.refunds.create = async (...args) => {
      await create(...args);
      throw Error("timeout");
    };
    assert.equal((await review(f, "approve")).status, "check");
    await assert.rejects(review(f, "approve"), { code: "failed-precondition" });
    f.refunds[0].status = "succeeded";
    assert.equal((await review(f, "reconcile")).status, "succeeded");
    assert.equal(f.calls.length, 1);
  },
);

local(
  "pending, duplicate and late failure events update only the paid period",
  async () => {
    const f = sale("subscription");
    const customer = {
      id: f.customer,
      email: f.email,
      name: "Sample",
      subscriptionId: f.subscription,
    };
    const access = async () =>
      (await lookupSubscription(f.email, f.subscription)).isValid;
    await persistCustomer(customer, "pro", f.invoice);
    await submitted(f);
    assert.equal((await review(f, "approve")).status, "pending");
    assert.equal(
      f.calls[0].options.idempotencyKey,
      "wa-refund-" + request(f).id,
    );
    assert.equal(f.calls[0].params.amount, f.charge.amount);
    assert.equal(f.calls[0].params.charge, f.charge.id);
    assert.ok(await access());
    const refund = f.refunds[0];
    for (const extra of [
      { charge: "ch_other" },
      { amount: 1 },
      { currency: "usd" },
      { metadata: {} },
      { payment_intent: "pi_other" },
      { id: "re_other" },
    ])
      await settle(request(f).id, { ...refund, status: "succeeded", ...extra });
    assert.equal((await review(f, "view")).status, "pending");
    refund.status = "succeeded";
    await Promise.all([
      reconcileRefund(f.stripe, refund),
      reconcileRefund(f.stripe, refund),
    ]);
    await settle(request(f).id, { ...refund, status: "pending" });
    await persistCustomer(customer, "pro", f.invoice);
    assert.equal(await access(), false);
    assert.equal(await lookupActiveSubscriptionByEmail(f.email), null);
    assert.equal(
      (await mailTo(f.email)).filter((m) => m.text.includes("refund succeeded"))
        .length,
      1,
    );
    refund.status = "failed";
    await reconcileRefund(f.stripe, refund);
    assert.ok(await access());
    assert.equal((await review(f, "view")).status, "failed");
  },
);

local(
  "refunding an earlier renewal preserves a newer paid invoice",
  async () => {
    const f = sale("renewal");
    const customer = {
      id: f.customer,
      email: f.email,
      name: "Sample",
      subscriptionId: f.subscription,
    };
    await persistCustomer(customer, "pro", f.invoice);
    const { token } = await invoiceLink(f.stripe, f.invoice, f.email);
    await buyer(f, { action: "code", token, locale: "en" });
    const code = (await mailTo(f.email))[0].text.match(/\b\d{6}\b/)[0];
    const proof = await buyer(f, { action: "verify", token, code });
    assert.equal(proof.kind, "renewal");
    await buyer(f, { ...submit, token, grant: proof.grant });
    await review(f, "approve");
    await persistCustomer(customer, "pro", {
      ...f.invoice,
      id: "in_next",
      created: f.invoice.created + 100,
    });
    f.refunds[0].status = "succeeded";
    await reconcileRefund(f.stripe, f.refunds[0]);
    await persistCustomer(customer, "pro", f.invoice);
    const mirror = (
      await db.collection("subscriptions").doc(f.customer).get()
    ).data();
    assert.equal(mirror.invoiceId, "in_next");
    assert.equal(mirror.refunded, false);
  },
);

local(
  "a full successful PDF refund disables the return unlock, pending does not",
  async (t) => {
    const f = sale();
    t.mock.method(require("../lib/stripe/common"), "getStripe", () => f.stripe);
    const read = () =>
      getCheckoutSession.run({
        rawRequest: { get: () => process.env.EMAIL_BASE_URL },
        data: { sessionId: f.session.id },
      });
    f.session.payment_intent = f.pi;
    f.charge.refunded = true;
    f.charge.refunds = {
      data: [{ status: "pending", amount: f.charge.amount }],
    };
    assert.equal((await read()).payment_status, "paid");
    f.charge.refunds.data[0].status = "succeeded";
    const result = await read();
    assert.equal(result.payment_status, "refunded");
    assert.equal(result.refundToken, undefined);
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
    const payload = JSON.stringify({ ...event, type, data: { object } });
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
  "only signed webhook POSTs send purchase receipts or reconcile refunds",
  async (t) => {
    const reporting = require("../lib/analytics/measurementProtocol");
    t.mock.method(reporting, "sendPurchaseEvent", async () => {});
    let f = sale();
    const deliver = signedWebhook(t, () => f);
    const paid = "checkout.session.completed";
    assert.equal(await deliver(paid, f.session, { method: "GET" }), 405);
    assert.equal(await deliver(paid, f.session, { secret: "wrong" }), 400);
    assert.equal(
      await deliver(paid, { ...f.session, payment_status: "unpaid" }),
      200,
    );
    assert.deepEqual(await mailTo(f.email), []);
    assert.equal(
      await deliver("checkout.session.async_payment_succeeded", f.session),
      200,
    );
    assert.equal(await deliver(paid, f.session), 200);
    assert.equal((await mailTo(f.email)).length, 1);
    await submitted(f);
    await review(f, "approve");
    const refund = f.refunds[0];
    refund.status = "succeeded";
    assert.equal(
      await deliver("refund.updated", refund, { secret: "wrong" }),
      400,
    );
    assert.equal((await review(f, "view")).status, "pending");
    assert.equal(await deliver("refund.updated", refund), 200);
    assert.equal(
      await deliver("refund.created", { ...refund, status: "pending" }),
      200,
    );
    assert.equal((await review(f, "view")).status, "succeeded");
    refund.status = "failed";
    assert.equal(await deliver("refund.failed", refund), 200);
    assert.equal((await review(f, "view")).status, "failed");
    assert.equal(f.calls.length, 1);
    for (const kind of ["subscription", "renewal"]) {
      f = sale(kind);
      f.stripe.customers = {
        retrieve: async () => ({ email: f.email, name: "Sample" }),
      };
      f.invoice.parent.subscription_details.metadata = { ga_client_id: "mock" };
      f.invoice.subtotal = f.invoice.amount_paid;
      const event = "invoice.payment_succeeded";
      assert.equal(await deliver(event, f.invoice), 200);
      assert.equal(await deliver(event, f.invoice), 200);
      const mail = await mailTo(f.email);
      assert.equal(mail.length, 1);
      assert.match(mail[0].html, /\/de\/refund\/#purchase=/);
      assert.match(mail[0].text, /\/de\/refund\/#purchase=/);
      assert.equal(
        mail[0].text.includes(f.subscription),
        kind === "subscription",
      );
      assert.equal(f.calls.length, 0);
    }
  },
);

local(
  "the mail worker redacts private messages on success and failure",
  async (t) => {
    const { privateMail } = require("../lib/mail");
    const { message } = require("../lib/refunds/receipts");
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
      const ref = await db
        .collection("mail")
        .add(
          privateMail(
            "buyer@example.test",
            message("Synthetic test", "synthetic private message"),
          ),
        );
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
        /buyer@example|synthetic private/,
      );
    }
    assert.equal(transport.mock.callCount(), 2);
  },
);

const warn = (f) => handleWarning(f.stripe, f.event);
const notices = async (f, inbox = optIn.inbox) =>
  (await mailTo(inbox)).filter((m) => m.text.includes(f.pi.id));
const warningRecord = (f) =>
  db.collection("earlyFraudWarnings").doc(digest(f.warning.id));

local(
  "only signed warning POSTs queue one private alert, with refunds off by default",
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
    await fraudSettings().set(optIn);
    assert.equal(await post(), 200);
    assert.equal(f.calls.length, 0);
    assert.equal((await request(f).get()).exists, false);
    assert.deepEqual(await notices(f), []);
  },
);

local(
  "Link stays review-only for old settings, redeliveries and charges predating opt-in",
  async () => {
    await fraudSettings().set(optIn);
    const direct = warnedLink();
    const wallet = warnedLink("wallet");
    await warn(direct);
    await warn(wallet);
    const enabled = await fraudSettings().set(linkOptIn);
    const earlier = warnedLink();
    earlier.charge.created = enabled.writeTime.seconds - 1;
    const ambiguous = warnedLink();
    delete ambiguous.link.funding_source_group;
    for (const f of [direct, wallet, earlier, ambiguous]) {
      await warn(f);
      assert.equal((await warningRecord(f).get()).get("decision"), "review");
      assert.equal((await notices(f)).length, 1);
      assert.equal((await request(f).get()).exists, false);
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
      await fraudSettings().set(linkOptIn);
      f = warnedLink(form);
      const post = () => deliver(f.event.type, f.warning, { livemode: false });
      const create = f.stripe.refunds.create;
      f.stripe.refunds.create = async (...args) => {
        await create(...args);
        throw Error("interrupted");
      };
      assert.equal(await post(), 200);
      assert.equal((await request(f).get()).get("status"), "check");
      await fraudSettings().set(optIn);
      f.refunds[0].status = "succeeded";
      assert.deepEqual(await Promise.all([post(), post()]), [200, 200]);
      assert.equal((await request(f).get()).get("status"), "succeeded");
      assert.deepEqual(f.calls, [
        {
          params: {
            charge: f.charge.id,
            amount: 1000,
            metadata: { wa_refund: request(f).id },
          },
          options: { idempotencyKey: "wa-refund-" + request(f).id },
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
      await fraudSettings().set(optIn);
      const f = warnedSale();
      change(f);
      await warn(f);
      assert.equal((await warningRecord(f).get()).get("decision"), "review");
      assert.equal((await notices(f)).length, 1);
      assert.equal(f.calls.length, 0);
      assert.equal((await request(f).get()).exists, false);
    }
  },
);

local(
  "concurrent deliveries share the payment claim and cannot become customer requests",
  async () => {
    await fraudSettings().set(optIn);
    const f = warnedSale();
    const input = await challenge(f);
    const { grant } = await buyer(f, input);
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
        metadata: { wa_refund: request(f).id },
      },
      options: { idempotencyKey: "wa-refund-" + request(f).id },
    });
    const record = (await request(f).get()).data();
    assert.equal(record.status, "pending");
    assert.ok(!JSON.stringify(record).includes(f.email));
    assert.ok(!JSON.stringify(record).includes(f.source));
    assert.equal((await notices(f)).length, 2);
    assert.equal((await mailTo(f.email)).length, 1); // Only the buyer's earlier code.
    await assert.rejects(buyer(f, { ...submit, token: input.token, grant }), {
      code: "failed-precondition",
    });
    for (const action of ["view", "approve", "reject", "reconcile"])
      await assert.rejects(review(f, action), { code: "permission-denied" });
  },
);

local(
  "a customer claim wins over a warning, including during approval",
  async () => {
    await fraudSettings().set(linkOptIn);
    const f = warnedSale();
    await submitted(f);
    await warn(f);
    assert.equal((await warningRecord(f).get()).get("decision"), "conflict");
    assert.equal(f.calls.length, 0);
    const g = warnedLink();
    await submitted(g);
    await Promise.all([review(g, "approve"), warn(g)]);
    assert.equal(g.calls.length, 1);
    assert.equal(g.calls[0].params.reason, "requested_by_customer");
    assert.equal(
      g.calls[0].options.idempotencyKey,
      "wa-refund-" + request(g).id,
    );
  },
);

local(
  "a lost response never retries a create, even after rollback",
  async () => {
    await fraudSettings().set(optIn);
    const f = warnedSale();
    const create = f.stripe.refunds.create;
    f.stripe.refunds.create = async (...args) => {
      await create(...args);
      throw Error("interrupted");
    };
    await warn(f);
    assert.equal((await request(f).get()).get("status"), "check");
    await fraudSettings().update({ autoRefunds: false });
    f.refunds[0].status = "succeeded";
    await Promise.all([warn(f), warn(f)]);
    assert.equal((await request(f).get()).get("status"), "succeeded");
    assert.equal(f.calls.length, 1);
    assert.equal((await notices(f)).length, 3);
  },
);

local(
  "signed outcomes reconcile the exact paid period, including late failure and a newer invoice",
  async (t) => {
    await fraudSettings().set(linkOptIn);
    await settingsRef().update({ enabled: false });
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
      await persistCustomer(customer, "pro", f.invoice, true);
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
      await deliver("refund.updated", refund, { livemode: true });
      assert.equal((await request(f).get()).get("status"), "pending");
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
      if (renewal) {
        await persistCustomer(
          customer,
          "pro",
          { ...f.invoice, id: "in_new", created: f.invoice.created + 1 },
          true,
        );
        await mirror.update({ refunded: true }); // A separate refund on the new period.
      }
      refund.status = "failed";
      await deliver("refund.failed", refund, { livemode: false });
      await deliver("refund.failed", refund, { livemode: false });
      assert.equal((await request(f).get()).get("status"), "failed");
      assert.equal((await mirror.get()).get("refunded"), renewal);
      assert.equal((await notices(f)).length, 3);
      assert.deepEqual(await mailTo(f.email), []);
      assert.equal(f.calls.length, 1);
    }
  },
);

local("an untracked or superseded subscription is review-only", async () => {
  await fraudSettings().set(optIn);
  for (const change of [
    { checkRefund: false },
    { invoiceId: "in_other" },
    { subscriptionId: "sub_other" },
  ]) {
    const f = warnedSale("subscription");
    await db
      .collection("subscriptions")
      .doc(f.customer)
      .set({
        checkRefund: true,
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
  "warning-only refunds invalidate paid PDF access without enabling the request form",
  async (t) => {
    await settingsRef().update({ enabled: false });
    await fraudSettings().set(optIn);
    const f = warnedSale();
    t.mock.method(require("../lib/stripe/common"), "getStripe", () => f.stripe);
    const access = () =>
      getCheckoutSession.run({
        rawRequest: { get: () => process.env.EMAIL_BASE_URL },
        data: { sessionId: f.session.id },
      });
    f.session.payment_intent = f.pi;
    const paid = await access();
    assert.equal(paid.checkRefund, true);
    assert.equal(paid.refundToken, undefined);
    await warn(f);
    f.charge.refunded = true;
    f.charge.refunds = { data: f.refunds };
    assert.equal((await access()).payment_status, "paid");
    f.refunds[0].status = "succeeded";
    assert.equal((await access()).payment_status, "refunded");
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
      () => fraudSettings().set(optIn),
    ]) {
      await fraudSettings().set(linkOptIn);
      const f = warnedLink("wallet");
      const read = f.stripe.paymentIntents.retrieve;
      f.stripe.paymentIntents.retrieve = async (...args) => {
        if ((await request(f).get()).exists) await change(f);
        return read(...args);
      };
      await warn(f);
      await warn(f);
      assert.equal(f.calls.length, 0, String(change));
      assert.equal((await request(f).get()).get("status"), "check");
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
      await fraudSettings().set(optIn);
      const f = warnedSale();
      const read = f.stripe.accounts.retrieve;
      f.stripe.accounts.retrieve = async (...args) => {
        if ((await request(f).get()).exists) await change(f);
        return read(...args);
      };
      await warn(f);
      assert.equal(f.calls.length, 0, String(change));
      assert.equal((await request(f).get()).get("status"), "check");
      assert.ok(
        (await notices(f)).some((m) => m.text.includes("could not confirm")),
      );
    }
  },
);
