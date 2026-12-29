import {
  BOLD_FALLBACK_FAMILY,
  DEFAULT_FONT,
  PDF_FONT_FAMILY,
} from "~/utils/pdf/fonts";
import type { PdfFont } from "~/utils/pdf/fonts";
import { BOLD_GAP } from "~/utils/pdf/boldGap";
import { base64Of, charactersOf } from "~/utils/pdf/chatFonts";
import { hasRtl, loadBidi, reversed, visualParts } from "~/utils/pdf/bidi";
import { drawGlyphs } from "~/utils/pdf/glyphs";
import type { GlyphLetters } from "~/utils/pdf/glyphs";
import type { FurnitureDoc } from "~/utils/pdf/furniture";
import type { MeasuredBlock, TextRun } from "~/utils/pdf/measure";
import type { Shaper } from "~/utils/pdf/shaper";

/**
 * Fonts for the scripts the default PDF font has no letters for: Japanese,
 * Korean, Chinese, Hebrew, Arabic, Thai and Devanagari, and the Latin and
 * Cyrillic letters it lacks (Noto Sans, built by
 * scripts/build-pdf-script-fonts.mjs into static/pdf-fonts/).
 *
 * The big ones come in slices: a chat downloads only the slices its letters
 * are in, a Japanese chat about 1.2 MB a weight. Each slice is laid out as a
 * face of "WaPdf" for its own characters (a unicode-range), so the browser
 * picks it per character wherever a stylesheet says "WaPdf", and embedded in
 * the PDF under a name of its own. jsPDF draws a string in one font, so the
 * page splits each line into runs by font, picking per character the way the
 * browser did (`FontPicker`), and the writer draws the runs one after the
 * other. Both sides use the same bytes, so the widths agree.
 *
 * Thai, Devanagari and Arabic runs are shaped as well, by HarfBuzz from the same
 * bytes (utils/pdf/shaper.ts, loaded only for them), and the writer draws the
 * glyphs it picks where the browser's own shaping put them.
 */

const BASE = "/pdf-fonts/v1/";

interface Manifest {
  /** Where a shaped font maps glyph 0: glyph n is this plus n. */
  puaBase: number;
  fonts: Record<string, { name: string; shaped: boolean; slices: string[] }>;
}

let manifest: Promise<Manifest> | null = null;

function loadManifest(): Promise<Manifest> {
  if (!manifest) {
    // Asked for afresh: a copy from before a release may lack a new font,
    // whose letters would then print blank.
    manifest = fetch(`${BASE}manifest.json`, { cache: "no-cache" }).then(
      (response) => {
        if (!response.ok) throw new Error(`PDF fonts: ${response.status}`);
        return response.json();
      },
    );
    // A failed download may be retried with the next export.
    manifest.catch(() => (manifest = null));
  }
  return manifest;
}

const slices = new Map<string, Promise<string>>();

function loadSlice(file: string): Promise<string> {
  let slice = slices.get(file);
  if (!slice) {
    slice = base64Of(`${BASE}${file}`);
    slice.catch(() => slices.delete(file));
    slices.set(file, slice);
  }
  return slice;
}

type ShaperModule = typeof import("~/utils/pdf/shaper");
type Shaping = {
  module: ShaperModule;
  hb: Awaited<ReturnType<ShaperModule["loadHarfBuzz"]>>;
};

let shaping: Promise<Shaping> | null = null;

/** HarfBuzz, for the first chat in Thai, Hindi or Arabic: nobody else downloads it. */
function loadShaping(): Promise<Shaping> {
  if (!shaping) {
    shaping = import("~/utils/pdf/shaper").then(async (module) => ({
      module,
      hb: await module.loadHarfBuzz(),
    }));
    shaping.catch(() => (shaping = null));
  }
  return shaping;
}

