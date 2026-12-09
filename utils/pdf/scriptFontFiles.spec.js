import { existsSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

/**
 * The script fonts as scripts/build-pdf-script-fonts.mjs wrote them: every
 * slice the manifest names is there in both weights, small enough for a
 * phone, and the check whether the PDF can print a chat knows every letter
 * they have.
 */
const DIR = join(__dirname, "../../static/pdf-fonts/v1");
const manifest = JSON.parse(readFileSync(join(DIR, "manifest.json"), "utf8"));

const coverage = (() => {
  const source = readFileSync(join(__dirname, "scriptFontCoverage.ts"), "utf8");
  const block = source.match(/= (\[[\s\S]*\]);/)[1];
  return JSON.parse(block.replace(/,(\s*\])/g, "$1"));
})();
const covered = (point) =>
  coverage.some(([first, last]) => point >= first && point <= last);

const slices = Object.entries(manifest.fonts).flatMap(([id, font]) =>
  font.slices.map((chars, n) => [`${id}-${n}`, chars]),
);

describe("the PDF's script fonts", () => {
  it("are Japanese, Korean, Chinese and Hebrew", () => {
    expect(Object.keys(manifest.fonts).sort()).toEqual([
      "he",
      "ja",
      "ko",
      "zh",
    ]);
  });

  it.each(slices)("%s is there in both weights, as TrueType", (name) => {
    for (const weight of [400, 700]) {
      const file = join(DIR, `${name}-${weight}.ttf`);
      expect(existsSync(file)).toBe(true);
      expect(readFileSync(file).readUInt32BE(0)).toBe(0x00010000);
      // What a phone downloads for one slice of one weight.
      expect(statSync(file).size).toBeLessThan(2 * 1024 * 1024);
    }
  });

  it.each(slices)("%s's letters count as printable", (_name, chars) => {
    for (const character of chars) {
      expect(covered(character.codePointAt(0))).toBe(true);
    }
  });

  it("ships each font's license", () => {
    for (const id of Object.keys(manifest.fonts)) {
      expect(readFileSync(join(DIR, `${id}-OFL.txt`), "utf8")).toMatch(
        /SIL OPEN FONT LICENSE/i,
      );
    }
  });
});
