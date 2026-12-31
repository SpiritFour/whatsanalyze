/**
 * Whether Wrapped is gated by the subscription: free visitors get one
 * analysis per day, the next upload opens the paywall
 * (components/wrapped/SubscriptionPaywall.vue), and /wrapped shows the
 * Free vs Pro pricing card (components/wrapped/SubscriptionAd.vue), whose
 * whole pitch is that daily limit.
 *
 * Off for the December 2026 season. In the 90 days before, 130 people met the
 * paywall, 6 started checkout and about none bought, and every one of them
 * was stopped before seeing a story. Everyone now gets the full story free.
 * Set to true to bring the gate and the pricing card back, and open
 * `wrappedReminders` in firestore.rules (one signup per address) for the
 * paywall's "email me tomorrow".
 *
 * Decided 2026-12-01 (December memo): free and unlimited through the season,
 * with Pro sold after the story ("Read our year with AI" on the last slide).
 * A run costs nothing (the chat is parsed in the browser), and the limit
 * lives in localStorage, so a private tab resets it. Revisit on 2027-01-07.
 * The FAQ on /wrapped says the story is free (wrappedFaq in the Wrapped
 * locales): change it too if this goes back on.
 */
export const WRAPPED_PAYWALL_ENABLED = false;

/**
 * The "WhatsApp Wrapped {year}" block on the home page (pages/index.vue):
 * the home page is the site's strongest in search, and its link is how
 * /wrapped gets found in December. Turn off at the 2027-01-07 revisit.
 */
export const WRAPPED_HOME_PROMO = true;

/**
 * The slim "{messenger} Wrapped {year} is here" strip under the header on
 * every page of the main site (components/WrappedBanner.vue), so Wrapped is
 * on the first screen wherever a visitor lands, not one screen down on the
 * home page only. Not on /wrapped itself or /subscribe. Turn off with
 * WRAPPED_HOME_PROMO at the 2027-01-07 revisit.
 */
export const WRAPPED_BANNER = true;
