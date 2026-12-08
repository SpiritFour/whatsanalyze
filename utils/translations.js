/**
 * Every language's messages, for tests and scripts. The site itself loads
 * only the visitor's language (i18n/locales/<code>.js): bundled together,
 * eleven languages outgrew the 2 MiB a precached script may have.
 */
import en from "./translations/en.js";
import de from "./translations/de.js";
import es from "./translations/es.js";
import fr from "./translations/fr.js";
import pt from "./translations/pt.js";
import it from "./translations/it.js";
import ja from "./translations/ja.js";
import ko from "./translations/ko.js";
import zhHant from "./translations/zh-hant.js";
import hi from "./translations/hi.js";
import he from "./translations/he.js";

export const messages = {
  en,
  de,
  es,
  fr,
  pt,
  it,
  ja,
  ko,
  "zh-hant": zhHant,
  hi,
  he,
};