function bytesOf(base64: string): Uint8Array {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

const openShapers = new Map<string, Shaper>();

/** One shaper per font file, kept for the next export with its words. */
function shaperFor(
  { module, hb }: Shaping,
  file: string,
  base64: string,
  puaBase: number,
  arabic: boolean,
): Shaper {
  let shaper = openShapers.get(file);
  if (!shaper) {
    shaper = module.openShaper(hb, bytesOf(base64), puaBase, arabic);
    openShapers.set(file, shaper);
  }
  return shaper;
}

/**
 * Each shaped font's shapers, per weight. Kept beside the font rather than
 * in it: the fonts are copied to the writer's worker, and a shaper can't be.
 */
const shapers = new WeakMap<PdfFont, { normal: Shaper; bold: Shaper }>();

type Ranges = Array<[number, number]>;

function covers(ranges: Ranges, point: number): boolean {
  let low = 0;
  let high = ranges.length - 1;
  while (low <= high) {
    const middle = (low + high) >> 1;
    const [first, last] = ranges[middle];
    if (point < first) high = middle - 1;
    else if (point > last) low = middle + 1;
    else return true;
  }
  return false;
}

function rangesOf(characters: string): Ranges {
  const points = [...characters]
    .map((character) => character.codePointAt(0) as number)
    .sort((a, b) => a - b);
  const ranges: Ranges = [];
  for (const point of points) {
    const last = ranges[ranges.length - 1];
    if (last && point === last[1] + 1) last[1] = point;
    else ranges.push([point, point]);
  }
  return ranges;
}

const hex = (point: number) => point.toString(16).toUpperCase();

function unicodeRange(ranges: Ranges): string {
  return ranges
    .map(([first, last]) =>
      first === last ? `U+${hex(first)}` : `U+${hex(first)}-${hex(last)}`,
    )
    .join(", ");
}

/**
 * The default font's bold weight lacks many letters its regular one has: all
 * of Cyrillic and Greek, Polish, Czech and Turkish ones, €. In a name or a
 * title they would be blank. So they are drawn from the regular outlines,
 * with a stroke that makes them bold: the same typeface, and no download.
 */
const BOLD_FALLBACK: PdfFont = {
  family: BOLD_FALLBACK_FAMILY,
  normal: DEFAULT_FONT.normal,
  bold: DEFAULT_FONT.normal,
  cssFamily: PDF_FONT_FAMILY,
  unicodeRange: unicodeRange(BOLD_GAP),
  coverage: BOLD_GAP,
  stroked: true,
};

const KANA = /[\p{Script=Hiragana}\p{Script=Katakana}]/u;
const HANGUL = /\p{Script=Hangul}/u;
const HAN = /\p{Script=Han}/u;
const THAI = /\p{Script=Thai}/u;
const DEVANAGARI = /\p{Script=Devanagari}/u;
const ARABIC = /\p{Script=Arabic}/u;

/** The font a reader's language prefers, where a character is in several. */
const LOCALE_FONTS: Record<string, string> = {
  ja: "ja",
  ko: "ko",
  zh: "zh",
  he: "he",
  th: "th",
  hi: "deva",
  mr: "deva",
  ne: "deva",
  ar: "arab",
  fa: "arab",
  ur: "arab",
};

/**
 * Which font a character shared by several goes to: the chat's own language
 * first (kana is Japanese, Hangul Korean, Han without either Chinese), then
 * the reader's, so a Japanese chat's kanji get Japanese shapes.
 */
export function fontOrder(characters: Iterable<number>, locale: string) {
  let kana = false;
  let hangul = false;
  let han = false;
  let thai = false;
  let devanagari = false;
  let arabic = false;
  for (const point of characters) {
    const character = String.fromCodePoint(point);
    kana ||= KANA.test(character);
    hangul ||= HANGUL.test(character);
    han ||= HAN.test(character);
    thai ||= THAI.test(character);
    devanagari ||= DEVANAGARI.test(character);
    arabic ||= ARABIC.test(character);
  }
  const order: string[] = [];
  if (kana) order.push("ja");
  if (hangul) order.push("ko");
  if (han) order.push("zh");
  if (thai) order.push("th");
  if (devanagari) order.push("deva");
  if (arabic) order.push("arab");
  const language = locale.toLowerCase().split("-")[0];
  if (LOCALE_FONTS[language]) order.push(LOCALE_FONTS[language]);
  order.push("zh", "ja", "ko", "he", "th", "deva", "arab", "latn");
  return [...new Set(order)];
}

/**
 * The script fonts these texts need, loaded, least preferred first: the
 * browser takes the face declared last where two cover a character, and the
 * writer does the same (`FontPicker`). Empty when the default font draws
 * every letter, which is most chats. With the bold letters it lacks
 * (`BOLD_FALLBACK`) where the texts have any of them.
 */
export async function loadScriptFonts(
  texts: Iterable<string | null | undefined>,
  locale: string,
): Promise<PdfFont[]> {
  const defaultRanges = DEFAULT_FONT.coverage as Ranges;
  const characters = [...charactersOf(texts)];
  const needed = characters.filter(
    (point) => point <= 0xffff && !covers(defaultRanges, point),
  );
  const fallback = characters.some((point) => covers(BOLD_GAP, point))
    ? [BOLD_FALLBACK]
    : [];
  if (!needed.length) return fallback;
  // Before anything is measured: which way each character runs.
  if (needed.some((point) => hasRtl(String.fromCodePoint(point)))) {
    await loadBidi();
  }

  const { fonts, puaBase } = await loadManifest();
  const order = fontOrder(needed, locale).filter((id) => fonts[id]);
  const slicesOf = new Map(
    order.map((id) => [id, fonts[id].slices.map((chars) => rangesOf(chars))]),
  );

  const chosen = new Map<string, { id: string; n: number }>();
  for (const point of needed) {
    for (const id of order) {
      const n = (slicesOf.get(id) as Ranges[]).findIndex((ranges) =>
        covers(ranges, point),
      );
      if (n >= 0) {
        chosen.set(`${id}-${n}`, { id, n });
        break;
      }
    }
  }
  const list = [...chosen.values()].sort(
    (a, b) => order.indexOf(b.id) - order.indexOf(a.id) || b.n - a.n,
  );
  const shaper = list.some(({ id }) => fonts[id].shaped) ? loadShaping() : null;
  const loaded = await Promise.all(
    list.map(async ({ id, n }) => {
      const [normal, bold] = await Promise.all([
        loadSlice(`${id}-${n}-400.ttf`),
        loadSlice(`${id}-${n}-700.ttf`),
      ]);
      const coverage = (slicesOf.get(id) as Ranges[])[n];
      const font: PdfFont = {
        family: `WaPdf-${id}-${n}`,
        normal,
        bold,
        cssFamily: PDF_FONT_FAMILY,
        unicodeRange: unicodeRange(coverage),
        coverage,
      };
      if (fonts[id].shaped && shaper) {
        const ready = await shaper;
        font.shaped = true;
        shapers.set(font, {
          normal: shaperFor(
            ready,
            `${id}-${n}-400`,
            normal,
            puaBase,
            id === "arab",
          ),
          bold: shaperFor(
            ready,
            `${id}-${n}-700`,
            bold,
            puaBase,
            id === "arab",
          ),
        });
      }
      return font;
    }),
  );
  return [...loaded, ...fallback];
}

/**
 * Dates and times as the document writes them in a language: its month and
 * day names, and its "AM" and "PM" (午前, 오전).
 */
export function localeSamples(locale: string): string[] {
  const samples: string[] = [];
  const dates = Array.from(
    { length: 12 },
    (_, month) => new Date(2024, month, 1 + month, 7 + month),
  );
  const styles: Intl.DateTimeFormatOptions[] = [
    { dateStyle: "full", timeStyle: "short" },
    { dateStyle: "medium" },
    { month: "long", year: "numeric" },
    { month: "short", day: "numeric", weekday: "short" },
    { hour: "numeric", minute: "2-digit" },
  ];
  try {
    for (const style of styles) {
      const format = new Intl.DateTimeFormat(locale, style);
      for (const date of dates) samples.push(format.format(date));
    }
  } catch {
    // an unknown locale: its words are in the labels anyway
  }
  return samples;
}

/** Combining marks and joiners stay in the run of the letter before them. */
const ATTACHED = /[\p{M}\p{Cf}]/u;
/** Say which way text runs, and draw nothing; jsPDF gives some a width. */
const DIRECTION_MARK = /[\u061c\u200e\u200f\u202a-\u202e\u2066-\u2069]/;
/** Text the default font draws whole, as almost every line is. */
const PLAIN = /^[ -\u017f\u2000-\u2027]*$/;
const PLAIN_BOLD = /^[ -~]*$/;

/**
 * Splits text into runs by the font each character is drawn in, as the
 * browser picked it in the layout: the element's own font where it has the
 * character, else "WaPdf", whose script faces are tried last declared first.
 * Runs come left to right, as they are drawn.
 */
export class FontPicker {
  private coverage = new Map<string, Ranges | undefined>();
  private faces: PdfFont[];
  private shapers = new Map<string, { normal: Shaper; bold: Shaper }>();

  constructor(fonts: PdfFont[]) {
    for (const font of fonts) {
      if (!font.cssFamily) this.coverage.set(font.family, font.coverage);
      const shaper = shapers.get(font);
      if (shaper) this.shapers.set(font.family, shaper);
    }
    this.faces = fonts.filter((font) => font.cssFamily === PDF_FONT_FAMILY);
  }

  /** Whether any script font is there to pick: else nothing changes. */
  get active(): boolean {
    return this.faces.length > 0;
  }

  private pick(point: number, family: string, bold: boolean): string {
    // The element's own font (a chat font choice), where it has the letter
    // or where nothing is known about it.
    if (family !== PDF_FONT_FAMILY) {
      const own = this.coverage.get(family);
      if (!own || covers(own, point)) return family;
    }
    const base = this.coverage.get(PDF_FONT_FAMILY);
    if (!base || (covers(base, point) && !(bold && covers(BOLD_GAP, point))))
      return PDF_FONT_FAMILY;
    for (let i = this.faces.length - 1; i >= 0; i--) {
      const face = this.faces[i];
      if (face.stroked && !bold) continue;
      if (face.coverage && covers(face.coverage, point)) return face.family;
    }
    return family;
  }

  /**
   * The runs, left to right, or null where the text is one run in its own
   * font. All of `text` runs one way, right to left if `rtl`. Runs in a shaped
   * font come with their glyphs, in the weight they are drawn in; their text
   * stays in reading order, for the reader who copies it.
   */
  runs(
    text: string,
    family: string,
    rtl = false,
    bold = false,
  ): TextRun[] | null {
    const plain = bold ? PLAIN_BOLD : PLAIN;
    if (!rtl && (!this.active || plain.test(text))) return null;
    const runs: TextRun[] = [];
    for (const character of text) {
      if (DIRECTION_MARK.test(character)) continue;
      const last = runs[runs.length - 1];
      const point = character.codePointAt(0) as number;
      const attached =
        last &&
        ATTACHED.test(character) &&
        // A mark the bold letter's own font lacks is drawn over it.
        !(bold && last.family === PDF_FONT_FAMILY && covers(BOLD_GAP, point));
      const font = attached ? last.family : this.pick(point, family, bold);
      if (last && last.family === font) last.text += character;
      else runs.push({ family: font, text: character });
    }
    if (!rtl && runs.length === 1 && runs[0].family === family) return null;
    if (rtl) runs.reverse();
    for (const run of runs) {
      const shaper = this.shapers.get(run.family);
      if (!shaper) {
        if (rtl) run.text = reversed(run.text);
        continue;
      }
      const shaped = shaper[bold ? "bold" : "normal"].shape(run.text, rtl);
      run.glyphs = shaped.spans;
      run.advance = shaped.width;
    }
    return runs;
  }

  /** Which letters the glyphs of the runs so far stand for (Arabic). */
  glyphLetters(): GlyphLetters {
    const known: GlyphLetters = {};
    for (const [family, { normal, bold }] of this.shapers) {
      if (!normal.letters || !bold.letters) continue;
      known[family] = { normal: normal.letters, bold: bold.letters };
    }
    return known;
  }

  /** The runs of a line that may run both ways (`visualParts`). */
  lineRuns(text: string, family: string, bold: boolean): TextRun[] | null {
    if (!hasRtl(text)) return this.runs(text, family, false, bold);
    return visualParts(text).flatMap(
      (part) =>
        this.runs(part.text, family, part.rtl, bold) ?? [
          { family, text: part.text },
        ],
    );
  }

  /** Marks the measured text that needs more than one font, or reordering. */
  apply(blocks: MeasuredBlock[]): void {
    for (const block of blocks) {
      for (const item of [...block.items, ...block.continuationItems]) {
        if (item.kind !== "text") continue;
        if (!this.active && !item.rtl) continue;
        const runs = this.runs(item.text, item.fontFamily, item.rtl, item.bold);
        if (runs) item.runs = runs;
      }
    }
  }
}

/** The documents are in millimetres; font sizes in points. */
const MM_PER_PT = 25.4 / 72;

/**
 * The page furniture's document, drawing text in runs too: a running title
 * with a Japanese name, say. Measuring and drawing go to `doc`.
 */
export function withScriptRuns(
  doc: FurnitureDoc,
  picker: FontPicker,
): FurnitureDoc {
  let family = PDF_FONT_FAMILY;
  let style = "normal";
  return {
    setTextColor: (...args: any[]) => doc.setTextColor(...args),
    setFontSize: (size: number) => doc.setFontSize(size),
    setDrawColor: (...args: any[]) => doc.setDrawColor(...args),
    setLineWidth: (width: number) => doc.setLineWidth(width),
    line: (...args: any[]) => doc.line(...args),
    getTextWidth: (text: string) => doc.getTextWidth(text),
    getFontSize: () => doc.getFontSize(),
    splitTextToSize: (text: string, width: number) =>
      doc.splitTextToSize(text, width),
    setFont(name: string, fontStyle?: string) {
      family = name;
      if (fontStyle) style = fontStyle;
      return doc.setFont(name, fontStyle);
    },
    text(text: unknown, x: number, y: number, options: any = {}) {
      const runs =
        typeof text === "string"
          ? picker.lineRuns(text, family, style === "bold")
          : null;
      if (!runs) return doc.text(text, x, y, options);
      const em = doc.getFontSize() * MM_PER_PT;
      const widths = runs.map((run) => {
        if (run.glyphs) return (run.advance ?? 0) * em;
        doc.setFont(run.family, style);
        return doc.getTextWidth(run.text);
      });
      const total = widths.reduce((sum, width) => sum + width, 0);
      const { align, ...rest } = options;
      let left =
        align === "right" ? x - total : align === "center" ? x - total / 2 : x;
      const visual = { ...rest, isInputVisual: true, isOutputVisual: true };
      runs.forEach((run, index) => {
        doc.setFont(run.family, style);
        if (run.glyphs) drawGlyphs(doc, run, left, y, em, visual);
        else doc.text(run.text, left, y, visual);
        left += widths[index];
      });
      return doc.setFont(family, style);
    },
  };
}
