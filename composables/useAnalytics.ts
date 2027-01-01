import { tryUseNuxtApp } from "#imports";
/**
 * Every analytics event the site sends.
 *
 * Dispatches window.gtag('event', name, params) -> Google Analytics 4
 * (Property 262743198 / GA_MEASUREMENT_ID). GTM/Bing Ads is not used.
 *
 * Events go through the typed helpers below rather than `trackEvent` directly,
 * so the set of event names is the set of methods here. There used to be a
 * second, untyped `gtagEvent` path alongside this one, carrying Universal
 * Analytics' event_category/event_label vocabulary that GA4 has no use for —
 * ten components fired both and every action was counted twice.
 */
import { storedPreviewArm } from "~/utils/ai/previewTest";
import {
  CURRENCY,
  INTRO_PRICE,
  ONE_TIME_PRICE,
  ULTRA_INTRO_PRICE,
  ULTRA_UPGRADE_PRICE,
  ULTRA_YEARLY_PRICE,
  YEARLY_PRICE,
} from "~/utils/pricing";
import { cleanPath, contentGroupFor } from "~/utils/cleanPath";
import { hasAnalyticsConsent } from "~/utils/consent";
import { withoutPatternSource } from "~/utils/withoutPatternSource";

export { cleanPath, contentGroupFor };
import {
  cameViaShare,
  keptShare,
  sentShareId,
  shareIdOf,
} from "~/utils/shareId";
/* eslint-disable no-unused-vars -- ambient type declaration, not a real binding */
declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}
/* eslint-enable no-unused-vars */

/**
 * Where an AI analysis was asked for: the AI tool page, a question on the
 * analyzer's results, the results' AI tab, the cloud offered after the
 * on-device AI couldn't run, or a reading someone sent (pages/s.vue), or the
 * last slide of a Wrapped story.
 */
export type AiSource =
  "tool" | "results" | "results_tab" | "fallback" | "shared" | "wrapped";

export interface EventParams {
  [key: string]: string | number | boolean | null | undefined;
}

/**
 * Ensures gtag function exists on window, matching the official gtag.js bootstrap.
 * This guarantees events called before or after gtag.js loads are queued and processed.
 *
 * Only once the visitor agreed to analytics (utils/consent.js). Before that
 * nothing is queued either: gtag.js replays the whole dataLayer when it
 * loads, so an event queued before a yes would be sent after it.
 */
function ensureGtag(): boolean {
  if (typeof window === "undefined") return false;
  if (!hasAnalyticsConsent()) return false;

  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== "function") {
    // `arguments`, not a rest array: gtag.js only replays Arguments objects
    // off the dataLayer and silently skips plain arrays.
    window.gtag = function () {
      window.dataLayer?.push(arguments);
    };
  }
  return true;
}

/**
 * Sanitizes event names to adhere to GA4 rules:
 * - 1 to 40 characters
 * - Only alphanumeric and underscores
 * - Must start with a letter
 * - Lowercase snake_case
 */
export function sanitizeEventName(rawName: string): string {
  if (!rawName) return "custom_event";

  // Replace spaces, dashes, dots with underscores
  let name = rawName
    .trim()
    .replace(/[\s\-.]+/g, "_")
    // Remove any character that is not alphanumeric or underscore
    .replace(/[^a-zA-Z0-9_]/g, "")
    .toLowerCase();

  // Ensure it starts with a letter (prefix with 'ev_' if it starts with digit or underscore)
  if (!/^[a-z]/.test(name)) {
    name = `ev_${name}`;
  }

  // Cap at 40 characters
  return name.slice(0, 40);
}

/**
 * Sanitizes event parameters:
 * - Parameter names must be valid snake_case identifiers
 * - Strings trimmed and capped at 100 characters
 * - Numbers kept as numbers (not stringified)
 * - Undefined/null/NaN cleaned up
 */
export function sanitizeParams(
  rawParams?: EventParams,
): Record<string, string | number | boolean> {
  if (!rawParams) return {};

  const clean: Record<string, string | number | boolean> = {};

  for (const [key, val] of Object.entries(rawParams)) {
    if (val === undefined || val === null) continue;

    // Clean key
    const cleanKey = key
      .trim()
      .replace(/[\s\-.]+/g, "_")
      .replace(/[^a-zA-Z0-9_]/g, "")
      .toLowerCase()
      .slice(0, 40);

    if (!cleanKey) continue;

    if (typeof val === "number") {
      if (Number.isFinite(val)) {
        clean[cleanKey] = Math.round(val * 100) / 100;
      }
    } else if (typeof val === "boolean") {
      clean[cleanKey] = val;
    } else {
      const strVal = withoutPatternSource(String(val)).trim().slice(0, 100);
      clean[cleanKey] = strVal;
    }
  }

  return clean;
}

/** A GA4 ecommerce item. Ids match what the Stripe webhook reports. */
export interface AnalyticsItem {
  item_id: string;
  item_name: string;
  price: number;
  quantity: number;
}

export const ITEM_FULL_PDF: AnalyticsItem = {
  item_id: "full_chat_pdf",
  item_name: "Full Chat PDF",
  price: ONE_TIME_PRICE,
  quantity: 1,
};

// Priced at the intro month, which is what checkout charges.
export const ITEM_PRO_SUBSCRIPTION: AnalyticsItem = {
  item_id: "pro_subscription",
  item_name: "WhatsAnalyze Pro Subscription",
  price: INTRO_PRICE,
  quantity: 1,
};

// The same as Pro: priced at the first month checkout charges.
export const ITEM_ULTRA_SUBSCRIPTION: AnalyticsItem = {
  item_id: "ultra_subscription",
  item_name: "WhatsAnalyze Ultra Subscription",
  price: ULTRA_INTRO_PRICE,
  quantity: 1,
};

/** Ultra for a Pro subscriber moving up, at the upgrade price. */
export const ITEM_ULTRA_UPGRADE: AnalyticsItem = {
  ...ITEM_ULTRA_SUBSCRIPTION,
  price: ULTRA_UPGRADE_PRICE,
};

/** A plan paid once a year, as the webhook's `purchase` names it too. */
const yearlyItem = (item: AnalyticsItem, price: number): AnalyticsItem => ({
  ...item,
  item_id: `${item.item_id}_yearly`,
  item_name: `${item.item_name} (yearly)`,
  price,
});
export const ITEM_PRO_YEARLY = yearlyItem(ITEM_PRO_SUBSCRIPTION, YEARLY_PRICE);
export const ITEM_ULTRA_YEARLY = yearlyItem(
  ITEM_ULTRA_SUBSCRIPTION,
  ULTRA_YEARLY_PRICE,
);

export type ContentGroup = string;

/**
 * Re-exported for backwards compatibility and single-source canonical pathing.
 */

export const GA_MEASUREMENT_ID = "G-XYC2EWGZZ3";

/**
 * Tags every following page_view and event with the canonical page path.
 * Without send_page_view:false every call would add a page_view of its own.
 */
export function setContentGroup(path: string): void {
  if (!ensureGtag()) return;
  const clean = contentGroupFor(path);
  window.gtag?.("config", GA_MEASUREMENT_ID, {
    content_group: clean,
    clean_path: clean,
    send_page_view: false,
  });
}

