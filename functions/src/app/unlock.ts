import {
  HttpsError,
  onCall,
  type CallableRequest,
} from "firebase-functions/https";
import { defineInt } from "firebase-functions/params";
import * as logger from "firebase-functions/logger";
import { z } from "zod";
import { db } from "../firebase";
import { lookupActiveSubscriptionByEmail } from "../stripe/verifySubscription";
import { appEntitlementSecret } from "../ai/credentials";
import { clientIp } from "../ai/preview";
import {
  CODE_LIFETIME_MS,
  CODE_MAX_ATTEMPTS,
  cleanCode,
  codesMatch,
  hashCode,
  newCode,
  normalizeEmail,
  opaqueId,
  refreshable,
  signEntitlement,
  tokenExpiry,
  verifyEntitlement,
} from "./entitlement";
import { UNLOCK_MAIL_LANGUAGES, unlockCodeMessage } from "./unlockMail";

/**
 * Pro from the website, in the iOS app: web → app only, by email code, with
 * no account.
 *
 *   1. requestAppUnlockCode({ email }) mails a 6-digit code if the email has
 *      a paid-up Stripe subscription. It answers the same either way, after
 *      the same wait, so it can't be used to find out who is a customer.
 *   2. verifyAppUnlockCode({ email, code }) swaps the code for an entitlement
 *      token (entitlement.ts): signed, expiring in at most a week.
 *   3. refreshAppEntitlement({ token }) checks the subscription again and
 *      gives a fresh token; the app calls it at launch and when one expired.
 *
 * Every step is rate-limited per IP, per address and across everyone. Codes
 * and the counters' ids are stored keyed-hashed, never as the address or
 * the code, and expire (`expireAt`, for a Firestore TTL policy).
 */

/** Code emails per IP per UTC day. */
const codesPerIp = defineInt("APP_UNLOCK_CODES_PER_IP", { default: 10 });
/** Code emails per address per hour. */
const codesPerEmail = defineInt("APP_UNLOCK_CODES_PER_EMAIL", { default: 3 });
/** Code emails per UTC day across everyone: what our mail sender can bear. */
const codesDaily = defineInt("APP_UNLOCK_CODES_DAILY_LIMIT", { default: 500 });
/** Code guesses per IP per UTC day (each code also allows only a few). */
const verifiesPerIp = defineInt("APP_UNLOCK_VERIFY_PER_IP", { default: 30 });
/** Token refreshes per IP per UTC day. */
const refreshesPerIp = defineInt("APP_UNLOCK_REFRESH_PER_IP", { default: 60 });

/**
 * Every code request takes at least this long to answer, so a customer's
 * (look-up, code, mail) and a stranger's (look-up only) can't be told apart
 * by the wait.
 */
const MIN_REQUEST_MS = 1_500;
/**
 * Likewise for a wrong code: "no code was ever sent to this address" and
 * "a code was sent, this isn't it" take the same time.
 */
const MIN_VERIFY_MS = 1_000;
export const HOUR_MS = 60 * 60 * 1000;
export const DAY_MS = 24 * HOUR_MS;

const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
export const emailSchema = z
  .string()
  .trim()
  .max(254)
  .refine((value) => EMAIL.test(value));
/** Firebase's callable SDK sends an omitted field as null. */
const optionalLanguage = z
  .string()
  .max(5)
  .nullish()
  .transform((value) =>
    value && UNLOCK_MAIL_LANGUAGES.includes(value) ? value : "en",
  );

const requestSchema = z.object({
  email: emailSchema,
  language: optionalLanguage,
});
const verifySchema = z.object({
  email: emailSchema,
  code: z.string().max(20),
});
const refreshSchema = z.object({ token: z.string().min(1).max(2048) });

export const today = () => new Date().toISOString().slice(0, 10);
export const sleep = (ms: number) =>
  new Promise((resolve) => setTimeout(resolve, ms));

