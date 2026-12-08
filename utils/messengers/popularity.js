/**
 * The order of the "Works with" logos: WhatsApp first, as the site's own
 * app, then the others by how many people use them where the visitor is.
 *
 * The order follows the site's language, and the browser's region where one
 * language covers countries that chat differently (Taiwan lives on LINE,
 * Hong Kong on WhatsApp). The rankings are rough estimates of monthly
 * users from public market reports, not exact figures.
 */
import { SUPPORTED_MESSENGERS } from "./supported";

const DEFAULT = [
  "facebook-messenger",
  "instagram",
  "telegram",
  "signal",
  "line",
  "kakaotalk",
];

const BY_LOCALE = {
  en: DEFAULT,
  de: ["instagram", "telegram", "facebook-messenger", "signal"],
  es: ["instagram", "facebook-messenger", "telegram", "signal"],
  fr: ["facebook-messenger", "instagram", "telegram", "signal"],
  pt: ["instagram", "facebook-messenger", "telegram", "signal"],
  it: ["instagram", "facebook-messenger", "telegram", "signal"],
  ja: ["line", "instagram", "facebook-messenger", "kakaotalk", "telegram"],
  ko: ["kakaotalk", "instagram", "line", "telegram", "facebook-messenger"],
  // Taiwan; Hong Kong below.
  "zh-hant": ["line", "facebook-messenger", "instagram", "telegram"],
  hi: ["instagram", "telegram", "facebook-messenger", "signal"],
  he: ["telegram", "instagram", "facebook-messenger", "signal"],
};

/** Where a region chats differently from the rest of its language. */
const BY_REGION = {
  "zh-HK": ["facebook-messenger", "instagram", "telegram", "signal", "line"],
  "zh-MO": ["facebook-messenger", "instagram", "telegram", "line"],
  "en-IN": ["instagram", "telegram", "facebook-messenger", "signal"],
  "en-JP": BY_LOCALE.ja,
  "en-KR": BY_LOCALE.ko,
  "en-TW": BY_LOCALE["zh-hant"],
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