const FIRST_LANDING_KEY = "wa-first-landing";

/**
 * Tags the visitor in GA4 with the page their first visit landed on, as the
 * user property `first_landing`. GA4's own landing page is per session, so a
 * visitor who reads the export guide, goes off to export the chat and comes
 * back later, or comes back from Stripe, is filed under whatever that later
 * session started on. Only a canonical path is kept, never a query.
 * Call it before the `config` that sends the first page_view.
 */
export function setFirstLanding(path: string): void {
  if (!ensureGtag()) return;
  let first = cleanPath(path);
  try {
    const kept = window.localStorage.getItem(FIRST_LANDING_KEY);
    if (kept) first = kept;
    else window.localStorage.setItem(FIRST_LANDING_KEY, first);
  } catch {
    // Storage blocked: this session's landing page is the best there is.
  }
  window.gtag?.("set", "user_properties", { first_landing: first });
}

const INTERNAL_KEY = "wa-internal";

/**
 * Tags this device's events `traffic_type: internal`, which GA4's "Internal
 * traffic" data filter drops: our own demo, interview and tester devices. `on`
 * true/false remembers the choice on the device, undefined reads it back.
 * Call it before the `config` that sends the first page_view.
 */
export function setInternalTraffic(on?: boolean): void {
  if (!ensureGtag()) return;
  try {
    if (on === undefined)
      on = window.localStorage.getItem(INTERNAL_KEY) === "1";
    else if (on) window.localStorage.setItem(INTERNAL_KEY, "1");
    else window.localStorage.removeItem(INTERNAL_KEY);
  } catch {
    // Storage blocked: only this page load is tagged.
  }
  if (on) window.gtag?.("set", { traffic_type: "internal" });
}

/**
 * Tags a visitor whose first share visit this is with the user properties
 * `came_via_share` (s_link / wrapped / chart) and `came_via_share_id`
 * (utils/shareId.js), kept on the device like first_landing, so their later
 * visits, uploads, shares and purchases can be told apart. Call it before
 * the `config` that sends the first page_view.
 */
export function setCameViaShare(location: Location): void {
  if (!ensureGtag()) return;
  const came = cameViaShare(location);
  if (!came) return;
  window.gtag?.("set", "user_properties", {
    came_via_share: came.kind,
    came_via_share_id: came.id,
  });
}

/**
 * This release, short: the commit it was built from (sentryRelease), or the
 * Nuxt build id in a local build.
 */
function releaseId(): string | undefined {
  const config = tryUseNuxtApp()?.$config;
  const sha = config?.public?.sentryRelease as string | undefined;
  return sha ? sha.slice(0, 7) : (config?.app?.buildId as string | undefined);
}

/**
 * Core event tracking function. `items` bypasses sanitizeParams, which would
 * stringify the array.
 */
export function trackEvent(
  name: string,
  params?: EventParams,
  items?: AnalyticsItem[],
): void {
  if (!ensureGtag()) return;

  const eventName = sanitizeEventName(name);
  const cleanParams: Record<string, unknown> = sanitizeParams(params);
  if (items) cleanParams.items = items;
  if (!cleanParams.clean_path && typeof window !== "undefined") {
    cleanParams.clean_path = cleanPath(window.location.pathname);
  }
  try {
    if (typeof window.gtag === "function") {
      window.gtag("event", eventName, cleanParams);
    }
  } catch (err) {
    if (process.env.NODE_ENV !== "production") {
      console.warn("[Analytics] Failed to track event:", eventName, err);
    }
  }
}

// ---------------------------------------------------------------------------
// Typed Domain-Specific Tracking Helpers
// ---------------------------------------------------------------------------

/**
 * E-Commerce & Subscriptions
 */
export const analyticsEcommerce = {
  /**
   * The price of something was put in front of the visitor: a paywall, the
   * pricing card, the subscribe page. First step of GA's Purchase journey.
   * Several items when the page offers several plans.
   */
  viewItem(
    source: string,
    item: AnalyticsItem | AnalyticsItem[],
    sourcePage?: string,
  ) {
    const items = [item].flat();
    trackEvent(
      "view_item",
      {
        origin: source,
        // Where the visitor came to the price from, e.g. the AI analyzer.
        source_page: sourcePage ? cleanPath(sourcePage) : undefined,
        currency: CURRENCY,
        value: items.reduce((sum, i) => sum + i.price, 0),
      },
      items,
    );
  },

  /** A click on a "subscribe"/"get Pro" link that leads to the pricing. */
  pricingCtaClick(source: string) {
    trackEvent("pricing_cta_click", { origin: source });
  },

  /**
   * The visitor picked a plan and is sent to Stripe. There is no cart, so
   * add_to_cart and begin_checkout are the same click; both are sent because
   * GA's Purchase and Checkout journeys each start from one of them. Amounts
   * come from utils/pricing.ts, which the Stripe prices are configured with.
   */
  beginCheckout(options: {
    checkoutType: "subscription" | "one_time";
    source: string;
    /** The page the visitor came to the price from, as for viewItem. */
    sourcePage?: string;
    /** What is bought, when it isn't Pro or the PDF (Ultra). */
    item?: AnalyticsItem;
  }) {
    const item =
      options.item ??
      (options.checkoutType === "subscription"
        ? ITEM_PRO_SUBSCRIPTION
        : ITEM_FULL_PDF);
    const sourcePage = options.sourcePage
      ? cleanPath(options.sourcePage)
      : undefined;
    const params = {
      checkout_type: options.checkoutType,
      origin: options.source,
      source_page: sourcePage,
      // The visitor's group in the AI preview test, for a checkout that
      // came from the AI analyzer (utils/ai/previewTest.js).
      arm: sourcePage?.includes("ai-chat-analyzer")
        ? (storedPreviewArm() ?? undefined)
        : undefined,
      currency: CURRENCY,
      value: item.price,
    };
    trackEvent("add_to_cart", params, [item]);
    trackEvent("begin_checkout", params, [item]);
  },

  /**
   * The PDF's buy button was tapped, with or without the box above it ticked
   * (components/CheckoutConsent.vue). Only "given" goes on to begin_checkout;
   * many "missing" means the box is overlooked. Subscriptions have no box.
   */
  checkoutConsent(options: { source: string; outcome: "given" | "missing" }) {
    trackEvent("checkout_consent", {
      checkout_type: "one_time",
      origin: options.source,
      outcome: options.outcome,
    });
  },

  /**
   * The withdrawal form (/withdrawal) past its first step: filled in, sent,
   * or not sent and why. Never what was typed.
   */
  withdrawalForm(step: "review" | "sent" | "failed", reason?: string) {
    trackEvent("withdrawal_form", { step, reason: reason?.slice(0, 60) });
  },

  /**
   * The cancel form (/cancel): sent, or not sent and why. `mode` is the kind
   * of cancellation. Never what was typed.
   */
  cancellationForm(
    step: "sent" | "failed",
    mode: "ordinary" | "good_cause",
    reason?: string,
  ) {
    trackEvent("cancellation_form", {
      step,
      mode,
      reason: reason?.slice(0, 60),
    });
  },

  // No `purchase` here on purpose. It is sent from the Stripe webhook
  // (`functions/src/analytics/measurementProtocol.ts`), which sees every
  // paid cent plus the renewals no browser is around for. GA4 does not
  // deduplicate by transaction id, so exactly one sender may exist.

  /**
   * Back from Stripe with a paid session. Deliberately not `purchase` —
   * that one is the webhook's, and GA4 does not deduplicate.
   */
  checkoutCompleted(checkoutType: "subscription" | "one_time", source: string) {
    trackEvent("checkout_completed", {
      checkout_type: checkoutType,
      origin: source,
    });
  },

  checkoutCancelled(source: string) {
    trackEvent("checkout_cancelled", { origin: source });
  },

  /**
   * After begin_checkout: Stripe's page is ready and the browser is on its
   * way there, `waitMs` after the tap. Together with checkoutFailed this
   * splits a checkout that never paid into "never reached Stripe" and "left
   * on Stripe's page".
   */
  checkoutRedirect(options: {
    checkoutType: "subscription" | "one_time";
    source: string;
    waitMs: number;
    device?: string;
    app?: string;
  }) {
    trackEvent("checkout_redirect", {
      checkout_type: options.checkoutType,
      origin: options.source,
      wait_ms: Math.round(options.waitMs),
      checkout_device: options.device,
      checkout_app: options.app,
    });
  },

  /** After begin_checkout: no Stripe page came back, so they were shown an error. */
  checkoutFailed(options: {
    checkoutType: "subscription" | "one_time";
    source: string;
    waitMs: number;
    error: string;
    device?: string;
    app?: string;
  }) {
    trackEvent("checkout_error", {
      checkout_type: options.checkoutType,
      origin: options.source,
      wait_ms: Math.round(options.waitMs),
      error_code: options.error.slice(0, 60),
      checkout_device: options.device,
      checkout_app: options.app,
    });
  },

  customerPortalOpened(subscriptionId?: string) {
    // Whether there is one, never the id itself: with the email it logs in.
    trackEvent("customer_portal_opened", {
      subscription_id: subscriptionId ? "known" : "unknown",
    });
  },

  subscriptionVerified(method: "auto_param" | "manual_code" | "email_link") {
    trackEvent("subscription_verified", { method });
  },
};

