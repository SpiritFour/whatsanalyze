// harfbuzzjs's own entry module starts HarfBuzz with a top-level await,
// and one such module anywhere in the build turns off Rolldown's chunk
// merging for every page (more, smaller scripts on each first load). Its
// Emscripten factory has none, so this talks to the wasm through it
// directly, with the few calls the shaper needs (the ones harfbuzzjs's own
// Blob, Face, Font, Buffer and shape() make). The alias is in nuxt.config.js;
// the package is pinned, as these are its internals.
import createHarfBuzz from "#harfbuzz";
import type { GlyphPiece } from "~/utils/pdf/measure";

/**
 * Shapes the PDF's Thai and Devanagari (Hindi) text with HarfBuzz: which
 * glyphs a run is drawn with and where each goes. A vowel sign moves before
 * its consonant, two consonants join into one glyph, a tone mark climbs over
 * a vowel mark. jsPDF draws one glyph per character, so the page shapes and
 * the writer draws the glyphs it gets (utils/pdf/emit.ts).
 *
 * Loaded by utils/pdf/scriptFonts.ts with a dynamic import, only for a chat
 * with those letters: HarfBuzz's script and its wasm stay out of the page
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

interface HarfBuzz {
  wasmExports: Record<string, (..._args: number[]) => number>;
  HEAPU8: Uint8Array;
  HEAPU16: Uint16Array;
  HEAPU32: Uint32Array;
  HEAP32: Int32Array;
}

/** hb_memory_mode_t: HarfBuzz may use the bytes where they are. */
const MEMORY_MODE_WRITABLE = 2;
/** Runs shaped before, per font: a chat says the same words often. */
const CACHE_SIZE = 4000;

let harfBuzz: Promise<HarfBuzz> | null = null;

/** Starts HarfBuzz (downloads and compiles its wasm) once. */
export function loadHarfBuzz(): Promise<HarfBuzz> {
  if (!harfBuzz) {
    harfBuzz = createHarfBuzz() as unknown as Promise<HarfBuzz>;
    harfBuzz.catch(() => (harfBuzz = null));
  }
  return harfBuzz;
}

/**
 * A shaper for one font file. Its bytes stay in HarfBuzz's memory for as
 * long as the page is open: utils/pdf/scriptFonts.ts opens each file once.
 */
export function openShaper(
  hb: HarfBuzz,
  bytes: Uint8Array,
  puaBase: number,
): Shaper {
  const call = hb.wasmExports;
  const data = call.malloc(bytes.byteLength);
  hb.HEAPU8.set(bytes, data);
  const blob = call.hb_blob_create(
    data,
    bytes.byteLength,
    MEMORY_MODE_WRITABLE,
    0,
    0,
  );
  const face = call.hb_face_create(blob, 0);
  const upem = call.hb_face_get_upem(face);
  const font = call.hb_font_create(face);
  const buffer = call.hb_buffer_create();
  const cache = new Map<string, ShapedRun>();

  return {
    shape(text: string): ShapedRun {
      const cached = cache.get(text);
      if (cached) return cached;

      call.hb_buffer_reset(buffer);
      const utf16 = call.malloc(text.length * 2);
      for (let i = 0; i < text.length; i++) {
        hb.HEAPU16[utf16 / 2 + i] = text.charCodeAt(i);
      }
      call.hb_buffer_add_utf16(buffer, utf16, text.length, 0, text.length);
      call.free(utf16);
      // Script and direction from the text: Thai or Devanagari, left to right.
      call.hb_buffer_guess_segment_properties(buffer);
      call.hb_shape(font, buffer, 0, 0);

      const count = call.hb_buffer_get_length(buffer);
      // Five 32-bit words a glyph: id, mask, cluster, …; and x advance,
      // y advance, x offset, y offset, ….
      const infos = call.hb_buffer_get_glyph_infos(buffer, 0) / 4;
      const positions = call.hb_buffer_get_glyph_positions(buffer, 0) / 4;

      const pieces: GlyphPiece[] = [];
      // Where the open piece's next glyph would go at its own advance, in
      // font units; NaN once a placed glyph has closed it.
      let open = NaN;
      let pen = 0;
      for (let i = 0; i < count; i++) {
        const id = hb.HEAPU32[infos + i * 5];
        const xAdvance = hb.HEAP32[positions + i * 5];
        const xOffset = hb.HEAP32[positions + i * 5 + 2];
        const yOffset = hb.HEAP32[positions + i * 5 + 3];
        if (id === 0) {
          // A character the font has no glyph for: a gap, as in the layout.
          open = NaN;
          pen += xAdvance;
          continue;
        }
        const advance = call.hb_font_get_glyph_h_advance(font, id);
        const character = String.fromCharCode(puaBase + id);
        const placed = xOffset !== 0 || yOffset !== 0;
        if (!placed && pen === open) {
          pieces[pieces.length - 1][2] += character;
          open += advance;
        } else {
          pieces.push([(pen + xOffset) / upem, yOffset / upem, character]);
          open = placed ? NaN : pen + advance;
        }
        pen += xAdvance;
      }

      const run = { pieces, width: pen / upem };
      if (cache.size >= CACHE_SIZE) cache.clear();
      cache.set(text, run);
      return run;
    },
  };
}
