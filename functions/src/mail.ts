import * as logger from "firebase-functions/logger";
import { defineString } from "firebase-functions/params";
import { db } from "./firebase";
import {
  subscriptionConfirmationMessage,
  type MailMessage,
  type PurchaseHelp,
} from "./mailMessages";
export const emailBaseUrl = defineString("EMAIL_BASE_URL");

// Only the mail worker needs the recipient and body, and only until delivery.
export function privateMail(to: string, message: MailMessage) {
  return {
    to,
    message,
    sensitive: true,
    expireAt: new Date(Date.now() + 86_400_000),
  };
}

export async function queueReceipt(
  mailId: string,
  to: string,
  message: MailMessage,
) {
  const ref = db.collection("mail").doc(mailId);
  await db.runTransaction(async (tx) => {
    if (!(await tx.get(ref)).exists) {
      tx.create(ref, { ...privateMail(to, message), receipt: true });
    }
  });
}

export type Customer = {
  email: string;
  name: string;
  id: string;
  subscriptionId: string;
};

export type PurchaseReceipt = PurchaseHelp & { mailId: string };

/**
 * What the customer was charged and what happens next, straight from the
 * invoice. A recurring EU charge has to say the amount, the renewal date and
 * how to cancel — and the first invoice carries the intro coupon, so the
 * amount paid and the amount that recurs are two different numbers.
 */
export type SubscriptionBilling = {
  /** Cents actually charged for this invoice, intro discount included. */
  amountPaidCents: number;
  /** Cents charged on every renewal, before any intro discount. */
  renewalAmountCents: number;
  currency: string;
  /** Seconds since the epoch, as Stripe reports them. */
  renewsAt: number;
};

const formatAmount = (cents: number, currency: string): string =>
  new Intl.NumberFormat("en", {
    style: "currency",
    currency: currency.toUpperCase(),
  }).format(cents / 100);

const formatDate = (epochSeconds: number): string =>
  new Date(epochSeconds * 1000).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

function buildSubscriptionLoginUrl(customer: Customer): string {
  const params = new URLSearchParams({
    token: customer.subscriptionId,
    email: customer.email,
  });
  // Straight to the page that manages the subscription: /wrapped/subscription
  // /verify only bounces to it, which costs the reader a blank redirect page.
  return `${emailBaseUrl.value()}/subscribe?${params.toString()}`;
}

export async function sendSubscriptionConfirmationEmail(
  customer: Customer,
  billing: SubscriptionBilling,
  receipt?: PurchaseReceipt,
): Promise<void> {
  const { email, name } = customer;
  try {
    const loginUrl = buildSubscriptionLoginUrl(customer);
    const message = subscriptionConfirmationMessage(
      {
        customerName: name || "Subscriber",
        loginUrl,
        subscriptionId: customer.subscriptionId,
        amountPaid: formatAmount(billing.amountPaidCents, billing.currency),
        renewalAmount: formatAmount(
          billing.renewalAmountCents,
          billing.currency,
        ),
        renewalDate: formatDate(billing.renewsAt),
      },
      receipt,
    );
    if (receipt) await queueReceipt(receipt.mailId, email, message);
    else await db.collection("mail").add({ to: email, message });

    logger.info("Subscription confirmation email queued");
  } catch (error: any) {
    logger.error("Error queuing subscription confirmation email");
    if (receipt) throw error;
    // Don't throw - we want to continue even if email fails
  }
}