/**
 * A count as a coarse range for GA4 ("0", "1-3", "4-6", "7+"), so a
 * dimension has a handful of values. `edges` are each range's upper end.
 */
export function countBucket(n: number, edges: number[]): string {
  let low = 0;
  for (const edge of edges) {
    if (n <= edge) return low === edge ? String(edge) : `${low}-${edge}`;
    low = edge + 1;
  }
  return `${low}+`;
}

/**
 * Where an AI analysis ran; "preview" is the free, shortened cloud run,
 * "sample" the sample chat's cloud reading, made in advance, and
 * "sample_local" private mode's, made in advance too (utils/ai/sample.ts).
 */
type AiMode = "local" | "cloud" | "preview" | "sample" | "sample_local";

/** Where a PDF is made: the analysis, the WhatsApp-to-PDF tool or court. */
type PdfPlace = "analyzer" | "pdf_tool" | "court";
type PdfFileType =
  "pdf_sample" | "pdf_full" | "pdf_full_court" | "pdf_full_chat";

/**
 * Standalone Tools (/tools/* and ToolDropzone)
 */
export const analyticsTools = {
  /**
   * A design option changed in the WhatsApp-to-PDF tool: what people try,
   * and whether it is a Pro option.
   */
  pdfDesignChange(option: string, value: string | boolean, pro: boolean) {
    trackEvent("pdf_design_change", {
      option,
      value: String(value),
      pro,
    });
  },
  /**
   * A tab opened in the WhatsApp-to-PDF tool: one of the settings ("look",
   * "design", "content") or of the preview ("chat", "cover").
   */
  pdfToolTab(mode: "settings" | "preview", step: string) {
    trackEvent("pdf_tool_tab", { mode, step });
  },
  /** The design was set back to how it starts. */
  pdfDesignReset() {
    trackEvent("pdf_design_reset");
  },
  /** The "Pro design is in the full PDF" note was shown, and where. */
  pdfProNote(where: "panel" | "download") {
    trackEvent("pdf_pro_note_shown", { where });
  },
  /**
   * Voice messages written out on the device for the chat PDF (Pro): how
   * many, how long it took and where a run stopped. Never what was said.
   * The model runs on the visitor's device, so this is how we see whether it
   * works on phones: which model ("base", or "small" for "more accurate")
   * and where its encoder ran ("webgpu", or "wasm" for the CPU).
   */
  voiceTranscribe(
    outcome: "started" | "finished" | "stopped" | "failed",
    details: {
      count?: number;
      transcribed?: number;
      failed?: number;
      durationMs?: number;
      modelCached?: boolean;
      language?: string;
      phase?: string;
      reason?: string;
      model?: string;
      device?: string;
    } = {},
  ) {
    const params = {
      voice_count: details.count,
      transcribed: details.transcribed,
      failed: details.failed,
      duration_ms:
        details.durationMs === undefined
          ? undefined
          : Math.round(details.durationMs),
      model_cached: details.modelCached,
      voice_language: details.language,
      phase: details.phase,
      reason: details.reason?.slice(0, 100),
      voice_model: details.model,
      voice_device: details.device,
    };
    // One literal name per outcome, so the release gate sees all four
    // (scripts/release-check/pr-facts.mjs reads trackEvent("…") calls).
    if (outcome === "started") trackEvent("voice_transcribe_started", params);
    else if (outcome === "finished")
      trackEvent("voice_transcribe_finished", params);
    else if (outcome === "stopped")
      trackEvent("voice_transcribe_stopped", params);
    else trackEvent("voice_transcribe_failed", params);
  },
  /** The Print button printed the PDF, the free preview or the whole chat. */
  pdfPrint(full: boolean, where?: PdfPlace) {
    trackEvent("pdf_print", { full, where });
  },
  /**
   * The chat viewer: a search that has settled, and whether it found
   * anything. Never what was searched for, nor how often it was found.
   */
  viewerSearch(found: boolean) {
    trackEvent("chat_viewer_search", { outcome: found ? "found" : "nothing" });
  },
  /** A filter used: person, date, media, links, voice or documents. */
  viewerFilter(mode: string) {
    trackEvent("chat_viewer_filter", { mode });
  },
  /** A jump in the chat, and from what: next, previous, result, date, year. */
  viewerJump(from: string) {
    trackEvent("chat_viewer_jump", { from });
  },
  hubClick(toolName: string) {
    trackEvent("tool_hub_click", { tool_name: toolName });
  },

  fileUploaded(
    toolName: string,
    fileType: "txt" | "zip" | "other",
    source: "drop" | "picker" = "picker",
  ) {
    const sourcePage =
      typeof window !== "undefined"
        ? cleanPath(window.location.pathname)
        : `/tools/${toolName}/`;
    trackEvent("tool_file_uploaded", {
      tool_name: toolName,
      file_type: fileType,
      upload_source: source,
      source_page: sourcePage,
    });
    trackEvent("file_upload_started", {
      file_type: fileType,
      upload_method: source,
      tool_name: toolName,
      source_page: sourcePage,
    });
  },

  sampleLoaded(toolName: string) {
    trackEvent("tool_sample_loaded", { tool_name: toolName });
  },

  /**
   * A chat was read on a tool page: an upload or the sample (a saved chat
   * opened again sends nothing). `origin` tells them apart since
   * 2026-12-24, the values Wrapped uses: `file_parsed_success` on home never
   * counts the sample, so "own chat read" on a tool is `origin` own_upload.
   */
  analyzed(
    toolName: string,
    messageCount: number,
    durationMs?: number,
    messenger?: string,
    origin: "own_upload" | "sample" = "own_upload",
  ) {
    trackEvent("tool_analyzed", {
      tool_name: toolName,
      message_count: messageCount,
      duration_ms: durationMs ? Math.round(durationMs) : undefined,
      messenger,
      origin,
    });
  },

  /**
   * An AI analysis was started, on the device or in the cloud.
   * `background`: whether the reader said what the chat doesn't show.
   */
  aiStarted(
    mode: AiMode,
    question: string,
    source: AiSource,
    background: boolean,
  ) {
    // The preset's id or "custom", never what was typed; nor the background.
    trackEvent("ai_analysis_started", {
      ai_mode: mode,
      ai_question: question,
      origin: source,
      ai_background: background,
    });
  },

  /** The mobile-data warning before the on-device model download. */
  aiDataWarning(reason: "cellular" | "unknown") {
    trackEvent("ai_data_warning", { reason });
  },

  /**
   * The countdown before a question picked on the results goes to the cloud
   * AI, cancelled: nothing was sent. `secondsLeft` is how much of it was left.
   */
  aiCancelled(question: string, source: AiSource, secondsLeft: number) {
    trackEvent("ai_analysis_cancelled", {
      ai_question: question,
      origin: source,
      seconds_left: secondsLeft,
    });
  },

  aiFinished(mode: AiMode, durationMs: number, source: AiSource) {
    trackEvent("ai_analysis_finished", {
      ai_mode: mode,
      origin: source,
      duration_ms: Math.round(durationMs),
    });
  },

  /**
   * "Did this feel true?" under a reading: the thumb, once per reading, sent at
   * once so a thumbs down counts even without a reason. Never the reading's text.
   */
  aiReadingRated(rating: {
    rating: "up" | "down";
    preview: boolean;
    ranOn: "local" | "cloud";
    question: string;
    reopened: boolean;
  }) {
    trackEvent("ai_reading_rated", {
      rating: rating.rating,
      preview: rating.preview,
      ran_on: rating.ranOn,
      ai_question: rating.question,
      reopened: rating.reopened,
    });
  },

  /** Why a reading got a 👎, after ai_reading_rated was already sent. */
  aiReadingRatedReason(rating: {
    reason: string;
    preview: boolean;
    ranOn: "local" | "cloud";
    question: string;
    reopened: boolean;
  }) {
    trackEvent("ai_reading_rated_reason", {
      reason: rating.reason,
      preview: rating.preview,
      ran_on: rating.ranOn,
      ai_question: rating.question,
      reopened: rating.reopened,
    });
  },

  /**
   * A reading came on screen: the free preview (with how many cards it left
   * out) or the full one, and whether it is the re-run after subscribing.
   */
  aiReportViewed(
    mode: AiMode,
    afterUpgrade: boolean,
    sectionsLocked: number,
    arm?: string | null,
  ) {
    trackEvent("ai_report_viewed", {
      ai_mode: mode,
      preview: mode === "preview",
      after_upgrade: afterUpgrade,
      sections_locked: sectionsLocked,
      // The preview test's group (utils/ai/previewTest.js), on a preview.
      arm: arm ?? undefined,
    });
  },

  /**
   * The visitor's group in the AI preview test (utils/ai/previewTest.js):
   * kept as the user property `ai_preview_test`, and sent as an event when
   * it is first drawn.
   */
  aiPreviewTest(test: string, arm: string, assigned: boolean) {
    if (!ensureGtag()) return;
    window.gtag?.("set", "user_properties", { ai_preview_test: arm });
    if (assigned) trackEvent("ai_preview_test_assigned", { test, arm });
  },

  /**
   * A message a reading quotes, opened in the chat. `section`: answer,
   * dynamics, topics or highlights.
   */
  aiReadingQuoteOpen(section: string) {
    trackEvent("ai_reading_quote_open", { section });
  },

  /** "Ask the coach" in a reading's next steps: the coach opens, asked. */
  aiReadingCoachStep() {
    trackEvent("ai_reading_coach_step", {});
  },

  /** "Remind me in 4 weeks" in a reading's next steps, with the number watched. */
  aiReadingRemind(badge: string) {
    trackEvent("ai_reading_remind", { badge });
  },

  /** The end of that reading scrolled into view. */
  aiReportReadToEnd(mode: AiMode, afterUpgrade: boolean) {
    trackEvent("ai_report_read_to_end", {
      ai_mode: mode,
      preview: mode === "preview",
      after_upgrade: afterUpgrade,
    });
  },

  /**
   * An AI analysis ended in an error: a known code or the raw message.
   * `phase` is where, as for aiAbandoned: download, prepare, read, write or
   * cloud.
   */
  aiFailed(mode: AiMode, reason: string, phase?: string) {
    trackEvent("ai_analysis_failed", {
      ai_mode: mode,
      reason: reason.slice(0, 100),
      phase,
    });
  },

  /**
   * The on-device AI isn't offered on this device, and why: no_webgpu,
   * no_adapter, gpu_limits, gpu_device or storage (utils/ai/localCheck.js).
   */
  aiLocalUnavailable(reason: string) {
    trackEvent("ai_local_unavailable", { reason });
  },

  /**
   * The visitor gave up: left the page mid-run, or turned down the mobile-data
   * download. `phase` is where: data_warning, download, prepare (the model
   * read back onto the GPU after its download; counted as download before
   * December 2026), read, write or cloud. `phaseProgress` is how far into
   * that phase, 0-100, where there is a measure.
   */
  aiAbandoned(
    mode: AiMode,
    phase: string,
    durationMs = 0,
    phaseProgress?: number,
  ) {
    trackEvent("ai_analysis_abandoned", {
      ai_mode: mode,
      phase,
      duration_ms: Math.round(durationMs),
      phase_progress: phaseProgress,
    });
  },

  /**
   * A follow-up sent to the AI coach after a report. Never its text, nor the
   * reader's background: only whether there was one.
   */
  aiCoachMessage(
    mode: "local" | "cloud" | "sample" | "sample_local",
    kind: "ask" | "reply" | "play",
    background: boolean,
  ) {
    trackEvent("ai_coach_message", {
      ai_mode: mode,
      coach_kind: kind,
      ai_background: background,
    });
  },

  /**
   * "Play it through" was picked in the coach, once per reading. `outcome`:
   * what they saw, the box to write in ("open") or, without Ultra, what it is
   * and where to get it ("gate").
   */
  aiCoachPlayOpen(outcome: "open" | "gate") {
    trackEvent("ai_coach_play_open", { outcome });
  },

  /**
   * The coach showed support resources instead of an answer. `source`: the
   * keyword check on what the reader typed, or the model's handover.
   * `reason`: self_harm, danger or minor, as the model gave it (the keyword
   * check is self-harm only); "unknown" when it gave none.
   */
  aiCoachSafety(source: "keywords" | "model", reason?: string | null) {
    trackEvent("ai_coach_safety", {
      origin: source,
      reason: reason ?? "unknown",
    });
  },

  /**
   * "Ask your chat": one of the suggested questions was picked. `suggestion`
   * is its id ("into_1", "none_2", "topic"), never its text.
   */
  aiCoachSuggestionClick(mode: "local" | "cloud", suggestion: string) {
    trackEvent("ai_coach_suggestion_click", { ai_mode: mode, suggestion });
  },

  /**
   * /tools/what-to-reply without an export: the visitor started typing or
   * pasting into the paste box, once per page view. Never the text.
   */
  replyPasteStart() {
    trackEvent("reply_paste_start");
  },

  /**
   * The paste box showed something: a reply, a decline or support
   * resources. Whether there was a draft, never the text.
   */
  replyPasteShown(outcome: "answer" | "safety" | "decline", draft: boolean) {
    trackEvent("reply_paste_shown", { outcome, has_draft: draft });
  },

  /**
   * The "upload the whole chat instead?" question before a pasted reply,
   * and where it led: `shown`; `no` or `closed` (the reply is made);
   * `yes` (the upload flow opens); `upload_closed` (flow closed with no
   * chat, so the reply is made); `chat_read` (a chat was read, on to the
   * coach); `left` (the page was left with the question or flow open).
   */
  replyPasteUpsell(
    action:
      | "shown"
      | "no"
      | "closed"
      | "yes"
      | "upload_closed"
      | "chat_read"
      | "left"
      // The upload offered again under a reply
      | "again",
    draft: boolean,
  ) {
    trackEvent("reply_paste_upsell", { action, has_draft: draft });
  },

  /** Who the message is from, picked under a reply. Never the text. */
  replyFor(replyFor: string, mode: "paste" | "chat") {
    trackEvent("reply_for", { for: replyFor, mode });
  },

  /** The suggested reply was copied. Whether there was a draft, never the text. */
  replyPasteCopy(draft: boolean) {
    trackEvent("reply_paste_copy", { has_draft: draft });
  },

  /** The reply was selected and copied by hand, not with the button. */
  replyPasteCopyManual(draft: boolean) {
    trackEvent("reply_paste_copy_manual", { has_draft: draft });
  },

  /** The Copy button was refused the clipboard; once per tap. */
  replyPasteCopyFailed(draft: boolean) {
    trackEvent("reply_paste_copy_failed", { has_draft: draft });
  },

  /**
   * What should I reply? with the whole chat: the coach showed an answer,
   * a decline or support resources. Like reply_paste_shown, never the text.
   */
  replyChatShown(outcome: "answer" | "safety" | "decline") {
    trackEvent("reply_chat_shown", { outcome });
  },

  /** What should I reply? with the whole chat: the reply was copied. */
  replyChatCopy() {
    trackEvent("reply_chat_copy");
  },

  /** Like reply_paste_copy_manual, with the whole chat. */
  replyChatCopyManual() {
    trackEvent("reply_chat_copy_manual");
  },

  /** Like reply_paste_copy_failed, with the whole chat. */
  replyChatCopyFailed() {
    trackEvent("reply_chat_copy_failed");
  },

  /** A cited message was opened in the chat view. */
  aiCoachCitationOpen(mode: "local" | "cloud") {
    trackEvent("ai_coach_citation_open", { ai_mode: mode });
  },

  /**
   * An answer came back (or a handover, or a decline). Counts in buckets,
   * never the text: how much of the chat was read for it, how many messages
   * it cites, and how many cited IDs were dropped as never sent. `scope`:
   * global, specific, whole (the chat fit the budget) or local.
   */
  aiCoachAnswer(answer: {
    mode: "local" | "cloud";
    outcome: "answer" | "safety" | "decline";
    scope: string;
    read: number;
    cited: number;
    dropped: number;
  }) {
    trackEvent("ai_coach_answer", {
      ai_mode: answer.mode,
      outcome: answer.outcome,
      question_scope: answer.scope,
      messages_read: countBucket(answer.read, [0, 100, 500, 2000, 5000]),
      messages_cited: countBucket(answer.cited, [0, 1, 3, 6]),
      citations_dropped: countBucket(answer.dropped, [0, 1, 3]),
    });
  },

  /*
   * A reading sent to the other person in the chat (utils/ai/sendReading.js):
   * previewed, sent through WhatsApp, opened by them, and their own reading
   * after it. `question` is the preset's id or "none", the only things that
   * can be sent. Never names, the reading or the link.
   */
  aiSharePreviewed(question: string) {
    trackEvent("ai_share_previewed", { ai_question: question });
  },

  aiShareSent(question: string, link?: string | null) {
    trackEvent("ai_share_sent", {
      ai_question: question,
      method: "whatsapp",
      share_id: sentShareId(link),
    });
  },

  /** A Pro share picture was made of a reading. */
  aiImageCreated(people: number, trigger: "auto" | "button" | "again") {
    trackEvent("ai_image_created", { people, trigger });
  },

  aiImageShared(method: "native" | "clipboard") {
    trackEvent("ai_image_shared", { method });
  },

  aiShareOpened(question: string, fragment: string) {
    trackEvent("ai_share_opened", {
      ai_question: question,
      share_id: shareIdOf(fragment),
    });
  },

  /** Whoever opened a sent reading finished one of their own chat. */
  aiShareConverted(mode: AiMode, question: string) {
    trackEvent("ai_share_converted", { ai_mode: mode, ai_question: question });
  },

  /** `reason`: what was picked instead of a chat (utils/wrongFile.js). */
  error(toolName: string, errorCode: string, reason?: string) {
    trackEvent("tool_error", {
      tool_name: toolName,
      error_code: errorCode,
      reason,
    });
  },

  /**
   * A page's video came half into view, was started, or watched to its end:
   * once each per visit. `arm`: the visitor's group, where a test shows the
   * video to some only (utils/ai/filmTest.js).
   */
  video(toolName: string, step: "view" | "play" | "end", arm?: string | null) {
    trackEvent("tool_video", {
      tool_name: toolName,
      step,
      arm: arm ?? undefined,
    });
  },

  /**
   * The visitor's group in the film test (utils/ai/filmTest.js), on each
   * visit to the English AI page: kept as the user property `ai_film_test`.
   * `reached`: the place right below the upload box came on screen, with the
   * film there or not. Until then both groups saw the same page.
   */
  aiFilmTest(test: string, arm: string, step: "visit" | "reached") {
    if (!ensureGtag()) return;
    window.gtag?.("set", "user_properties", { ai_film_test: arm });
    trackEvent("ai_film_test", { test, arm, step });
  },

  ctaClick(
    toolName: string,
    ctaType:
      | "full_analyzer"
      | "export_guide"
      | "subscribe"
      | "ai"
      | "scroll_to_dropzone"
      | "upload"
      | "private_mode"
      // On-device failed on a phone: the page's link, for a computer
      | "computer_link"
      | "hero_dropzone"
      | "sample"
      // The sample's reading in the other mode, from the one on screen
      | "compare_local"
      | "compare_cloud"
      | "pdf_tool"
      | "wrapped"
      // The home page's feature row: to its charts section
      | "charts"
      // The home page's feature row in late December: New Year's resolutions
      | "new_year"
      // What should I reply?: its whole-chat mode, and the chat open from
      // earlier offered in paste mode
      | "whole_chat"
      | "saved_chat"
      // The analyzer's results (`results`) and the sample's on the home page
      // (`ai_examples`): their two tabs
      | "tab_ai"
      | "tab_statistics"
      // The landing pages' AI examples (`ai_examples`, `from`: the question):
      // another question (`ask_…`: a follow-up), the whole reading, their own
      // chat for it; "statistics": the same for the sample's charts
      | "example"
      | "example_open"
      | "own_chat"
      | "other",
    /** The AI preview test's group, for a subscribe from a preview. */
    arm?: string | null,
    /**
     * What it was clicked from, e.g. "newyear": the Pro-only question's gate;
     * "coach_play": the coach's play-through, for Ultra only.
     */
    from?: string,
  ) {
    trackEvent("tool_cta_click", {
      tool_name: toolName,
      cta_type: ctaType,
      arm: arm ?? undefined,
      from,
    });
  },
};

