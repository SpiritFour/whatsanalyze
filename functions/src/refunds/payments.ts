import type Stripe from "stripe";
import { replyAddress } from "../mailMessages";
import {
  oneTimePriceId,
  proPriceId,
  ultraPriceId,
  validateOrigin,
} from "../stripe/common";
import { language, ownerOf, type Receipt } from "./access";

export const idOf = (object: string | { id: string } | null | undefined) =>
  typeof object === "string" ? object : (object?.id ?? null);

export type Purchase = {
  source: string;
  kind: "pdf" | "subscription" | "renewal";
  email: string;
  customer: string | null;
  subscription: string | null;
  intent: string;
  charge: string;
  amount: number;
  currency: string;
  paidAt: number;
  price: string;
  method: string;
};

export function directSession(session: Stripe.Checkout.Session) {
  if (!session.success_url) return false;
  try {
    validateOrigin(new URL(session.success_url).origin);
  } catch {
    return false;
  }
  return (
    session.status === "complete" &&
    session.payment_status === "paid" &&
    !session.managed_payments?.enabled &&
    !session.payment_link &&
    (session.mode === "payment" || session.mode === "subscription")
  );
}

export function sessionLanguage(session: Stripe.Checkout.Session) {
  return language(session.success_url?.replace(/^https?:\/\/[^/]+/, ""));
}

// Require a real web Checkout, even for later renewals. A manually raised
// invoice, a payment link or another merchant's sale isn't ours to refund.
export async function subscriptionCheckout(
  stripe: Stripe,
  invoice: Stripe.Invoice,
) {
  const subscription = idOf(invoice.parent?.subscription_details?.subscription);
  if (!subscription || !invoice.customer) return null;
  const sessions = await stripe.checkout.sessions.list({
    subscription,
    limit: 2,
  });
  const session = sessions.data[0];
  if (
    sessions.has_more ||
    sessions.data.length !== 1 ||
    !directSession(session) ||
    session.mode !== "subscription" ||
    session.livemode !== invoice.livemode ||
    idOf(session.customer) !== idOf(invoice.customer) ||
    idOf(session.subscription) !== subscription ||
    (invoice.billing_reason === "subscription_create" &&
      ((session.invoice && idOf(session.invoice) !== invoice.id) ||
        session.amount_total !== invoice.amount_paid ||
        session.currency !== invoice.currency))
  )
    return null;
  return session;
}

export function supportedPrice(
  mode: Stripe.Checkout.Session["mode"],
  price?: string | null,
) {
  if (!price) return false;
  if (mode === "payment") return price === oneTimePriceId.value();
  return (
    mode === "subscription" &&
    (price === proPriceId.value() || price === ultraPriceId.value())
  );
}

export function invoiceSupported(invoice: Stripe.Invoice) {
  const lines = invoice.lines;
  const price = idOf(lines?.data[0]?.pricing?.price_details?.price);
  return (
    invoice.status === "paid" &&
    invoice.amount_paid > 0 &&
    invoice.amount_paid === invoice.amount_due &&
    !invoice.amount_paid_off_stripe &&
    ["subscription_create", "subscription_cycle"].includes(
      invoice.billing_reason || "",
    ) &&
    !!lines &&
    !lines.has_more &&
    lines.data.length === 1 &&
    supportedPrice("subscription", price)
  );
}

const converted = (session: Stripe.Checkout.Session) =>
  !!(session.presentment_details || session.currency_conversion);

