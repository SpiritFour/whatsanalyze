// harfbuzzjs's own entry module starts HarfBuzz with a top-level await,
// and one such module anywhere in the build turns off Rolldown's chunk
// merging for every page (more, smaller scripts on each first load). Its
// Emscripten factory has none, so this talks to the wasm through it
// directly, with the few calls the shaper needs (the ones harfbuzzjs's own
// Blob, Face, Font, Buffer and shape() make). The alias is in nuxt.config.js;
// the package is pinned, as these are its internals.
import createHarfBuzz from "#harfbuzz";
import type { GlyphSpan } from "~/utils/pdf/measure";

/**
 * Shapes the PDF's Thai, Devanagari (Hindi) and Arabic text with HarfBuzz:
 * which glyphs a run is drawn with and where each goes. A vowel sign moves
 * before its consonant, two consonants join into one glyph, a tone mark climbs
 * over a vowel mark, an Arabic letter joins the ones beside it. jsPDF draws one glyph per character, so the page shapes and
 * the writer draws the glyphs it gets (utils/pdf/emit.ts).
 *
 * Loaded by utils/pdf/scriptFonts.ts with a dynamic import, only for a chat
 * with those letters: HarfBuzz's script and its wasm stay out of the page
 * and out of the PDF writer for everyone else.
 */

/** A run's glyphs, in pieces drawn with one call each (see GlyphPiece). */
export interface ShapedRun {
  spans: GlyphSpan[];
  /** The run's advance, em. */
  width: number;
}

export interface Shaper {
  /** `rtl`: the text runs right to left. Its glyphs come left to right. */
  shape(_text: string, _rtl?: boolean): ShapedRun;
  /**
   * Arabic: the letter each glyph id stands for, as the runs shaped so far
   * use them. For the font's table a reader copies by (restoreGlyphText).
   */
  letters?: Map<number, string>;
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
/** hb_direction_t. */
const LEFT_TO_RIGHT = 4;
const RIGHT_TO_LEFT = 5;
/** hb_buffer_cluster_level_t: a mark is told apart from its letter. */
const MONOTONE_CHARACTERS = 1;
/**
 * What the layout turns off as well (baseCss in utils/pdf/document.ts:
 * `font-kerning: none`, `font-variant-ligatures: none`), so both use the same
 * glyphs. The joined forms and lam-alef are not optional and stay.
 */
const LAYOUT_OFF = ["kern", "liga", "clig", "dlig", "hlig", "calt"];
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
  isArabic = false,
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
  const arabic = isArabic ? new ArabicLetters(bytes) : null;
  const cache = new Map<string, ShapedRun>();
  // hb_feature_t: tag, value (0 is off), and the text it is for (all of it).
  const features = isArabic ? LAYOUT_OFF : [];
  const featureList = features.length ? call.malloc(features.length * 16) : 0;
  features.forEach((tag, i) => {
    const value = [...tag].reduce((sum, c) => sum * 256 + c.charCodeAt(0), 0);
    hb.HEAPU32.set([value, 0, 0, 0xffffffff], featureList / 4 + i * 4);
  });

  return {
    letters: arabic?.letters,
    shape(text: string, rtl = false): ShapedRun {
      const key = rtl ? `\u200f${text}` : text;
      const cached = cache.get(key);
      if (cached) return cached;

      call.hb_buffer_reset(buffer);
      const utf16 = call.malloc(text.length * 2);
      for (let i = 0; i < text.length; i++) {
        hb.HEAPU16[utf16 / 2 + i] = text.charCodeAt(i);
      }
      call.hb_buffer_add_utf16(buffer, utf16, text.length, 0, text.length);
      call.free(utf16);
      // Script and direction from the text. Not Arabic's direction: numbers in
      // Arabic digits run left to right (١٢٫٥٠), punctuation names none.
      call.hb_buffer_guess_segment_properties(buffer);
      if (arabic) {
        call.hb_buffer_set_direction(
          buffer,
          rtl ? RIGHT_TO_LEFT : LEFT_TO_RIGHT,
        );
        call.hb_buffer_set_cluster_level(buffer, MONOTONE_CHARACTERS);
      }
      call.hb_shape(font, buffer, featureList, features.length);

      const count = call.hb_buffer_get_length(buffer);
      // Five 32-bit words a glyph: id, mask, cluster, …; and x advance,
      // y advance, x offset, y offset, ….
      const infos = call.hb_buffer_get_glyph_infos(buffer, 0) / 4;
      const positions = call.hb_buffer_get_glyph_positions(buffer, 0) / 4;

      // Thai and Devanagari: the whole run stands for its text. Arabic: letter
      // by letter, left to right as they are drawn, which is how readers
      // expect right-to-left text and turn it around when it is copied.
      const spans: GlyphSpan[] = arabic ? [] : [{ text, pieces: [] }];

      // Where the open piece's next glyph would go at its own advance, in
      // font units; NaN once a placed glyph has closed it.
      let open = NaN;
      let pen = 0;
      const draw = ({ id, xAdvance, xOffset, yOffset }: ShapedGlyph) => {
        // A character the font has no glyph for: a gap, as in the layout.
        if (id === 0) open = NaN;
        else {
          const { pieces } = spans[spans.length - 1];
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
        }
        pen += xAdvance;
      };

      const glyphs: ShapedGlyph[] = [];
      for (let i = 0; i < count; i++) {
        glyphs.push({
          id: hb.HEAPU32[infos + i * 5],
          cluster: hb.HEAPU32[infos + i * 5 + 2],
          xAdvance: hb.HEAP32[positions + i * 5],
          xOffset: hb.HEAP32[positions + i * 5 + 2],
          yOffset: hb.HEAP32[positions + i * 5 + 3],
        });
      }
      if (!arabic) glyphs.forEach(draw);
      else {
        for (const { letters, parts } of lettersOf(text, glyphs)) {
          const whole = arabic.whole(parts);
          const own = whole.length === 1 && arabic.owns(whole[0].id, letters);
          if (!own || spans.at(-1)?.text !== null) {
            spans.push({ text: own ? null : letters, pieces: [] });
            open = NaN;
          }
          // A letter of several glyphs: itself before its dots, so a reader
          // finds the text where the letter is.
          const base = whole.length > 1 ? whole.pop() : null;
          if (base?.xAdvance) {
            draw({ ...base, xAdvance: 0 });
            whole.forEach(draw);
            pen += base.xAdvance;
          } else {
            if (base) whole.push(base);
            whole.forEach(draw);
          }
        }
      }

      const run = { spans, width: pen / upem };
      if (cache.size >= CACHE_SIZE) cache.clear();
      cache.set(key, run);
      return run;
    },
  };
}