/**
 * Core Chat Analyzer (Main flow)
 */
export const analyticsChat = {
  /**
   * The answer to "Which one is you?" after an upload or a saved chat was
   * picked: a name or a skip, how many people there were to pick from, and
   * which upload box asked ("home", "wrapped", "tool_ai", ...).
   */
  meAnswered(picked: boolean, peopleCount: number, surface: string) {
    trackEvent("me_answered", {
      picked,
      people_count: peopleCount,
      surface,
    });
  },

  uploadStarted(
    fileType: "txt" | "zip" | "other",
    uploadMethod: "drop" | "picker" | "shared" = "picker",
    sourcePage?: string,
  ) {
    trackEvent("file_upload_started", {
      file_type: fileType,
      upload_method: uploadMethod,
      source_page:
        sourcePage ||
        (typeof window !== "undefined"
          ? cleanPath(window.location.pathname)
          : undefined),
    });
  },

  /**
   * `messenger`: the app the export came from (whatsapp, signal, telegram,
   * facebook-messenger, instagram, line, kakaotalk), from utils/messengers chatMessenger.
   */
  parsedSuccess(
    messageCount: number,
    participantCount?: number,
    durationMs?: number,
    messenger?: string,
  ) {
    trackEvent("file_parsed_success", {
      message_count: messageCount,
      participant_count: participantCount,
      duration_ms: durationMs ? Math.round(durationMs) : undefined,
      messenger,
    });
  },

  /**
   * `fileType`: the picked file without its name, as
   * "<ending>|<type>|<zip, text, binary or empty>" (utils/fileKind).
   */
  /**
   * An upload that didn't open. `from`: how it came (picker, drop, share);
   * `reason`: for a text file with no messages, its first line's shape
   * (utils/fileKind.js firstLineShape), or why a share brought no file.
   * `build`: the release that sent it, to tell an old open tab from the
   * current code.
   */
  parsedError(
    errorCode: string,
    fileType?: string,
    { from, reason }: { from?: string; reason?: string } = {},
  ) {
    trackEvent("file_parsed_error", {
      error_code: sanitizeEventName(errorCode),
      file_type: fileType,
      from,
      reason,
      build: releaseId(),
    });
  },

  chatAnalyzed(participantCount: number, isGroup: boolean, messenger?: string) {
    trackEvent("chat_analyzed", {
      chat_type: isGroup ? "group" : "pair",
      participant_count: participantCount,
      messenger,
    });
  },

  /** A messenger picked in the "works with" row of an analyzer page. */
  messengerSelected(messenger: string) {
    trackEvent("select_messenger", {
      messenger,
      source_page:
        typeof window !== "undefined"
          ? cleanPath(window.location.pathname)
          : undefined,
    });
  },

  /** "+N" in the "works with" row, opening the apps it didn't show. */
  messengersExpanded(hiddenCount: number) {
    trackEvent("expand_messengers", {
      hidden_count: hiddenCount,
      source_page:
        typeof window !== "undefined"
          ? cleanPath(window.location.pathname)
          : undefined,
    });
  },

  participantChanged() {
    trackEvent("select_participant", { action: "change_ego" });
  },

  /** `link`: the share link that went out, for its share_id. */
  share(
    method: "native_share" | "clipboard" | "image_download",
    contentType: string,
    link?: string | null,
  ) {
    trackEvent("share", {
      method,
      content_type: contentType,
      share_id: sentShareId(link),
    });
  },

  /** Someone opened a highlights share link instead of analyzing a chat. */
  sharedHighlightsOpened(fragment: string) {
    trackEvent("shared_highlights_view", { share_id: shareIdOf(fragment) });
  },

  download(
    fileType:
      | "pdf_sample"
      | "pdf_full"
      | "pdf_full_court"
      | "pdf_full_chat"
      | "chart_image",
    chartName?: string,
    where?: PdfPlace,
  ) {
    trackEvent("file_download", {
      file_type: fileType,
      chart_name: chartName,
      where,
    });
  },

  /**
   * The PDF dialog said the PDF can't print this chat's letters yet, and
   * offered no PDF for it (utils/pdf/scriptGap.js). `where`: the analyzer,
   * the WhatsApp-to-PDF tool or the court transcript. `scripts`: the
   * languages or scripts the font lacks, "ja,ko" or "Deva", most used first.
   */
  pdfScriptUnsupported(where: PdfPlace, scripts: string[], messenger?: string) {
    trackEvent("pdf_script_unsupported", {
      where,
      pdf_scripts: scripts.join(",") || "unknown",
      messenger,
    });
  },

  /**
   * The PDF was built and handed to the browser to save. On iPhone it still
   * takes a second tap: see pdfHandedOver.
   */
  pdfGenerated(
    fileType: PdfFileType,
    /** The chat tool's design, which shows what ends up in real PDFs. */
    design?: {
      style: string;
      font: string;
      paper: string;
      pro: boolean;
      /** "none", "photo" or the pattern's name. */
      background: string;
      book: boolean;
      customCover: boolean;
      avatars: boolean;
      analysis: boolean;
    },
    build: {
      where?: PdfPlace;
      durationMs?: number;
      /** Court: "whole_en", "excerpt_de": how much, in which language. */
      mode?: string;
    } = {},
  ) {
    trackEvent("pdf_generated", {
      file_type: fileType,
      where: build.where,
      duration_ms:
        build.durationMs === undefined
          ? undefined
          : Math.round(build.durationMs),
      ...(build.mode ? { mode: build.mode } : {}),
      ...(design
        ? {
            pdf_style: design.style,
            pdf_font: design.font,
            pdf_paper: design.paper,
            pdf_pro_design: design.pro,
            pdf_background: design.background,
            pdf_book: design.book,
            pdf_custom_cover: design.customCover,
            pdf_avatars: design.avatars,
            pdf_analysis: design.analysis,
          }
        : {}),
    });
  },

  /** iPhone and iPad: the finished PDF was tapped a second time, to save it. */
  pdfHandedOver(fileType: PdfFileType, where: PdfPlace) {
    trackEvent("pdf_handed_over", { file_type: fileType, where });
  },

  /**
   * The PDF could not be made. `step` is where: preparing, charts or pages.
   * Only the error's type is sent; its message stays in Sentry.
   */
  pdfFailed(details: {
    where: PdfPlace;
    job: string | null;
    step: string | null;
    reason: string;
  }) {
    trackEvent("pdf_failed", {
      where: details.where,
      mode: details.job,
      step: details.step,
      reason: details.reason,
    });
  },
};

