import { messages } from "~/utils/translations";

/**
 * Runs `check` for every language in one test, and says which language
 * failed. One test per claim instead of one per claim and language.
 */
export function eachLocale(check, locales = Object.keys(messages)) {
  for (const locale of locales) {
    try {
      check(messages[locale], locale);
    } catch (error) {
      error.message = `in ${locale}: ${error.message}`;
      throw error;
    }
  }
}
