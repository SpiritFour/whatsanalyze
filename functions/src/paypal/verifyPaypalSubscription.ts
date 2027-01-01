import { HttpsError, onCall } from "firebase-functions/https";
import { defineSecret, defineString } from "firebase-functions/params";
import * as logger from "firebase-functions/logger";
import { normalizeEmail } from "../app/entitlement";
import { db } from "../firebase";

/**
 * What is left of PayPal.
 *
 * Subscriptions were sold through PayPal until the move to Stripe. No new one
 * can be created — the plan, the webhook and the Firestore mirror are all
 * gone — but the customers who took one out still log in with their PayPal
 * subscription id, so it still has to be possible to check whether they are
 * paying, and to cancel (cancellation/submitCancellation.ts). Both ask PayPal's
 * own API: the deleted webhook only ever maintained a copy of its answers.
 *
 * When the last of these lapses, this file and `verifyPaypal` in
 * `stores/subscription.ts` go with it.
 */

const paypalClientId = defineString("PAYPAL_CLIENT_ID");
export const paypalSecret = defineSecret("PAYPAL_SECRET");
/** Sandbox on the dev project, live on production. */
const paypalApiBase = defineString("PAYPAL_API_BASE", {
  default: "https://api-m.paypal.com",
});

const TIMEOUT_MS = 10_000;

export const PAYPAL_SUBSCRIPTION_ID = /^I-[A-Z0-9]+$/i;

async function getAccessToken(): Promise<string> {
  // Trimmed: a secret stored with a trailing newline — which is what piping
  // one in on the command line produces — corrupts the header and turns every
  // legacy login into a 401.
  const credentials = Buffer.from(
    `${paypalClientId.value().trim()}:${paypalSecret.value().trim()}`,
  ).toString("base64");

  const response = await fetch(`${paypalApiBase.value()}/v1/oauth2/token`, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      Authorization: `Basic ${credentials}`,
    },
    body: new URLSearchParams({ grant_type: "client_credentials" }),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });

  if (!response.ok) {
    throw new Error(`PayPal rejected the credentials (${response.status})`);
  }

  const { access_token: accessToken } = (await response.json()) as {
    access_token: string;
  };
  return accessToken;
}

interface PaypalSubscription {
  id: string;
  status?: string;
  subscriber?: {
    email_address?: string;
    name?: { given_name?: string; surname?: string };
  };
  billing_info?: { next_billing_time?: string };
}

async function callPaypal(
  id: string,
  path = "",
  init: { method?: string; body?: string } = {},
) {
  return fetch(
    `${paypalApiBase.value()}/v1/billing/subscriptions/${encodeURIComponent(id)}${path}`,
    {
      ...init,
      headers: {
        Authorization: `Bearer ${await getAccessToken()}`,
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      signal: AbortSignal.timeout(TIMEOUT_MS),
    },
  );
}

/** Undefined for an id PayPal doesn't know. Throws when it doesn't answer. */
async function readPaypalSubscription(
  id: string,
): Promise<PaypalSubscription | undefined> {
  const response = await callPaypal(id);
  // A subscription id nobody recognises is a failed login, not an outage.
  // PayPal says 404 for a well-formed id it cannot find and 400
  // (INVALID_RESOURCE_ID) for one that is not shaped like an id at all —
  // a typo in the form produces the second, and answering it with a 500
  // tells the customer the site is broken rather than that the id is.
  if (response.status === 404 || response.status === 400) return undefined;
  if (!response.ok) {
    throw new Error(`PayPal subscription lookup failed (${response.status})`);
  }
  return (await response.json()) as PaypalSubscription;
}

/** The PayPal subscription an id names, if it belongs to this address. */
export async function findPaypalSubscription(
  email: string,
  id: string,
): Promise<PaypalSubscription | undefined> {
  if (!PAYPAL_SUBSCRIPTION_ID.test(id)) return undefined;
  const subscription = await readPaypalSubscription(id);
  const theirs = subscription?.subscriber?.email_address;
  return theirs && normalizeEmail(theirs) === normalizeEmail(email)
    ? subscription
    : undefined;
}

/** By subscription id: `expireAt`, the end of the paid period. */
const paidUntilDoc = (id: string) => db.collection("paypalPaidUntil").doc(id);

/** When the paid period ends, if it hasn't and we know it. */
export async function paypalPaidUntil({
  id,
  status,
  billing_info,
}: PaypalSubscription): Promise<Date | undefined> {
  const end: Date | undefined =
    status === "ACTIVE"
      ? new Date(billing_info?.next_billing_time ?? "")
      : status === "CANCELLED"
        ? (await paidUntilDoc(id).get()).get("expireAt")?.toDate()
        : undefined;
  return end && end > new Date() ? end : undefined;
}

/**
 * Stops the payments. PayPal does that at once and then no longer says until
 * when was paid, so that is kept first: the login below goes by it.
 */
export async function cancelPaypalSubscription(id: string, paidUntil: Date) {
  await paidUntilDoc(id).set({ expireAt: paidUntil });
  const response = await callPaypal(id, "/cancel", {
    method: "POST",
    body: JSON.stringify({ reason: "Cancelled on whatsanalyze.com" }),
  });
  if (!response.ok) {
    throw new Error(`PayPal refused to cancel (${response.status})`);
  }
}

export interface PaypalLookup {
  isValid: boolean;
  message?: string;
  subscriptionId?: string;
  email?: string;
  customerName?: string;
  expiresAt?: string;
}

/**
 * Ask PayPal whether a subscription is still being paid for, or was cancelled
 * on /cancel and its paid period isn't over. Throws when PayPal cannot be
 * reached; an unknown or lapsed id is an answer, not an error.
 * Used by the login below and by every paid feature that has to check a
 * legacy subscriber.
 */
export async function lookupPaypalSubscription(
  subscriptionId: string,
): Promise<PaypalLookup> {
  if (!paypalClientId.value()) {
    logger.warn("PayPal is not configured, cannot verify");
    return { isValid: false, message: "Subscription not found" };
  }

  const subscription = await readPaypalSubscription(subscriptionId);
  const paidUntil =
    subscription?.status === "CANCELLED"
      ? await paypalPaidUntil(subscription)
      : undefined;
  if (!subscription || (subscription.status !== "ACTIVE" && !paidUntil)) {
    return {
      isValid: false,
      message:
        subscription?.status === "EXPIRED"
          ? "Subscription has expired"
          : "Subscription not found",
    };
  }

  const name = subscription.subscriber?.name;
  const customerName =
    [name?.given_name, name?.surname].filter(Boolean).join(" ") || undefined;

  return {
    isValid: true,
    subscriptionId: subscription.id,
    email: subscription.subscriber?.email_address,
    customerName,
    // PayPal reports when it will next charge. The caller decides what to
    // do when it is missing.
    expiresAt:
      paidUntil?.toISOString() ?? subscription.billing_info?.next_billing_time,
  };
}

export const verifyPaypalSubscription = onCall(
  { cors: true, secrets: [paypalSecret] },
  async (request) => {
    const { subscriptionId } = request.data ?? {};

    if (!subscriptionId || typeof subscriptionId !== "string") {
      throw new HttpsError("invalid-argument", "subscriptionId is required");
    }

    try {
      const result = await lookupPaypalSubscription(subscriptionId);
      if (result.isValid) {
        logger.info("✅ PayPal subscription verified");
      }
      return result;
    } catch (error: any) {
      logger.error("Error verifying PayPal subscription", {
        error: error.message,
      });
      throw new HttpsError("internal", "Error verifying subscription");
    }
  },
);
