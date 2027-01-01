import type { DocumentData } from "firebase-admin/firestore";
import type Stripe from "stripe";
import { db } from "../firebase";
import { idOf, samePurchase, type Purchase } from "./payments";
import {
  notifyWarning,
  claims,
  digest,
  issueRefund,
  settle,
  retention,
  type WarningRefund,
} from "./outcomes";
import { fraudSettings, warningPolicy, warningPurchase } from "./policy";

/** Is this payment what keeps the stored subscription open? */
export function currentInvoice(purchase: Purchase, data?: DocumentData) {
  return (
    data?.invoiceId === purchase.source &&
    data.customerId === purchase.customer &&
    data.subscriptionId === purchase.subscription &&
    data.refunded === false
  );
}

// Redelivery can finish an interrupted write, never start another refund.
// A missing result is ambiguous while the original call may still be running.
async function reconcileAttempt(stripe: Stripe, warning: string, id?: string) {
  if (!id) return;
  const claim = (await claims().doc(id).get()).data() as
    WarningRefund | undefined;
  if (claim?.warning !== warning || claim.status === "failed") return;
  const refunds = await stripe.refunds.list({
    charge: claim.purchase.charge,
    limit: 100,
  });
  const match = refunds.data.find((r) => r.metadata?.wa_refund === id);
  if (match) await settle(id, match);
}

export async function handleWarning(
  stripe: Stripe,
  event: Stripe.RadarEarlyFraudWarningCreatedEvent,
) {
  const warning = event.data.object;
  const ref = db.collection("earlyFraudWarnings").doc(digest(warning.id));
  const previous = await ref.get();
  if (previous.exists)
    return reconcileAttempt(stripe, ref.id, previous.get("payment"));

  const settings = await fraudSettings().get();
  const config = warningPolicy(settings.data(), event.livemode);
  // An unreadable or ambiguous payment needs review. A redelivery never
  // upgrades a review-only decision, even if the switch changes later.
  const check = () =>
    config && settings.updateTime
      ? warningPurchase(
          stripe,
          event,
          config,
          settings.updateTime.seconds,
        ).catch(() => null)
      : null;
  const purchase = await check();

  const claimed = await db.runTransaction(async (tx) => {
    if ((await tx.get(ref)).exists) return false;
    const current = await tx.get(fraudSettings());
    const inbox = current.get("inbox");
    const payment = idOf(warning.payment_intent) || idOf(warning.charge);
    function record(
      decision: "processing" | "review" | "conflict",
      id?: string,
    ) {
      tx.create(ref, {
        decision,
        createdAt: new Date(),
        expireAt: retention(),
        ...(id ? { payment: id } : {}),
      });
      notifyWarning(tx, inbox, event.livemode, payment, decision);
      return decision === "processing";
    }
    if (
      !purchase ||
      !settings.updateTime ||
      !current.updateTime?.isEqual(settings.updateTime)
    )
      return record("review");

    const { intent, charge, amount, currency, customer, subscription, source } =
      purchase;
    const claimRef = claims().doc(digest(intent));
    if ((await tx.get(claimRef)).exists) return record("conflict");
    if (customer && subscription) {
      const mirror = (
        await tx.get(db.collection("subscriptions").doc(customer))
      ).data();
      if (!currentInvoice(purchase, mirror)) return record("review");
    }
    const claim: WarningRefund = {
      warning: ref.id,
      livemode: event.livemode,
      status: "processing",
      purchase: {
        intent,
        charge,
        amount,
        currency,
        ...(subscription ? { source, subscription, customer } : {}),
      },
    };
    tx.create(claimRef, { ...claim, createdAt: new Date() });
    return record("processing", claimRef.id);
  });
  if (!claimed || !purchase || !settings.updateTime) return;

  // Firestore may have waited for a competing warning or retried the
  // transaction. Recheck Stripe and the kill switch after winning the claim.
  const id = digest(purchase.intent);
  if (
    !samePurchase(purchase, await check()) ||
    (purchase.customer &&
      purchase.subscription &&
      !currentInvoice(
        purchase,
        (
          await db.collection("subscriptions").doc(purchase.customer).get()
        ).data(),
      )) ||
    !(await fraudSettings().get()).updateTime?.isEqual(settings.updateTime)
  ) {
    await settle(id);
    return;
  }
  await issueRefund(stripe, id, purchase);
}
