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

/** A TrueType file's tables, by tag. */
const tablesOf = (bytes) => {
  const tables = new Map();
  for (let i = 0; i < bytes.readUInt16BE(4); i++) {
    const record = 12 + i * 16;
    const tag = bytes.toString("latin1", record, record + 4);
    const offset = bytes.readUInt32BE(record + 8);
    tables.set(
      tag,
      bytes.subarray(offset, offset + bytes.readUInt32BE(record + 12)),
    );
  }
  return tables;
};

/** The glyph a format 4 cmap (Windows, Unicode BMP) maps a character to. */
const glyphOf = (cmap, code) => {
  for (let i = 0; i < cmap.readUInt16BE(2); i++) {
    const record = 4 + i * 8;
    if (cmap.readUInt16BE(record) !== 3 || cmap.readUInt16BE(record + 2) !== 1)
      continue;
    const table = cmap.subarray(cmap.readUInt32BE(record + 4));
    const segments = table.readUInt16BE(6) / 2;
    for (let s = 0; s < segments; s++) {
      const end = table.readUInt16BE(14 + s * 2);
      const start = table.readUInt16BE(16 + segments * 2 + s * 2);
      if (code < start || code > end) continue;
      const delta = table.readInt16BE(16 + segments * 4 + s * 2);
      const rangeAt = 16 + segments * 6 + s * 2;
      const range = table.readUInt16BE(rangeAt);
      if (!range) return (code + delta) & 0xffff;
      const glyph = table.readUInt16BE(rangeAt + range + (code - start) * 2);
      return glyph && (glyph + delta) & 0xffff;
    }
  }
  return 0;
};

describe("the PDF's script fonts", () => {
  it("are for the scripts the default font lacks", () => {
    expect(Object.keys(manifest.fonts).sort()).toEqual([
      "arab",
      "deva",
      "he",
      "ja",
      "ko",
      "latn",
      "th",
      "zh",
    ]);
  });

  it("keep the shaping of Thai, Devanagari and Arabic, and name every glyph", () => {
    for (const id of ["th", "deva", "arab"]) {
      expect(manifest.fonts[id].shaped).toBe(true);
      for (const weight of [400, 700]) {
        const tables = tablesOf(
          readFileSync(join(DIR, `${id}-0-${weight}.ttf`)),
        );
        for (const tag of ["GSUB", "GPOS", "GDEF"]) {
          expect(tables.has(tag)).toBe(true);
        }
        // Glyph n at the private use character puaBase + n, for the
        // writer to draw the glyphs HarfBuzz picks (utils/pdf/shaper.ts).
        const glyphs = tables.get("maxp").readUInt16BE(4);
        const cmap = tables.get("cmap");
        for (const glyph of [1, 2, Math.floor(glyphs / 2), glyphs - 1]) {
          expect(glyphOf(cmap, manifest.puaBase + glyph)).toBe(glyph);
        }
      }
    }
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
    const missing = [...chars].filter((char) => !covered(char.codePointAt(0)));
    expect(missing).toEqual([]);
  });

  it("ships each font's license", () => {
    for (const id of Object.keys(manifest.fonts)) {
      expect(readFileSync(join(DIR, `${id}-OFL.txt`), "utf8")).toMatch(
        /SIL OPEN FONT LICENSE/i,
      );
    }
  });
});
