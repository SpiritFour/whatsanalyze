// Optional integration checks. Run only on a dedicated local Firestore emulator
// with this repository's rules. No Functions emulator or SMTP worker.
import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { emulator, sale, secret, settings, uid } from "./fixtures/refunds.mjs";

const require = createRequire(import.meta.url);
const { db } = require("../lib/firebase");
const {
  DAY,
  digest,
  issueLink,
  ownerOf,
  readLink,
} = require("../lib/refunds/access");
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

async function checkReceipt(f) {
  const mail = await mailTo(f.email);
  assert.equal(mail.length, 1);
  const { text, html } = mail[0];
  const url = text.split("\n").at(-1);
  assert.match(url, /\/de\/refund\/#purchase=[\w-]+$/);
  assert.ok(text.endsWith("Hilfe zum Kauf\n" + url));
  assert.ok(
    html.includes(`href="${url}"`) && html.includes(">Hilfe zum Kauf</a>"),
  );
  const link = readLink(secret, url.split("#purchase=")[1]);
  assert.equal(link.source, f.source);
  assert.equal(link.owner, ownerOf(secret, f.email));
  return mail[0];
}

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

local(
  "only signed webhook POSTs send purchase receipts or reconcile refunds",
  async (t) => {
    const Stripe = require("stripe");
    const { webhooks } = new Stripe("offline-tests-only");
    const common = require("../lib/stripe/common");
    const reporting = require("../lib/analytics/measurementProtocol");
    t.mock.method(reporting, "sendPurchaseEvent", async () => {});
    let f = sale();
    t.mock.method(common, "getStripe", () => ({ ...f.stripe, webhooks }));
    async function deliver(
      type,
      object,
      { method = "POST", secret = process.env.STRIPE_WEBHOOK_SECRET } = {},
    ) {
      const payload = JSON.stringify({ type, data: { object } });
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
    }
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
    await checkReceipt(f);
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
      const mail = await checkReceipt(f);
      assert.equal(mail.text.includes(f.subscription), kind === "subscription");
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
