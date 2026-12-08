import { messages } from "./translations";

// The export help in the upload box (components/ExportHelpDialog.vue).
const KEYS = [
  "open",
  "title",
  "intro",
  "remember",
  "cantFind",
  "tipIphone",
  "tipUnzipped",
  "tipAndroid",
  "tipComputer",
  "afterError",
  "close",
];

describe("the upload box's export help", () => {
  it.each(Object.keys(messages))("is written in %s", (locale) => {
    const { exportHelp, selectFile } = messages[locale].toolDropzone;
    for (const key of KEYS) {
      expect(typeof exportHelp[key]).toBe("string");
      expect(exportHelp[key].length).toBeGreaterThan(0);
      // "@" and "|" mean something to vue-i18n.
      expect(exportHelp[key]).not.toMatch(/[@|]/);
    }
    expect(exportHelp.title).toContain("{messenger}");
    // The iPhone tip names the button the visitor has to tap.
    expect(exportHelp.tipIphone).toContain(selectFile);
  });
});
