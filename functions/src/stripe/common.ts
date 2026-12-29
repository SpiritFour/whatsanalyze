import { defineSecret, defineString } from "firebase-functions/params";
import Stripe from "stripe";
import { HttpsError } from "firebase-functions/https";

export const stripeSecretKey = defineSecret("STRIPE_SECRET_KEY");
export const stripeWebhookSecret = defineSecret("STRIPE_WEBHOOK_SECRET");
export const stripePublishableKey = defineString("STRIPE_PUBLISHABLE_KEY");
export const proPriceId = defineString("PRO_PRICE_ID");
export const oneTimePriceId = defineString("ONE_TIME_PRICE_ID");
// Stripe coupon that turns the recurring PRO_PRICE_ID into the advertised
// reduced first month. Trial Offers configured on the product cannot be
// attached to a Checkout Session, so the intro price is a first-invoice
// discount instead. Empty means "sell at full price, no intro offer".
// PRO_PRICE_ID minus this coupon is what the site quotes as the first month
// (SUBSCRIPTION_PRICE and INTRO_PRICE in utils/pricing.ts): change one and the
// others have to follow, or checkout charges something the customer was never
// shown. A Stripe price cannot be edited, so a new amount means a new price id
// here, in nuxt.config.js and in every .env.* — all of which are per mode.
export const introCouponId = defineString("INTRO_COUPON_ID");
// Ultra, the plan above Pro: its own price and first-month coupon, and a
// bigger first-month coupon for someone who already pays for Pro
// (ULTRA_PRICE, ULTRA_INTRO_PRICE, ULTRA_UPGRADE_PRICE in utils/pricing.ts).
export const ultraPriceId = defineString("ULTRA_PRICE_ID", { default: "" });
export const ultraIntroCouponId = defineString("ULTRA_INTRO_COUPON_ID", {
  default: "",
});
export const ultraUpgradeCouponId = defineString("ULTRA_UPGRADE_COUPON_ID", {
  default: "",
});

// The same plans paid once a year, at full price: no coupon applies
// (YEARLY_PRICE, ULTRA_YEARLY_PRICE in utils/pricing.ts). Empty: not sold.
export const proYearlyPriceId = defineString("PRO_YEARLY_PRICE_ID", {
  default: "",
});
export const ultraYearlyPriceId = defineString("ULTRA_YEARLY_PRICE_ID", {
  default: "",
});

export type Plan = "pro" | "ultra";
/** The plan a subscription's price sells. Anything that isn't Ultra is Pro. */
export const planOfPrice = (priceId?: string | null): Plan =>
  priceId &&
  [ultraPriceId.value(), ultraYearlyPriceId.value()].includes(priceId)
    ? "ultra"
    : "pro";
export const isYearlyPrice = (priceId?: string | null): boolean =>
  !!priceId &&
  [proYearlyPriceId.value(), ultraYearlyPriceId.value()].includes(priceId);
export const appName = defineString("APP_NAME");
// "off" | "on" | an ISO 8601 time from which new checkouts go through Stripe
// Managed Payments (Stripe as merchant of record). See checkoutParams.ts and
// docs/stripe-managed-payments.md.
export const managedPaymentsSetting = defineString("STRIPE_MANAGED_PAYMENTS", {
  default: "off",
});
const allowedOrigins = defineString("ALLOWED_ORIGINS");

export const getStripe = () =>
  new Stripe(stripeSecretKey.value(), {
    apiVersion: "2026-08-26.dahlia",
    appInfo: {
      name: appName.value(),
      version: "0.0.1",
    },
  });

export function validateOrigin(origin?: string): string {
  if (!origin) {
    throw new HttpsError("failed-precondition", "Origin missing.");
  }

  const allowed = allowedOrigins
    .value()
    .split(",")
    .map((o) => o.trim());

  // Check exact match first
  if (allowed.includes(origin)) {
    return origin;
  }

  // Check wildcard patterns (e.g., https://example--pr-*.web.app)
  for (const pattern of allowed) {
    if (pattern.includes("*")) {
      // Escape special regex chars except *, then replace * with .*
      const regexPattern = pattern
        .replace(/[.+?^${}()|[\]\\]/g, "\\$&")
        .replace(/\*/g, ".*");
      const regex = new RegExp(`^${regexPattern}$`);
      if (regex.test(origin)) {
        return origin;
      }
    }
  }

  throw new HttpsError("failed-precondition", `Origin not allowed: ${origin}`);
}

/**
 * Client-supplied redirect URLs (Stripe success/cancel/return URLs) must stay
 * on the already-validated origin, otherwise a caller could turn this
 * endpoint into an open redirect for phishing.
 */
export function ensureSameOrigin(
  url: string | undefined,
  origin: string,
  field: string,
): string | undefined {
  if (!url) return undefined;
  if (url !== origin && !url.startsWith(`${origin}/`)) {
    throw new HttpsError(
      "invalid-argument",
      `${field} must match the request origin.`,
    );
  }
  return url;
}
