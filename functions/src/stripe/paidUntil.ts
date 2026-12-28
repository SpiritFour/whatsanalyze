/**
 * How long a paid invoice keeps its subscription open. Kept apart from the
 * webhook so it can be tested without Stripe or Firebase.
 */

const HOUR_MS = 60 * 60 * 1000;
const DAY_MS = 24 * HOUR_MS;

/**
 * Stripe bills a renewal about an hour after the period ends: the invoice is
 * a draft until then. Without this, everyone who renews is locked out until
 * the webhook for the new month arrives.
 */
export const RENEWAL_GRACE_MS = 6 * HOUR_MS;

/** Only for an invoice without line detail, which says no period. */
const FALLBACK_PERIOD_MS = 30 * DAY_MS;

interface InvoicePeriods {
  lines?: { data?: { period?: { end?: number | null } | null }[] } | null;
}

/** When the paid period ends, as Stripe bills it: a month is 28 to 31 days. */
export function periodEnd(invoice: InvoicePeriods, now = new Date()): Date {
  const ends = (invoice.lines?.data ?? [])
    .map((line) => line.period?.end)
    .filter((end): end is number => typeof end === "number" && end > 0);
  return ends.length
    ? new Date(Math.max(...ends) * 1000)
    : new Date(now.getTime() + FALLBACK_PERIOD_MS);
}

/** Until when the subscription is stored as paid. */
export const paidUntil = (invoice: InvoicePeriods, now = new Date()): Date =>
  new Date(periodEnd(invoice, now).getTime() + RENEWAL_GRACE_MS);
