/**
 * What a checkout session carries in its Stripe metadata. Kept apart from the
 * callable so it can be tested without Stripe or Firebase.
 */

export interface CheckoutAnalytics {
  clientId?: string;
  sessionId?: string;
  contentGroup?: string;
  /** "phone", "tablet" or "desktop", see utils/checkoutDevice.js. */
  device?: string;
  /** The app whose built-in browser the checkout started in, if any. */
  app?: string;
  /** The canonical page the checkout started from, e.g. "/tools/whatsapp-to-pdf/". */
  sourcePage?: string;
  /** The visitor's first_landing user property: the page of their first visit. */
  firstLanding?: string;
  /** The came_via_share user properties: the share that first brought them. */
  cameViaShare?: string;
  cameViaShareId?: string;
}

// The same lists as utils/checkoutDevice.js. Anything else is dropped: anyone
// can call the endpoint, and this ends up in Stripe's reports.
const DEVICES = new Set(["phone", "tablet", "desktop"]);
const APPS = new Set([
  "instagram",
  "facebook",
  "tiktok",
  "snapchat",
  "line",
  "wechat",
  "whatsapp",
  "webview",
]);

/**
 * The purchase is reported from the webhook, which knows the money but not the
 * visitor. Pinning the browser's GA identifiers to the Stripe objects here is
 * the only moment both are in the same place, and it is what keeps the sale
 * attributed to the campaign that brought the buyer in. The device category
 * lets Stripe's own completion be split by phone and desktop. Stripe metadata
 * values have to be strings, and are capped well above what these need.
 */
export const analyticsMetadata = (analytics?: CheckoutAnalytics | null) => {
  const metadata: Record<string, string> = {};
  const {
    clientId,
    sessionId,
    contentGroup,
    device,
    app,
    sourcePage,
    firstLanding,
    cameViaShare,
    cameViaShareId,
  } = analytics || {};

  if (typeof clientId === "string" && clientId) {
    metadata.ga_client_id = clientId.slice(0, 100);
  }
  if (typeof sessionId === "string" && sessionId) {
    metadata.ga_session_id = sessionId.slice(0, 100);
  }
  // Which product sold it (wrapped/analyzer/tools), so revenue splits by it.
  if (typeof contentGroup === "string" && contentGroup) {
    metadata.ga_content_group = contentGroup.slice(0, 40);
  }
  if (typeof device === "string" && DEVICES.has(device)) {
    metadata.checkout_device = device;
  }
  if (typeof app === "string" && APPS.has(app)) {
    metadata.checkout_app = app;
  }
  // Where the checkout started and where the visitor first landed, so the
  // purchase (and every renewal) can be attributed to those pages.
  if (typeof sourcePage === "string" && sourcePage) {
    metadata.source_page = sourcePage.slice(0, 100);
  }
  if (typeof firstLanding === "string" && firstLanding) {
    metadata.first_landing = firstLanding.slice(0, 100);
  }
  if (typeof cameViaShare === "string" && cameViaShare) {
    metadata.came_via_share = cameViaShare.slice(0, 20);
  }
  if (typeof cameViaShareId === "string" && cameViaShareId) {
    metadata.came_via_share_id = cameViaShareId.slice(0, 20);
  }

  return metadata;
};
