import { onRequest } from "firebase-functions/https";
import { defineBoolean } from "firebase-functions/params";
import Stripe from "stripe";
import * as logger from "firebase-functions/logger";
import {
  getStripe,
  isYearlyPrice,
  planOfPrice,
  proPriceId,
  stripeSecretKey,
  stripeWebhookSecret,
  ultraPriceId,
  type Plan,
} from "./common";
import {
  invoiceRevenueMinorUnits,
  sessionRevenueMinorUnits,
  soldThroughManagedPayments,
} from "./checkoutParams";
import {
  Customer,
  SubscriptionBilling,
  sendPdfConfirmationEmail,
  sendSubscriptionConfirmationEmail,
} from "../mail";
import { db } from "../firebase";
import { paidUntil, periodEnd } from "./paidUntil";
import { continueMonthly, endWithPeriod } from "./yearThenMonthly";
import { handleWarning } from "../fraud/warnings";
import { reconcileRefund } from "../fraud/outcomes";
import { handleRefund, refundedBeforeDelivery } from "./refunds";
import {
  ITEM_FULL_PDF,
  subscriptionItem,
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
    secrets: [stripeSecretKey, stripeWebhookSecret, gaApiSecret],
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
        if (!event.account && !event.context) {
          await reconcileRefund(stripe, event.data.object, event.livemode);
          await handleRefund(stripe, event.data.object, event.livemode);
        }
      }
    } catch {
      // Retry the event without logging Stripe errors or payment identifiers.
      logger.warn("Could not process Stripe refund or warning");
      res.status(500).send("Retry event");
      return;
    }

    // This event is fired when we get a payment that was successfull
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

    // A one-time purchase is reported once it is paid: at `completed` for a
    // card, or at `async_payment_succeeded` for a method that settles later
    // (`completed` fires for those too, unpaid). Managed Payments offers more
    // local methods, so the second path matters more there.
    if (
      event.type === "checkout.session.completed" ||
      event.type === "checkout.session.async_payment_succeeded"
    ) {
      const session = event.data.object;
      if (session.mode === "payment" && session.payment_status === "paid") {
        logger.info("One time payment successfully!", {
          event: event.type,
          managedPayments: soldThroughManagedPayments(session),
        });
        await reportPurchase({
          transactionId: session.id,
          amountMinorUnits: sessionRevenueMinorUnits(session),
          currency: session.currency,
          item: ITEM_FULL_PDF,
          metadata: session.metadata,
          billingReason: "one_time",
        });
        if (sendConfirmationEmail.value()) {
          await sendPdfConfirmationEmail(session);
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
 * What the checkout pinned to the subscription. Stripe only copies it onto the
 * invoice for some billing reasons, so when the `wanted` key isn't there, ask
 * the subscription itself.
 */
async function subscriptionMetadata(invoice: Stripe.Invoice, wanted: string) {
  const subscriptionDetails = invoice.parent?.subscription_details;
  const metadata = subscriptionDetails?.metadata;

  if (!metadata?.[wanted] && subscriptionDetails?.subscription) {
    const subscriptionId =
      typeof subscriptionDetails.subscription === "string"
        ? subscriptionDetails.subscription
        : subscriptionDetails.subscription.id;
    try {
      const subscription =
        await getStripe().subscriptions.retrieve(subscriptionId);
      return subscription.metadata;
    } catch (err) {
      logger.warn("Could not read the subscription's metadata", err);
    }
  }
  return metadata;
}

/**
 * Renewals carry the GA identifiers on the subscription, not on the invoice,
 * because the checkout session they came from is long gone.
 */
async function reportInvoicePurchase(invoice: Stripe.Invoice) {
  await reportPurchase({
    transactionId: invoice.id ?? null,
    // What the customer actually paid, so the intro month reports as the
    // reduced price and the renewals as the full one, less any tax Stripe
    // collected on it as merchant of record (Managed Payments).
    amountMinorUnits: invoiceRevenueMinorUnits(invoice),
    currency: invoice.currency,
    item: subscriptionItem(
      invoicePlan(invoice),
      isYearlyPrice(invoicePrice(invoice)),
    ),
    metadata: await subscriptionMetadata(invoice, "ga_client_id"),
    billingReason: invoiceBillingReason(invoice.billing_reason),
  });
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
    logger.error(
      "We need a customer email, otherwise we can not contact them",
      customer,
    );
    return;
  }
  if (!subscriptionId) {
    logger.error(
      "This invoice seems to have been triggered not by a subscription?",
      invoice,
    );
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
 * undiscounted total and the same 30 days the subscription is stored with
 * (paidUntil.ts).
 */
function summarizeBilling(invoice: Stripe.Invoice): SubscriptionBilling {
  const line = invoice.lines?.data?.[0];
  const recurringAmount = line?.pricing?.unit_amount_decimal;

  return {
    amountPaidCents: invoice.amount_paid,
    renewalAmountCents:
      recurringAmount != null ? Number(recurringAmount) : invoice.subtotal,
    currency: invoice.currency,
    renewsAt: Math.floor(periodEnd(invoice).getTime() / 1000),
  };
}

/** The price on an invoice's subscription line. */
function invoicePrice(invoice: Stripe.Invoice): string | undefined {
  const price = invoice.lines?.data?.[0]?.pricing?.price_details?.price;
  return typeof price === "string" ? price : price?.id;
}

const invoicePlan = (invoice: Stripe.Invoice): Plan =>
  planOfPrice(invoicePrice(invoice));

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
    await endWithPeriod(stripe, subscription);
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
) {
  const ref = db.collection("subscriptions").doc(customer.id);
  return db.runTransaction(async (tx) => {
    const current = (await tx.get(ref)).data();
    // Never let an older invoice or a retry reopen a refunded period.
    // A retry of the current paid invoice can still finish upgrade work.
    if (current?.invoiceId === invoice.id) return !current?.refunded;
    if (current && current.invoiceCreated >= invoice.created) return false;
    tx.set(ref, {
      invoiceId: invoice.id,
      invoiceCreated: invoice.created,
      refunded: false,
      email: customer.email,
      emailLower: customer.email.trim().toLowerCase(),
      subscriptionId: customer.subscriptionId,
      customerId: customer.id,
      customerName: customer.name,
      plan,
      expiresAt: paidUntil(invoice),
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
    if (!(await persistCustomer(customer, plan, invoice))) return;
    // Refunded already: it replaces no other plan, doesn't go on by the month
    // and there is no access to write about.
    if (await refundedBeforeDelivery(getStripe(), invoice)) return;
    if (plan === "ultra" && invoice.billing_reason === "subscription_create") {
      await endOtherSubscriptions(customer);
    }
    const billing = summarizeBilling(invoice);
    if (isYearlyPrice(invoicePrice(invoice))) {
      const stripe = getStripe();
      const monthly = (plan === "ultra" ? ultraPriceId : proPriceId).value();
      await continueMonthly(stripe, customer.subscriptionId, monthly);
      // The mail names what is charged next: the month after the year.
      const { unit_amount } = await stripe.prices.retrieve(monthly);
      billing.renewalAmountCents = unit_amount ?? billing.renewalAmountCents;
    }

    logger.info("✅ Customer persisted to Firestore", {
      id: customer.id,
      email: customer.email,
    });
    if (sendSubscriptionConfirmationMail) {
      // Send subscription confirmation email
      await sendSubscriptionConfirmationEmail(
        customer,
        billing,
        plan,
        await subscriptionMetadata(invoice, "consent"),
      );
    }
  } else {
    logger.warn("Was not able to extract customer from invoice.");
    // todo send mail to us?
  }
}
