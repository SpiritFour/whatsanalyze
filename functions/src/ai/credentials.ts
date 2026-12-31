import { HttpsError } from "firebase-functions/https";
import {
  defineBoolean,
  defineSecret,
  defineString,
} from "firebase-functions/params";
import * as logger from "firebase-functions/logger";
import {
  AppStoreServerAPIClient,
  Environment,
} from "@apple/app-store-server-library";
import {
  lookupActiveSubscriptionByEmail,
  lookupSubscription,
} from "../stripe/verifySubscription";
import type { Plan } from "../stripe/common";
import { lookupPaypalSubscription } from "../paypal/verifyPaypalSubscription";
import { verifyEntitlement } from "../app/entitlement";
import { APPLE_ROOT_CA_G3 } from "../appstore/appleRoots";
import {
  activeInStatuses,
  checkProTransaction,
  type AppStoreConfig,
} from "../appstore/transaction";

/**
 * Who is asking the cloud AI, and whose daily allowance it comes out of.
 *
 *   - the website: the subscription login (email + Stripe or PayPal id);
 *   - the iOS app with App Store Pro: its StoreKit 2 signed transaction;
 *   - the iOS app with Pro from the website: the entitlement token the email
 *     code gave it (app/unlock.ts);
 *   - anyone else: the free preview.
 *
 * Each Pro kind gets the same daily allowance (AI_DAILY_LIMIT); Ultra, sold
 * on the website only, gets AI_ULTRA_DAILY_LIMIT. A website
 * subscriber using the app shares the one allowance of their subscription.
 */

/** Signs the web → app entitlement tokens and the emailed codes. */
export const appEntitlementSecret = defineSecret("APP_ENTITLEMENT_SECRET");

const appStoreBundleId = defineString("APPSTORE_BUNDLE_ID", {
  default: "com.whatsanalyze.app",
});
/** App Store Connect → the app → App Information → Apple ID. */
const appStoreAppAppleId = defineString("APPSTORE_APP_APPLE_ID", {
  default: "",
});
/** Xcode's StoreKit testing: unsigned, so the dev project only. */
const appStoreAllowXcode = defineBoolean("APPSTORE_ALLOW_XCODE", {
  default: false,
});
const appStoreOnlineChecks = defineBoolean("APPSTORE_ONLINE_CHECKS", {
  default: true,
});
/**
 * The App Store Server API, for refunds and renewals the app's copy of a
 * transaction can't know about. Optional: without a key id it is skipped and
 * the signed transaction alone decides. An In-App Purchase key (App Store
 * Connect → Users and Access → Integrations → In-App Purchase).
 */
const appStoreIssuerId = defineString("APPSTORE_ISSUER_ID", { default: "" });
const appStoreKeyId = defineString("APPSTORE_KEY_ID", { default: "" });
export const appStorePrivateKey = defineSecret("APPSTORE_PRIVATE_KEY");

/** What every function that takes App Store or app credentials must list. */
export const appCredentialSecrets = [appEntitlementSecret, appStorePrivateKey];

const PAYPAL_SUBSCRIPTION_ID = /^I-[A-Z0-9]+$/i;

export type Caller =
  | { kind: "preview" }
  | {
      kind: "web" | "web-app" | "appstore";
      allowanceId: string;
      plan: Plan;
      internal?: boolean;
    };

/**
 * The daily cap for our own demo account (`internal` on its subscription
 * document): high enough not to get in the way, finite since its login gets
 * shown to people outside the team.
 */
export const INTERNAL_DAILY_LIMIT = 1000;

/**
 * Logged as `internal`, which leaves a call out of the subscriber numbers: the
 * demo account's, and those of the logins we hand out to testers, whose ids
 * start with "tester-". Testers keep the normal daily limit.
 */
export const notCounted = (caller: Caller): boolean =>
  caller.kind !== "preview" &&
  (!!caller.internal || caller.allowanceId.startsWith("tester-"));

export interface CallerCredentials {
  email?: string;
  subscriptionId?: string;
  appStoreTransaction?: string;
  appEntitlement?: string;
}

export function appStoreConfig(): AppStoreConfig {
  const appAppleId = Number(appStoreAppAppleId.value());
  return {
    bundleId: appStoreBundleId.value(),
    appAppleId:
      Number.isFinite(appAppleId) && appAppleId > 0 ? appAppleId : undefined,
    rootCertificates: [Buffer.from(APPLE_ROOT_CA_G3)],
    allowSandbox: true,
    allowXcode: appStoreAllowXcode.value(),
    onlineChecks: appStoreOnlineChecks.value(),
  };
}

