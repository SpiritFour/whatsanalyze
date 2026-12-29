import * as logger from "firebase-functions/logger";
import { defineString } from "firebase-functions/params";
import type Stripe from "stripe";
import { db } from "./firebase";
import { consentFromMetadata } from "./legal/checkoutConsent";
import {
  pdfConfirmationMessage,
  subscriptionConfirmationMessage,
  type ConfirmedConsent,
} from "./mailMessages";
export const emailBaseUrl = defineString("EMAIL_BASE_URL");

export type Customer = {
  email: string;
  name: string;
  id: string;
  subscriptionId: string;
};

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

/** The consent pinned to a purchase, with its time as the mail quotes it. */
function confirmedConsent(
  metadata: Stripe.Metadata | null | undefined,
): ConfirmedConsent | undefined {
  const consent = consentFromMetadata(metadata);
  return (
    consent && {
      text: consent.text,
      at: consent.at.toLocaleString("en-US", {
        dateStyle: "long",
        timeStyle: "long",
        timeZone: "Europe/Berlin",
      }),
    }
  );
}

export function buildSubscriptionLoginUrl(
  customer: Pick<Customer, "email" | "subscriptionId">,
): string {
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
  plan: "pro" | "ultra",
  /** The subscription's metadata, which carries the checkout's consent. */
  metadata?: Stripe.Metadata | null,
): Promise<void> {
  const { email, name } = customer;
  try {
    const loginUrl = buildSubscriptionLoginUrl(customer);
    await db.collection("mail").add({
      to: email,
      message: subscriptionConfirmationMessage({
        planName: plan === "ultra" ? "WhatsAnalyze Ultra" : "WhatsAnalyze Pro",
        customerName: name || "Subscriber",
        loginUrl,
        subscriptionId: customer.subscriptionId,
        amountPaid: formatAmount(billing.amountPaidCents, billing.currency),
        renewalAmount: formatAmount(
          billing.renewalAmountCents,
          billing.currency,
        ),
        renewalDate: formatDate(billing.renewsAt),
        site: emailBaseUrl.value(),
        consent: confirmedConsent(metadata),
      }),
    });

    logger.info("✉️ Subscription confirmation email queued", {
      email,
      name,
    });
  } catch (error: any) {
    logger.error("Error queuing subscription confirmation email", {
      email,
      error: error.message,
    });
    // Don't throw - we want to continue even if email fails
  }
}

/** Firestore's code for a document that is already there. */
const ALREADY_EXISTS = 6;

/**
 * Confirms a paid PDF. The document is named after the checkout, so a webhook
 * Stripe delivers twice mails once.
 */
export async function sendPdfConfirmationEmail(
  session: Stripe.Checkout.Session,
): Promise<void> {
  const { email, name } = session.customer_details ?? {};
  if (!email) {
    logger.warn("Paid PDF without an email address, no confirmation sent");
    return;
  }
  const payment = session.payment_intent;
  try {
    await db
      .collection("mail")
      .doc(`pdf_${session.id}`)
      .create({
        to: email,
        message: pdfConfirmationMessage({
          customerName: name ?? "",
          amountPaid: formatAmount(
            session.amount_total ?? 0,
            session.currency ?? "eur",
          ),
          date: formatDate(session.created),
          reference:
            (typeof payment === "string" ? payment : payment?.id) ?? session.id,
          site: emailBaseUrl.value(),
          consent: confirmedConsent(session.metadata),
        }),
      });
    logger.info("✉️ PDF confirmation email queued");
  } catch (error: any) {
    if (error?.code === ALREADY_EXISTS) return;
    logger.error("Error queuing PDF confirmation email", {
      error: error.message,
    });
    // Don't throw: the purchase itself went through.
  }
}
