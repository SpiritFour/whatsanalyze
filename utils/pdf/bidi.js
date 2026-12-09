/**
 * Right-to-left text in the order it is drawn.
 *
 * The browser lays out Hebrew (and Arabic) right to left; jsPDF draws each
 * string left to right, glyph after glyph. So a run with right-to-left letters
 * is handed to jsPDF in visual order: the Unicode bidirectional algorithm,
 * cut down to what a chat line needs (no explicit embeddings or isolates).
 * Letters with their combining marks move as one, so a point stays on its
 * letter, and brackets are mirrored inside right-to-left text.
 *
 * Plain JS so Jest can test it.
 */

const RTL = /[\u0590-\u08ff\ufb1d-\ufdff\ufe70-\ufefc]/;
const STRONG_RTL =
  /[\p{Script=Hebrew}\p{Script=Arabic}\p{Script=Syriac}\p{Script=Thaana}\p{Script=Nko}]/u;
const LETTER = /[\p{L}\p{Nl}]/u;
const DIGIT = /\p{Nd}/u;
const MARK = /[\p{M}\u200c\u200d]/u;
const MIRROR = {
  "(": ")",
  ")": "(",
  "[": "]",
  "]": "[",
  "{": "}",
  "}": "{",
  "<": ">",
  ">": "<",
  "«": "»",
  "»": "«",
};

/** Does this text hold any right-to-left letters? */
export function hasRtl(text) {
  return RTL.test(text);
}

/** Letters with the marks that follow them, as units. */
function clusters(text) {
  const units = [];
  for (const character of text) {
    if (units.length && MARK.test(character))
      units[units.length - 1] += character;
    else units.push(character);
  }
  return units;
}

function typeOf(unit) {
  const first = String.fromCodePoint(unit.codePointAt(0));
  if (STRONG_RTL.test(first)) return "R";
  if (DIGIT.test(first)) return "EN";
  if (LETTER.test(first)) return "L";
  return "N";
}

/**
 * `text` (logical order) in visual order, for a paragraph that runs right to
 * left (`rtl`) or left to right.
 */
export function visualOrder(text, rtl) {
  if (!hasRtl(text)) return text;
  const units = clusters(text);
  const types = units.map(typeOf);
  const base = rtl ? "R" : "L";

  // Neutrals take the direction of the strong letters on both sides when
  // those agree (numbers count as right-to-left here), else the paragraph's.
  const strong = (type) => (type === "EN" ? "R" : type);
  for (let i = 0; i < types.length; i++) {
    if (types[i] !== "N") continue;
    let end = i;
    while (end < types.length && types[end] === "N") end++;
    const before = i > 0 ? strong(types[i - 1]) : base;
    const after = end < types.length ? strong(types[end]) : base;
    const resolved = before === after ? before : base;
    for (let j = i; j < end; j++) types[j] = resolved;
    i = end - 1;
  }

  // Embedding levels, then reverse every run at each odd level and above.
  const levels = types.map((type) => {
    if (!rtl) return type === "R" ? 1 : type === "EN" ? 2 : 0;
    return type === "R" ? 1 : 2;
  });
  // A number in left-to-right text keeps level 0 unless it follows RTL.
  if (!rtl) {
    for (let i = 0; i < types.length; i++) {
      if (types[i] !== "EN") continue;
      let j = i - 1;
      while (j >= 0 && types[j] === "EN") j--;
      if (j < 0 || types[j] !== "R") levels[i] = 0;
    }
  }
  const order = units.map((_, i) => i);
  const highest = Math.max(...levels);
  for (let level = highest; level >= 1; level--) {
    for (let i = 0; i < order.length; i++) {
      if (levels[order[i]] < level) continue;
      let end = i;
      while (end < order.length && levels[order[end]] >= level) end++;
      const reversed = order.slice(i, end).reverse();
      order.splice(i, end - i, ...reversed);
      i = end - 1;
    }
  }
  return order
    .map((index) => {
      const unit = units[index];
      return levels[index] % 2 === 1 && MIRROR[unit] ? MIRROR[unit] : unit;
    })
    .join("");
}