/**
 * Wrapped Story Flow
 */
export const analyticsWrapped = {
  slideView(slideName: string, slideIndex: number) {
    trackEvent("story_slide_view", {
      slide_name: slideName,
      slide_index: slideIndex,
    });
  },

  paywallViewed(source: "upload_gate" | "card_click" | "other") {
    trackEvent("paywall_viewed", { origin: source });
  },

  reminderRequested() {
    trackEvent("free_reminder_requested");
  },

  /**
   * `arm`: the sharer's group in the picture test (utils/wrapped/pictureTest.js),
   * on their own story.
   */
  storyShared(
    // after_card: the story's link sent after the card, which an iPhone
    // shares alone (Finale.vue's "Now send the link")
    method: "native" | "copy" | "whatsapp" | "after_card",
    arm?: string | null,
    link?: string | null,
  ) {
    trackEvent("story_shared", {
      method,
      picture_arm: arm,
      share_id: sentShareId(link),
    });
  },

  /**
   * A share image left the story: which card, and through what. `picture`:
   * it was the illustrated picture rather than the plain card, so link
   * visits per share (utm_content picture/plain) can be told apart. `link`:
   * the story's own link went with it (the finale's box, on by default).
   * `arm`: the sharer's group in the picture test, on their own story.
   * `origin`: whose story the card is of. `url`: the story link sent with it.
   */
  cardShared(
    card: "summary" | "age" | "roles" | "sync",
    method: "native" | "download",
    picture = false,
    link = false,
    arm?: string | null,
    origin: "own_upload" | "shared_link" | "sample" = "own_upload",
    url?: string | null,
  ) {
    trackEvent("wrapped_card_shared", {
      card,
      method,
      picture,
      link,
      picture_arm: arm,
      origin,
      share_id: sentShareId(url),
    });
  },

  /**
   * The reader's group in the picture test (utils/wrapped/pictureTest.js),
   * on each of their own stories: kept as the user property
   * `wrapped_picture_test`, and sent as an event when it is first drawn.
   */
  pictureTest(test: string, arm: string, assigned: boolean) {
    if (!ensureGtag()) return;
    window.gtag?.("set", "user_properties", { wrapped_picture_test: arm });
    if (assigned) trackEvent("wrapped_test_assigned", { test, arm });
  },

  /**
   * "Make yours" at the end of someone else's story or the sample, and
   * "Analyze another chat" after the visitor's own (`own`).
   * `shareRef`: the tag of the shared link the visit came in on.
   */
  makeYours(from: "shared" | "sample" | "own", shareRef?: string | null) {
    trackEvent("wrapped_make_yours", { from, share_ref: shareRef });
  },

  /**
   * A chat uploaded on Wrapped became a story: a new Wrapped. Never the
   * sample, a saved chat opened again or a reload. `shareRef`: the tag of
   * the shared link this visit came in on, so the story counts for that
   * share.
   */
  uploaded(shareRef?: string | null) {
    trackEvent("wrapped_uploaded", { share_ref: shareRef });
  },

  /**
   * The reader's answer to the AI question before their story, and which
   * version of it they saw (utils/wrapped/picture.ts).
   */
  aiConsent(granted: boolean, version: string) {
    trackEvent("ai_consent", {
      granted,
      surface: "wrapped",
      consent_version: version,
    });
  },

  /**
   * The story's illustrated picture: drawn or not, how long it took, and
   * whether it was drawn from the chat's messages or its roles alone.
   */
  picture(
    // kept: shown again from this device, not drawn (no cost)
    outcome: "ready" | "failed" | "kept",
    durationMs: number,
    from: "chat" | "roles",
    reason?: string,
  ) {
    trackEvent("wrapped_picture", {
      outcome,
      duration_ms: Math.round(durationMs),
      from,
      reason,
    });
  },

  /**
   * The AI slides (utils/wrapped/aiSlides.ts): the way to Pro for them was
   * on screen, a subscriber started them or took it back during the
   * countdown, and how that ended.
   */
  aiSlides(
    step: "offered" | "cancelled" | "started" | "ready" | "failed",
    reason?: string,
    durationMs?: number,
  ) {
    trackEvent("wrapped_ai_slides", {
      step,
      reason,
      duration_ms:
        durationMs === undefined ? undefined : Math.round(durationMs),
    });
  },

  /** A guess before a reveal. Which question and whether it was right. */
  guessAnswered(
    question: "talker" | "emoji" | "replier" | "funny",
    correct: boolean,
  ) {
    trackEvent("wrapped_guess", { question, correct });
  },

  /**
   * The made-up chat's story, opened from the landing page: with the button
   * in the upload box, or by tapping the story cards next to it.
   */
  sampleOpened(from: "button" | "cards") {
    trackEvent("wrapped_sample_opened", { from });
  },

  /**
   * A story opened. `origin`: whose story it is (utils/wrapped/storyOrigin.js):
   * `sample` for the made-up chat's since 2026-12-24, which counted as
   * `own_upload` before. `empty` for the page without a story ("No Wrapped
   * yet") since 2026-12-27, which counted as `own_upload` before; the sample
   * opened from there then sends its own view as `sample`. `arm`: the reader's group in the picture test, on
   * their own story. `shareRef`: on a shared story, the tag of the link it
   * came from. An own story's view never carries it: the sample or a saved
   * chat opened again would count as new Wrappeds (`uploaded` counts those).
   */
  resultsViewed(
    origin: "own_upload" | "shared_link" | "sample" | "empty",
    arm?: string | null,
    shareRef?: string | null,
  ) {
    trackEvent("wrapped_results_viewed", {
      origin,
      picture_arm: arm,
      share_ref: origin === "shared_link" ? shareRef : undefined,
    });
  },
};

