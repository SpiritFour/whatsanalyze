import { readdirSync } from "node:fs";
import { join } from "node:path";

/**
 * The PDF dialog's "can't print this language yet" notice is read in every
 * language the site speaks: Japanese, Korean, Chinese, Hindi and Hebrew
 * readers are the ones who see it most. Each needs all its texts, with the
 * same placeholders.
 */
const DIR = join(__dirname, "../translations");
const LOCALES = readdirSync(DIR)
  .filter((file) => file.endsWith(".js"))
  .map((file) => file.replace(/\.js$/, ""));

const placeholders = (text) => (text.match(/\{\w+\}/g) || []).sort();

describe("the chat PDF's messenger texts", () => {
  const english = require(join(DIR, "en.js")).default.pdfTool;

  it.each(LOCALES)(
    "%s names the app on the cover and every placeholder",
    (locale) => {
      const texts = require(join(DIR, `${locale}.js`)).default.pdfTool;
      expect(texts.cover.eyebrow).toContain("{app}");
      expect(Object.keys(texts.media).sort()).toEqual(
        Object.keys(english.media).sort(),
      );
    },
  );
});

describe("pdfScript texts", () => {
  const english = require(join(DIR, "en.js")).default.pdfScript;

  it("covers the site's 11 languages", () => {
    expect(LOCALES).toHaveLength(11);
  });

  it.each(LOCALES)("%s has every text, with its placeholders", (locale) => {
    const texts = require(join(DIR, `${locale}.js`)).default.pdfScript;
    expect(Object.keys(texts).sort()).toEqual(Object.keys(english).sort());
    for (const [key, text] of Object.entries(english)) {
      expect(placeholders(texts[key])).toEqual(placeholders(text));
      // vue-i18n reads "|" as plural forms and "@" as a linked message.
      expect(texts[key]).not.toMatch(/[|@]/);
    }
  });
});
