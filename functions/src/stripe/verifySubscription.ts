import { HttpsError, onCall } from "firebase-functions/https";
import type { DocumentData } from "firebase-admin/firestore";
import { normalizeEmail } from "../app/entitlement";
import { db } from "../firebase";
import * as logger from "firebase-functions/logger";
import type { Plan } from "./common";

export interface SubscriptionLookup {
  isValid: boolean;
  message?: string;
  expiresAt?: string;
  customerName?: string;
  customerId?: string;
  plan?: Plan;
  /** Our own demo account: set by hand in Firestore, no Stripe behind it. */
  internal?: boolean;
}

/**
 * The stored subscription a login names. Found by its id, the email compared
 * in any case: Stripe keeps the address as typed at checkout, and people type
 * it differently the next time.
 */
export async function findSubscription(
  email: string,
  subscriptionId: string,
): Promise<DocumentData | undefined> {
  const snapshot = await db
    .collection("subscriptions")
    .where("subscriptionId", "==", subscriptionId)
    .limit(1)
    .get();
  const data = snapshot.docs[0]?.data();
  return typeof data?.email === "string" &&
    normalizeEmail(data.email) === normalizeEmail(email)
    ? data
    : undefined;
}

/**
 * A login set up by hand to run `daysFromFirstUse` days: its end date is set
 * the first time it is used, once. Stripe's documents never have the field.
 */
async function startOnFirstUse({
  subscriptionId,
  daysFromFirstUse: days,
}: DocumentData): Promise<Date | undefined> {
  if (!(days > 0)) return undefined;
  const login = db
    .collection("subscriptions")
    .where("subscriptionId", "==", subscriptionId)
    .limit(1);
  return db.runTransaction(async (tx) => {
    const doc = (await tx.get(login)).docs[0];
    // Another request may have started it since.
    const started = doc.get("expiresAt")?.toDate?.();
    if (started) return started;
    const expiresAt = new Date(Date.now() + days * 86_400_000);
    tx.update(doc.ref, { expiresAt });
    return expiresAt;
  });
}

/**
 * Is this Stripe subscription paid up? Read from the Firestore mirror the
 * webhook keeps. Shared by the login below and every paid feature, so "is a
 * subscriber" means the same thing everywhere.
 */
export async function lookupSubscription(
  email: string,
  subscriptionId: string,
): Promise<SubscriptionLookup> {
  // Never logged below: email and id together are the login.
  const data = await findSubscription(email, subscriptionId);
  if (!data) {
    logger.warn("Subscription not found");
    return { isValid: false, message: "Subscription not found" };
  }

  if (data.refunded) return { isValid: false, message: "refunded" };
  const expiresAt = data.expiresAt?.toDate?.() ?? (await startOnFirstUse(data));

  // A document without an expiry is one the webhook has not finished
  // writing. Reading through it threw, and the caller — a customer who just
  // paid and is being retried every couple of seconds — got a 500 each time.
  if (!expiresAt) {
    logger.warn("Subscription has no expiry yet");
    return { isValid: false, message: "Subscription not found" };
  }

  if (new Date() > expiresAt) {
    logger.warn("Subscription has expired", { expiresAt });
    return { isValid: false, message: "Subscription has expired" };
  }

  return {
    isValid: true,
    expiresAt: expiresAt.toISOString(),
    customerName: data.customerName,
    customerId: data.customerId,
    // Written by the webhook since Ultra; older documents are all Pro.
    plan: data.plan === "ultra" ? "ultra" : "pro",
    internal: data.internal === true,
  };
}

export interface ActiveSubscription {
  subscriptionId: string;
  /** As stored, which is what the login (lookupSubscription) matches. */
  email: string;
  expiresAt: Date;
  plan: Plan;
}

/**
 * Every Stripe subscription stored for an email, and which of them are paid
 * up, the one paid furthest ahead first. Stripe keeps the address as the
 * customer typed it at checkout: `emailLower` (written by the webhook since
 * the app's unlock) matches any case; documents not renewed since then are
 * found by the address as typed now, or lower-cased.
 */