/** Why a chat was not saved on the device. */
export type LibraryNotKeptReason =
  "opt_out" | "unavailable" | "quota" | "error";

/**
 * Saved chats (docs/saved-chats.md). Kinds and counts only: never a chat's
 * name, its people or a word of what it says. `source` is where it happened:
 * an upload surface ("home", "tool_ai", "wrapped", …) or where a saved chat
 * was opened from ("home_list", "picker", a landing page's name).
 */
export const analyticsLibrary = {
  /** A chat was saved on this device, as every upload is by default. */
  saved(
    source: string,
    chat: { isGroup: boolean; isNew: boolean; savedChats: number },
  ) {
    trackEvent("library_saved", {
      origin: source,
      chat_type: chat.isGroup ? "group" : "pair",
      // false when the upload was a chat already saved
      is_new: chat.isNew,
      saved_chats: chat.savedChats,
    });
  },

  /**
   * Not saved: "Don't keep" (opt_out), or the browser refused (a private
   * window or blocked storage: unavailable; a full disk: quota).
   */
  notKept(reason: LibraryNotKeptReason, source: string) {
    trackEvent("library_not_kept", { reason, origin: source });
  },

  /** A saved chat was opened, and how many days since it last was. */
  opened(source: string, daysSinceOpened: number) {
    trackEvent("library_opened", {
      origin: source,
      days_since_opened: daysSinceOpened,
    });
  },

  /**
   * A newer export of a saved chat was offered as an update: added to the
   * chat (with how many messages), or kept as a separate chat.
   */
  updated(source: string, outcome: "updated" | "separate", added: number) {
    trackEvent("library_updated", {
      origin: source,
      outcome,
      messages_added: added,
    });
  },

  /** One chat or everything forgotten by hand, or old chats after 90 days. */
  forgotten(scope: "chat" | "all" | "expired", count: number) {
    trackEvent("library_forgotten", { scope, chat_count: count });
  },

  /** A backup file was downloaded, or one was restored. */
  backup(action: "download" | "restore", count: number) {
    trackEvent("library_backup", { action, chat_count: count });
  },

  /** The hub (pages/chats.vue) came on screen, with how many chats are saved. */
  hubOpened(savedChats: number) {
    trackEvent("hub_opened", { saved_chats: savedChats });
  },

  /** One chat's page in the hub came on screen. */
  hubChatOpened(isGroup: boolean) {
    trackEvent("hub_chat_opened", { chat_type: isGroup ? "group" : "pair" });
  },

  /**
   * Something was opened from the hub: `mode` is what (a reading, a coach
   * conversation, a tool, a typed question; never its text), `origin` is
   * where in the hub it was tapped.
   */
  hubItemOpened(
    mode: string,
    origin: "left_off" | "timeline" | "tile" | "ask",
  ) {
    trackEvent("hub_item_opened", { mode, origin });
  },
};

