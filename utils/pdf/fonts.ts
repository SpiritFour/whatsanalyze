import type jsPDF from "jspdf";
import myFont from "~/assets/pdf-fonts/Helvetica.js";
import { FONT_COVERAGE } from "~/utils/pdf/chatFontCoverage";

/**
 * Fonts, shared by both halves of the pipeline.
 *
 * The layout pass measures text with the browser and the emit pass draws it
 * with jsPDF. Those two only agree if they use the same font file, so each
 * font's TTF is registered with jsPDF and declared as an @font-face in the
 * layout document, from the same bytes. Two different files would make every
 * measured x-position drift against the glyphs actually drawn.
 *
 * "WaPdf" is always there; a document can add more (the chat tool's font
 * choice, utils/pdf/chatFonts.ts, and the fonts for scripts "WaPdf" has no
 * letters for, utils/pdf/scriptFonts.ts).
 */

export const PDF_FONT_FAMILY = "WaPdf";
/** Bold letters its bold weight lacks (utils/pdf/scriptFonts.ts). */
export const BOLD_FALLBACK_FAMILY = "WaPdf-stroked";

export interface PdfFont {
  /** The jsPDF family name, and the CSS one unless `cssFamily` says else. */
  family: string;
  /** Base64 TTF data for the 400 and 700 weights. */
  normal: string;
  bold: string;
  /**
   * The CSS family this font is a face of in the layout. The script fonts
   * are faces of "WaPdf", each for its own characters (`unicodeRange`), so
   * every stylesheet that says "WaPdf" gets them without knowing.
   */
  cssFamily?: string;
  /** The characters the face is used for, as a CSS unicode-range. */
  unicodeRange?: string;
  /**
   * The code points the font has glyphs for, as [first, last] ranges: how
   * the PDF picks the font for each character the way the browser did. Left
   * out, the font is taken to have all of them.
   */
  coverage?: Array<[number, number]>;
  /**
   * Thai, Devanagari or Arabic: text in it is drawn as the glyphs HarfBuzz picks,
   * each named by a private use character (utils/pdf/shaper.ts).
   */
  shaped?: boolean;
  /**
   * A bold face only, whose `bold` is a regular weight: the PDF thickens its
   * letters with a stroke (utils/pdf/scriptFonts.ts, `BOLD_FALLBACK`).
   */
  stroked?: boolean;
}

export const DEFAULT_FONT: PdfFont = {
  family: PDF_FONT_FAMILY,
  normal: myFont.normal,
  bold: myFont.bold,
  coverage: FONT_COVERAGE.default,
};

export function registerPdfFonts(doc: jsPDF, fonts: PdfFont[]): void {
  for (const font of fonts) {
    // Distinct VFS filenames per weight: writing both to one name leaves
    // jsPDF resolving "normal" to whichever was added last.
    // Written into the file even if unused, so only once it is drawn
    // (utils/pdf/emit.ts).
    if (font.stroked) continue;
    doc.addFileToVFS(`${font.family}-normal.ttf`, font.normal);
    doc.addFont(`${font.family}-normal.ttf`, font.family, "normal");
    doc.addFileToVFS(`${font.family}-bold.ttf`, font.bold);
    doc.addFont(`${font.family}-bold.ttf`, font.family, "bold");
  }
  doc.setFont(PDF_FONT_FAMILY, "normal");
}

/**
 * @font-face rules for the layout document, from the embedded bytes. Faces
 * of one family that cover the same character: the browser takes the one
 * declared last, so the script fonts come in reverse order of preference
 * (see utils/pdf/scriptFonts.ts).
 */
export function fontFaceCss(fonts: PdfFont[]): string {
  return fonts
    .map((font) =>
      [
        [400, font.normal],
        [700, font.bold],
      ]
        .filter(([weight]) => weight === 700 || !font.stroked)
        .map(
          ([weight, data]) => `
@font-face {
  font-family: "${font.cssFamily ?? font.family}";
  font-style: normal;
  font-weight: ${weight};
  src: url(data:font/truetype;charset=utf-8;base64,${data}) format("truetype");${
    font.unicodeRange ? `\n  unicode-range: ${font.unicodeRange};` : ""
  }
}`,
        )
        .join(""),
    )
    .join("");
}

export function pdfFontFaceCss(): string {
  return fontFaceCss([DEFAULT_FONT]);
}
