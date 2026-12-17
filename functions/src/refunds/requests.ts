import type { Transaction } from "firebase-admin/firestore";
import { db } from "../firebase";
import { emailBaseUrl, privateMail } from "../mail";
import { replyAddress, SUPPORT } from "../mailMessages";
import { DAY } from "./access";
import type { Purchase } from "./payments";
import { message } from "./receipts";

export type Status =
  | "requested"
  | "processing"
  | "pending"
  | "check"
  | "rejected"
  | "succeeded"
  | "failed";

export type RefundRequest = {
  purchase: Purchase;
  reason: string;
  note?: string;
  status: Status;
  refundId?: string;
  reviewer?: string;
};

// An automatic claim occupies the same payment slot, with no customer
// email, receipt token, reviewer identity or buyer-supplied content.
export type WarningRefund = {
  warning: string;
  livemode: boolean;
  status: Exclude<Status, "requested" | "rejected">;
  refundId?: string;
  purchase: Pick<Purchase, "charge" | "intent" | "amount" | "currency"> &
    Partial<Pick<Purchase, "source" | "customer" | "subscription">>;
};

export const requests = () => db.collection("refundRequests");
export const retention = () => new Date(Date.now() + 180 * DAY);

export function notifyTeam(tx: Transaction, inbox: string, id: string) {
  tx.create(
    db.collection("mail").doc(),
    privateMail(
      inbox,
      message(
        "Review a WhatsAnalyze refund request",
        "Sign in with your team account to check this request. Opening the link makes no changes.",
        `${emailBaseUrl.value()}/refund/#review=${id}`,
      ),
    ),
  );
}

const updates = {
  requested:
    "We received your request. Our team will review it and email you a decision.",
  rejected:
    "Our team declined this request. No refund was issued by this request.",
  pending: "We approved your request. Stripe is still processing the refund.",
  succeeded:
    "Stripe reports the refund succeeded. It may take time for your bank to show the credit.",
  failed:
    "The refund did not go through. Our team will check what happened. Please reply if you need help.",
  check:
    "We need to check this payment before we can confirm any refund. You do not need to submit again.",
};

export function notifyBuyer(
  tx: Transaction,
  p: Purchase,
  status: keyof typeof updates,
) {
  const date = new Date(p.paidAt * 1000).toISOString().slice(0, 10);
  const title = p.kind === "pdf" ? "PDF" : p.kind;
  let text = `WhatsAnalyze ${title} payment on ${date}. ${updates[status]}`;
  if (p.subscription) {
    text += ` This does not cancel your subscription. To stop renewal, use Manage Subscription at ${emailBaseUrl.value()}/subscribe/.`;
  }
  tx.create(
    db.collection("mail").doc(),
    privateMail(p.email, message("Your WhatsAnalyze refund request", text)),
  );
}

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
  tx.create(
    db.collection("mail").doc(),
    privateMail(
      (typeof inbox === "string" && replyAddress(inbox)) || SUPPORT,
      message(
        `${live ? "" : "[Test] "}Stripe early fraud warning`,
        warningUpdates[status],
        `https://dashboard.stripe.com/${live ? "" : "test/"}payments${path}`,
        "View in Stripe",
      ),
    ),
  );
}
