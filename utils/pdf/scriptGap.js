/**
 * Whether the PDF can print a chat's language.
 *
 * The PDF draws its text with fonts it embeds (utils/pdf/fonts.ts), not with
 * the device's. A letter those fonts have no glyph for comes out blank, while
 * the preview on screen, drawn with the device's fonts, looks right. So the
 * PDF dialog checks the chat against the fonts' character maps first, and
 * says so instead of selling a PDF with empty bubbles.
 *
 * Plain JS, with the fonts' ranges passed in, so Jest can test it; the chat
 * side is utils/pdf/pdfScriptGap.ts.
 */

/**
 * A chat counts when this share of its messages, or any of its names, has
 * letters the PDF can't draw. A German chat with one Japanese word still gets
 * its PDF; a Japanese one does not.
 */
export const GAP_SHARE = 0.01;

/**
 * What the missing letters are written in, as a language where the script
 * names one (kana is Japanese, Hangul Korean, Han without kana Chinese) and as
 * an ISO 15924 script code otherwise. Scripts not listed stay unnamed.
 */
const SCRIPTS = [
  ["ja", /[\p{Script=Hiragana}\p{Script=Katakana}]/u],
  ["ko", /\p{Script=Hangul}/u],
  ["zh", /\p{Script=Han}/u],
  ["th", /\p{Script=Thai}/u],
  ["he", /\p{Script=Hebrew}/u],
  ["Deva", /\p{Script=Devanagari}/u],
  ["Arab", /\p{Script=Arabic}/u],
  ["Beng", /\p{Script=Bengali}/u],
  ["Guru", /\p{Script=Gurmukhi}/u],
  ["Gujr", /\p{Script=Gujarati}/u],
  ["Taml", /\p{Script=Tamil}/u],
  ["Telu", /\p{Script=Telugu}/u],
  ["Knda", /\p{Script=Kannada}/u],
  ["Mlym", /\p{Script=Malayalam}/u],
  ["Sinh", /\p{Script=Sinhala}/u],
  ["Armn", /\p{Script=Armenian}/u],
  ["Ethi", /\p{Script=Ethiopic}/u],
  ["Khmr", /\p{Script=Khmer}/u],
  ["Laoo", /\p{Script=Lao}/u],
  ["Mymr", /\p{Script=Myanmar}/u],
  ["Tibt", /\p{Script=Tibetan}/u],
  ["Syrc", /\p{Script=Syriac}/u],
  ["Thaa", /\p{Script=Thaana}/u],
];

/** The language-or-script code of one character, or "" if unknown. */
export function scriptOf(character) {
  for (const [code, test] of SCRIPTS) {
    if (test.test(character)) return code;
  }
  return "";
}

const hex = (point) => `\\u{${point.toString(16)}}`;

/**
 * Letters of a real script that none of the ranges covers. Common and
 * Inherited characters are left out: punctuation, digits, emoji and the
 * selectors and marks they are built from, and the "fancy" mathematical
 * letters some people put in their names. Those are not a language.
 */
export function missingLettersPattern(ranges, flags = "u") {
  const covered = ranges
    .map(([first, last]) =>
      first === last ? hex(first) : `${hex(first)}-${hex(last)}`,
    )
    .join("");
  return new RegExp(
    `(?=[\\p{L}\\p{M}])(?![\\p{Script=Common}\\p{Script=Inherited}])[^${covered}]`,
    flags,
  );
}

/**
 * Where a chat has letters the PDF can't draw, or null if it can print it.
 *
 * `messages` are the messages' texts, `names` the people in it, `ranges` the
 * code points the PDF's fonts have glyphs for, as [first, last].
 *
 * Returns `{ scripts, messages, total, names }`: the language or script codes
 * found, most used first; how many messages have such letters, out of how
 * many with text; and whether a name has them.
 */
export function findScriptGap({ messages, names = [] }, ranges) {
  const test = missingLettersPattern(ranges);
  const all = missingLettersPattern(ranges, "gu");
  const counts = new Map();
  const count = (text) => {
    for (const [character] of text.matchAll(all)) {
      const code = scriptOf(character);
      counts.set(code, (counts.get(code) || 0) + 1);
    }
  };

  let total = 0;
  let missing = 0;
  for (const text of messages) {
    if (!text) continue;
    total++;
    if (test.test(text)) {
      missing++;
      count(text);
    }
  }
  let namesMissing = false;
  for (const name of names) {
    if (name && test.test(name)) {
      namesMissing = true;
      count(name);
    }
  }

  if (!namesMissing && (!missing || missing < total * GAP_SHARE)) return null;

  // Han in a chat with kana is Japanese.
  if (counts.has("ja") && counts.has("zh")) {
    counts.set("ja", counts.get("ja") + counts.get("zh"));
    counts.delete("zh");
  }
  const scripts = [...counts]
    .filter(([code]) => code)
    .sort((a, b) => b[1] - a[1])
    .map(([code]) => code);
  return { scripts, messages: missing, total, names: namesMissing };
}

/**
 * The codes as names in the reader's language, "Japanese, Korean". Empty if
 * none is known, or the browser can't name them.
 */
export function scriptNames(codes, locale) {
  const names = [];
  for (const code of codes) {
    try {
      // Script codes are four letters with a capital: "Deva", "Arab".
      const type = /^[A-Z][a-z]{3}$/.test(code) ? "script" : "language";
      const name = new Intl.DisplayNames([locale, "en"], { type }).of(code);
      if (name && name !== code) names.push(name);
    } catch {
      // An old browser without Intl.DisplayNames: say it without names.
    }
  }
  if (!names.length) return "";
  try {
    return new Intl.ListFormat(locale, {
      style: "long",
      type: "conjunction",
    }).format(names);
  } catch {
    return names.join(", ");
  }
}
