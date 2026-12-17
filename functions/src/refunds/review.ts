import { getAuth } from "firebase-admin/auth";
import { FieldValue } from "firebase-admin/firestore";
import { HttpsError, onCall } from "firebase-functions/https";
import type Stripe from "stripe";
import type { z } from "zod";
import { appEntitlementSecret } from "../ai/credentials";
import { db } from "../firebase";
import { emailBaseUrl } from "../mail";
import { replyAddress } from "../mailMessages";
import { getStripe, stripeSecretKey, validateOrigin } from "../stripe/common";
import {
  configuration,
  digest,
  ownerOf,
  reviewerAllowed,
  reviewInput,
} from "./access";
import {
  eligiblePurchase,
  idOf,
  samePurchase,
  type Purchase,
} from "./payments";
import { fraudSettings } from "./warningPolicy";
import { secureConfiguration, settingsRef } from "./receipts";
import {
  notifyBuyer,
  notifyTeam,
  notifyWarning,
  requests,
  retention,
  type RefundRequest,
  type WarningRefund,
} from "./requests";

const denied = () => new HttpsError("permission-denied", "review_denied");

// An approval is an exclusive claim. Never hold a transaction open across a
// Stripe call, and never repeat that call on webhook delivery or page reload.
async function claim(uid: string, input: z.infer<typeof reviewInput>) {
  const ref = requests().doc(input.id);
  return db.runTransaction(async (tx) => {
    const config = configuration((await tx.get(settingsRef())).data());
    if (!config?.reviewers.includes(uid)) throw denied();
    const record = (await tx.get(ref)).data() as
      RefundRequest | WarningRefund | undefined;
    if (!record || "warning" in record) throw denied();
    if (input.action === "view" || input.action === "reconcile") return record;
    if (!input.confirm || record.status !== "requested")
      throw new HttpsError("failed-precondition", "already_reviewed");

    const reject = input.action === "reject";
    const status = reject ? "rejected" : "processing";
    tx.update(ref, {
      status,
      reviewer: uid,
      decidedAt: new Date(),
      note: FieldValue.delete(),
      ...(reject ? { expireAt: retention() } : {}),
    });
    if (reject) notifyBuyer(tx, record.purchase, "rejected");
    return { ...record, status, reviewer: uid } as RefundRequest;
  });
}

function refundStatus(
  refund?: Stripe.Refund,
): "succeeded" | "failed" | "pending" | "check" {
  if (refund?.status === "succeeded") return "succeeded";
  if (refund?.status === "failed" || refund?.status === "canceled")
    return "failed";
  if (refund?.status === "pending") return "pending";
  return "check";
}

// The same transition handles the synchronous result, a later signed event,
// and a reviewer's read-only Stripe recheck after an interrupted request.
export async function settle(
  id: string,
  refund?: Stripe.Refund,
  eventMode?: boolean,
) {
  const ref = requests().doc(id);
  await db.runTransaction(async (tx) => {
    const record = (await tx.get(ref)).data() as
      RefundRequest | WarningRefund | undefined;
    if (!record) return;
    const automatic = "warning" in record;
    if (
      (automatic ? !record.warning : !record.reviewer) ||
      record.status === "requested" ||
      record.status === "rejected"
    )
      return;
    const p = record.purchase;
    if (
      refund &&
      (refund.metadata?.wa_refund !== id ||
        (automatic &&
          eventMode !== undefined &&
          eventMode !== record.livemode) ||
        idOf(refund.charge) !== p.charge ||
        idOf(refund.payment_intent) !== p.intent ||
        refund.amount !== p.amount ||
        refund.currency !== p.currency ||
        (record.refundId && record.refundId !== refund.id))
    )
      return;

    const status = refundStatus(refund);
    // A refund can fail after appearing successful. A slow pending response
    // must not roll either outcome back.
    if (
      status === record.status ||
      record.status === "failed" ||
      (record.status === "succeeded" && status !== "failed") ||
      (!refund && record.status !== "processing")
    )
      return;
    const final = status === "succeeded" || status === "failed";
    const config = automatic
      ? (await tx.get(fraudSettings())).data()
      : status === "failed" || status === "check"
        ? (await tx.get(settingsRef())).data()
        : null;
    if (p.source && p.subscription && p.customer && final) {
      const mirror = db.collection("subscriptions").doc(p.customer);
      const data = (await tx.get(mirror)).data();
      if (
        data?.invoiceId === p.source &&
        data.subscriptionId === p.subscription &&
        data.customerId === p.customer
      ) {
        tx.update(mirror, { refunded: status === "succeeded" });
      }
    }
    tx.update(ref, {
      status,
      updatedAt: new Date(),
      ...(refund ? { refundId: refund.id } : {}),
      ...(final ? { expireAt: retention() } : {}),
    });
    if (automatic) {
      // The initial warning already tells the team the attempt is in flight.
      if (status !== "pending")
        notifyWarning(tx, config?.inbox, record.livemode, p.intent, status);
      return;
    }
    notifyBuyer(tx, record.purchase, status);
    const inbox = replyAddress(config?.inbox);
    if (inbox) notifyTeam(tx, inbox, id);
  });
}

