import type Stripe from "stripe";
import * as logger from "firebase-functions/logger";
import { db } from "../firebase";
import { emailBaseUrl, queueReceipt } from "../mail";
import { escapeHtml, replyAddress, type MailMessage } from "../mailMessages";
import { appEntitlementSecret } from "../ai/credentials";
import { opaqueId } from "../app/entitlement";
import { validateOrigin } from "../stripe/common";
import { configuration, DAY, issueLink } from "./access";
import {
  directSession,
  idOf,
  invoiceSupported,
  sessionLanguage,
  supportedPrice,
  subscriptionCheckout,
} from "./payments";

export const settingsRef = () => db.collection("refundSettings").doc("current");

export function refundUrl(token: string, locale: string) {
  const prefix = locale === "en" ? "" : `/${locale}`;
  return `${emailBaseUrl.value()}${prefix}/refund/#purchase=${token}`;
}

export function message(
  subject: string,
  body: string,
  url?: string,
  label = subject,
): MailMessage {
  return {
    subject,
    text: url ? `${body}\n\n${label}\n${url}` : body,
    html:
      `<p>${escapeHtml(body)}</p>` +
      (url
        ? `<p><a href="${escapeHtml(url)}">${escapeHtml(label)}</a></p>`
        : ""),
  };
}

// A missing switch, an invalid team setup, or a failed optional lookup must
// never prevent someone who paid from using their purchase.
export function secureConfiguration(secret: string) {
  const base = emailBaseUrl.value();
  try {
    return (
      secret.length >= 32 &&
      base.startsWith("https://") &&
      new URL(base).origin === base &&
      validateOrigin(base) === base
    );
  } catch {
    return false;
  }
}

async function linksEnabled() {
  return (
    secureConfiguration(appEntitlementSecret.value()) &&
    !!configuration((await settingsRef().get()).data())
  );
}

function link(source: string, email: string, locale: string, created: number) {
  const recoverUntil = created * 1000 + 90 * DAY;
  if (Date.now() >= recoverUntil) return;
  const secret = appEntitlementSecret.value();
  const token = issueLink(secret, source, email, recoverUntil);
  return {
    token,
    url: refundUrl(token, locale),
    mailId: opaqueId(secret, "refund-receipt", source),
  };
}

// Some subscription Checkouts omit the invoice reference. Only the single
// initial paid bill of that exact subscription can stand in for it.
async function firstInvoice(session: Stripe.Checkout.Session, stripe?: Stripe) {
  const subscription = idOf(session.subscription);
  const customer = idOf(session.customer);
  if (!subscription || !customer) return null;
  if (session.invoice) return idOf(session.invoice);
  if (!stripe) return null;
  const invoices = await stripe.invoices.list({
    subscription,
    customer,
    status: "paid",
    limit: 2,
    created: { gte: session.created, lte: session.expires_at },
  });
  const first = invoices.data.filter(
    (i) => i.billing_reason === "subscription_create",
  );
  return !invoices.has_more && first.length === 1 ? first[0].id : null;
}

export async function checkoutLink(
  session: Stripe.Checkout.Session,
  stripe?: Stripe,
) {
  try {
    const email = replyAddress(session.customer_details?.email);
    const lines = session.line_items;
    if (
      !email ||
      !directSession(session) ||
      !lines ||
      lines.has_more ||
      lines.data.length !== 1 ||
      !supportedPrice(session.mode, lines.data[0]?.price?.id) ||
      !(await linksEnabled())
    )
      return;
    const source =
      session.mode === "payment"
        ? session.id
        : await firstInvoice(session, stripe);
    if (!source) return;
    return link(source, email, sessionLanguage(session), session.created);
  } catch {
    logger.warn("Refund link unavailable for checkout");
    return;
  }
}

export async function invoiceLink(
  stripe: Stripe,
  invoice: Stripe.Invoice,
  email: string,
) {
  try {
    if (
      !invoice.id ||
      !replyAddress(email) ||
      email !== invoice.customer_email ||
      !invoiceSupported(invoice) ||
      !(await linksEnabled())
    )
      return;
    const session = await subscriptionCheckout(stripe, invoice);
    if (session)
      return link(invoice.id, email, sessionLanguage(session), invoice.created);
    return;
  } catch {
    logger.warn("Refund link unavailable for invoice");
    return;
  }
}

export async function sendPdfReceipt(
  stripe: Stripe,
  session: Stripe.Checkout.Session,
) {
  if (
    !directSession(session) ||
    session.mode !== "payment" ||
    !(await linksEnabled())
  )
    return;
  const full = await stripe.checkout.sessions.retrieve(session.id, {
    expand: ["line_items"],
  });
  const receipt = await checkoutLink(full);
  if (receipt)
    await queueReceipt(
      receipt.mailId,
      full.customer_details!.email!,
      message(
        "Your WhatsAnalyze PDF purchase",
        "Your PDF payment was received. To request a refund, verify your purchase email. Please keep your chat private.",
        receipt.url,
        "Request a refund for this payment",
      ),
    );
}

export async function sendRenewalReceipt(
  receipt: { mailId: string; url: string },
  email: string,
) {
  await queueReceipt(
    receipt.mailId,
    email,
    message(
      "Your WhatsAnalyze subscription renewal",
      "Your subscription payment was received. A refund request does not stop future payments. To cancel, open Manage Subscription on the subscription page.",
      receipt.url,
      "Request a refund for this payment",
    ),
  );
}