/**
 * Site-wide interactions that belong to no single product.
 */
export const analyticsSite = {
  /** A CTA that scrolls the visitor to an upload box rather than navigating. */
  jumpToUpload(source: string) {
    trackEvent("jump_to_upload", { origin: source });
  },

  /**
   * The export help opened from the upload box: opened (from the link, or
   * after a file that wasn't a chat), "Can't find the file?" expanded, or
   * its Select Chat File tapped.
   */
  exportHelp(
    action: "open" | "cant_find" | "pick",
    messenger: string,
    source: string,
    // make_yours: opened over a shared Wrapped by "Make your own Wrapped"
    trigger?: "link" | "error" | "make_yours",
  ) {
    trackEvent("export_help", { action, messenger, origin: source, trigger });
  },

  /**
   * The upload flow behind "Try now": opened, an app picked (and whether it
   * was the one preselected), the export steps left for the upload step, a
   * file handed over, or closed before that (with the step it was on).
   */
  uploadFlow(
    action:
      | "open"
      | "app"
      | "skip"
      | "steps_done"
      | "sample"
      | "file"
      | "close"
      | "picker"
      | "chosen",
    messenger: string,
    surface: string,
    detail?: {
      preselected?: boolean;
      step?: number;
      from_step?: number;
      /** Where the sample was opened: the box, the export steps or the upload step. */
      from?: "box" | "steps" | "upload";
      /** How the file came: the flow, the box's direct button, its icon or title, its empty space, "Pick another file" after a wrong one, or a drop on it. */
      entry?: "flow" | "direct" | "box_icon" | "box_space" | "retry" | "drop";
      /** For "chosen": a file picker or a drop. */
      method?: "picker" | "drop";
      /** For "open": opened over a shared Wrapped by "Make your own Wrapped". */
      trigger?: "make_yours";
    },
  ) {
    trackEvent("upload_flow", { action, messenger, surface, ...detail });
  },

  pwaInstall(outcome: "accepted" | "dismissed") {
    trackEvent("pwa_install", { outcome });
  },

  languageChanged(from: string, to: string) {
    trackEvent("language_changed", { from, to });
  },

  /** The PayPal donate button on the results page. */
  donateClicked(source: string) {
    trackEvent("donate_clicked", { origin: source });
  },
};

