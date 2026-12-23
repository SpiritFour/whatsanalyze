import type Stripe from "stripe";

/** What a checkout sells once, as `metadata.product` (set on the server). */
export const WRAPPED_PRODUCT = "wrapped_ai_slides";

/**
 * Why a Checkout Session does not unlock Wrapped's AI slides, or null when
 * it does. The session needs `line_items` and `payment_intent.latest_charge`
 * expanded. The price is checked too, not just "paid": the site sells other
 * things, and anyone can send any session id.
 */
export function wrappedPurchaseProblem(
  session: Stripe.Checkout.Session,
  priceId: string,
): "not_paid" | "other_product" | "refunded" | null {
  if (!priceId) return "other_product";
  const lines = session.line_items?.data ?? [];
  if (
    session.mode !== "payment" ||
    lines.length !== 1 ||
    lines[0].price?.id !== priceId
  ) {
    return "other_product";
  }
  if (session.status !== "complete" || session.payment_status !== "paid") {
    return "not_paid";
  }
  const intent = session.payment_intent;
  const charge = typeof intent === "object" ? intent?.latest_charge : null;
  if (typeof charge === "object" && (charge?.refunded || charge?.disputed)) {
    return "refunded";
  }
  return null;
}