export async function reconcileRefund(
  stripe: Stripe,
  event: Stripe.Refund,
  eventMode?: boolean,
) {
  const id = event.metadata?.wa_refund;
  const intent = idOf(event.payment_intent);
  if (!id || !intent || id !== digest(intent)) return;
  // Events may be duplicated or delivered out of order.
  await settle(id, await stripe.refunds.retrieve(event.id), eventMode);
}

// Both paths hold the same payment claim before crossing this boundary.
// Do not mark a warning as a buyer request or add a card to a blocklist.
export async function issueRefund(
  stripe: Stripe,
  id: string,
  p: Pick<Purchase, "charge" | "amount">,
  origin: "customer" | "warning",
) {
  let refund: Stripe.Refund | undefined;
  try {
    refund = await stripe.refunds.create(
      {
        charge: p.charge,
        amount: p.amount,
        metadata: { wa_refund: id },
        ...(origin === "customer"
          ? { reason: "requested_by_customer" as const }
          : {}),
      },
      { idempotencyKey: `wa-refund-${id}` },
    );
  } catch {
    // Stripe may already have the request. Reconcile from Stripe, never
    // release the claim or repeat the create after an uncertain result.
  }
  await settle(id, refund);
}

async function approve(
  stripe: Stripe,
  secret: string,
  id: string,
  record: RefundRequest,
) {
  const p = record.purchase;
  try {
    const current = await eligiblePurchase(stripe, secret, {
      source: p.source,
      owner: ownerOf(secret, p.email),
    });
    if (!samePurchase(p, current) || digest(p.intent) !== id) {
      await settle(id);
      return;
    }
  } catch {
    await settle(id);
    return;
  }
  await issueRefund(stripe, id, p, "customer");
}

export async function reviewAction(
  stripe: Stripe,
  secret: string,
  uid: string,
  input: z.infer<typeof reviewInput>,
) {
  const record = await claim(uid, input);
  const { id, action } = input;
  if (action === "approve") await approve(stripe, secret, id, record);
  if (
    action === "reconcile" &&
    record.reviewer &&
    record.status !== "rejected"
  ) {
    const result = await stripe.refunds.list({
      charge: record.purchase.charge,
      limit: 100,
    });
    const match = result.data.find(
      (refund) => refund.metadata?.wa_refund === id,
    );
    await settle(id, match);
  }
  const current =
    action === "view" ? record : await claim(uid, { id, action: "view" });
  const { kind, amount, paidAt, currency, charge, method } = current.purchase;
  return {
    kind,
    amount,
    paidAt,
    currency,
    charge,
    method,
    status: current.status,
    reason: current.reason,
    note: current.note || "",
  };
}

export const reviewRefund = onCall(
  { secrets: [stripeSecretKey, appEntitlementSecret] },
  async (request) => {
    const origin = validateOrigin(request.rawRequest.get("origin"));
    if (
      origin !== emailBaseUrl.value() ||
      !secureConfiguration(appEntitlementSecret.value()) ||
      !request.auth?.rawToken
    )
      throw denied();
    const user = await getAuth()
      .verifyIdToken(request.auth.rawToken, true)
      .catch(() => null);
    const input = reviewInput.safeParse(request.data);
    if (!user || !reviewerAllowed(user) || !input.success) throw denied();
    try {
      return await reviewAction(
        getStripe(),
        appEntitlementSecret.value(),
        user.uid,
        input.data,
      );
    } catch (error) {
      if (error instanceof HttpsError) throw error;
      throw new HttpsError("unavailable", "review_unavailable");
    }
  },
);
