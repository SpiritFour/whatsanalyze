// Messages are not here: each language is its own file in i18n/locales,
// loaded only for the visitor who reads it (nuxt.config.js i18n.locales).
export default defineI18nConfig(() => ({
  legacy: true,
  fallbackLocale: "en",
  warnHtmlMessage: false,
}));
