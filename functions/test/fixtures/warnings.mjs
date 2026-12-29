import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);

const origin = "https://shop.example.test";
export const emulator = /^127\.0\.0\.1:\d+$/.test(
  process.env.FIRESTORE_EMULATOR_HOST || "",
);

// No credentials and no production endpoints, even if a mock is missing.
Object.assign(process.env, {
  GCLOUD_PROJECT: "demo-refunds",
  FIRESTORE_EMULATOR_HOST: emulator
    ? process.env.FIRESTORE_EMULATOR_HOST
    : "127.0.0.1:1",
  ONE_TIME_PRICE_ID: "price_pdf",
  PRO_PRICE_ID: "price_pro",
  ULTRA_PRICE_ID: "price_ultra",
  PRO_YEARLY_PRICE_ID: "price_pro_year",
  ULTRA_YEARLY_PRICE_ID: "price_ultra_year",
  EMAIL_BASE_URL: origin,
  ALLOWED_ORIGINS: origin,
  SEND_CONFIRMATION_EMAIL: "true",
  STRIPE_WEBHOOK_SECRET: "offline-only",
  SMTP_PASSWORD: "mock-transport-only",
});

function sale(kind = "pdf") {
  const suffix = randomUUID().replaceAll("-", "");
  const pdf = kind === "pdf";
  const created = Math.floor(Date.now() / 1000);
  const email = `buyer${suffix}@example.test`;
  const amount = 1234;
  const customer = pdf ? null : "cus_" + suffix;
  const subscription = pdf ? null : "sub_" + suffix;
  const charge = {
    id: "ch_" + suffix,
    customer,
    amount,
    amount_captured: amount,
    amount_refunded: 0,
    currency: "eur",
    created,
    paid: true,
    captured: true,
    livemode: false,
    status: "succeeded",
    payment_intent: "pi_" + suffix,
    disputed: false,
    refunded: false,
    payment_method_details: { type: "card" },
    payment_method: "pm_" + suffix,
  };
  const pi = {
    id: charge.payment_intent,
    amount,
    amount_received: amount,
    currency: "eur",
    customer,
    status: "succeeded",
    latest_charge: charge,
    payment_method: charge.payment_method,
    payment_method_types: ["card"],
    livemode: false,
  };
  const invoice = {
    id: "in_" + suffix,
    status: "paid",
    billing_reason:
      kind === "renewal" ? "subscription_cycle" : "subscription_create",
    amount_paid: amount,
    amount_due: amount,
    created,
    currency: "eur",
    customer_email: email,
    customer,
    livemode: false,
    parent: { subscription_details: { subscription } },
    lines: {
      has_more: false,
      data: [{ pricing: { price_details: { price: "price_pro" } } }],
    },
  };
  const payment = {
    invoice: invoice.id,
    payment: { type: "payment_intent", payment_intent: pi.id },
    status: "paid",
    amount_paid: amount,
    currency: "eur",
    livemode: false,
  };
  const session = {
    id: "cs_" + suffix,
    created,
    success_url: origin + "/de/subscribe/",
    mode: pdf ? "payment" : "subscription",
    customer,
    customer_details: { email },
    payment_intent: pdf ? pi.id : null,
    invoice: pdf ? null : kind === "renewal" ? "in_first" : invoice.id,
    subscription,
    line_items: {
      data: [{ price: { id: pdf ? "price_pdf" : "price_pro" } }],
      has_more: false,
    },
    status: "complete",
    payment_status: "paid",
    amount_total: amount,
    currency: "eur",
    livemode: false,
  };
  const source = pdf ? session.id : invoice.id;
  const refunds = [];
  const calls = [];
  // The subscription at Stripe, with every change made to it.
  const plan = {
    id: subscription,
    status: "active",
    cancel_at_period_end: false,
    cancel_at: null,
    schedule: null,
  };
  const planChanges = [];
  const stripe = {
    checkout: {
      sessions: {
        retrieve: async () => session,
        list: async () => ({ data: [session], has_more: false }),
      },
    },
    invoices: { retrieve: async () => invoice },
    invoicePayments: {
      list: async () => ({ data: [payment], has_more: false }),
    },
    paymentIntents: { retrieve: async () => pi },
    subscriptions: {
      retrieve: async (id) => {
        assert.equal(id, subscription);
        return { ...plan };
      },
      update: async (id, params) => {
        assert.equal(id, subscription);
        assert.equal(plan.schedule, null, "Stripe refuses while scheduled");
        planChanges.push(params);
        return Object.assign(plan, params);
      },
    },
    subscriptionSchedules: {
      release: async (id) => {
        assert.equal(id, plan.schedule);
        plan.schedule = null;
      },
    },
    refunds: {
      list: async () => ({ data: refunds, has_more: false }),
      retrieve: async (id) => refunds.find((r) => r.id === id),
      create: async (params, options) => {
        calls.push({ params, options });
        const refund = {
          id: "re_" + suffix,
          object: "refund",
          ...params,
          currency: "eur",
          payment_intent: pi.id,
          status: "pending",
        };
        refunds.push(refund);
        return refund;
      },
    },
  };
  return {
    stripe,
    source,
    customer,
    subscription,
    charge,
    invoice,
    payment,
    session,
    pi,
    email,
    refunds,
    calls,
    plan,
    planChanges,
  };
}

