/**
 * Builds the PDF's fonts for the scripts its default font has no letters
 * for: Japanese, Korean, Chinese, Hebrew, Thai, Devanagari (Hindi) and Arabic
 * (with Persian and Urdu), and the Latin and Cyrillic letters it lacks, from
 * Google's Noto Sans (SIL Open Font License), as published on npm by Expo.
 *
 * Writes:
 * - static/pdf-fonts/v1/<id>-<n>-<weight>.ttf: the fonts, the CJK ones cut
 *   into slices so a chat downloads only the slices its letters are in. The
 *   common letters come first (each language's legacy character set, level
 *   1), the rare ones after, in slices of at most SLICE characters.
 * - static/pdf-fonts/v1/manifest.json: which characters each slice has.
 * - static/pdf-fonts/v1/<id>-OFL.txt: each font's license.
 * - utils/pdf/scriptFontCoverage.ts: every character the slices have, for
 *   the check whether the PDF can print a chat (utils/pdf/scriptGap.js).
 *
 * Thai, Devanagari and Arabic need shaping: vowel signs that move before their
 * consonant, marks stacked over each other, conjuncts, joined letters. jsPDF draws one glyph
 * per character and can't, so the page shapes those runs with HarfBuzz
 * (utils/pdf/shaper.ts) and the writer draws the glyphs it picked. A font
 * marked `shaped` is written whole with its layout tables, every glyph also
 * mapped at U+E000 + its id, so the writer can name any glyph as a character.
 *
 * Run after changing a version below (needs network for npm), then format
 * the coverage file:
 *   node scripts/build-pdf-script-fonts.mjs
 *   npx prettier --write utils/pdf/scriptFontCoverage.ts
 * With ids, only those fonts are built and the others stay as they are (a
 * newer Node knows other emoji, which can move a sign in or out of a slice):
 *   node scripts/build-pdf-script-fonts.mjs arab latn
 */