export async function subscriptionsByEmail(
  email: string,
): Promise<{ stored: number; active: ActiveSubscription[] }> {
  const trimmed = email.trim();
  const forms = [...new Set([trimmed, trimmed.toLowerCase()])];
  const subscriptions = db.collection("subscriptions");
  const [byLower, byTyped] = await Promise.all([
    subscriptions
      .where("emailLower", "==", trimmed.toLowerCase())
      .limit(20)
      .get(),
    subscriptions.where("email", "in", forms).limit(20).get(),
  ]);
  const now = new Date();
  // By id: most documents are in both answers.
  const docs = new Map(
    [...byLower.docs, ...byTyped.docs].map((doc) => [doc.id, doc.data()]),
  );
  const active: ActiveSubscription[] = [];
  for (const data of docs.values()) {
    const expiresAt: Date | undefined = data.expiresAt?.toDate?.();
    if (data.refunded || !expiresAt || expiresAt <= now || !data.subscriptionId)
      continue;
    active.push({
      subscriptionId: data.subscriptionId,
      email: data.email,
      expiresAt,
      plan: data.plan === "ultra" ? "ultra" : "pro",
    });
  }
  active.sort((a, b) => b.expiresAt.getTime() - a.expiresAt.getTime());
  return { stored: docs.size, active };
}

/** Why it isn't clear which subscription is meant. */
type Unclear = {
  why: string;
  /** Nothing was found: ask for the right details. */
  ask?: boolean;
  /** Email and id belong together all the same. */
  proven?: boolean;
};

/**
 * The stored subscription of a plan that email and id name, for a cancellation
 * or withdrawal. That both belong together proves who is writing.
 */
export async function namedSubscription(
  email: string,
  subscriptionId: string,
  plan: Plan,
): Promise<({ ours?: undefined } & Unclear) | { ours: DocumentData }> {
  const ours = await findSubscription(email, subscriptionId);
  if (!ours)
    return {
      why: "ID and email don't name one of our subscriptions",
      ask: true,
    };
  if ((ours.plan === "ultra" ? "ultra" : "pro") !== plan)
    return { why: "the ID belongs to the other plan", proven: true };
  return { ours };
}

/**
 * The one paid-up subscription of a plan under an address, for a cancellation
 * or withdrawal without an id. It proves nothing: anyone can type any address.
 */
export async function onlySubscription(
  email: string,
  plan: Plan,
): Promise<
  { subscriptionId: string } | ({ subscriptionId?: undefined } & Unclear)
> {
  const { stored, active } = await subscriptionsByEmail(email);
  if (!stored)
    return { why: "no ID was given, and no subscription found", ask: true };
  const fitting = active.filter((subscription) => subscription.plan === plan);
  if (fitting.length === 1)
    return { subscriptionId: fitting[0].subscriptionId };
  return {
    why: fitting.length
      ? "no subscription ID was given, and the address has several"
      : active.length
        ? "no subscription ID was given, and the address has the other plan"
        : "no subscription ID was given, and the address has none paid up",
  };
}

/**
 * The paid-up one of them, if there is one. For the iOS app's unlock
 * (app/unlock.ts), which knows only the email, typed in whatever case.
 */
export const lookupActiveSubscriptionByEmail = async (
  email: string,
): Promise<ActiveSubscription | null> =>
  (await subscriptionsByEmail(email)).active[0] ?? null;

// this is our "login" function
// todo we should use customerId and email isntead of subscriptionId
export const verifySubscription = onCall({ cors: true }, async (request) => {
  const { email, subscriptionId } = request.data;

  if (!email || typeof email !== "string") {
    throw new HttpsError("invalid-argument", "email is required");
  }

  if (!subscriptionId || typeof subscriptionId !== "string") {
    throw new HttpsError("invalid-argument", "subscriptionId is required");
  }

  try {
    const result = await lookupSubscription(email, subscriptionId);
    if (result.isValid) logger.info("✅ Subscription verified");
    return result;
  } catch (error: any) {
    logger.error("Error verifying subscription", { error: error.message });
    throw new HttpsError("internal", "Error verifying subscription");
  }
});