export const cardSettings = {
  accountId: "acct_synthetic",
  livemode: false,
  inbox: "radar@example.test",
  plainCardLiability: "merchant",
};

export const bothSettings = { ...cardSettings, linkCardLiability: "merchant" };

export function warnedLink(form = "direct", kind = "pdf", amount = 1000) {
  const f = warnedSale(kind, amount);
  const link = { funding_source_group: "lfsg_000" };
  if (form === "wallet") {
    f.card.wallet = { type: "link", link, dynamic_last4: null };
  } else {
    assert.equal(form, "direct");
    link.country = "DE";
    f.charge.payment_method_details = { type: "link", link };
    f.pi.payment_method_types.push("link");
  }
  return { ...f, link };
}

export function warnedSale(kind = "pdf", amount = 1000) {
  const f = sale(kind);
  const { charge, session, pi, stripe, payment, invoice } = f;
  // Represent a payment after the emulator's latest settings change.
  charge.created += 2;
  session.amount_total =
    invoice.amount_paid =
    invoice.amount_due =
    payment.amount_paid =
    pi.amount =
    pi.amount_received =
    charge.amount =
    charge.amount_captured =
      amount;
  charge.payment_method_details.card = {
    brand: "visa",
    network: "visa",
    funding: "credit",
    wallet: null,
    three_d_secure: null,
    network_token: { used: false },
  };
  const warning = {
    id: "issfr_" + pi.id.slice(3),
    object: "radar.early_fraud_warning",
    actionable: true,
    created: charge.created,
    charge: charge.id,
    payment_intent: pi.id,
    livemode: false,
  };
  const event = {
    id: "evt_" + pi.id.slice(3),
    object: "event",
    api_version: "2025-11-17.clover",
    type: "radar.early_fraud_warning.created",
    livemode: false,
    data: { object: { ...warning } },
  };
  const list = (...data) => ({ data, has_more: false });
  stripe.accounts = {
    retrieve: async (account) => {
      assert.equal(account, null);
      return { id: cardSettings.accountId };
    },
  };
  stripe.radar = { earlyFraudWarnings: { retrieve: async () => warning } };
  stripe.checkout.sessions.list = async (q) => {
    if (q.subscription) {
      assert.equal(
        q.subscription,
        invoice.parent.subscription_details.subscription,
      );
      return list(session);
    }
    assert.equal(q.payment_intent, pi.id);
    return kind === "pdf" ? list(session) : list();
  };
  stripe.invoicePayments.list = async (q) => {
    if (q.invoice) assert.equal(q.invoice, invoice.id);
    else
      assert.deepEqual(q.payment, {
        type: "payment_intent",
        payment_intent: pi.id,
      });
    return kind === "pdf" ? list() : list(payment);
  };
  stripe.disputes = {
    list: async (q) => {
      assert.equal(q.charge, charge.id);
      return list();
    },
  };
  return { ...f, event, warning, card: charge.payment_method_details.card };
}

// A subscription payment Stripe sold as merchant of record.
export function managedSale(kind = "subscription") {
  const f = warnedSale(kind);
  f.pi.managed_payments = f.session.managed_payments = { enabled: true };
  f.invoice.issuer = { type: "stripe" };
  f.invoice.parent.subscription_details.metadata = {
    sales_model: "managed_payments",
  };
  return f;
}

// A refund made outside our fraud checks: by hand in the Dashboard, or by
// Link's support. Neither carries metadata of ours.
export function refundSale(f, change = {}) {
  const refund = {
    id: "re_" + randomUUID().replaceAll("-", ""),
    object: "refund",
    amount: f.charge.amount,
    currency: f.charge.currency,
    charge: f.charge.id,
    payment_intent: f.pi.id,
    status: "succeeded",
    reason: null,
    metadata: {},
    ...change,
  };
  f.refunds.push(refund);
  return refund;
}

// Delivers signed events to the real webhook handler, without a server.
export function signedWebhook(t, current) {
  const Stripe = require("stripe");
  const { webhooks } = new Stripe("offline-tests-only");
  const common = require("../../lib/stripe/common");
  const { stripeWebhook } = require("../../lib/stripe/webhook");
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