import { execFileSync } from "node:child_process";
import {
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { readFont, subsetFont, withGlyphCharacters } from "./lib/ttf.mjs";

const ROOT = resolve(import.meta.dirname, "..");
const VERSION = "v1";
const OUT = join(ROOT, "static/pdf-fonts", VERSION);
/** Characters per slice of the rare letters. */
const SLICE = 2500;
/** Where shaped fonts map their glyphs: the private use area. */
export const PUA_BASE = 0xe000;

// ---------------------------------------------------------------- sets

/** Characters of a double-byte legacy encoding, lead × trail bytes. */
function legacy(encoding, leads, trails) {
  const decoder = new TextDecoder(encoding, { fatal: true });
  const chars = new Set();
  for (const lead of leads) {
    for (const trail of trails) {
      try {
        const text = decoder.decode(new Uint8Array([lead, trail]));
        const code = text.codePointAt(0);
        if ([...text].length === 1 && code > 0x7f) chars.add(code);
      } catch {
        // an unassigned code
      }
    }
  }
  return chars;
}
const span = (from, to) =>
  Array.from({ length: to - from + 1 }, (_, i) => from + i);
const range = (from, to) => new Set(span(from, to));
const union = (...sets) => new Set(sets.flatMap((set) => [...set]));

const EUC_TRAIL = span(0xa1, 0xfe);
const BIG5_TRAIL = [...span(0x40, 0x7e), ...span(0xa1, 0xfe)];

/** Punctuation, full-width forms and signs every CJK text uses. */
const CJK_PUNCTUATION = union(
  range(0x3000, 0x303f),
  range(0xff01, 0xff60),
  range(0xffe0, 0xffef),
);
/** Signs a chat in any language may hold: arrows, ★, ①, box drawing. */
const SIGNS = union(
  range(0x2010, 0x2bff),
  range(0x2e80, 0x2fff),
  range(0x3200, 0x33ff),
);

const JIS_ROWS = (from, to) =>
  legacy("euc-jp", span(0xa0 + from, 0xa0 + to), EUC_TRAIL);
const KANA = union(
  range(0x3040, 0x30ff),
  range(0x31f0, 0x31ff),
  range(0xff61, 0xff9f),
);

/** Each font: its package, how it is cut, and in which order. */
const FONTS = [
  {
    id: "ja",
    name: "Noto Sans JP",
    package: "@expo-google-fonts/noto-sans-jp@0.4.4",
    file: (w) =>
      `${w === 400 ? "400Regular" : "700Bold"}/NotoSansJP_${w === 400 ? "400Regular" : "700Bold"}.ttf`,
    tiers: () => [
      // Signs and punctuation: small, and what a chat in any script may need.
      union(SIGNS, CJK_PUNCTUATION, JIS_ROWS(1, 3), JIS_ROWS(6, 8)),
      // Kana and the JIS X 0208 level 1 kanji: nearly every Japanese text.
      union(KANA, JIS_ROWS(4, 5), JIS_ROWS(16, 47)),
      // JIS X 0208 level 2. Rarer kanji come from the Chinese font.
      JIS_ROWS(48, 84),
    ],
  },
  {
    id: "ko",
    name: "Noto Sans KR",
    package: "@expo-google-fonts/noto-sans-kr@0.4.4",
    file: (w) =>
      `${w === 400 ? "400Regular" : "700Bold"}/NotoSansKR_${w === 400 ? "400Regular" : "700Bold"}.ttf`,
    tiers: () => [
      CJK_PUNCTUATION,
      // Jamo and the 2,350 syllables of KS X 1001: nearly every Korean text.
      union(
        range(0x3131, 0x318e),
        range(0x1100, 0x11ff),
        legacy("euc-kr", span(0xb0, 0xc8), EUC_TRAIL),
      ),
      // The other modern syllables. Hanja come from the Chinese font.
      range(0xac00, 0xd7a3),
    ],
  },
  {
    id: "zh",
    name: "Noto Sans TC",
    package: "@expo-google-fonts/noto-sans-tc@0.4.4",
    file: (w) =>
      `${w === 400 ? "400Regular" : "700Bold"}/NotoSansTC_${w === 400 ? "400Regular" : "700Bold"}.ttf`,
    tiers: () => [
      union(CJK_PUNCTUATION, range(0x3100, 0x312f), range(0x31a0, 0x31bf)),
      // Big5 level 1: the common traditional characters.
      legacy("big5", span(0xa4, 0xc6), BIG5_TRAIL),
      // Big5 level 2, then GB 2312 (simplified), then every other Han.
      legacy("big5", span(0xc9, 0xf9), BIG5_TRAIL),
      legacy("gb18030", span(0xb0, 0xf7), EUC_TRAIL),
      union(
        range(0x3400, 0x4dbf),
        range(0x4e00, 0x9fff),
        range(0xf900, 0xfaff),
      ),
    ],
  },
  {
    id: "he",
    name: "Noto Sans Hebrew",
    package: "@expo-google-fonts/noto-sans-hebrew@0.4.1",
    file: (w) =>
      `${w === 400 ? "400Regular" : "700Bold"}/NotoSansHebrew_${w === 400 ? "400Regular" : "700Bold"}.ttf`,
    whole: true,
  },
  {
    id: "th",
    name: "Noto Sans Thai",
    package: "@expo-google-fonts/noto-sans-thai@0.4.2",
    file: (w) =>
      `${w === 400 ? "400Regular" : "700Bold"}/NotoSansThai_${w === 400 ? "400Regular" : "700Bold"}.ttf`,
    whole: true,
    shaped: true,
  },
  {
    id: "deva",
    name: "Noto Sans Devanagari",
    package: "@expo-google-fonts/noto-sans-devanagari@0.4.2",
    file: (w) =>
      `${w === 400 ? "400Regular" : "700Bold"}/NotoSansDevanagari_${w === 400 ? "400Regular" : "700Bold"}.ttf`,
    whole: true,
    shaped: true,
  },
  {
    id: "arab",
    name: "Noto Sans Arabic",
    package: "@expo-google-fonts/noto-sans-arabic@0.4.3",
    file: (w) =>
      `${w === 400 ? "400Regular" : "700Bold"}/NotoSansArabic_${w === 400 ? "400Regular" : "700Bold"}.ttf`,
    whole: true,
    shaped: true,
  },
  {
    // Latin and Cyrillic the default font lacks: Hausa's ƙ, and the small
    // capitals and raised letters people write their names in (ᴀɴɴᴀ, ᴬⁿⁿᵃ).
    id: "latn",
    name: "Noto Sans",
    package: "@expo-google-fonts/noto-sans@0.4.2",
    file: (w) =>
      `${w === 400 ? "400Regular" : "700Bold"}/NotoSans_${w === 400 ? "400Regular" : "700Bold"}.ttf`,
    tiers: () => [
      new Set(
        span(0x100, 0xfffd).filter((code) =>
          /(?=[\p{L}\p{M}])[\p{Script=Latin}\p{Script=Cyrillic}\p{Script=Greek}]/u.test(
            String.fromCodePoint(code),
          ),
        ),
      ),
    ],
  },
];

// ---------------------------------------------------------------- input

/** What the default PDF font already draws: never cut into a slice. */
function defaultCoverage() {
  const source = readFileSync(
    join(ROOT, "utils/pdf/chatFontCoverage.ts"),
    "utf8",
  );
  const block = source.match(/default: (\[[\s\S]*?\n {2}\]),/)[1];
  const ranges = JSON.parse(block.replace(/,(\s*\])/g, "$1"));
  return (code) => ranges.some(([a, b]) => code >= a && code <= b);
}

const EMOJI = /\p{Extended_Pictographic}/u;
/** Drawn by a script font: not in the default font, not emoji artwork. */
const inDefault = defaultCoverage();
const wanted = (code) =>
  code > 0x20 &&
  code < 0xfffe &&
  !inDefault(code) &&
  !EMOJI.test(String.fromCodePoint(code)) &&
  !(code >= PUA_BASE && code <= 0xf8ff);

