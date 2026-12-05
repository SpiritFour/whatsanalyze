import fs from "node:fs";
import path from "node:path";
import { GUIDE_SCREENS, GUIDE_SYSTEMS } from "~/utils/wrapped/exportGuide";

const root = path.resolve(__dirname, "../..");
const LOCALES = ["en", "de", "es", "fr", "pt", "it"];
const STEP_KEYS = { iOS: "iosSteps", Android: "androidSteps" };

const guideOf = (lang) =>
  JSON.parse(
    fs.readFileSync(
      path.join(root, "i18n/locales/wrapped", `${lang}.json`),
      "utf8",
    ),
  ).exportGuide;

describe("export guide", () => {
  // A step text without its screenshot (or the other way round) shifts every
  // later screenshot onto the wrong instruction, as happened on Android.
  test.each(LOCALES)("%s has one step text per screenshot", (lang) => {
    const guide = guideOf(lang);
    for (const system of GUIDE_SYSTEMS) {
      expect(guide[STEP_KEYS[system]]).toHaveLength(
        GUIDE_SCREENS[system].length,
      );
    }
  });

  test.each(LOCALES)("%s has every string the guide reads", (lang) => {
    const guide = guideOf(lang);
    for (const key of [
      "title",
      "subtitle",
      "systemLabel",
      "step",
      "back",
      "next",
      "upload",
      "screenshotAlt",
    ]) {
      expect(typeof guide[key]).toBe("string");
      expect(guide[key].length).toBeGreaterThan(0);
    }
    expect(guide.step).toContain("{current}");
    expect(guide.step).toContain("{total}");
  });

  test("every screenshot and frame exists", () => {
    for (const system of GUIDE_SYSTEMS) {
      const files = [
        `/img/instructions/frame${system}.png`,
        ...GUIDE_SCREENS[system].map((screen) => screen.img),
      ];
      for (const file of files) {
        expect(fs.existsSync(path.join(root, "static", file))).toBe(true);
      }
    }
  });
});