export const ipOf = (request: CallableRequest) =>
  clientIp(
    request.rawRequest.headers["x-forwarded-for"],
    request.rawRequest.ip,
  );

/**
 * Counts one against a limit within a window; false once the limit is
 * reached. One document per counter, gone after the window (expireAt).
 */
async function takeOne(
  collection: string,
  id: string,
  limit: number,
  windowMs: number,
): Promise<boolean> {
  const ref = db.collection(collection).doc(id);
  return db.runTransaction(async (tx) => {
    const now = Date.now();
    const data = (await tx.get(ref)).data();
    const fresh = !data || now - (data.since ?? 0) >= windowMs;
    const count = fresh ? 0 : (data.count ?? 0);
    if (count >= limit) return false;
    tx.set(ref, {
      count: count + 1,
      since: fresh ? now : data.since,
      expireAt: new Date((fresh ? now : data.since) + windowMs),
    });
    return true;
  });
}

/** The rate limits of one step: the first one that says no wins. */
export async function withinLimits(
  limits: { name: string; id: string; limit: number; windowMs: number }[],
): Promise<boolean> {
  for (const { name, id, limit, windowMs } of limits) {
    if (!(await takeOne("appUnlockLimits", id, limit, windowMs))) {
      logger.warn("Rate limit reached", { limit: name });
      return false;
    }
  }
  return true;
}

export const requestAppUnlockCode = onCall(
  { cors: true, secrets: [appEntitlementSecret] },
  async (request) => {
    const startedAt = Date.now();
    const parsed = requestSchema.safeParse(request.data);
    if (!parsed.success) {
      throw new HttpsError("invalid-argument", "invalid_email");
    }
    const secret = appEntitlementSecret.value();
    const email = normalizeEmail(parsed.data.email);
    const emailId = opaqueId(secret, "email", email);
    const day = today();

    // The same for every address, customer or not, so it tells nothing.
    const allowed = await withinLimits([
      {
        name: "APP_UNLOCK_CODES_PER_IP",
        id: opaqueId(secret, "code-ip", day, ipOf(request)),
        limit: codesPerIp.value(),
        windowMs: DAY_MS,
      },
      {
        name: "APP_UNLOCK_CODES_PER_EMAIL",
        id: opaqueId(secret, "code-email", emailId),
        limit: codesPerEmail.value(),
        windowMs: HOUR_MS,
      },
      {
        name: "APP_UNLOCK_CODES_DAILY_LIMIT",
        id: `codes-all-${day}`,
        limit: codesDaily.value(),
        windowMs: DAY_MS,
      },
    ]);

    if (allowed) {
      try {
        const active = await lookupActiveSubscriptionByEmail(parsed.data.email);
        if (active) {
          const code = newCode();
          const expiresAt = new Date(Date.now() + CODE_LIFETIME_MS);
          // A new code replaces the last one: only the latest email works.
          await db
            .collection("appUnlockCodes")
            .doc(emailId)
            .set({
              codeHash: hashCode(secret, email, code),
              attempts: 0,
              expiresAt,
              expireAt: expiresAt,
            });
          await db.collection("mail").add({
            to: parsed.data.email,
            message: unlockCodeMessage(code, parsed.data.language),
          });
          logger.info("✉️ App unlock code queued", {
            id: emailId.slice(0, 10),
          });
        } else {
          logger.info("App unlock code asked for without a subscription", {
            id: emailId.slice(0, 10),
          });
        }
      } catch (error: any) {
        // Said nowhere but the logs: the answer must stay the same.
        logger.error("App unlock code request failed", {
          error: error.message,
        });
      }
    }

    await sleep(Math.max(0, MIN_REQUEST_MS - (Date.now() - startedAt)));
    if (!allowed)
      throw new HttpsError("resource-exhausted", "too_many_requests");
    // The app says: "If this email has Pro, a code is on its way."
    return { sent: true };
  },
);

