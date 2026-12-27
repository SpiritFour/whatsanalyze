/**
 * Right-to-left text, in the order it is drawn.
 *
 * The browser lays out Hebrew and Arabic right to left, with the Latin words
 * and the numbers in them left to right; the PDF writer draws each string
 * left to right. So the page asks the Unicode bidirectional algorithm which
 * way every character of a paragraph runs (bidi-js, the whole algorithm with
 * WhatsApp's own direction marks around names and numbers), and cuts the
 * text where the direction changes. A stretch that runs one way is measured
 * where the browser put it and drawn as one.
 *
 * bidi-js loads with the script fonts, only for text that needs it
 * (utils/pdf/scriptFonts.ts): `loadBidi()` first, then the rest is
 * synchronous. Until then all text counts as left to right.
 *
 * Plain JS so Jest can test it.
 */

const RTL =
  /[\p{Script=Hebrew}\p{Script=Arabic}\p{Script=Syriac}\p{Script=Thaana}\p{Script=Nko}\u0660-\u0669\u060c\u061b\u061f\u200f\u202b\u202e\u2067]/u;
const MARK = /[\p{M}\u200c\u200d]/u;

let bidi = null;
let loading = null;

export function loadBidi() {
  loading ??= import("bidi-js").then((module) => {
    bidi = module.default();
  });
  // A failed download may be retried with the next export.
  loading.catch(() => (loading = null));
  return loading;
}

/** Does this text hold anything that runs right to left? */
export function hasRtl(text) {
  return RTL.test(text);
}

/**
 * The embedding level of every UTF-16 unit of `text`: odd ones run right to
 * left. `rtl` is the paragraph's own direction (CSS `direction`). Null for
 * text that runs left to right throughout.
 */
export function bidiLevels(text, rtl) {
  if (!bidi || (!rtl && !hasRtl(text))) return null;
  return bidi.getEmbeddingLevels(text, rtl ? "rtl" : "ltr").levels;
}

/**
 * The stretches of `text` between `from` and `to` that run one way, in
 * reading order, as [from, to, level].
 */
export function stretches(levels, from, to) {
  const found = [];
  for (let i = from; i < to; i++) {
    const last = found[found.length - 1];
    if (last && last[2] === levels[i]) last[1] = i + 1;
    else found.push([i, i + 1, levels[i]]);
  }
  return found;
}

/**
 * One line as the parts it is drawn in, left to right, each running one way:
 * `{ text, rtl }`, the text in reading order.
 */
export function visualParts(text, rtl = false) {
  const levels = bidiLevels(text, rtl);
  if (!levels) return [{ text, rtl: false }];
  const parts = stretches(levels, 0, text.length);
  const highest = Math.max(...parts.map(([, , level]) => level));
  // Reverse every run at each level and above, highest first (rule L2).
  for (let level = highest; level >= 1; level--) {
    for (let i = 0; i < parts.length; i++) {
      if (parts[i][2] < level) continue;
      let end = i;
      while (end < parts.length && parts[end][2] >= level) end++;
      parts.splice(i, end - i, ...parts.slice(i, end).reverse());
      i = end;
    }
  }
  return parts.map(([from, to, level]) => ({
    text: text.slice(from, to),
    rtl: level % 2 === 1,
  }));
}

/**
 * Right-to-left text for a writer that draws one glyph per character, left
 * to right: reversed, with brackets mirrored and every mark still behind its
 * letter. Not for Arabic, whose letters join (utils/pdf/shaper.ts).
 */
export function reversed(text) {
  const units = [];
  for (const character of text) {
    if (units.length && MARK.test(character)) {
      units[units.length - 1] += character;
    } else {
      units.push(bidi?.getMirroredCharacter(character) ?? character);
    }
  }
  return units.reverse().join("");
}
