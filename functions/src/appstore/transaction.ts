import {
  Environment,
  SignedDataVerifier,
  Status,
  VerificationException,
  VerificationStatus,
  type JWSTransactionDecodedPayload,
  type StatusResponse,
} from "@apple/app-store-server-library";

/**
 * App Store Pro for the cloud AI: the iOS app sends the StoreKit 2 signed
 * transaction (`Transaction.jwsRepresentation`) of its Pro subscription, and
 * this checks it the way Apple prescribes, with Apple's own library: the
 * x5c certificate chain up to Apple Root CA - G3 (appleRoots.ts), the
 * signature, the bundle id and environment, then that it is Pro, not
 * revoked and not expired.
 *
 * Kept free of Firebase so it can be tested on its own, with a made-up
 * certificate chain (test/appstore.test.mjs). The Firebase side
 * (ai/credentials.ts) passes the real roots and settings.
 */

/** Pro, as sold in the app: the same in App Store Connect and Store.swift. */
export const PRO_PRODUCTS = [
  "com.whatsanalyze.pro.month",
  "com.whatsanalyze.pro.yearly",
];

export interface AppStoreConfig {
  bundleId: string;
  /** The app's Apple ID (App Store Connect → App Information). Production needs it. */
  appAppleId?: number;
  rootCertificates: Buffer[];
  /**
   * Accept App Store sandbox transactions. On in production too: App Review
   * buys in the sandbox with the production build, and so do TestFlight
   * testers.
   */
  allowSandbox: boolean;
  /**
   * Accept transactions made with a StoreKit configuration file in Xcode or
   * the simulator. Apple doesn't sign those, so this is for the dev project
   * only, never production.
   */
  allowXcode: boolean;
  /** OCSP revocation checks of the certificates, as Apple recommends. */
  onlineChecks: boolean;
}

export interface ProTransaction {
  originalTransactionId: string;
  transactionId: string;
  productId: string;
  environment: string;
  expiresAt: Date;
}

export type TransactionCheck =
  | { ok: true; pro: ProTransaction }
  | {
      ok: false;
      reason:
        | "malformed"
        | "environment"
        | "not_configured"
        | "unverified"
        | "retry"
        | "wrong_app"
        | "not_pro"
        | "revoked"
        | "expired";
    };

/** The JWS payload's environment, read before it is verified (only to pick the verifier). */
export function peekEnvironment(jws: string): string | null {
  const parts = jws.split(".");
  if (parts.length !== 3) return null;
  try {
    const payload = JSON.parse(Buffer.from(parts[1], "base64url").toString());
    return typeof payload?.environment === "string"
      ? payload.environment
      : null;
  } catch {
    return null;
  }
}

/** Is this verified transaction an active Pro subscription right now? */
export function proFromTransaction(
  transaction: JWSTransactionDecodedPayload,
  now: Date,
): TransactionCheck {
  const { productId, originalTransactionId, transactionId, expiresDate } =
    transaction;
  if (!productId || !PRO_PRODUCTS.includes(productId)) {
    return { ok: false, reason: "not_pro" };
  }
  if (transaction.revocationDate) return { ok: false, reason: "revoked" };
  if (!expiresDate || !originalTransactionId || !transactionId) {
    return { ok: false, reason: "malformed" };
  }
  if (expiresDate <= now.getTime()) return { ok: false, reason: "expired" };
  return {
    ok: true,
    pro: {
      originalTransactionId,
      transactionId,
      productId,
      environment: String(transaction.environment),
      expiresAt: new Date(expiresDate),
    },
  };
}

const verifiers = new Map<string, SignedDataVerifier>();

function verifierFor(
  config: AppStoreConfig,
  environment: Environment,
): SignedDataVerifier {
  const cacheKey = [
    environment,
    config.bundleId,
    config.appAppleId,
    config.onlineChecks,
    config.rootCertificates.map((c) => c.toString("base64")).join(),
  ].join("|");
  let verifier = verifiers.get(cacheKey);
  if (!verifier) {
    verifier = new SignedDataVerifier(
      config.rootCertificates,
      config.onlineChecks,
      environment,
      config.bundleId,
      config.appAppleId,
    );
    verifiers.set(cacheKey, verifier);
  }
  return verifier;
}

/**
 * Verify a signed transaction from the app and say whether it is Pro. Never
 * throws for a bad transaction: the reason comes back for the logs.
 */
export async function checkProTransaction(
  jws: string,
  config: AppStoreConfig,
  now: Date = new Date(),
): Promise<TransactionCheck> {
  const environment = peekEnvironment(jws);
  const allowed: string[] = [Environment.PRODUCTION];
  if (config.allowSandbox) allowed.push(Environment.SANDBOX);
  if (config.allowXcode) allowed.push(Environment.XCODE);
  if (!environment) return { ok: false, reason: "malformed" };
  if (!allowed.includes(environment)) {
    return { ok: false, reason: "environment" };
  }
  if (environment === Environment.PRODUCTION && !config.appAppleId) {
    return { ok: false, reason: "not_configured" };
  }

  let transaction: JWSTransactionDecodedPayload;
  try {
    transaction = await verifierFor(
      config,
      environment as Environment,
    ).verifyAndDecodeTransaction(jws);
  } catch (error) {
    if (error instanceof VerificationException) {
      if (error.status === VerificationStatus.INVALID_APP_IDENTIFIER) {
        return { ok: false, reason: "wrong_app" };
      }
      if (error.status === VerificationStatus.RETRYABLE_VERIFICATION_FAILURE) {
        return { ok: false, reason: "retry" };
      }
    }
    return { ok: false, reason: "unverified" };
  }
  return proFromTransaction(transaction, now);
}

/**
 * The App Store Server API's word on a subscription (Get All Subscription
 * Statuses), which also knows about refunds and renewals the app's copy of
 * the transaction can't. Active or in the billing grace period is Pro.
 */
export function activeInStatuses(
  response: StatusResponse,
  originalTransactionId: string,
): boolean | null {
  for (const group of response.data ?? []) {
    for (const item of group.lastTransactions ?? []) {
      if (item.originalTransactionId !== originalTransactionId) continue;
      return (
        item.status === Status.ACTIVE ||
        item.status === Status.BILLING_GRACE_PERIOD
      );
    }
  }
  return null;
}
