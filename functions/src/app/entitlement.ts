import { createHmac, randomInt, timingSafeEqual } from "node:crypto";

/**
 * The web → app unlock's cryptography, kept free of Firebase so it can be
 * tested on its own (test/entitlement.test.mjs).
 *
 * A web subscriber proves they own the subscription's email with a 6-digit
 * code (unlock.ts) and gets an entitlement token: a signed, expiring note
 * "this email has WhatsAnalyze Pro" that the iOS app keeps in its keychain,
 * refreshes, and sends with every cloud AI call. No account is created.
 *
 * The token is HMAC-SHA256 over its payload with APP_ENTITLEMENT_SECRET,
 * shaped like a JWT (`header.payload.signature`, base64url) so it can be
 * read with any JWT tool, but checked here only: it never goes to a third
 * party. Its payload is not secret (the app holds it), only unforgeable.
 */

/** How long a token is good for, at most; the app refreshes it well before. */
export const TOKEN_LIFETIME_MS = 7 * 24 * 60 * 60 * 1000;
/**
 * Past its subscription's paid-until date a token still counts this long,
 * so a renewal whose webhook is a little late doesn't lock the app.
 */
export const TOKEN_GRACE_MS = 3 * 24 * 60 * 60 * 1000;
/**
 * An expired token can still be swapped for a new one this long after it
 * expired (the subscription is checked again). An app left unopened for
 * longer asks for a new email code.
 */
export const REFRESH_WINDOW_MS = 60 * 24 * 60 * 60 * 1000;
/** How long an emailed code works, and how many guesses it allows. */
export const CODE_LIFETIME_MS = 15 * 60 * 1000;
export const CODE_MAX_ATTEMPTS = 5;

export interface EntitlementPayload {
  /** What this token is: always "web-pro". */
  kind: "web-pro";
  /** The subscription's email, as typed (trimmed). */
  email: string;
  /** The Stripe subscription it was issued for (may have been replaced since). */
  sid: string;
  /** Issued and expires, seconds since the epoch, as in a JWT. */
  iat: number;
  exp: number;
}

const HEADER = base64url(JSON.stringify({ alg: "HS256", typ: "WAE" }));

function base64url(input: string | Buffer): string {
  return Buffer.from(input).toString("base64url");
}

/** One key per use, from the one secret: tokens, codes and rate-limit ids. */
function key(secret: string, purpose: string): Buffer {
  if (!secret || secret.length < 32) {
    throw new Error("APP_ENTITLEMENT_SECRET must be at least 32 characters");
  }
  return createHmac("sha256", secret)
    .update(`whatsanalyze:${purpose}`)
    .digest();
}

export const normalizeEmail = (email: string): string =>
  email.trim().toLowerCase();

/**
 * When the token expires: a week from now, or the subscription's paid-until
 * date plus the grace, whichever is sooner.
 */
export function tokenExpiry(now: Date, paidUntil: Date): Date {
  return new Date(
    Math.min(
      now.getTime() + TOKEN_LIFETIME_MS,
      paidUntil.getTime() + TOKEN_GRACE_MS,
    ),
  );
}

export function signEntitlement(
  secret: string,
  { email, sid }: { email: string; sid: string },
  now: Date,
  expiresAt: Date,
): string {
  const payload: EntitlementPayload = {
    kind: "web-pro",
    // As typed, trimmed: Stripe keeps the address as the customer typed it,
    // and the look-up tries this form and the lower-cased one.
    email: email.trim(),
    sid,
    iat: Math.floor(now.getTime() / 1000),
    exp: Math.floor(expiresAt.getTime() / 1000),
  };
  const body = `${HEADER}.${base64url(JSON.stringify(payload))}`;
  const signature = createHmac("sha256", key(secret, "entitlement"))
    .update(body)
    .digest("base64url");
  return `${body}.${signature}`;
}

export type EntitlementCheck =
  | { status: "valid"; payload: EntitlementPayload }
  | { status: "expired"; payload: EntitlementPayload }
  | { status: "invalid" };

/**
 * Is this a token we signed, and is it still good? "expired" still carries
 * the payload, for a refresh within REFRESH_WINDOW_MS.
 */
export function verifyEntitlement(
  secret: string,
  token: unknown,
  now: Date,
): EntitlementCheck {
  if (typeof token !== "string" || token.length > 2048) {
    return { status: "invalid" };
  }
  const parts = token.split(".");
  if (parts.length !== 3 || parts[0] !== HEADER) return { status: "invalid" };
  const expected = createHmac("sha256", key(secret, "entitlement"))
    .update(`${parts[0]}.${parts[1]}`)
    .digest();
  const given = Buffer.from(parts[2], "base64url");
  if (given.length !== expected.length || !timingSafeEqual(given, expected)) {
    return { status: "invalid" };
  }
  let payload: EntitlementPayload;
  try {
    payload = JSON.parse(Buffer.from(parts[1], "base64url").toString("utf8"));
  } catch {
    return { status: "invalid" };
  }
  if (
    payload?.kind !== "web-pro" ||
    typeof payload.email !== "string" ||
    typeof payload.sid !== "string" ||
    typeof payload.exp !== "number"
  ) {
    return { status: "invalid" };
  }
  return payload.exp * 1000 > now.getTime()
    ? { status: "valid", payload }
    : { status: "expired", payload };
}

/** May this expired token still be swapped for a new one? */
export const refreshable = (payload: EntitlementPayload, now: Date): boolean =>
  now.getTime() - payload.exp * 1000 < REFRESH_WINDOW_MS;

/** A 6-digit code, every digit equally likely, leading zeros kept. */
export const newCode = (): string =>
  String(randomInt(0, 1_000_000)).padStart(6, "0");

/**
 * What is stored for a code: never the code itself. Keyed to the email, so
 * a code only ever works for the address it was sent to.
 */
export const hashCode = (secret: string, email: string, code: string): string =>
  createHmac("sha256", key(secret, "code"))
    .update(`${normalizeEmail(email)}:${code}`)
    .digest("hex");

export function codesMatch(stored: string, given: string): boolean {
  const a = Buffer.from(stored, "hex");
  const b = Buffer.from(given, "hex");
  return a.length === b.length && timingSafeEqual(a, b);
}

/**
 * The id a rate-limit counter or a pending code is stored under. Keyed, so
 * the stored ids can't be matched against a list of known addresses, and
 * with the day for per-day counters, so they can't be followed across days.
 */
export const opaqueId = (secret: string, ...parts: string[]): string =>
  createHmac("sha256", key(secret, "id")).update(parts.join(":")).digest("hex");

/** A code typed with spaces or a dash ("123 456") still counts. */
export const cleanCode = (code: string): string => code.replace(/[\s-]/g, "");
