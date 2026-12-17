import { onRequest } from "firebase-functions/https";
import { defineBoolean } from "firebase-functions/params";
import Stripe from "stripe";
import * as logger from "firebase-functions/logger";
import {
  getStripe,
  planOfPrice,
  stripeSecretKey,
  stripeWebhookSecret,
  type Plan,
} from "./common";
import {
  Customer,
  SubscriptionBilling,
  sendSubscriptionConfirmationEmail,
} from "../mail";
import { db } from "../firebase";
import { appEntitlementSecret } from "../ai/credentials";
import {
  invoiceLink,
  sendPdfReceipt,
  sendRenewalReceipt,
} from "../refunds/receipts";
import { reconcileRefund } from "../refunds/review";
import { handleWarning } from "../refunds/warnings";
import { watchWarningRefunds } from "../refunds/warningPolicy";
import {
  ITEM_FULL_PDF,
  ITEM_PRO_SUBSCRIPTION,
  ITEM_ULTRA_SUBSCRIPTION,
  gaApiSecret,
  invoiceBillingReason,
  sendPurchaseEvent,
  type PurchaseEvent,
} from "../analytics/measurementProtocol";

// Stripe fans an event out to every registered endpoint. While the move to the
// site's project runs, two deployments receive the same invoice and each would
// mail the customer, so the arriving one stays quiet until the old endpoint is
// gone. Both still write `subscriptions`, which keeps the mirrors in step and
// makes the switch reversible.
const sendConfirmationEmail = defineBoolean("SEND_CONFIRMATION_EMAIL", {
  default: true,
});

export const stripeWebhook = onRequest(
  {
    cors: false,
    secrets: [
      stripeSecretKey,
      stripeWebhookSecret,
      gaApiSecret,
      appEntitlementSecret,
    ],
  },
  async (req, res) => {
    if (req.method !== "POST") {
      res.status(405).send("Method Not Allowed");
      return;
    }
    const stripe = getStripe();

    let event: Stripe.Event;
    const signature = req.headers["stripe-signature"];

    if (!signature) {
      logger.warn("Webhook signature missing");
      res.status(400).send("Webhook signature missing");
      return;
    }

    try {
      event = stripe.webhooks.constructEvent(
        req.rawBody,
        signature,
        stripeWebhookSecret.value(),
      );
    } catch {
      logger.warn("Webhook signature verification failed");
      res.status(400).send("Webhook signature verification failed");
      return;
    }

    try {
      if (event.type === "radar.early_fraud_warning.created") {
        await handleWarning(stripe, event);
      } else if (
        event.type === "refund.created" ||
        event.type === "refund.updated" ||
        event.type === "refund.failed"
      ) {
        await reconcileRefund(stripe, event.data.object, event.livemode);
      }
    } catch {
      // Retry the event without logging Stripe errors or payment identifiers.
      logger.warn("Could not process Stripe refund or warning");
      res.status(500).send("Retry event");
      return;
    }

    if (
      sendConfirmationEmail.value() &&
      (event.type === "checkout.session.completed" ||
        event.type === "checkout.session.async_payment_succeeded")
    ) {
      await sendPdfReceipt(stripe, event.data.object);
    }

    if (event.type === "invoice.payment_succeeded") {
      logger.info("Payment succeeded");
      const invoice = event.data.object as Stripe.Invoice;

      // this means the subscription was not only created, but already also paid
      if (invoice.billing_reason === "subscription_create") {
        logger.info("Subscription was created and payed!");
        // store user data in db and send them an email with the login link
        await handleInvoiceForSubscription(
          invoice,
          sendConfirmationEmail.value(),
        );
        await reportInvoicePurchase(invoice);
      } else if (invoice.billing_reason === "subscription_cycle") {
        logger.info("Reoccurring payment for Subscription!");
        await handleInvoiceForSubscription(invoice, false);
        // Renewals are revenue too, and this is the only place they surface:
        // nobody opens a browser to be charged for month two.
        await reportInvoicePurchase(invoice);
      } else {
        logger.info("Unknown billing reason", invoice.billing_reason);
      }
    }

    if (event.type === "checkout.session.completed") {
      const session = event.data.object;
      if (session.mode === "payment") {
        logger.info("One time payment successfully!");
        // `completed` fires for unpaid sessions too, e.g. a delayed bank debit.
        if (session.payment_status === "paid") {
          await reportPurchase({
            transactionId: session.id,
            amountMinorUnits: session.amount_total,
            currency: session.currency,
            item: ITEM_FULL_PDF,
            metadata: session.metadata,
            billingReason: "one_time",
          });
        }
      }
    }

    res.sendStatus(200);
  },
);

