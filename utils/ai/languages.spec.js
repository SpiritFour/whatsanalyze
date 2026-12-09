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
 * functions/test/insights.test.mjs), and so do the sample's ready-made
 * readings. The on-device reading narrows it: it stays in its six languages
 * and reads the others in English. A reading is drawn in its own direction
 * and script.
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

  it("shows the sample's readings in every site language", () => {
    expect([...SAMPLE_LANGUAGES].sort()).toEqual([...SITE_LANGUAGES].sort());
    for (const language of SITE_LANGUAGES) {
      expect(sampleLanguage(language)).toBe(language);
      expect(fs.existsSync(`static/sample/ai/${language}.json`)).toBe(true);
    }
    // A locale added later gets the English ones until its own are made.
    expect(sampleLanguage("ar")).toBe("en");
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
