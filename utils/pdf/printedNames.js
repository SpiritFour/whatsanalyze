/**
 * People's names as the PDF prints them.
 *
 * A name may have letters none of the PDF's fonts has: "꧁Anna꧂", "𝓢𝓪𝓻𝓪𝓱", or
 * a contact kept in Amharic in an English chat. One such name is no reason to
 * refuse the PDF of a chat it can print, but it must not come out blank
 * either. So the name is printed
 *
 * - in plain letters where the fancy ones have them (𝓢𝓪𝓻𝓪𝓱 is Sarah),
 * - without what can't be drawn where at least half of its letters stay,
 * - as "Person 2" otherwise: part of a name could be somebody else's.
 *
 * No two people end up with the same name. The preview on screen uses the
 * same names, and the PDF dialog lists them before anyone pays.
 *
 * Plain JS, with the fonts' ranges passed in, so Jest can test it; the chat
 * side is utils/pdf/pdfScriptGap.ts.
 */

const hex = (point) => `\\u{${point.toString(16)}}`;

/** Ranges of code points as the inside of a regular expression's class. */
export function rangesClass(ranges) {
  return ranges
    .map(([first, last]) =>
      first === last ? hex(first) : `${hex(first)}-${hex(last)}`,
    )
    .join("");
}

const LETTER = /[\p{L}\p{N}]/u;
const MARK = /\p{M}/u;

const patterns = new WeakMap();

/**
 * One character the PDF can draw, or that leaves no gap: emoji (artwork, see
 * utils/pdf/emoji.ts) with the parts they are built from, spaces, and
 * invisible direction marks.
 */
function drawablePattern(ranges) {
  let pattern = patterns.get(ranges);
  if (!pattern) {
    pattern = new RegExp(
      `^[${rangesClass(ranges)}\\p{Extended_Pictographic}\\p{Emoji_Modifier}\\p{Regional_Indicator}\\p{Cf}\\s\\ufe0e\\ufe0f\\u20e3]$`,
      "u",
    );
    patterns.set(ranges, pattern);
  }
  return pattern;
}

/** The plain letters of a fancy one, where the PDF can draw those. */
function plainLetters(character, drawable) {
  const plain = character.normalize("NFKC");
  return plain !== character && [...plain].every((c) => drawable.test(c))
    ? plain
    : "";
}

/** Letters outside the Basic Multilingual Plane, as fancy ones are. */
const FANCY = /[\u{1d400}-\u{1d7ff}]/u;

/**
 * Text with its mathematical letters and digits (𝓗𝓲, 𝟐𝟎) as plain ones: no
 * PDF font has them, so they would leave a gap.
 */
export function withoutFancyLetters(text) {
  if (!FANCY.test(text)) return text;
  return text.replace(new RegExp(FANCY, "gu"), (c) => c.normalize("NFKC"));
}

/**
 * What of a name can be drawn; the name itself if all of it can, and "" if
 * too little is left to tell who it is.
 */
export function drawableName(name, ranges) {
  const drawable = drawablePattern(ranges);
  let kept = "";
  let changed = false;
  let letters = 0;
  let lost = 0;
  let afterLost = false;
  for (const character of name) {
    const isLetter = LETTER.test(character);
    if (isLetter) letters++;
    if (afterLost && (MARK.test(character) || character === "\u200d")) {
      // The mark of a letter that is gone.
      changed = true;
      continue;
    }
    const drawn = drawable.test(character)
      ? character
      : plainLetters(character, drawable);
    if (drawn !== character) changed = true;
    if (!drawn && isLetter) lost++;
    afterLost = !drawn;
    kept += drawn;
  }
  if (!changed) return name;
  kept = kept
    .replace(/\(\s*\)|\[\s*\]|\{\s*\}/g, "")
    .replace(/\s+/g, " ")
    .trim();
  if (lost * 2 > letters) return "";
  // Something to read must be left: a letter, a number or an emoji.
  return /[\p{L}\p{N}\p{Extended_Pictographic}\p{Regional_Indicator}]/u.test(
    kept,
  )
    ? kept
    : "";
}

/**
 * The names the PDF prints differently, as { name: printed name }. `person`
 * is the reader's word for "Person"; the number is the person's place in
 * `names`.
 */
export function printedNames(names, ranges, person = "Person") {
  const printed = Object.create(null);
  const taken = new Set();
  const changed = [];
  names.forEach((name, index) => {
    const drawn = drawableName(name, ranges);
    if (drawn === name) taken.add(name);
    else changed.push([name, drawn, index + 1]);
  });
  for (const [name, drawn, place] of changed) {
    let unique = drawn || `${person} ${place}`;
    for (let n = 2; taken.has(unique); n++) {
      // "Sarah 2", or the next number nobody has: "Person 7".
      unique = drawn ? `${drawn} ${n}` : `${person} ${names.length + n - 1}`;
    }
    taken.add(unique);
    printed[name] = unique;
  }
  return printed;
}

/**
 * Whether too many people would print as "Person 2" to tell who wrote what:
 * everyone, or more than one and over a quarter of the group.
 */
export function tooManyNameless(names, ranges) {
  const nameless = names.filter((name) => name && !drawableName(name, ranges));
  return (
    nameless.length > 0 &&
    (nameless.length === names.length ||
      nameless.length > Math.max(1, names.length / 4))
  );
}