function unpack(spec, into) {
  const name = execFileSync("npm", ["pack", spec, "--silent"], {
    cwd: into,
    encoding: "utf8",
  })
    .trim()
    .split("\n")
    .pop();
  const folder = join(into, name.replace(/\.tgz$/, ""));
  mkdirSync(folder);
  execFileSync("tar", ["-xzf", join(into, name), "-C", folder]);
  return join(folder, "package");
}

// ---------------------------------------------------------------- build

const temp = mkdtempSync(join(tmpdir(), "pdf-fonts-"));
const only = process.argv.slice(2);
if (!only.length) rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
const manifest = only.length
  ? JSON.parse(readFileSync(join(OUT, "manifest.json"), "utf8"))
  : { version: VERSION, puaBase: PUA_BASE, fonts: {} };

try {
  for (const spec of FONTS) {
    if (only.length && !only.includes(spec.id)) continue;
    const folder = unpack(spec.package, temp);
    const regular = readFont(readFileSync(join(folder, spec.file(400))));
    const bold = readFont(readFileSync(join(folder, spec.file(700))));
    // A character goes in a slice only if both weights have it.
    const has = (code) =>
      regular.cmap.has(code) && bold.cmap.has(code) && wanted(code);

    let slices;
    if (spec.whole) {
      slices = [[...regular.cmap.keys()].filter(has)];
      const write = (font, weight) => {
        const bytes = withGlyphCharacters(
          font,
          () => true,
          spec.shaped ? PUA_BASE : null,
        );
        writeFileSync(join(OUT, `${spec.id}-0-${weight}.ttf`), bytes);
      };
      write(regular, 400);
      write(bold, 700);
    } else {
      const taken = new Set();
      slices = [];
      for (const tier of spec.tiers()) {
        const codes = [...tier]
          .filter((code) => has(code) && !taken.has(code))
          .sort((a, b) => a - b);
        codes.forEach((code) => taken.add(code));
        // Level 1 sets stay whole: a text in the language needs all of it.
        const size = slices.length < 2 ? Infinity : SLICE;
        for (let i = 0; i < codes.length; i += size)
          slices.push(codes.slice(i, i + size));
      }
      slices = slices.filter((codes) => codes.length);
      // Each slice also has the spaces: jsPDF stops drawing a string at a
      // character the font lacks.
      slices.forEach((codes, n) => {
        const withSpaces = [0x20, 0xa0, ...codes];
        writeFileSync(
          join(OUT, `${spec.id}-${n}-400.ttf`),
          subsetFont(regular, withSpaces),
        );
        writeFileSync(
          join(OUT, `${spec.id}-${n}-700.ttf`),
          subsetFont(bold, withSpaces),
        );
      });
    }
    manifest.fonts[spec.id] = {
      name: spec.name,
      shaped: Boolean(spec.shaped),
      slices: slices.map((codes) => String.fromCodePoint(...codes)),
    };
    writeFileSync(
      join(OUT, `${spec.id}-OFL.txt`),
      readFileSync(join(folder, "LICENSE_FONT")),
    );
    console.log(
      `${spec.id}: ${slices.map((s) => s.length).join(" + ")} characters`,
    );
  }
} finally {
  rmSync(temp, { recursive: true, force: true });
}

writeFileSync(join(OUT, "manifest.json"), JSON.stringify(manifest));

/** Covered characters, in groups: see the ranges below. */
const allCovered = new Map();
for (const [id, font] of Object.entries(manifest.fonts)) {
  const group = ["arab", "latn"].includes(id) ? id : "";
  if (!allCovered.has(group)) allCovered.set(group, new Set());
  for (const character of font.slices.join(""))
    allCovered.get(group).add(character.codePointAt(0));
}

// Coarse on purpose: the check only asks whether a script prints, and a
// gap of a few unassigned code points costs it nothing but bytes in every
// page that loads the PDF dialog. A gap is only closed between characters of
// one group: between two scripts lie the letters of a third.
const GAP = 64;
const ranges = [...allCovered.values()]
  .flatMap((codes) => {
    const found = [];
    for (const code of [...codes].sort((a, b) => a - b)) {
      const last = found[found.length - 1];
      if (last && code <= last[1] + GAP && !inDefault(last[1] + 1))
        last[1] = code;
      else found.push([code, code]);
    }
    return found;
  })
  .sort((a, b) => a[0] - b[0]);
writeFileSync(
  join(ROOT, "utils/pdf/scriptFontCoverage.ts"),
  `// Generated by scripts/build-pdf-script-fonts.mjs. Do not edit by hand.

/**
 * The characters the PDF's script fonts (static/pdf-fonts/${VERSION}) can draw,
 * as [first, last] ranges, with gaps of up to ${GAP} code points closed: with
 * the default font's, what the PDF can print (utils/pdf/pdfScriptGap.ts).
 */
export const SCRIPT_FONT_COVERAGE: Array<[number, number]> = ${JSON.stringify(ranges)};
`,
);
console.log(
  `${union(...allCovered.values()).size} characters in ${ranges.length} ranges`,
);