/**
 * The GA identifiers of this browser, read straight off the cookies gtag
 * writes. Purchases are reported from the Stripe webhook, which sees the money
 * but not the visitor — these are what let it file the sale under the campaign
 * that brought the buyer in, instead of as a new direct user.
 *
 * Nothing at all without the visitor's consent to analytics, even if old
 * cookies are still there: the webhook reports a sale to GA4 only with a
 * client id (functions/src/analytics/measurementProtocol.ts), so no id here
 * means the sale stays in Stripe and never reaches Google. Empty ids with
 * consent mean GA never loaded (an ad blocker); that sale isn't reported
 * either.
 */
export function getAnalyticsIds(): {
  clientId?: string;
  sessionId?: string;
  contentGroup?: ContentGroup;
  firstLanding?: string;
  cameViaShare?: string;
  cameViaShareId?: string;
} {
  if (!hasAnalyticsConsent()) return {};

  const cookies = new Map<string, string>();
  if (typeof document !== "undefined") {
    for (const entry of document.cookie.split(";")) {
      const separator = entry.indexOf("=");
      if (separator === -1) continue;
      cookies.set(entry.slice(0, separator).trim(), entry.slice(separator + 1));
    }
  }

  // "GA1.1.1234567890.1700000000" — the client id is the last two parts.
  const ga = cookies.get("_ga");
  const clientId = ga ? ga.split(".").slice(-2).join(".") : undefined;

  // "GS2.1.s1700000000$o3$g1$..." on the per-property cookie. There is only
  // one GA4 container on this site, so the suffix does not have to be known.
  const session = [...cookies.entries()].find(([key]) =>
    key.startsWith("_ga_"),
  )?.[1];
  const sessionId = session
    ? session.split(".")[2]?.replace(/^s/, "").split("$")[0]
    : undefined;

  // The first_landing user property (setFirstLanding), so the purchase can
  // say it too.
  let firstLanding: string | null = null;
  try {
    firstLanding = window.localStorage.getItem(FIRST_LANDING_KEY);
  } catch {
    // Storage blocked: no first landing was kept either.
  }

  const came = typeof window !== "undefined" ? keptShare() : null;

  // Only what was actually found: the callable SDK turns an undefined property
  // into a null on the wire, and a null id has no business reaching Stripe.
  return {
    ...(clientId ? { clientId } : {}),
    ...(sessionId ? { sessionId } : {}),
    ...(typeof window !== "undefined"
      ? { contentGroup: contentGroupFor(window.location.pathname) }
      : {}),
    ...(firstLanding ? { firstLanding } : {}),
    ...(came?.kind ? { cameViaShare: came.kind } : {}),
    ...(came?.id ? { cameViaShareId: came.id } : {}),
  };
}

/**
 * Nuxt Composable
 */
export function useAnalytics() {
  return {
    trackEvent,
    ecommerce: analyticsEcommerce,
    tools: analyticsTools,
    chat: analyticsChat,
    wrapped: analyticsWrapped,
    library: analyticsLibrary,
    site: analyticsSite,
  };
}
