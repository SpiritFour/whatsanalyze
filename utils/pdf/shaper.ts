import { Blob, Buffer, Face, Font, shape } from "harfbuzzjs";
import type { GlyphPiece } from "~/utils/pdf/measure";

/**
 * Shapes the PDF's Thai and Devanagari (Hindi) text with HarfBuzz: which
 * glyphs a run is drawn with and where each goes. A vowel sign moves before
 * its consonant, two consonants join into one glyph, a tone mark climbs over
 * a vowel mark. jsPDF draws one glyph per character, so the page shapes and
 * the writer draws the glyphs it gets (utils/pdf/emit.ts).
 *
 * Loaded by utils/pdf/scriptFonts.ts with a dynamic import, only for a chat
 * with those letters: harfbuzzjs's script and its wasm stay out of the page
 * and out of the PDF writer for everyone else.
 */

/** A run's glyphs, in pieces drawn with one call each (see GlyphPiece). */
export interface ShapedRun {
  pieces: GlyphPiece[];
  /** The run's advance, em. */
  width: number;
}

export interface Shaper {
  shape(_text: string): ShapedRun;
}

/** Runs shaped before, per font: a chat says the same words often. */
const CACHE_SIZE = 4000;

export function openShaper(bytes: Uint8Array, puaBase: number): Shaper {
  const face = new Face(new Blob(bytes));
  const font = new Font(face);
  const upem = face.upem;
  const buffer = new Buffer();
  const cache = new Map<string, ShapedRun>();

  return {
    shape(text: string): ShapedRun {
      const cached = cache.get(text);
      if (cached) return cached;

      buffer.reset();
      buffer.addText(text);
      // Script and direction from the text: Thai or Devanagari, left to right.
      buffer.guessSegmentProperties();
      shape(font, buffer);

      const pieces: GlyphPiece[] = [];
      // Where the open piece's next glyph would go at its own advance, in
      // font units; NaN once a placed glyph has closed it.
      let open = NaN;
      let pen = 0;
      for (const glyph of buffer.getGlyphInfosAndPositions()) {
        const id = glyph.codepoint;
        const advance = font.glyphHAdvance(id);
        if (id === 0) {
          // A character the font has no glyph for: a gap, as in the layout.
          open = NaN;
          pen += glyph.xAdvance ?? advance;
          continue;
        }
        const character = String.fromCharCode(puaBase + id);
        const placed = glyph.xOffset !== 0 || glyph.yOffset !== 0;
        if (!placed && pen === open) {
          pieces[pieces.length - 1][2] += character;
          open += advance;
        } else {
          pieces.push([
            (pen + glyph.xOffset) / upem,
            glyph.yOffset / upem,
            character,
          ]);
          open = placed ? NaN : pen + advance;
        }
        pen += glyph.xAdvance ?? advance;
      }

      const run = { pieces, width: pen / upem };
      if (cache.size >= CACHE_SIZE) cache.clear();
      cache.set(text, run);
      return run;
    },
  };
}
