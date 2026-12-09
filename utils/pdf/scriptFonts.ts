import { DEFAULT_FONT, PDF_FONT_FAMILY } from "~/utils/pdf/fonts";
import type { PdfFont } from "~/utils/pdf/fonts";
import { base64Of, charactersOf } from "~/utils/pdf/chatFonts";
import { hasRtl, visualOrder } from "~/utils/pdf/bidi";
import type { FurnitureDoc } from "~/utils/pdf/furniture";
import type { MeasuredBlock, TextRun } from "~/utils/pdf/measure";

/**
 * Fonts for the scripts the default PDF font has no letters for: Japanese,
 * Korean, Chinese and Hebrew (Noto Sans, built by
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
 */

const BASE = "/pdf-fonts/v1/";

interface Manifest {
  fonts: Record<string, { name: string; shaped: boolean; slices: string[] }>;
}

let manifest: Promise<Manifest> | null = null;

function loadManifest(): Promise<Manifest> {
  if (!manifest) {
    manifest = fetch(`${BASE}manifest.json`).then((response) => {
      if (!response.ok) throw new Error(`PDF fonts: ${response.status}`);
      return response.json();
    });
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

const KANA = /[\p{Script=Hiragana}\p{Script=Katakana}]/u;
const HANGUL = /\p{Script=Hangul}/u;
const HAN = /\p{Script=Han}/u;

/**
 * Which font a character shared by several goes to: the chat's own language
 * first (kana is Japanese, Hangul Korean, Han without either Chinese), then
 * the reader's, so a Japanese chat's kanji get Japanese shapes.
 */
export function fontOrder(characters: Iterable<number>, locale: string) {
  let kana = false;
  let hangul = false;
  let han = false;
  for (const point of characters) {
    const character = String.fromCodePoint(point);
    kana ||= KANA.test(character);
    hangul ||= HANGUL.test(character);
    han ||= HAN.test(character);
  }
  const order: string[] = [];
  if (kana) order.push("ja");
  if (hangul) order.push("ko");
  if (han) order.push("zh");
  const language = locale.toLowerCase().split("-")[0];
  if (["ja", "ko", "zh", "he"].includes(language)) order.push(language);
  order.push("zh", "ja", "ko", "he");
  return [...new Set(order)];
}

/**
 * The script fonts these texts need, loaded, least preferred first: the
 * browser takes the face declared last where two cover a character, and the
 * writer does the same (`FontPicker`). Empty when the default font draws
 * every letter, which is most chats.
 */
export async function loadScriptFonts(
  texts: Iterable<string | null | undefined>,
  locale: string,
): Promise<PdfFont[]> {
  const defaultRanges = DEFAULT_FONT.coverage as Ranges;
  const needed = [...charactersOf(texts)].filter(
    (point) => point <= 0xffff && !covers(defaultRanges, point),
  );
  if (!needed.length) return [];

  const { fonts } = await loadManifest();
  const order = fontOrder(needed, locale).filter(
    // A shaped script needs a shaper this build doesn't have yet.
    (id) => fonts[id] && !fonts[id].shaped,
  );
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
  return await Promise.all(
    list.map(async ({ id, n }) => {
      const [normal, bold] = await Promise.all([
        loadSlice(`${id}-${n}-400.ttf`),
        loadSlice(`${id}-${n}-700.ttf`),
      ]);
      const coverage = (slicesOf.get(id) as Ranges[])[n];
      return {
        family: `WaPdf-${id}-${n}`,
        normal,
        bold,
        cssFamily: PDF_FONT_FAMILY,
        unicodeRange: unicodeRange(coverage),
        coverage,
      };
    }),
  );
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
/** Text the default font draws whole, as almost every line is. */
const PLAIN = /^[ -\u017f\u2000-\u2027]*$/;

/**
 * Splits text into runs by the font each character is drawn in, as the
 * browser picked it in the layout: the element's own font where it has the
 * character, else "WaPdf", whose script faces are tried last declared first.
 * Right-to-left text comes out in visual order.
 */
export class FontPicker {
  private coverage = new Map<string, Ranges | undefined>();
  private faces: PdfFont[];

  constructor(fonts: PdfFont[]) {
    for (const font of fonts) {
      if (!font.cssFamily) this.coverage.set(font.family, font.coverage);
    }
    this.faces = fonts.filter((font) => font.cssFamily === PDF_FONT_FAMILY);
  }

  /** Whether any script font is there to pick: else nothing changes. */
  get active(): boolean {
    return this.faces.length > 0;
  }

  private pick(point: number, family: string): string {
    // The element's own font (a chat font choice), where it has the letter
    // or where nothing is known about it.
    if (family !== PDF_FONT_FAMILY) {
      const own = this.coverage.get(family);
      if (!own || covers(own, point)) return family;
    }
    const base = this.coverage.get(PDF_FONT_FAMILY);
    if (!base || covers(base, point)) return PDF_FONT_FAMILY;
    for (let i = this.faces.length - 1; i >= 0; i--) {
      const face = this.faces[i];
      if (face.coverage && covers(face.coverage, point)) return face.family;
    }
    return family;
  }

  /** The runs, or null where the text is one run in its own font. */
  runs(text: string, family: string, rtl = false): TextRun[] | null {
    if (!this.active || PLAIN.test(text)) return null;
    const visual = hasRtl(text) ? visualOrder(text, rtl) : text;
    const runs: TextRun[] = [];
    for (const character of visual) {
      const last = runs[runs.length - 1];
      const font =
        last && ATTACHED.test(character)
          ? last.family
          : this.pick(character.codePointAt(0) as number, family);
      if (last && last.family === font) last.text += character;
      else runs.push({ family: font, text: character });
    }
    if (visual === text && runs.length === 1 && runs[0].family === family) {
      return null;
    }
    return runs;
  }

  /** Marks the measured text that needs more than one font, or reordering. */
  apply(blocks: MeasuredBlock[]): void {
    if (!this.active) return;
    for (const block of blocks) {
      for (const item of [...block.items, ...block.continuationItems]) {
        if (item.kind !== "text") continue;
        const runs = this.runs(item.text, item.fontFamily, item.rtl);
        if (runs) item.runs = runs;
      }
    }
  }
}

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
    splitTextToSize: (text: string, width: number) =>
      doc.splitTextToSize(text, width),
    setFont(name: string, fontStyle?: string) {
      family = name;
      if (fontStyle) style = fontStyle;
      return doc.setFont(name, fontStyle);
    },
    text(text: unknown, x: number, y: number, options: any = {}) {
      const runs = typeof text === "string" ? picker.runs(text, family) : null;
      if (!runs) return doc.text(text, x, y, options);
      const widths = runs.map((run) => {
        doc.setFont(run.family, style);
        return doc.getTextWidth(run.text);
      });
      const total = widths.reduce((sum, width) => sum + width, 0);
      const { align, ...rest } = options;
      let left =
        align === "right" ? x - total : align === "center" ? x - total / 2 : x;
      runs.forEach((run, index) => {
        doc.setFont(run.family, style);
        doc.text(run.text, left, y, {
          ...rest,
          isInputVisual: true,
          isOutputVisual: true,
        });
        left += widths[index];
      });
      return doc.setFont(family, style);
    },
  };
}
