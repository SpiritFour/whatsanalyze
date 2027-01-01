import * as logger from "firebase-functions/logger";
import { webPayment } from "../fraud/payments";
import { currentInvoice } from "../fraud/warnings";
import { LINK_LIFETIME_MS } from "../mailLink";
import { getStripe, type Plan } from "../stripe/common";
import { handleRefund } from "../stripe/refunds";
import {
  namedSubscription,
  onlySubscription,
} from "../stripe/verifySubscription";
import { longDate, type Withdrawal } from "./withdrawalMail";
import {
  WITHDRAWAL_DAYS,
  daysSincePurchase,
  type Payment,
  type Refund,
  type Untouched,
} from "./withdrawalMessages";

/**
 * Is this the withdrawal from one subscription that we can refund by itself?
 * Then its payment, or, when only the address fits, the link that asks for
 * proof: anyone can type anyone's address. Everything else is left to a
 * person, with the reason. Only reads.
 */
export async function findRefundable(
  w: Withdrawal,
): Promise<Payment | Untouched> {
  // For a PDF it depends on the consent, which a person checks.
  if (w.purchase === "pdf") return {};
  if (w.reference) return checkSubscription(w, w.reference);

  const only = await onlySubscription(w.email, w.purchase);
  if (only.subscriptionId === undefined)
    return {
      why: only.why,
      ask: only.ask ? "address and id" : "id",
    };
  const { subscriptionId } = only;
  const found = await checkSubscription(w, subscriptionId);
  return "intent" in found
    ? {
        why: "no subscription ID was given",
        link: {
          subscriptionId,
          until: new Date(w.receivedAt.getTime() + LINK_LIFETIME_MS),
        },
      }
    : {
        why: `no subscription ID was given. For the one under the address: ${found.why}`,
        ask: "id",
      };
}

/**
 * The payment of a subscription that email and ID name, if it is its first and
 * only one, and was at most 14 days old when the withdrawal arrived.
 */
export async function checkSubscription(
  w: Withdrawal,
  subscriptionId: string,
): Promise<Payment | Untouched> {
  const named = await namedSubscription(
    w.email,
    subscriptionId,
    w.purchase as Plan,
  );
  if (named.ours === undefined)
    return {
      why: named.why,
      proven: named.proven,
      ask: named.ask ? "address and id" : undefined,
    };
  const { ours } = named;
  const no = (why: string): Untouched => ({ why, proven: true });
  if (ours.refunded)
    return no("its last payment was refunded already, don't do it twice");
  if (!ours.invoiceId) return no("no payment is stored for it");

  const stripe = getStripe();
  const payment = await webPayment(stripe, ours.invoiceId);
  if (!payment || !currentInvoice(payment.purchase, ours))
    return no(
      "its payment isn't a plain one: look whether it was refunded or disputed already, and don't refund it twice",
    );
  const { purchase, charge } = payment;
  // The right to withdraw starts with the contract, not with each renewal.
  if (purchase.kind !== "subscription")
    return no("it has renewed since the purchase");
  const boughtAt = new Date(charge.created * 1000);
  if (daysSincePurchase(boughtAt, w.receivedAt) > WITHDRAWAL_DAYS)
    return no(
      `it was bought on ${longDate(boughtAt)}, more than ${WITHDRAWAL_DAYS} days before. Check first whether it was still in time: if the last day was a Saturday, Sunday or public holiday, the next working day counts`,
    );
  // Whoever moved from Pro to Ultra has both under one customer.
  const { data } = await stripe.subscriptions.list({
    customer: purchase.customer!,
    status: "all",
    limit: 2,
  });
  if (data.length !== 1 || data[0].id !== purchase.subscription)
    return no(
      "the customer has had more than one subscription (an upgrade from Pro?)",
    );
  if (data[0].status !== "active")
    return no(`the subscription is "${data[0].status}"`);
  return {
    intent: purchase.intent,
    amount: purchase.amount,
    currency: purchase.currency,
    live: charge.livemode,
  };
}

/**
 * Refunds it in full, then ends access and renewal as every full refund does
 * (stripe/refunds.ts). The webhook does the same when it hears of the refund,
 * and whoever comes second changes nothing. Never throws: after the refund
 * the team has to hear what happened.
 */
export async function refundWithdrawal(payment: Payment): Promise<Refund> {
  const { intent, amount, live } = payment;
  const stripe = getStripe();
  let refund;
  try {
    // The same key and content for every try, so Stripe answers a second one
    // with the first refund. It never returns more than was paid either.
    refund = await stripe.refunds.create(
      {
        payment_intent: intent,
        amount,
        reason: "requested_by_customer",
        metadata: { withdrawal: "form" },
      },
      {
        idempotencyKey: `withdrawal-refund-${intent}`,
        timeout: 15_000,
        maxNetworkRetries: 1,
      },
    );
  } catch (error: any) {
    const code = error.code ?? error.rawType ?? error.type ?? "no answer";
    logger.error("Could not refund a withdrawal", { code });
    // A rule under Settings > Approvals can hold any refund for a person.
    return {
      payment,
      state: code === "approval_required" ? "approval" : "unconfirmed",
      detail: code,
    };
  }
  if (refund.status !== "succeeded")
    return { payment, state: "pending", detail: refund.status ?? "unknown" };
  const ended = await handleRefund(stripe, refund, live).catch((error: any) => {
    logger.error("Could not end a refunded subscription", {
      error: error.code ?? error.message,
    });
    return false;
  });
  return { payment, state: ended ? "done" : "notEnded", detail: refund.id };
}
