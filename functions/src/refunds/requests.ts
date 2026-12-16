import type { Transaction } from "firebase-admin/firestore";
import { db } from "../firebase";
import { emailBaseUrl, privateMail } from "../mail";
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
