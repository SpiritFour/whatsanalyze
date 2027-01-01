/**
 * The one list of pages the site ships, shared by the Nitro prerenderer and by
 * the sitemap route so the two can never disagree about what exists.
 */
export const siteBaseUrl = (
  process.env.BASE_URL || "https://whatsanalyze.com"
).replace("http:", "https:");

export const defaultLocale = "en";

export const localeCodes = [
  "en",
  "de",
  "es",
  "fr",
  "pt",
  "it",
  "ja",
  "ko",
  "zh-hant",
  "hi",
  "he",
];

/** Every page, as a path relative to the locale root. "" is the home page. */
export const localizedPages = [
  "",
  "about",
  "cancel",
  "cancel-confirm",
  "chats",
  "how-to-export-your-telegram-chat",
  "how-to-export-your-facebook-messenger-chat",
  "how-to-export-your-instagram-chat",
  "how-to-export-your-signal-chat",
  "how-to-export-your-whatsapp-chat",
  "impressum",
  "pwa-results",
  "results",
  "signal-chat-analyzer",
  "telegram-chat-analyzer",
  "facebook-messenger-chat-analyzer",
  "instagram-chat-analyzer",
  "line-chat-analyzer",
  "kakaotalk-chat-analyzer",
  "subscribe",
  "switch-from-whatsapp-to-signal",
  "tester-feedback",
  "tools",
  "tools/ai-chat-analyzer",
  "tools/same-fight-again",
  "tools/new-year-resolutions",
  "tools/court-evidence",
  "tools/inactivity",
  "tools/always-texting-first",
  "tools/proof-of-relationship",
  "tools/message-counter",
  "tools/losing-interest",
  "tools/word-counter",
  "tools/chat-heatmap",
  "tools/chat-viewer",
  "tools/what-to-reply",
  "tools/whatsapp-to-pdf",
  "tools/voice-message-transcription",
  "what-brandon-thinks-alternative",
  "what-brandon-thinks-promo-code",
  "withdrawal",
  "wrapped",
  "wrapped/results",
  "wrapped/subscription/success",
  "wrapped/subscription/canceled",
];

/**
 * What belongs in the sitemap: the pages a search engine should land someone
 * on. The payment callbacks and the results view only mean anything with state
 * the visitor brought with them. A page marked noindex must not be listed
 * either: Search Console reports that as an error.
 */
const notIndexable = new Set([
  "cancel-confirm",
  "chats",
  "pwa-results",
  "results",
  "tester-feedback",
  "wrapped/results",
  "wrapped/subscription/success",
  "wrapped/subscription/canceled",
]);

export const indexablePages = localizedPages.filter(
  (page) => !notIndexable.has(page),
);

/**
 * Pages that used to ship here and now live somewhere else, as a path relative
 * to the locale root.
 *
 * These cannot be left to `firebase.json`. The live site is deployed to
 * GitHub Pages by `deployment-live.yml`, and GitHub Pages reads none of
 * Firebase Hosting's redirect rules — so a redirect written only there works
 * on the dev project and 404s in production. Prerendering each one as a
 * redirect stub is the only form that works on both.
 */
export const retiredPages = {
  "whatsapp-wrapped-year-review": "wrapped",
  // Was a page whose whole job was to redirect to /subscribe. Nothing the
  // backend sends ever pointed at it, so no query string is lost here.
  "wrapped/subscription/verify": "subscribe",
  // The WhatsApp-to-PDF tool moved in with the other tools.
  "whatsapp-to-pdf": "tools/whatsapp-to-pdf",
};

/** Every retired path, per locale, mapped to its destination. */
export const retiredRedirects = Object.fromEntries(
  localeCodes.flatMap((locale) => {
    const prefix = locale === defaultLocale ? "" : `/${locale}`;
    return Object.entries(retiredPages).map(([from, to]) => [
      `${prefix}/${from}`,
      // The slash form, which is what both hosts serve: without it every
      // redirect costs a second hop.
      `${prefix}/${to}/`,
    ]);
  }),
);
