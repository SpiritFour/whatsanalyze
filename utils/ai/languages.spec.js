import fs from "node:fs";
import {
  SAMPLE_LANGUAGES,
  htmlLang,
  onDeviceLanguage,
  sampleLanguage,
  textDirection,
} from "./languages";
import { LANGUAGES as ON_DEVICE_LANGUAGES } from "./onDevice/language";

/**
 * The cloud writes every site language (AI_LANGUAGES, checked by
 * functions/test/insights.test.mjs). The rest of the page narrows it where
 * it can't: the on-device reading and the sample's readings stay in their
 * six languages and read the others in English, and a reading is drawn in
 * its own direction and script.
 */
const SITE_LANGUAGES = fs
  .readdirSync("i18n/locales")
  .filter((file) => file.endsWith(".js"))
  .map((file) => file.slice(0, -3));

describe("the AI's languages on the page", () => {
  it("keeps the on-device reading in its six languages, English otherwise", () => {
    for (const language of ON_DEVICE_LANGUAGES) {
      expect(onDeviceLanguage(language)).toBe(language);
    }
    for (const language of ["ja", "ko", "zh-hant", "hi", "he"]) {
      expect(onDeviceLanguage(language)).toBe("en");
    }
  });

  it("shows the sample's English readings where it has none", () => {
    for (const language of SITE_LANGUAGES) {
      const shown = sampleLanguage(language);
      expect(fs.existsSync(`static/sample/ai/${shown}.json`)).toBe(true);
      expect(shown).toBe(SAMPLE_LANGUAGES.includes(language) ? language : "en");
    }
  });

  it("draws Hebrew right to left and the rest left to right", () => {
    const rtl = SITE_LANGUAGES.filter((l) => textDirection(l) === "rtl");
    expect(rtl).toEqual(["he"]);
  });

  it("tags Traditional Chinese for its own glyphs", () => {
    expect(htmlLang("zh-hant")).toBe("zh-Hant");
    expect(htmlLang("ja")).toBe("ja");
    expect(htmlLang("he")).toBe("he");
  });
});