/**
 * Report a paid Stripe object as a GA4 purchase, using the GA identifiers the
 * checkout pinned to it. The flag decides whether this deployment is the one
 * that speaks.
 */
async function reportPurchase({
  transactionId,
  amountMinorUnits,
  currency,
  item,
  metadata,
  billingReason,
}: {
  transactionId: string | null;
  amountMinorUnits: number | null;
  currency: string | null;
  item: { id: string; name: string };
  metadata?: Stripe.Metadata | null;
  billingReason: PurchaseEvent["billingReason"];
}) {
  if (!transactionId) return;

  await sendPurchaseEvent({
    transactionId,
    amountMinorUnits,
    currency,
    item,
    clientId: metadata?.ga_client_id,
    sessionId: metadata?.ga_session_id,
    contentGroup: metadata?.ga_content_group,
    sourcePage: metadata?.source_page,
    firstLanding: metadata?.first_landing,
    cameViaShare: metadata?.came_via_share,
    cameViaShareId: metadata?.came_via_share_id,
    billingReason,
  });
}

/**
 * Renewals carry the GA identifiers on the subscription, not on the invoice,
 * because the checkout session they came from is long gone.
 */
async function reportInvoicePurchase(invoice: Stripe.Invoice) {
  const subscriptionDetails = invoice.parent?.subscription_details;
  let metadata = subscriptionDetails?.metadata;

  // Stripe only copies the subscription's metadata onto the invoice for some
  // billing reasons, so fall back to asking the subscription itself.
  if (!metadata?.ga_client_id && subscriptionDetails?.subscription) {
    const subscriptionId =
      typeof subscriptionDetails.subscription === "string"
        ? subscriptionDetails.subscription
        : subscriptionDetails.subscription.id;
    try {
      const subscription =
        await getStripe().subscriptions.retrieve(subscriptionId);
      metadata = subscription.metadata;
    } catch (err) {
      logger.warn("Could not read GA ids off the subscription", err);
    }
  }

  await reportPurchase({
    transactionId: invoice.id ?? null,
    // What the customer actually paid, so the intro month reports as the
    // reduced price and the renewals as the full one.
    amountMinorUnits: invoice.amount_paid,
    currency: invoice.currency,
    item:
      invoicePlan(invoice) === "ultra"
        ? ITEM_ULTRA_SUBSCRIPTION
        : ITEM_PRO_SUBSCRIPTION,
    metadata,
    billingReason: invoiceBillingReason(invoice.billing_reason),
  });
}

function calculateExpirationDate(): Date {
  const date = new Date();
  date.setDate(date.getDate() + 30);
  return date;
}

async function getCustomer(
  invoice: Stripe.Invoice,
): Promise<Customer | undefined> {
  const stripe = getStripe();
  const customerId = invoice.customer as string;

  const customer = (await stripe.customers.retrieve(
    customerId,
  )) as Stripe.Customer;

  const customerEmail = customer.email;
  const customerName = customer.name as string;
  const subscriptionId = invoice.parent?.subscription_details
    ?.subscription as string;

  if (!customerEmail) {
    logger.error("Subscription email missing");
    return;
  }
  if (!subscriptionId) {
    logger.error("Subscription missing from invoice");
    return;
  }

  return {
    name: customerName,
    email: customerEmail,
    id: customerId,
    subscriptionId,
  };
}

/**
 * The confirmation email has to quote the charge the customer just saw. The
 * first invoice runs the intro coupon against the recurring price, so
 * `amount_paid` is the reduced first month while the line's unit amount is
 * what renews — the two are read off the same invoice so they cannot drift
 * apart. If Stripe sends an invoice without line detail we fall back to the
 * undiscounted total and the same 30 days the subscription is stored with.
 */