export const verifyAppUnlockCode = onCall(
  { cors: true, secrets: [appEntitlementSecret] },
  async (request) => {
    const startedAt = Date.now();
    const parsed = verifySchema.safeParse(request.data);
    if (!parsed.success)
      throw new HttpsError("invalid-argument", "invalid_code");
    const secret = appEntitlementSecret.value();
    const email = normalizeEmail(parsed.data.email);
    const code = cleanCode(parsed.data.code);
    const emailId = opaqueId(secret, "email", email);

    const allowed = await withinLimits([
      {
        name: "APP_UNLOCK_VERIFY_PER_IP",
        id: opaqueId(secret, "verify-ip", today(), ipOf(request)),
        limit: verifiesPerIp.value(),
        windowMs: DAY_MS,
      },
    ]);
    if (!allowed)
      throw new HttpsError("resource-exhausted", "too_many_requests");
    if (!/^\d{6}$/.test(code))
      throw new HttpsError("invalid-argument", "invalid_code");

    const ref = db.collection("appUnlockCodes").doc(emailId);
    const matched = await db.runTransaction(async (tx) => {
      const data = (await tx.get(ref)).data();
      if (!data) return false;
      const expired = (data.expiresAt?.toDate?.() ?? new Date(0)) <= new Date();
      if (expired || (data.attempts ?? 0) >= CODE_MAX_ATTEMPTS) {
        tx.delete(ref);
        return false;
      }
      if (codesMatch(data.codeHash, hashCode(secret, email, code))) {
        // Used once.
        tx.delete(ref);
        return true;
      }
      tx.update(ref, { attempts: (data.attempts ?? 0) + 1 });
      return false;
    });
    if (!matched) {
      await sleep(Math.max(0, MIN_VERIFY_MS - (Date.now() - startedAt)));
      throw new HttpsError("permission-denied", "invalid_code");
    }

    // Checked again: the subscription may have ended since the email.
    const active = await lookupActiveSubscriptionByEmail(parsed.data.email);
    if (!active) throw new HttpsError("permission-denied", "not_subscribed");
    const now = new Date();
    const expiresAt = tokenExpiry(now, active.expiresAt);
    logger.info("✅ App unlocked with a website subscription", {
      id: emailId.slice(0, 10),
    });
    const typed = parsed.data.email.trim();
    return {
      token: signEntitlement(
        secret,
        { email: typed, sid: active.subscriptionId },
        now,
        expiresAt,
      ),
      expiresAt: expiresAt.toISOString(),
      email: typed,
    };
  },
);

export const refreshAppEntitlement = onCall(
  { cors: true, secrets: [appEntitlementSecret] },
  async (request) => {
    const parsed = refreshSchema.safeParse(request.data);
    if (!parsed.success)
      throw new HttpsError("invalid-argument", "invalid_token");
    const secret = appEntitlementSecret.value();
    const allowed = await withinLimits([
      {
        name: "APP_UNLOCK_REFRESH_PER_IP",
        id: opaqueId(secret, "refresh-ip", today(), ipOf(request)),
        limit: refreshesPerIp.value(),
        windowMs: DAY_MS,
      },
    ]);
    if (!allowed)
      throw new HttpsError("resource-exhausted", "too_many_requests");

    const now = new Date();
    const check = verifyEntitlement(secret, parsed.data.token, now);
    if (check.status === "invalid") {
      throw new HttpsError("permission-denied", "invalid_token");
    }
    if (check.status === "expired" && !refreshable(check.payload, now)) {
      // Too long unopened: the app asks for a new email code.
      throw new HttpsError("permission-denied", "entitlement_expired");
    }
    const { email } = check.payload;
    const active = await lookupActiveSubscriptionByEmail(email);
    if (!active) throw new HttpsError("permission-denied", "not_subscribed");
    const expiresAt = tokenExpiry(now, active.expiresAt);
    return {
      token: signEntitlement(
        secret,
        { email, sid: active.subscriptionId },
        now,
        expiresAt,
      ),
      expiresAt: expiresAt.toISOString(),
      email,
    };
  },
);
