import type Stripe from "stripe";
import { z } from "zod";
import { db } from "../firebase";
import { replyAddress } from "../mailMessages";
import { idOf, webPayment } from "./payments";
import { DAY } from "./access";

export const fraudSettings = () =>
  db.collection("fraudSettings").doc("current");

// A separate, Admin-only opt-in for one Stripe account and mode. An EFW is
// not evidence about the merchant's coverage arrangements.
const policy = z.strictObject({
  autoRefunds: z.literal(true),
  accountId: z.string().regex(/^acct_[a-zA-Z0-9]+$/),
  livemode: z.boolean(),
  inbox: z
    .string()
    .email()
    .refine((value) => replyAddress(value) === value),
  maxEurCents: z.number().int().positive().default(1000),
  plainCardLiability: z.literal("merchant").optional(),
  linkCardLiability: z.literal("merchant").optional(),
});

export function warningPolicy(data: unknown, live: boolean) {
  const config = policy.safeParse(data).data;
  return config &&
    config.livemode === live &&
    (config.plainCardLiability || config.linkCardLiability)
    ? config
    : undefined;
}

// Connected clients should recheck affected access even when the separate
// customer request form is off. A config read must never break checkout.
export async function watchWarningRefunds(live: boolean) {
  try {
    return !!warningPolicy((await fraudSettings().get()).data(), live);
  } catch {
    return false;
  }
}

// Stripe's group identifies the funding source, never liability. Direct
// Link doesn't expose the underlying card. Review unfamiliar Link fields.
const linkFunding = z.strictObject({
  funding_source_group: z.literal("lfsg_000"),
});
const directLink = linkFunding.extend({
  country: z
    .string()
    .regex(/^[A-Z]{2}$/)
    .nullish(),
});
const linkWallet = z.strictObject({
  type: z.literal("link"),
  link: linkFunding,
  dynamic_last4: z.null().optional(),
});

function warningMethod(
  details: Stripe.Charge["payment_method_details"],
  config: z.infer<typeof policy>,
) {
  // Stripe sends one details object named after the actual method.
  if (
    !details ||
    Object.keys(details).some((key) => key !== "type" && key !== details.type)
  )
    return null;
  if (details.type === "link")
    return config.linkCardLiability === "merchant" &&
      directLink.safeParse(details.link).success
      ? "link"
      : null;

  const card = details.card;
  if (
    details.type !== "card" ||
    !card ||
    card.three_d_secure !== null ||
    card.network_token?.used !== false ||
    (card.brand !== "visa" && card.brand !== "mastercard") ||
    card.network !== card.brand ||
    (card.funding !== "credit" && card.funding !== "debit") ||
    card.moto ||
    card.installments
  )
    return null;
  if (card.wallet === null)
    return config.plainCardLiability === "merchant" ? "card" : null;
  return config.linkCardLiability === "merchant" &&
    linkWallet.safeParse(card.wallet).success
    ? "card.wallet.link"
    : null;
}

// A PaymentIntent can be attached to invoices. Never infer the payment
// from a customer, a subscription's latest invoice, or an email address.
async function paymentSource(stripe: Stripe, intent: string) {
  const [sessions, payments] = await Promise.all([
    stripe.checkout.sessions.list({ payment_intent: intent, limit: 2 }),
    stripe.invoicePayments.list({
      payment: { type: "payment_intent", payment_intent: intent },
      limit: 2,
    }),
  ]);
  if (
    sessions.has_more !== false ||
    payments.has_more !== false ||
    sessions.data.length + payments.data.length !== 1
  )
    return null;
  const session = sessions.data[0];
  if (session)
    return session.mode === "payment" && idOf(session.payment_intent) === intent
      ? session.id
      : null;
  const payment = payments.data[0];
  return payment.status === "paid" &&
    payment.payment.type === "payment_intent" &&
    idOf(payment.payment.payment_intent) === intent
    ? idOf(payment.invoice)
    : null;
}

export async function warningPurchase(
  stripe: Stripe,
  event: Stripe.RadarEarlyFraudWarningCreatedEvent,
  config: z.infer<typeof policy>,
  enabledAt: number,
) {
  const original = event.data.object;
  const chargeId = idOf(original.charge);
  const intent = idOf(original.payment_intent);
  if (
    event.account ||
    event.context ||
    event.livemode !== config.livemode ||
    original.livemode !== config.livemode ||
    original.object !== "radar.early_fraud_warning" ||
    !/^issfr_[a-zA-Z0-9]+$/.test(original.id) ||
    original.actionable !== true ||
    !chargeId ||
    !/^ch_[a-zA-Z0-9]+$/.test(chargeId) ||
    !intent ||
    !/^pi_[a-zA-Z0-9]+$/.test(intent) ||
    !Number.isSafeInteger(original.created) ||
    original.created <= enabledAt ||
    original.created * 1000 < Date.now() - 180 * DAY
  )
    return null;
  const [account, source] = await Promise.all([
    stripe.accounts.retrieve(null),
    paymentSource(stripe, intent),
  ]);
  if (account.id !== config.accountId || !source) return null;

  // Read the original Checkout / invoice, its PaymentIntent and latest
  // captured charge, including pending or partial refunds, from Stripe.
  const verified = await webPayment(stripe, source);
  if (!verified) return null;
  const { purchase, charge, pi } = verified;
  const method = warningMethod(charge.payment_method_details, config);
  if (
    purchase.intent !== intent ||
    charge.id !== chargeId ||
    charge.livemode !== config.livemode ||
    !Number.isSafeInteger(charge.created) ||
    charge.created <= enabledAt ||
    charge.created > original.created ||
    // A EUR integration amount may have been presented in another currency.
    // Never estimate an exchange rate or use a different basis for the cap.
    charge.currency !== "eur" ||
    verified.converted ||
    charge.presentment_details ||
    pi.presentment_details ||
    charge.amount > config.maxEurCents ||
    pi.managed_payments?.enabled ||
    pi.application ||
    pi.review ||
    charge.application ||
    charge.review ||
    charge.transfer ||
    charge.source_transfer ||
    charge.application_fee ||
    !method
  )
    return null;

  const [current, disputes] = await Promise.all([
    stripe.radar.earlyFraudWarnings.retrieve(original.id),
    stripe.disputes.list({ charge: chargeId, limit: 1 }),
  ]);
  if (
    current.object !== original.object ||
    current.id !== original.id ||
    current.created !== original.created ||
    current.livemode !== config.livemode ||
    current.actionable !== true ||
    idOf(current.charge) !== chargeId ||
    idOf(current.payment_intent) !== intent ||
    disputes.has_more !== false ||
    disputes.data.length !== 0
  )
    return null;
  // Both ordinary cards and Link wallets have type "card". The re-read
  // after claiming the payment must still match the original class.
  return { ...purchase, method };
}