function summarizeBilling(invoice: Stripe.Invoice): SubscriptionBilling {
  const line = invoice.lines?.data?.[0];
  const recurringAmount = line?.pricing?.unit_amount_decimal;

  return {
    amountPaidCents: invoice.amount_paid,
    renewalAmountCents:
      recurringAmount != null ? Number(recurringAmount) : invoice.subtotal,
    currency: invoice.currency,
    renewsAt:
      line?.period?.end ??
      Math.floor(calculateExpirationDate().getTime() / 1000),
  };
}

/** The plan an invoice bills, by the price on its subscription line. */
function invoicePlan(invoice: Stripe.Invoice): Plan {
  const price = invoice.lines?.data?.[0]?.pricing?.price_details?.price;
  return planOfPrice(typeof price === "string" ? price : price?.id);
}

/**
 * A Pro subscriber who bought Ultra keeps Pro to the end of the month they
 * paid for, but it doesn't renew: they'd be paying for both.
 */
async function endOtherSubscriptions(customer: Customer) {
  const stripe = getStripe();
  const { data } = await stripe.subscriptions.list({
    customer: customer.id,
    status: "active",
  });
  for (const subscription of data) {
    if (subscription.id === customer.subscriptionId) continue;
    if (subscription.cancel_at_period_end) continue;
    await stripe.subscriptions.update(subscription.id, {
      cancel_at_period_end: true,
    });
    logger.info("Ended the subscription Ultra replaces", {
      customerId: customer.id,
      subscriptionId: subscription.id,
    });
  }
}

export async function persistCustomer(
  customer: Customer,
  plan: Plan,
  invoice: Stripe.Invoice,
  checkRefund = false,
) {
  const ref = db.collection("subscriptions").doc(customer.id);
  return db.runTransaction(async (tx) => {
    const current = (await tx.get(ref)).data();
    // A replay cannot restore a refunded period, replace a later invoice or
    // cause an old upgrade to end the customer's current subscription.
    if (
      current &&
      (current.invoiceId === invoice.id ||
        current.invoiceCreated > invoice.created)
    )
      return false;
    const request = await tx.get(
      db
        .collection("refundRequests")
        .where("purchase.source", "==", invoice.id)
        .limit(1),
    );
    tx.set(ref, {
      invoiceId: invoice.id,
      invoiceCreated: invoice.created,
      checkRefund,
      refunded: request.docs[0]?.data().status === "succeeded",
      email: customer.email,
      // For looking a subscriber up by the address however they type it (the
      // iOS app's unlock, lookupActiveSubscriptionByEmail). Every renewal
      // rewrites this document, so older ones get it within a month.
      emailLower: customer.email.trim().toLowerCase(),
      subscriptionId: customer.subscriptionId,
      customerId: customer.id,
      customerName: customer.name,
      plan,
      expiresAt: calculateExpirationDate(),
      createdAt: new Date(),
    });
    return true;
  });
}

export async function handleInvoiceForSubscription(
  invoice: Stripe.Invoice,
  sendSubscriptionConfirmationMail: Boolean = false,
) {
  const invoiceId = invoice.id;
  logger.info("🔔Payment for Subscription received!", {
    invoiceId,
  });

  const customer = await getCustomer(invoice);

  if (customer) {
    const plan = invoicePlan(invoice);
    const receipt = sendConfirmationEmail.value()
      ? await invoiceLink(getStripe(), invoice, customer.email)
      : undefined;
    const granted = await persistCustomer(
      customer,
      plan,
      invoice,
      !!receipt || (await watchWarningRefunds(invoice.livemode)),
    );
    if (
      granted &&
      plan === "ultra" &&
      invoice.billing_reason === "subscription_create"
    ) {
      await endOtherSubscriptions(customer);
    }

    if (sendSubscriptionConfirmationMail) {
      await sendSubscriptionConfirmationEmail(
        customer,
        summarizeBilling(invoice),
        receipt,
      );
    } else if (receipt && invoice.billing_reason === "subscription_cycle") {
      await sendRenewalReceipt(receipt, customer.email);
    }
  } else {
    logger.warn("Was not able to extract customer from invoice.");
    // todo send mail to us?
  }
}
