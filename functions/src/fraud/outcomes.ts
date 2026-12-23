import { createHash } from "node:crypto";
import type { Transaction } from "firebase-admin/firestore";
import type Stripe from "stripe";
import { db } from "../firebase";
import { escapeHtml, replyAddress, SUPPORT } from "../mailMessages";
import { idOf, type Purchase } from "./payments";
import { DAY, fraudSettings } from "./policy";

export const digest = (value: string) =>
  createHash("sha256").update(value).digest("hex");

export type WarningRefund = {
  warning: string;
  livemode: boolean;
  status: "processing" | "pending" | "check" | "succeeded" | "failed";
  refundId?: string;
  purchase: Pick<Purchase, "charge" | "intent" | "amount" | "currency"> &
    Partial<Pick<Purchase, "source" | "customer" | "subscription">>;
};

export const claims = () => db.collection("warningRefunds");
export const retention = () => new Date(Date.now() + 180 * DAY);

const warningUpdates = {
  review: "Review this warning in Stripe. No automatic refund was started.",
  conflict:
    "Check the existing refund record and the payment in Stripe. This warning did not start another refund.",
  processing:
    "An automatic refund check is running. Verify the outcome in Stripe before taking any action.",
  check:
    "We could not confirm a refund. Check Stripe before taking any action.",
  succeeded: "Stripe reports the full refund succeeded.",
  failed:
    "Stripe reports the refund failed or was canceled. Review this payment.",
};

export function notifyWarning(
  tx: Transaction,
  inbox: unknown,
  live: boolean,
  payment: string | null,
  status: keyof typeof warningUpdates,
) {
  const path =
    payment && /^(pi|ch)_[a-zA-Z0-9]+$/.test(payment) ? `/${payment}` : "";

  const url = `https://dashboard.stripe.com/${live ? "" : "test/"}payments${path}`;
  const body = warningUpdates[status];
  tx.create(db.collection("mail").doc(), {
    to: (typeof inbox === "string" && replyAddress(inbox)) || SUPPORT,
    sensitive: true,
    expireAt: new Date(Date.now() + DAY),
    message: {
      subject: `${live ? "" : "[Test] "}Stripe early fraud warning`,
      text: `${body}\n\nView in Stripe\n${url}`,
      html: `<p>${escapeHtml(body)}</p><p><a href="${escapeHtml(url)}">View in Stripe</a></p>`,
    },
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
// and a read-only Stripe recheck after an interrupted request.
export async function settle(
  id: string,
  refund?: Stripe.Refund,
  eventMode?: boolean,
) {
  const ref = claims().doc(id);
  await db.runTransaction(async (tx) => {
    const record = (await tx.get(ref)).data() as WarningRefund | undefined;
    if (!record?.warning) return;
    const p = record.purchase;
    if (
      refund &&
      (refund.metadata?.wa_refund !== id ||
        (eventMode !== undefined && eventMode !== record.livemode) ||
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
    const settings = await tx.get(fraudSettings());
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
    // The initial warning already tells the team the attempt is in flight.
    if (status !== "pending")
      notifyWarning(
        tx,
        settings.get("inbox"),
        record.livemode,
        p.intent,
        status,
      );
  });
}

export async function reconcileRefund(
  stripe: Stripe,
  event: Stripe.Refund,
  eventMode: boolean,
) {
  const id = event.metadata?.wa_refund;
  const intent = idOf(event.payment_intent);
  if (
    !id ||
    !intent ||
    id !== digest(intent) ||
    !/^re_[a-zA-Z0-9]+$/.test(event.id) ||
    typeof eventMode !== "boolean"
  )
    return;
  // Events may be duplicated or delivered out of order.
  const refund = await stripe.refunds.retrieve(event.id);
  if (refund.id === event.id) await settle(id, refund, eventMode);
}

// The payment claim is committed before crossing this boundary.
// Do not mark a warning as a buyer request or add a card to a blocklist.
export async function issueRefund(
  stripe: Stripe,
  id: string,
  p: Pick<Purchase, "charge" | "amount">,
) {
  let refund: Stripe.Refund | undefined;
  try {
    refund = await stripe.refunds.create(
      {
        charge: p.charge,
        amount: p.amount,
        metadata: { wa_refund: id },
      },
      { idempotencyKey: `wa-refund-${id}` },
    );
  } catch {
    // Stripe may already have the request. Reconcile from Stripe, never
    // release the claim or repeat the create after an uncertain result.
  }
  await settle(id, refund);
}