/** The Server API's answer per subscription, kept a few minutes per instance. */
const statusCache = new Map<
  string,
  { active: boolean | null; until: number }
>();
const STATUS_CACHE_MS = 10 * 60 * 1000;

async function serverApiSaysActive(
  originalTransactionId: string,
  environment: string,
): Promise<boolean | null> {
  const keyId = appStoreKeyId.value();
  const issuerId = appStoreIssuerId.value();
  const privateKey = appStorePrivateKey.value();
  if (!keyId || !issuerId || !privateKey.includes("PRIVATE KEY")) return null;
  if (
    environment !== Environment.PRODUCTION &&
    environment !== Environment.SANDBOX
  ) {
    return null;
  }
  const cacheKey = `${environment}:${originalTransactionId}`;
  const cached = statusCache.get(cacheKey);
  if (cached && cached.until > Date.now()) return cached.active;
  try {
    const client = new AppStoreServerAPIClient(
      privateKey,
      keyId,
      issuerId,
      appStoreBundleId.value(),
      environment as Environment,
    );
    const statuses = await client.getAllSubscriptionStatuses(
      originalTransactionId,
    );
    const active = activeInStatuses(statuses, originalTransactionId);
    statusCache.set(cacheKey, { active, until: Date.now() + STATUS_CACHE_MS });
    return active;
  } catch (error: any) {
    // Apple being unreachable shouldn't lock a subscriber out: the signed
    // transaction was already verified.
    logger.warn("App Store Server API status check failed", {
      error: error?.message,
      status: error?.httpStatusCode,
    });
    return null;
  }
}

async function appStoreCaller(jws: string): Promise<Caller> {
  const check = await checkProTransaction(jws, appStoreConfig());
  if (!check.ok) {
    if (check.reason === "not_configured") {
      logger.error(
        "APPSTORE_APP_APPLE_ID is not set: production App Store purchases can't be verified",
      );
    } else {
      logger.warn("App Store transaction refused", { reason: check.reason });
    }
    throw new HttpsError(
      check.reason === "retry" ? "unavailable" : "permission-denied",
      check.reason === "retry" ? "analysis_failed" : "not_subscribed",
    );
  }
  const { originalTransactionId, environment } = check.pro;
  if (
    (await serverApiSaysActive(originalTransactionId, environment)) === false
  ) {
    logger.warn("App Store subscription no longer active", { environment });
    throw new HttpsError("permission-denied", "not_subscribed");
  }
  return {
    kind: "appstore",
    allowanceId: `appstore_${originalTransactionId}`,
    plan: "pro",
  };
}

async function entitlementCaller(token: string): Promise<Caller> {
  const check = verifyEntitlement(
    appEntitlementSecret.value(),
    token,
    new Date(),
  );
  if (check.status === "expired") {
    // The app refreshes it (refreshAppEntitlement) and tries again.
    throw new HttpsError("permission-denied", "entitlement_expired");
  }
  if (check.status !== "valid") {
    throw new HttpsError("permission-denied", "not_subscribed");
  }
  // Checked again on every call: a cancelled subscription stops here at
  // once, not when the token runs out. By email, so a subscription that was
  // replaced by a new one still counts.
  const active = await lookupActiveSubscriptionByEmail(check.payload.email);
  if (!active) throw new HttpsError("permission-denied", "not_subscribed");
  return {
    kind: "web-app",
    allowanceId: active.subscriptionId,
    plan: active.plan,
  };
}

/** Who is asking, or a thrown "not_subscribed" for credentials that don't hold. */
export async function resolveCaller(
  credentials: CallerCredentials,
): Promise<Caller> {
  const { email, subscriptionId, appStoreTransaction, appEntitlement } =
    credentials;
  if (appStoreTransaction) return appStoreCaller(appStoreTransaction);
  if (appEntitlement) return entitlementCaller(appEntitlement);
  if (!email || !subscriptionId) return { kind: "preview" };
  const result = PAYPAL_SUBSCRIPTION_ID.test(subscriptionId)
    ? await lookupPaypalSubscription(subscriptionId)
    : await lookupSubscription(email, subscriptionId);
  if (!result.isValid)
    throw new HttpsError("permission-denied", "not_subscribed");
  return {
    kind: "web",
    allowanceId: subscriptionId,
    plan: "plan" in result && result.plan === "ultra" ? "ultra" : "pro",
    internal: "internal" in result && result.internal,
  };
}
