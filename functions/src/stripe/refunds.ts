import type Stripe from "stripe";
import { db } from "../firebase";
import { digest } from "../fraud/outcomes";
import { idOf } from "../fraud/payments";
import { endWithPeriod } from "./yearThenMonthly";

/** Whoever got their money back isn't charged again when the period ends. */
async function stopRenewal(stripe: Stripe, id: string) {
  const stop = async () => {
    const subscription = await stripe.subscriptions.retrieve(id);
    if (
      subscription.status === "canceled" ||
      subscription.status === "incomplete_expired" ||
      subscription.cancel_at_period_end ||
      subscription.cancel_at
    )
      return;
    await endWithPeriod(stripe, subscription);
  };
  // Stripe sends refund.created and refund.updated together, and refuses to
  // release a yearly plan's schedule twice. Whoever comes second looks again.
  await stop().catch(stop);
}

/**
 * Ends the access an invoice paid for once its payment went back in full, and
 * stops the renewal. If that refund fails later the access reopens, but the
 * renewal stays off: only the customer can want to be charged again. True
 * while the invoice is refunded.
 *
 * Stripe's current refunds decide, not the event, so duplicates and late
 * events settle on the same answer. They are read inside the transaction, and
 * it always writes: when two deliveries overlap, one has to run again and ask
 * Stripe again instead of saving an older answer.
 */
async function syncRefund(
  stripe: Stripe,
  invoice: Stripe.Invoice,
  intent: string,
): Promise<boolean> {
  const customer = idOf(invoice.customer);
  const subscription = idOf(invoice.parent?.subscription_details?.subscription);
  if (!customer || !subscription || !(invoice.amount_paid > 0)) return false;

  const mirror = db.collection("subscriptions").doc(customer);
  return db.runTransaction(async (tx) => {
    const data = (await tx.get(mirror)).data();
    // An older invoice, or one an upgrade replaced, isn't what keeps the
    // access open now.
    if (
      data?.invoiceId !== invoice.id ||
      data?.subscriptionId !== subscription ||
      data?.customerId !== customer
    )
      return false;
    const refunds = await stripe.refunds.list({
      payment_intent: intent,
      limit: 100,
    });
    const returned = refunds.data
      .filter(
        (r) => r.status === "succeeded" && r.currency === invoice.currency,
      )
      .reduce((sum, r) => sum + r.amount, 0);
    const refunded = returned >= invoice.amount_paid;
    // Before the mark, so a failure here leaves the event to be retried. Once
    // per refund: Stripe updates it for days, and the customer may resume.
    if (refunded && !data.refunded) await stopRenewal(stripe, subscription);
    tx.update(mirror, { refunded });
    return refunded;
  });
}

/**
 * A refund we made by hand in the Dashboard, or one Link's support made under
 * Managed Payments. Automatic fraud refunds carry `wa_refund` and are settled
 * with their own record and alerts (fraud/outcomes.ts). True when it ended the
 * subscription, or that had happened before.
 */
export async function handleRefund(
  stripe: Stripe,
  refund: Stripe.Refund,
  live: boolean,
): Promise<boolean> {
  const intent = idOf(refund.payment_intent);
  if (!intent || refund.metadata?.wa_refund === digest(intent)) return false;
  // A one-time PDF has no invoice.
  const { data } = await stripe.invoicePayments.list({
    payment: { type: "payment_intent", payment_intent: intent },
    limit: 2,
  });
  const source = data.length === 1 ? idOf(data[0].invoice) : null;
  if (!source) return false;
  const invoice = await stripe.invoices.retrieve(source);
  return invoice.livemode === live && syncRefund(stripe, invoice, intent);
}

/**
 * Was this invoice refunded before we heard it was paid? Its refund event
 * found nothing to close then, and Stripe doesn't send it again.
 */
export async function refundedBeforeDelivery(
  stripe: Stripe,
  invoice: Stripe.Invoice,
): Promise<boolean> {
  if (!invoice.id) return false;
  const { data } = await stripe.invoicePayments.list({
    invoice: invoice.id,
    status: "paid",
    limit: 2,
  });
  const intent =
    data.length === 1 ? idOf(data[0].payment.payment_intent) : null;
  return intent ? syncRefund(stripe, invoice, intent) : false;
}
