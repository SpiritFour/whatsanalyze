import type jsPDF from "jspdf";
import type { PdfFont } from "~/utils/pdf/fonts";
import type { TextRun } from "~/utils/pdf/measure";

/** Marks what is drawn in between as standing for a text (ActualText). */
interface TextMarker {
  begin(_text: string): void;
  end(): void;
}

/** What drawing glyphs needs of a document: jsPDF, or the furniture's. */
interface TextDoc {
  text(_text: string, _x: number, _y: number, _options?: object): unknown;
}

/**
 * Draws a shaped run (utils/pdf/shaper.ts) from x on the baseline y, each
 * piece of glyphs where HarfBuzz placed it, in the run's font, already set.
 * `em` is the font size in the document's unit.
 */
export function drawGlyphs(
  doc: TextDoc,
  run: TextRun,
  x: number,
  y: number,
  em: number,
  options: object,
  marker?: TextMarker,
): void {
  for (const { text, pieces } of run.glyphs ?? []) {
    if (text !== null) marker?.begin(text);
    for (const [dx, dy, glyphs] of pieces) {
      doc.text(glyphs, x + dx * em, y - dy * em, options);
    }
    if (text !== null) marker?.end();
  }
}

/** Text as a PDF text string: UTF-16, big-endian, marked so, in hex. */
export function pdfTextString(text: string): string {
  let hex = "FEFF";
  for (let i = 0; i < text.length; i++) {
    hex += text.charCodeAt(i).toString(16).toUpperCase().padStart(4, "0");
  }
  return `<${hex}>`;
}

const PUA_FIRST = 0xe000;
const PUA_LAST = 0xf8ff;

/** The letter each glyph id stands for, by font family and style. */
export type GlyphLetters = Record<
  string,
  Record<"normal" | "bold", Map<number, string>>
>;

/**
 * The shaped fonts' glyphs mapped back to letters for a reader copying the
 * text, before the document is written. jsPDF maps each glyph to the
 * character it was drawn as, here a private use one; a glyph that is a
 * letter's own gets the letter back. One a shaper made of several (a
 * conjunct) maps to none: the run's ActualText carries its letters. Arabic's
 * shaper says which letter each joined form is (`known`).
 */
export function restoreGlyphText(
  doc: jsPDF,
  fonts: PdfFont[],
  known: GlyphLetters = {},
): void {
  for (const font of fonts) {
    if (!font.shaped) continue;
    for (const style of ["normal", "bold"] as const) {
      const metadata = (doc as any).getFont(font.family, style)?.metadata;
      const toUnicode: Record<string, number> | undefined = metadata?.toUnicode;
      const codeMap: Record<string, number> | undefined =
        metadata?.cmap?.unicode?.codeMap;
      if (!toUnicode || !codeMap) continue;
      const letters = new Map<number, number>();
      for (const [code, glyph] of Object.entries(codeMap)) {
        const point = Number(code);
        if (point >= PUA_FIRST && point <= PUA_LAST) continue;
        if (!letters.has(glyph)) letters.set(glyph, point);
      }
      for (const [glyph, code] of Object.entries(toUnicode)) {
        if (code < PUA_FIRST || code > PUA_LAST) continue;
        const letter =
          known[font.family]?.[style].get(Number(glyph))?.charCodeAt(0) ??
          letters.get(Number(glyph));
        if (letter === undefined) delete toUnicode[glyph];
        else toUnicode[glyph] = letter;
      }
    }
  }
}
