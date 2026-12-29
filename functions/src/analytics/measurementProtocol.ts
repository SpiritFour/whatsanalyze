import { defineSecret, defineString } from "firebase-functions/params";
import * as logger from "firebase-functions/logger";

export const gaApiSecret = defineSecret("GA_API_SECRET");
// Empty means "do not report": that is what the dev project wants, rather than
// writing test purchases into the live property.
export const gaMeasurementId = defineString("GA_MEASUREMENT_ID", {
  default: "",
});

const MP_ENDPOINT = "https://www.google-analytics.com/mp/collect";

/** The two things that can be bought, as GA4 items. */
export const ITEM_FULL_PDF = { id: "full_chat_pdf", name: "Full Chat PDF" };
export const ITEM_PRO_SUBSCRIPTION = {
  id: "pro_subscription",
  name: "WhatsAnalyze Pro Subscription",
};
export const ITEM_ULTRA_SUBSCRIPTION = {
  id: "ultra_subscription",
  name: "WhatsAnalyze Ultra Subscription",
};

/** A year is its own item, as in the browser's events (useAnalytics.ts). */
export const subscriptionItem = (plan: "pro" | "ultra", yearly: boolean) => {
  const item =
    plan === "ultra" ? ITEM_ULTRA_SUBSCRIPTION : ITEM_PRO_SUBSCRIPTION;
  return yearly
    ? { id: `${item.id}_yearly`, name: `${item.name} (yearly)` }
    : item;
};

export interface PurchaseEvent {
  /** Stripe id of what was paid — the invoice or the checkout session. */
  transactionId: string;
  /** Stripe reports amounts in minor units (cents). */
  amountMinorUnits: number | null;
  currency: string | null;
  item: { id: string; name: string };
  /**
   * The browser's GA identifiers, carried through Stripe metadata from the
   * moment checkout started. Without them GA4 has no one to attribute the sale
   * to and books it as a brand new direct user.
   */
  clientId?: string;
  sessionId?: string;
  /** wrapped/analyzer/tools — GA4's Content group, set where checkout began. */
  contentGroup?: string;
  /** The page the checkout started from; renewals keep the original one. */
  sourcePage?: string;
  /** The visitor's first_landing user property, kept from checkout. */
  firstLanding?: string;
  /** The visitor's came_via_share user properties, kept from checkout. */
  cameViaShare?: string;
  cameViaShareId?: string;
  /** First subscription invoice, a renewal, or the one-time PDF. */
  billingReason: "new" | "renewal" | "one_time";
}

/**
 * A stand-in for a buyer we cannot identify — no GA cookie, or a checkout
 * started before this was wired up. GA4 rejects an event without a client_id,
 * so the alternative to a synthetic one is losing the sale entirely. The
 * revenue is then right and the attribution is not: the purchase shows up as
 * its own direct user with no campaign behind it.
 */
const syntheticClientId = () =>
  `${Math.floor(Math.random() * 1e10)}.${Math.floor(Date.now() / 1000)}`;

/**
 * A subscription invoice's Stripe billing_reason as the purchase's
 * billing_reason: the first invoice is "new", a cycle is "renewal".
 */
export const invoiceBillingReason = (
  reason?: string | null,
): "new" | "renewal" => (reason === "subscription_cycle" ? "renewal" : "new");

/** The Measurement Protocol body for a purchase. Pure, so it can be tested. */
export function purchasePayload(event: PurchaseEvent) {
  const value = (event.amountMinorUnits ?? 0) / 100;
  const currency = (event.currency || "eur").toUpperCase();

  const params: Record<string, unknown> = {
    transaction_id: event.transactionId,
    value,
    currency,
    items: [
      {
        item_id: event.item.id,
        item_name: event.item.name,
        price: value,
        quantity: 1,
      },
    ],
    // Without these two the event is not tied to the browser's session, and
    // GA4 leaves it out of the session-scoped reports.
    session_id: event.sessionId,
    engagement_time_msec: 1,
  };

  if (!event.sessionId) delete params.session_id;
  if (event.contentGroup) params.content_group = event.contentGroup;
  if (event.sourcePage) params.source_page = event.sourcePage;
  params.billing_reason = event.billingReason;

  const userProperties: Record<string, { value: string }> = {};
  if (event.firstLanding)
    userProperties.first_landing = { value: event.firstLanding };
  if (event.cameViaShare)
    userProperties.came_via_share = { value: event.cameViaShare };
  if (event.cameViaShareId)
    userProperties.came_via_share_id = { value: event.cameViaShareId };

  return {
    client_id: event.clientId || syntheticClientId(),
    // User properties, as the browser sets them, so they fill the same dimensions.
    ...(Object.keys(userProperties).length
      ? { user_properties: userProperties }
      : {}),
    events: [{ name: "purchase", params }],
  };
}

/**
 * Report a paid Stripe event to GA4 over the Measurement Protocol. This runs
 * where the money is confirmed rather than in the browser, so it also catches
 * the buyers an ad blocker hides, the ones who close the tab on the way back
 * from Stripe, and subscription renewals, which no browser ever witnesses.
 */
export async function sendPurchaseEvent(event: PurchaseEvent): Promise<void> {
  const apiSecret = gaApiSecret.value();
  const measurementId = gaMeasurementId.value().trim();

  if (!apiSecret || !measurementId) {
    logger.warn("GA is not configured, skipping purchase event", {
      transactionId: event.transactionId,
    });
    return;
  }

  const body = purchasePayload(event);
  const { value, currency } = body.events[0].params;

  try {
    const res = await fetch(
      `${MP_ENDPOINT}?measurement_id=${encodeURIComponent(
        measurementId,
      )}&api_secret=${encodeURIComponent(apiSecret)}`,
      {
        method: "POST",
        body: JSON.stringify(body),
      },
    );

    // The Measurement Protocol answers 2xx even for a payload it then drops,
    // so this only catches transport-level trouble. Malformed events have to
    // be found with the debug endpoint.
    if (!res.ok) {
      logger.error("GA rejected the purchase event", {
        status: res.status,
        transactionId: event.transactionId,
      });
      return;
    }

    logger.info("📈 Purchase reported to GA", {
      transactionId: event.transactionId,
      value,
      currency,
      attributed: Boolean(event.clientId),
    });
  } catch (err) {
    // Analytics must never take down the webhook: Stripe would retry the
    // delivery and the customer would be mailed and persisted twice.
    logger.error("Could not report the purchase to GA", err);
  }
}
