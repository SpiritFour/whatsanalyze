import { randomUUID } from "node:crypto";

export const secret = "local-test-material-".repeat(3);
export const uid = "synthetic-reviewer-id";
export const settings = {
  enabled: true,
  reviewers: [uid],
  inbox: "team@example.test",
};
export const origin = "https://shop.example.test";
export const emulator = /^127\.0\.0\.1:\d+$/.test(
  process.env.FIRESTORE_EMULATOR_HOST || "",
);

// No credentials and no production endpoints, even if a mock is missing.
Object.assign(process.env, {
  GCLOUD_PROJECT: "demo-refunds",
  FIRESTORE_EMULATOR_HOST: emulator
    ? process.env.FIRESTORE_EMULATOR_HOST
    : "127.0.0.1:1",
  APP_ENTITLEMENT_SECRET: secret,
  ONE_TIME_PRICE_ID: "price_pdf",
  PRO_PRICE_ID: "price_pro",
  ULTRA_PRICE_ID: "price_ultra",
  EMAIL_BASE_URL: origin,
  ALLOWED_ORIGINS: origin,
  SEND_CONFIRMATION_EMAIL: "true",
  STRIPE_WEBHOOK_SECRET: "offline-only",
  SMTP_PASSWORD: "mock-transport-only",
});

export function sale(kind = "pdf") {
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
    refunds: {
      list: async () => ({ data: refunds, has_more: false }),
      retrieve: async (id) => refunds.find((r) => r.id === id),
      create: async (params, options) => {
        calls.push({ params, options });
        const refund = {
          id: "re_" + suffix,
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
  };
}
