import {
  analyticsEcommerce,
  cleanPath,
  getAnalyticsIds,
  type AnalyticsItem,
} from "~/composables/useAnalytics";
import type { CheckoutConsent } from "~/functions/src/legal/checkoutConsent";
import { currentCheckoutDevice } from "~/utils/checkoutDevice";

/**
 * How long a tap on a checkout button may wait for Stripe's page. The SDK's
 * own default is 70 s, which on a phone with a weak signal is a spinner
 * nobody waits out; an error after this lets them try again.
 */
export const CHECKOUT_TIMEOUT_MS = 25_000;

const createCheckoutSession = (data: unknown) =>
  useNuxtApp().$firebase.callFunction("createCheckoutSession", data, {
    timeout: CHECKOUT_TIMEOUT_MS,
  });

let warmed = false;

/**
 * Wake the checkout function up while the visitor is still reading the
 * price, so the tap on Buy doesn't wait for a cold start. Once a page load,
 * creates nothing, and a failure only means the tap waits as before.
 */
export const warmCheckout = () => {
  if (warmed || typeof window === "undefined") return;
  warmed = true;
  createCheckoutSession({ warmup: true }).catch(() => {});
};

export const getSubscriptionParams = () => {
  if (typeof window === "undefined") return { id: null, email: null };
  // query
  const queryParams = new URLSearchParams(window.location.search);
  const id =
    queryParams.get("token") ||
    queryParams.get("subscription_id") ||
    queryParams.get("session_id");

  if (id) return { id, email: queryParams.get("email") };
  try {
    const data = localStorage.getItem("subscription");
    if (!data) return { id: null, email: null };
    const subscription = JSON.parse(data);
    return { email: subscription.email, id: subscription.subscriptionId };
  } catch {
    return { id: null, email: null };
  }
};

/**
 * Requests a Stripe Checkout URL for subscription or one-time payment.
 */
export const fetchSubscriptionCheckoutUrl = async (options?: {
  priceId?: string;
  mode?: "subscription" | "payment";
  successUrl?: string;
  cancelUrl?: string;
  /** The page the checkout started from, as begin_checkout's source_page. */
  sourcePage?: string;
  /** Ultra instead of Pro; with a Pro login, at the upgrade price. */
  plan?: "pro" | "ultra";
  /** Paid once a year instead of every month. */
  yearly?: boolean;
  email?: string;
  subscriptionId?: string;
  /** What was ticked before paying; the confirmation mail repeats it. */
  consent?: CheckoutConsent;
}): Promise<string | undefined> => {
  const config = useRuntimeConfig();
  const isOneTime = options?.mode === "payment";
  const ultra = options?.plan === "ultra";
  const subscriptionPriceId = options?.yearly
    ? ultra
      ? config.public.stripeUltraYearlyPriceId
      : config.public.stripeYearlyPriceId
    : ultra
      ? config.public.stripeUltraPriceId
      : config.public.stripePriceId;
  const defaultPriceId = isOneTime
    ? config.public.stripeOneTimePriceId
    : subscriptionPriceId;

  const response = await createCheckoutSession({
    priceId: options?.priceId || defaultPriceId,
    mode: options?.mode || "subscription",
    plan: options?.plan,
    yearly: options?.yearly,
    email: options?.email,
    subscriptionId: options?.subscriptionId,
    successUrl: options?.successUrl,
    cancelUrl: options?.cancelUrl,
    consent: options?.consent,
    // Sent along so the webhook can attribute the sale it reports. This is the
    // last moment the browser and the payment are in the same place.
    // The device category goes along too, so Stripe's own numbers can be
    // split by phone and desktop.
    // The source page goes along so the purchase can be attributed to it.
    analytics: {
      ...getAnalyticsIds(),
      ...currentCheckoutDevice(),
      ...(options?.sourcePage ? { sourcePage: options.sourcePage } : {}),
    },
  });
  const { url } = response.data as { url?: string };

  return url;
};

/**
 * Subscription checkout started from inside Wrapped. Without these URLs the
 * backend falls back to `/subscribe`, and someone who paid from Wrapped is
 * dropped on the generic subscribe page instead of the Wrapped success page
 * that exists for exactly this.
 */
export const fetchWrappedCheckoutUrl = async (
  sourcePage?: string,
  consent?: CheckoutConsent,
): Promise<string | undefined> => {
  const localePath = useLocalePath();
  const { origin } = window.location;

  return fetchSubscriptionCheckoutUrl({
    successUrl: `${origin}${localePath(
      "/wrapped/subscription/success",
    )}?session_id={CHECKOUT_SESSION_ID}`,
    cancelUrl: `${origin}${localePath("/wrapped/subscription/canceled")}`,
    sourcePage,
    consent,
  });
};

/**
 * One-time checkout helper.
 */
export const fetchOneTimeCheckoutUrl = async (options?: {
  successUrl?: string;
  cancelUrl?: string;
  sourcePage?: string;
  consent?: CheckoutConsent;
}): Promise<string | undefined> => {
  return fetchSubscriptionCheckoutUrl({
    mode: "payment",
    successUrl: options?.successUrl,
    cancelUrl: options?.cancelUrl,
    sourcePage: options?.sourcePage,
    consent: options?.consent,
  });
};

/**
 * Every checkout button's way to Stripe: counts the checkout, asks for the
 * Stripe page and goes there in this tab, recording how long that took or
 * why it failed. Throws when no page came back, for the caller to say so.
 * `sourcePage` defaults to the current page; `fetchUrl` gets it as a
 * canonical path, and the consent, to hand on to the checkout session.
 * `consent` is what CheckoutConsent's `read()` gave: no checkout without it.
 */
export const goToCheckout = async ({
  checkoutType,
  source,
  sourcePage,
  consent,
  fetchUrl,
  item,
}: {
  checkoutType: "subscription" | "one_time";
  source: string;
  sourcePage?: string;
  consent: CheckoutConsent;
  fetchUrl: (
    _sourcePage: string,
    _consent: CheckoutConsent,
  ) => Promise<string | undefined>;
  /** What begin_checkout reports, when it isn't Pro or the PDF. */
  item?: AnalyticsItem;
}): Promise<void> => {
  const page = cleanPath(sourcePage || window.location.pathname);
  analyticsEcommerce.beginCheckout({
    checkoutType,
    source,
    sourcePage: page,
    item,
  });
  const device = currentCheckoutDevice();
  const started = performance.now();
  try {
    const url = await fetchUrl(page, consent);
    if (!url) throw new Error("no-url");
    analyticsEcommerce.checkoutRedirect({
      checkoutType,
      source,
      waitMs: performance.now() - started,
      ...device,
    });
    window.location.assign(url);
  } catch (err: any) {
    analyticsEcommerce.checkoutFailed({
      checkoutType,
      source,
      waitMs: performance.now() - started,
      // "functions/deadline-exceeded", "functions/internal", "no-url"
      error: String(err?.code || err?.message || "unknown"),
      ...device,
    });
    throw err;
  }
};

/**
 * A page left for Stripe and brought back with the back button or gesture
 * comes out of the browser's back/forward cache as it was left: with its
 * checkout button still spinning. Phone browsers do this most. Calls
 * `reset` then, and returns what removes the listener.
 */
export const onBackFromCheckout = (reset: () => void): (() => void) => {
  if (typeof window === "undefined") return () => {};
  const listener = (event: PageTransitionEvent) => {
    if (event.persisted) reset();
  };
  window.addEventListener("pageshow", listener);
  return () => window.removeEventListener("pageshow", listener);
};
