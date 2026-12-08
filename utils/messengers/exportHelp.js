/**
 * The export steps the upload box's help dialog (components/ExportHelpDialog)
 * shows for each app, by platform, with the number of steps. The texts are
 * toolDropzone.exportHelp.guides.<guide>.<platform>.<step> in every language,
 * written from the export guides in content/. WhatsApp has its illustrated
 * guide (components/ExportExplainer) instead.
 */
export const EXPORT_HELP_GUIDES = {
  signal: { iphone: 6, android: 6 },
  telegram: { computer: 5 },
  facebook: { any: 6 },
  instagram: { any: 6 },
  line: { phone: 4 },
  kakaotalk: { phone: 4, computer: 2 },
};

/** The guide for a SUPPORTED_MESSENGERS id. */
export function exportHelpGuide(messengerId) {
  const id = messengerId === "facebook-messenger" ? "facebook" : messengerId;
  return EXPORT_HELP_GUIDES[id] ? id : null;
}

/**
 * The tab to open first: the visitor's own platform where the guide has it.
 * `userAgent` is passed in, so this runs the same in tests.
 */
export function defaultPlatform(platforms, userAgent = "") {
  const ua = userAgent.toLowerCase();
  const mobile = /iphone|ipad|ipod|android/.test(ua);
  const preferred = /iphone|ipad|ipod/.test(ua)
    ? ["iphone", "phone"]
    : /android/.test(ua)
      ? ["android", "phone"]
      : mobile
        ? ["phone"]
        : ["computer"];
  return preferred.find((p) => platforms.includes(p)) ?? platforms[0];
}
