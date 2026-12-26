/**
 * Every price the site quotes, in one place. The pricing table, the subscribe
 * page and the Wrapped upsell each used to spell their prices out by hand,
 * which is how "€4,99 first month" came to sit above a €5,00 charge and how a
 * single table came to show "7,99 Euro", "7.99 EUR" and "€10/month" at once.
 *
 * These are the amounts the Stripe prices are configured with — PRO_PRICE_ID
 * and ONE_TIME_PRICE_ID in functions/.env.*, sent from
 * nuxt.config.js. A Stripe price cannot be edited, so changing one of these
 * means a new price id in all three.
 */
export const CURRENCY = "EUR";

/** The full chat PDF, bought once. */
export const ONE_TIME_PRICE = 7.99;

/** What the one-time PDF is discounted from. */
export const ONE_TIME_LIST_PRICE = 15;

/**
 * The first month of Pro: the monthly price less the flat 5 € off coupon
 * (INTRO_COUPON_ID) Stripe applies to the first invoice. This is exactly what
 * Checkout asks for — quoting anything else is a price indication it
 * contradicts.
 */
export const INTRO_PRICE = 4.99;

/** Pro, per month after the first one. */
export const SUBSCRIPTION_PRICE = 9.99;

/**
 * Ultra, the plan above Pro, per month: ULTRA_PRICE_ID. Its first month is
 * ULTRA_INTRO_COUPON_ID off it; for a Pro subscriber moving up,
 * ULTRA_UPGRADE_COUPON_ID off it.
 */
export const ULTRA_PRICE = 29.99;
export const ULTRA_INTRO_PRICE = 9.99;
export const ULTRA_UPGRADE_PRICE = 4.99;

/**
 * Pro and Ultra paid for a year, then monthly at the prices above: PRO_YEARLY_PRICE_ID, ULTRA_YEARLY_PRICE_ID.
 * No first-month coupon applies.
 */
export const YEARLY_PRICE = 39.99;
export const ULTRA_YEARLY_PRICE = 149.99;

/**
 * What a year saves on twelve months paid monthly, whose first is the cheaper
 * intro month: the saving a new customer really has. Rounded down.
 */
export const yearlySavingPercent = (
  yearly: number,
  monthly: number,
  intro: number,
): number => Math.floor((1 - yearly / (intro + 11 * monthly)) * 100);

/** Rounded from the real prices, so the badge cannot drift from them. */
export const ONE_TIME_DISCOUNT_PERCENT = Math.round(
  (1 - ONE_TIME_PRICE / ONE_TIME_LIST_PRICE) * 100,
);

/** How much the first month of Pro saves on the monthly price. */
export const INTRO_DISCOUNT_PERCENT = Math.round(
  (1 - INTRO_PRICE / SUBSCRIPTION_PRICE) * 100,
);

/**
 * One currency format for the whole site: the locale decides whether the
 * symbol leads or trails and whether cents are separated by a comma or a dot.
 */
export const formatPrice = (amount: number, locale = "en"): string =>
  new Intl.NumberFormat(locale, {
    style: "currency",
    currency: CURRENCY,
    // Round amounts read as "€15", not "€15.00"; 9.99 keeps its cents.
    minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
  }).format(amount);

/** "€4.99 first month · then €9.99 / month", for Wrapped's texts. */
export const proPriceLine = (
  t: (_key: string, _named: Record<string, unknown>) => string,
  locale: string,
) =>
  `${formatPrice(INTRO_PRICE, locale)} ${t(
    "home.subscriptionAd.pro.introSuffix",
    {},
  )} · ${t("home.subscriptionAd.pro.followOn", {
    price: formatPrice(SUBSCRIPTION_PRICE, locale),
  })}`;
