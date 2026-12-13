/**
 * What kind of device and browser a checkout starts in, coarse enough to be
 * no more than a category: "phone", "tablet" or "desktop", and the app whose
 * built-in browser it is, if any. It rides along to Stripe so checkouts can be
 * compared by device on Stripe's side too, where no ad blocker or lost cookie
 * gets in the way.
 */

/** The in-app browsers worth telling apart, by what their user agent says. */
const IN_APP_BROWSERS = [
  ["instagram", /Instagram/],
  ["facebook", /FBAN|FBAV|FB_IAB|FBIOS|MessengerForiOS/],
  ["tiktok", /musical_ly|BytedanceWebview|TikTok|trill_/i],
  ["snapchat", /Snapchat/],
  ["line", /\bLine\/\d/],
  ["wechat", /MicroMessenger/],
  ["whatsapp", /WhatsApp\//],
];

export const CHECKOUT_DEVICES = ["phone", "tablet", "desktop"];
export const CHECKOUT_APPS = [
  ...IN_APP_BROWSERS.map(([app]) => app),
  // some other app's browser: Android marks its web views with "; wv)"
  "webview",
];

/**
 * @param {string} [userAgent]
 * @param {number} [maxTouchPoints] iPads since iPadOS 13 say they are a Mac;
 *   only their touch screen gives them away.
 * @returns {{ device: string, app?: string }}
 */
export function checkoutDevice(userAgent = "", maxTouchPoints = 0) {
  const ua = String(userAgent);
  let device = "desktop";
  if (/iPad|Tablet/.test(ua) || (/Macintosh/.test(ua) && maxTouchPoints > 1)) {
    device = "tablet";
  } else if (/Android/.test(ua)) {
    device = /Mobile/.test(ua) ? "phone" : "tablet";
  } else if (/iPhone|iPod|Mobile/.test(ua)) {
    device = "phone";
  }

  const app =
    IN_APP_BROWSERS.find(([, pattern]) => pattern.test(ua))?.[0] ||
    (/; wv\)/.test(ua) ? "webview" : undefined);

  return app ? { device, app } : { device };
}

/** The same, for the browser this runs in. */
export function currentCheckoutDevice() {
  if (typeof navigator === "undefined") return {};
  return checkoutDevice(navigator.userAgent, navigator.maxTouchPoints || 0);
}
