/**
 * Which language the AI writes in, and how a reading in it is drawn, for
 * each place it runs. The cloud writes every language of AI_LANGUAGES
 * (functions/src/ai/insights.ts), which the page picks by its locale; this
 * is what the rest of the page needs to know about those languages. Plain
 * JS, so Jest checks it.
 */
import { LANGUAGES as ON_DEVICE_LANGUAGES } from "./onDevice/language.js";

/**
 * The on-device reading is assembled from templates, word lists and checks
 * in its own six languages (utils/ai/onDevice/), and the phone's 1B model
 * writes little else well. For any other language it reads in English, as
 * it did before the site had more languages. It never falls back to the
 * cloud instead: private mode promises the chat stays on the device.
 *
 * @param {string} language
 */
export const onDeviceLanguage = (language) =>
  ON_DEVICE_LANGUAGES.includes(language) ? language : "en";

/**
 * The languages the sample chat's readings were made and polished in
 * (scripts/sample-chat/polished/, static/sample/ai/): every language the
 * site has. A locale added later shows the English ones until its own are
 * made: asking the cloud instead would spend the visitor's free preview on
 * the sample.
 */
export const SAMPLE_LANGUAGES = [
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

/** @param {string} language */
export const sampleLanguage = (language) =>
  SAMPLE_LANGUAGES.includes(language) ? language : "en";

/**
 * Languages written right to left: the site has Hebrew; the others are
 * here so a locale added later reads right from the start.
 */
const RIGHT_TO_LEFT = new Set(["he", "ar", "fa", "ur"]);

/**
 * A reading's direction. It carries its language (utils/ai/report.ts), so
 * it reads right even where the page around it doesn't: a Hebrew reading
 * saved, then opened on the English site.
 *
 * @param {string} language
 * @returns {"rtl" | "ltr"}
 */
export const textDirection = (language) =>
  RIGHT_TO_LEFT.has(language) ? "rtl" : "ltr";

/**
 * A reading's HTML `lang`: the BCP 47 tag of the locale, so a browser draws
 * Traditional Chinese glyphs for zh-Hant rather than Japanese ones.
 *
 * @param {string} language
 */
export const htmlLang = (language) =>
  language === "zh-hant" ? "zh-Hant" : language;