async function sourceDetails(stripe: Stripe, source: string) {
  if (source.startsWith("cs_")) {
    const session = await stripe.checkout.sessions.retrieve(source, {
      expand: ["line_items"],
    });
    const lines = session.line_items;
    const price = lines?.data[0]?.price?.id;
    if (
      session.id !== source ||
      !directSession(session) ||
      session.mode !== "payment" ||
      !lines ||
      lines.has_more ||
      lines.data.length !== 1 ||
      !price ||
      !supportedPrice("payment", price)
    )
      return null;
    return {
      kind: "pdf" as const,
      price,
      amount: session.amount_total,
      currency: session.currency,
      email: replyAddress(session.customer_details?.email),
      customer: idOf(session.customer),
      subscription: null,
      intent: idOf(session.payment_intent),
      live: session.livemode,
      converted: converted(session),
    };
  }
  // The invoice, not the subscription's latest_invoice, selects exactly one
  // payment. Never guess which charge to reverse on a split or credited bill.
  const invoice = await stripe.invoices.retrieve(source);
  if (invoice.id !== source || !invoiceSupported(invoice)) return null;
  const session = await subscriptionCheckout(stripe, invoice);
  if (!session) return null;
  const payments = await stripe.invoicePayments.list({
    invoice: source,
    status: "paid",
    limit: 2,
  });
  const payment = payments.data[0];
  if (
    payments.has_more ||
    payments.data.length !== 1 ||
    payment.status !== "paid" ||
    idOf(payment.invoice) !== source ||
    payment.livemode !== invoice.livemode ||
    payment.payment.type !== "payment_intent" ||
    payment.amount_paid !== invoice.amount_paid ||
    payment.currency !== invoice.currency
  )
    return null;
  return {
    kind:
      invoice.billing_reason === "subscription_cycle"
        ? ("renewal" as const)
        : ("subscription" as const),
    price: idOf(invoice.lines.data[0].pricing?.price_details?.price)!,
    amount: invoice.amount_paid,
    currency: invoice.currency,
    email: replyAddress(invoice.customer_email),
    customer: idOf(invoice.customer),
    subscription: idOf(invoice.parent?.subscription_details?.subscription),
    intent: idOf(payment.payment.payment_intent),
    live: invoice.livemode,
    converted: converted(session),
  };
}

export async function eligiblePurchase(
  stripe: Stripe,
  secret: string,
  receipt: Pick<Receipt, "source" | "owner">,
): Promise<Purchase | null> {
  const result = await webPayment(stripe, receipt.source);
  return result && ownerOf(secret, result.purchase.email) === receipt.owner
    ? result.purchase
    : null;
}

// Internal payment verification shared by purchase owners and signed Stripe
// warnings. The customer flow must additionally prove ownership above.
export async function webPayment(stripe: Stripe, source: string) {
  const details = await sourceDetails(stripe, source);
  if (!details) return null;
  const {
    email,
    customer,
    subscription,
    intent,
    amount,
    currency,
    live,
    kind,
    price,
  } = details;
  if (
    !email ||
    !intent ||
    !amount ||
    !Number.isSafeInteger(amount) ||
    amount <= 0 ||
    !currency
  )
    return null;

  const pi = await stripe.paymentIntents.retrieve(intent, {
    expand: ["latest_charge"],
  });
  const charge = pi.latest_charge;
  if (
    pi.id !== intent ||
    pi.status !== "succeeded" ||
    pi.livemode !== live ||
    pi.amount_received !== amount ||
    pi.amount !== amount ||
    pi.currency !== currency ||
    idOf(pi.customer) !== customer ||
    pi.on_behalf_of ||
    pi.transfer_data ||
    !charge ||
    typeof charge === "string" ||
    charge.livemode !== live ||
    idOf(charge.customer) !== customer ||
    idOf(charge.payment_intent) !== intent ||
    charge.status !== "succeeded" ||
    charge.paid !== true ||
    charge.captured !== true ||
    charge.amount_captured !== amount ||
    charge.amount !== amount ||
    charge.currency !== currency ||
    charge.refunded !== false ||
    charge.amount_refunded !== 0 ||
    charge.disputed !== false ||
    charge.on_behalf_of ||
    charge.transfer_data ||
    !charge.payment_method_details?.type ||
    !charge.payment_method ||
    idOf(pi.payment_method) !== charge.payment_method ||
    !pi.payment_method_types.includes(charge.payment_method_details.type)
  )
    return null;

  // A pending refund need not yet have changed amount_refunded.
  const refunds = await stripe.refunds.list({ charge: charge.id, limit: 1 });
  if (refunds.has_more !== false || refunds.data.length !== 0) return null;
  const purchase: Purchase = {
    source,
    email,
    customer,
    subscription,
    intent,
    amount,
    currency,
    kind,
    price,
    charge: charge.id,
    paidAt: charge.created,
    method: charge.payment_method_details.type,
  };
  return { purchase, charge, pi, converted: details.converted };
}

export function samePurchase(stored: Purchase, current: Purchase | null) {
  return (
    !!current &&
    (Object.keys(current) as (keyof Purchase)[]).every(
      (key) => stored[key] === current[key],
    )
  );
}
