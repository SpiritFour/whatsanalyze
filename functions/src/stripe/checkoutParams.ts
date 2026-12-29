import type Stripe from "stripe";
import { z } from "zod";

const startTime = z.iso.datetime({ offset: true });

/**
 * Stripe Managed Payments: Stripe (selling "through Link") becomes the
 * merchant of record, so it calculates, collects and remits the sales tax and
 * VAT on every sale and sends the receipts and invoices itself. See
 * docs/stripe-managed-payments.md.
 *
 * The switch is the STRIPE_MANAGED_PAYMENTS param, read per request:
 * - "off" (or empty, or anything unrecognised): direct sales, as before.
 * - "on": every new checkout goes through Managed Payments.
 * - an ISO 8601 time, e.g. "2027-01-01T00:00:00+01:00": direct sales until
 *   then, Managed Payments from then on. This lets the functions be deployed
 *   ahead of a planned start and flip on their own at that moment.
 *
 * Rolling back is setting it to "off" and redeploying the functions. Only new
 * checkouts are affected: a subscription keeps whichever model it was sold
 * under, because Stripe cannot move an existing subscription into Managed
 * Payments.
 */
export function managedPaymentsActive(
  setting: string | undefined,
  now: Date = new Date(),
): boolean {
  const value = (setting ?? "").trim();
  if (!value) return false;
  const lower = value.toLowerCase();
  if (lower === "on" || lower === "true") return true;
  if (lower === "off" || lower === "false") return false;
  // Date.parse alone accepts comments and rolls impossible dates into the
  // next month. Only an unambiguous instant can switch the sales model.
  return (
    startTime.safeParse(value).success && now.getTime() >= Date.parse(value)
  );
}

export interface CheckoutParamsInput {
  mode: "payment" | "subscription";
  price: string;
  /** An existing Stripe customer: a Pro subscriber moving up to Ultra. */
  customer?: string;
  introCoupon: string;
  successUrl: string;
  cancelUrl: string;
  metadata: Record<string, string>;
  managedPayments: boolean;
}

/**
 * The Checkout Session both models share. Managed Payments needs only
 * `managed_payments.enabled` on top: it rejects `automatic_tax`,
 * `tax_id_collection`, `payment_method_types`, `invoice_creation` and the
 * other parameters Stripe lists as unsupported, none of which this builder
 * sets in either model, so adding one later has to keep that list in mind.
 *
 * The session (and, for subscriptions, the subscription) is tagged with
 * `sales_model`, so the webhook, the Dashboard and later reconciliation can
 * tell which sales Stripe made as merchant of record and which the business
 * made itself.
 */
export function buildCheckoutSessionParams(
  input: CheckoutParamsInput,
): Stripe.Checkout.SessionCreateParams {
  const salesModel = input.managedPayments ? "managed_payments" : "direct";
  const metadata = { ...input.metadata, sales_model: salesModel };

  const params: Stripe.Checkout.SessionCreateParams = {
    mode: input.mode,
    customer: input.customer,
    line_items: [{ price: input.price, quantity: 1 }],
    discounts: input.introCoupon ? [{ coupon: input.introCoupon }] : undefined,
    success_url: input.successUrl,
    cancel_url: input.cancelUrl,
    metadata,
    // Renewals arrive as invoices months later, long after the checkout
    // session is gone, so the subscription has to carry its own copy.
    subscription_data: input.mode === "subscription" ? { metadata } : undefined,
  };

  if (input.managedPayments) {
    params.managed_payments = { enabled: true };
  }

  return params;
}

/** Was this Checkout Session sold by Stripe as merchant of record? */
export function soldThroughManagedPayments(session: {
  managed_payments?: { enabled?: boolean | null } | null;
  metadata?: Record<string, string> | null;
}): boolean {
  if (session.managed_payments?.enabled) return true;
  return session.metadata?.sales_model === "managed_payments";
}

/**
 * Revenue for GA4, net of the tax inside the charge. Under Managed Payments
 * Stripe adds and withholds the tax, so what the customer paid is not what
 * the business earned. Without a tax line they return the amount paid, as
 * before.
 */
export function sessionRevenueMinorUnits(session: {
  amount_total: number | null;
  total_details?: { amount_tax?: number | null } | null;
}): number | null {
  if (session.amount_total == null) return null;
  return session.amount_total - (session.total_details?.amount_tax ?? 0);
}

export function invoiceRevenueMinorUnits(invoice: {
  amount_paid: number;
  total_taxes?: Array<{ amount: number }> | null;
}): number {
  const tax = (invoice.total_taxes ?? []).reduce(
    (sum, line) => sum + (line.amount ?? 0),
    0,
  );
  return invoice.amount_paid - tax;
}
