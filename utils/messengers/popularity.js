/**
 * The order of the "Works with" logos: WhatsApp first, as the site's own
 * app, then the others by how much people where the visitor is look for them.
 *
 * The order follows the site's language, and the browser's region where one
 * language covers countries that chat differently (Taiwan lives on LINE,
 * Hong Kong on WhatsApp).
 *
 * Source, checked 2026-12-08 (Google Trends, past 12 months, average
 * interest per country for the app names, plus the export searches):
 * - After WhatsApp, Instagram is second and Telegram third in every market
 *   we have a language for: India, Israel, Germany, France, Italy, Brazil
 *   and Mexico. Messenger and Signal are close to zero, except Signal in
 *   Germany.
 * - Worldwide English export searches: "export whatsapp chat" 45,
 *   "download instagram messages" 12, "export telegram chat" 8, "download
 *   facebook messages" 7, "export line chat" 3, "export signal chat" 1.
 * - Japan: LINE 70, Instagram 18, WhatsApp 3. Taiwan: LINE 79, Instagram
 *   12, WhatsApp 4. Hong Kong: WhatsApp 86, Instagram 22, LINE 16. Korea:
 *   Instagram 62, KakaoTalk 30, but KakaoTalk has about 48 million monthly
 *   users there (Kakao, 2026), close to everyone, so it goes first.
 */
import { SUPPORTED_MESSENGERS } from "./supported";

/**
 * How many logos the row shows before "+N": WhatsApp and the market's two
 * biggest after it. The rest are a tap away.
 */
export const SHOWN_MESSENGERS = 3;

const DEFAULT = [
  "instagram",
  "telegram",
  "facebook-messenger",
  "line",
  "signal",
  "kakaotalk",
];

// Europe and Latin America: Messenger and Signal are both near zero there,
// Signal ahead in Germany.
const WESTERN = ["instagram", "telegram", "facebook-messenger", "signal"];

const BY_LOCALE = {
  en: DEFAULT,
  de: ["instagram", "telegram", "signal", "facebook-messenger"],
  es: WESTERN,
  fr: WESTERN,
  pt: WESTERN,
  it: WESTERN,
  ja: ["line", "instagram", "telegram", "kakaotalk", "facebook-messenger"],
  ko: ["kakaotalk", "instagram", "line", "telegram", "facebook-messenger"],
  // Taiwan; Hong Kong below.
  "zh-hant": ["line", "instagram", "telegram", "facebook-messenger"],
  hi: ["instagram", "telegram", "signal", "facebook-messenger"],
  he: ["instagram", "telegram", "signal", "facebook-messenger"],
};

/** Where a region chats differently from the rest of its language. */
const BY_REGION = {
  "zh-HK": ["instagram", "line", "telegram", "facebook-messenger", "signal"],
  "zh-MO": ["instagram", "line", "telegram", "facebook-messenger"],
  "en-IN": ["instagram", "telegram", "signal", "facebook-messenger"],
  "en-JP": BY_LOCALE.ja,
  "en-KR": BY_LOCALE.ko,
  "en-TW": BY_LOCALE["zh-hant"],
  // No Trends check for Thailand yet; LINE is its main app.
  "en-TH": ["line", "facebook-messenger", "instagram", "telegram"],
  "en-IL": BY_LOCALE.he,
};

/**
 * The supported messengers in the order people around `locale` (and, when
 * known, `region`, like "zh-HK") use them. Apps a ranking leaves out keep
 * their usual order behind it.
 */
export function messengersByUse(locale, region) {
  const language = String(locale ?? "").split("-")[0];
  const ranking =
    BY_REGION[region] ?? BY_LOCALE[locale] ?? BY_LOCALE[language] ?? DEFAULT;
  const ids = ["whatsapp", ...ranking];
  return [
    ...ids.flatMap((id) => SUPPORTED_MESSENGERS.filter((app) => app.id === id)),
    ...SUPPORTED_MESSENGERS.filter((app) => !ids.includes(app.id)),
  ];
}

/**
 * The logos the row shows before "+N": the first `count` of `ordered`, plus
 * the ids in `keep` wherever they rank (the selected app and the app a
 * messenger page is about), so a visitor always sees the apps they are on.
 * In the order of `ordered`, so opening the rest only adds logos.
 */
export function shownMessengers(ordered, keep = [], count = SHOWN_MESSENGERS) {
  const shown = new Set([
    ...ordered.slice(0, count).map((app) => app.id),
    ...[keep].flat(),
  ]);
  return ordered.filter((app) => shown.has(app.id));
}

function regionOf(tag) {
  try {
    return new Intl.Locale(tag).region ?? null;
  } catch {
    return null;
  }
}

/**
 * The region of the browser's preferred language that matches the site's,
 * as "zh-HK": "zh-HK" or "zh-Hant-HK" on the Traditional Chinese site.
 * Falls back to the region of the browser's first language with one, so an
 * English browser set to Japan says "en-JP".
 */
export function browserRegion(locale, languages = []) {
  const language = String(locale ?? "").split("-")[0];
  const tags = [...(languages ?? [])];
  const own = tags.find(
    (tag) => tag.split("-")[0].toLowerCase() === language && regionOf(tag),
  );
  const tag = own ?? tags.find((t) => regionOf(t));
  if (!tag) return null;
  return `${tag.split("-")[0].toLowerCase()}-${regionOf(tag)}`;
}
