import assert from "node:assert/strict";
import { sale } from "./refunds.mjs";

export const optIn = {
  autoRefunds: true,
  accountId: "acct_synthetic",
  livemode: false,
  inbox: "radar@example.test",
  plainCardLiability: "merchant",
};

export const linkOptIn = { ...optIn, linkCardLiability: "merchant" };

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
  // Represent a payment after the emulator's freshly written opt-in.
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
    type: "radar.early_fraud_warning.created",
    livemode: false,
    data: { object: { ...warning } },
  };
  const list = (...data) => ({ data, has_more: false });
  stripe.accounts = {
    retrieve: async (account) => {
      assert.equal(account, null);
      return { id: optIn.accountId };
    },
  };
  stripe.radar = { earlyFraudWarnings: { retrieve: async () => warning } };
  stripe.checkout.sessions.list = async (q) => {
    if (q.subscription) {
      assert.equal(q.subscription, f.subscription);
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