interface ShapedGlyph {
  id: number;
  /** Where in the text the letter it draws starts. */
  cluster: number;
  xAdvance: number;
  xOffset: number;
  yOffset: number;
}

/** A shaped run letter by letter, in the order they are drawn. */
function lettersOf(text: string, glyphs: ShapedGlyph[]) {
  const starts = [...new Set(glyphs.map((glyph) => glyph.cluster))].sort(
    (a, b) => a - b,
  );
  const found: Array<{ letters: string; parts: ShapedGlyph[] }> = [];
  let cluster = -1;
  for (const glyph of glyphs) {
    if (glyph.cluster !== cluster) {
      cluster = glyph.cluster;
      const next = starts[starts.indexOf(cluster) + 1];
      found.push({ letters: text.slice(cluster, next), parts: [] });
    }
    found[found.length - 1].parts.push(glyph);
  }
  return found;
}

/**
 * What an Arabic font's glyphs say about letters, so that a reader copying or
 * searching the PDF finds words. Not every reader knows ActualText, and some
 * turn it around with the line, so a letter is best one glyph that maps back
 * to it. HarfBuzz builds dotted letters of two (a stroke and its dots), for
 * which the font also has one glyph made of the same two in the same places.
 */
class ArabicLetters {
  /** Glyph id to the letter it stands for, in every word it is used in. */
  readonly letters = new Map<number, string>();
  private wholes: Map<string, number>;

  constructor(bytes: Uint8Array) {
    this.wholes = compositeGlyphs(bytes);
  }

  /** A letter's glyphs as the one glyph made of them, where there is one. */
  whole(parts: ShapedGlyph[]): ShapedGlyph[] {
    if (parts.length < 2) return parts;
    const base = parts.find((part) => part.xAdvance !== 0);
    // Only marks before their letter (right to left) keep these offsets.
    if (!base || base !== parts[parts.length - 1]) return parts;
    const id = this.wholes.get(
      partsKey(parts.map((part) => [part.id, part.xOffset, part.yOffset])),
    );
    return id === undefined ? parts : [{ ...base, id }];
  }

  /**
   * Whether this glyph stands for this letter wherever it is used. A shape two
   * letters share (Arabic and Persian yeh inside a word) is the first one's
   * that a chat uses; the other then says who it is (ActualText).
   */
  owns(glyph: number, letter: string): boolean {
    if (letter.length !== 1) return false;
    if (!this.letters.has(glyph)) this.letters.set(glyph, letter);
    return this.letters.get(glyph) === letter;
  }
}

const partsKey = (parts: Array<[number, number, number]>) =>
  parts
    .map((part) => part.join())
    .sort()
    .join(" ");

/** The font's glyphs that are made of others, by those and their places. */
function compositeGlyphs(bytes: Uint8Array): Map<string, number> {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const tables = new Map<string, number>();
  for (let i = 0; i < view.getUint16(4); i++) {
    const record = 12 + i * 16;
    const tag = String.fromCharCode(...bytes.subarray(record, record + 4));
    tables.set(tag, view.getUint32(record + 8));
  }
  const table = (tag: string) => tables.get(tag) as number;
  const longLoca = view.getInt16(table("head") + 50) === 1;
  const loca = table("loca");
  const at = (glyph: number) =>
    longLoca
      ? view.getUint32(loca + glyph * 4)
      : view.getUint16(loca + glyph * 2) * 2;

  const found = new Map<string, number>();
  const count = view.getUint16(table("maxp") + 4);
  for (let glyph = 0; glyph < count; glyph++) {
    let offset = table("glyf") + at(glyph);
    // A negative number of outlines: made of other glyphs.
    if (at(glyph + 1) <= at(glyph) || view.getInt16(offset) >= 0) continue;
    offset += 10;
    const parts: Array<[number, number, number]> = [];
    let flags: number;
    let plain = true;
    do {
      flags = view.getUint16(offset);
      const id = view.getUint16(offset + 2);
      const words = flags & 0x0001;
      parts.push(
        words
          ? [id, view.getInt16(offset + 4), view.getInt16(offset + 6)]
          : [id, view.getInt8(offset + 4), view.getInt8(offset + 5)],
      );
      offset += words ? 8 : 6;
      // Placed by offsets (0x0002), at their own size.
      if (!(flags & 0x0002) || flags & 0x00c8) plain = false;
    } while (plain && flags & 0x0020);
    const key = partsKey(parts);
    if (plain && !found.has(key)) found.set(key, glyph);
  }
  return found;
}
