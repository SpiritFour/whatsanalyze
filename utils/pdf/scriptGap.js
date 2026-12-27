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

import { rangesClass, tooManyNameless } from "./printedNames";

/**
 * A chat counts when this share of its messages has letters the PDF can't
 * draw. A German chat with one Amharic word still gets its PDF; an Amharic
 * one does not. Names count only when too many people would be left without
 * theirs (utils/pdf/printedNames.js).
 */
export const GAP_SHARE = 0.01;

/**
 * What the missing letters are written in, as a language where the script
 * names one (kana is Japanese, Hangul Korean, Han without kana Chinese) and as
 * an ISO 15924 script code otherwise. Beside living languages, the scripts
 * people take letters from to decorate a name (Cherokee, Canadian syllabics,
 * Lisu). Scripts not listed stay unnamed.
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
  ["Orya", /\p{Script=Oriya}/u],
  ["Olck", /\p{Script=Ol_Chiki}/u],
  ["Mtei", /\p{Script=Meetei_Mayek}/u],
  ["Cakm", /\p{Script=Chakma}/u],
  ["Tfng", /\p{Script=Tifinagh}/u],
  ["Nkoo", /\p{Script=Nko}/u],
  ["Adlm", /\p{Script=Adlam}/u],
  ["Vaii", /\p{Script=Vai}/u],
  ["Mong", /\p{Script=Mongolian}/u],
  ["Java", /\p{Script=Javanese}/u],
  ["Bali", /\p{Script=Balinese}/u],
  ["Sund", /\p{Script=Sundanese}/u],
  ["Yiii", /\p{Script=Yi}/u],
  ["Lisu", /\p{Script=Lisu}/u],
  ["Cher", /\p{Script=Cherokee}/u],
  ["Cans", /\p{Script=Canadian_Aboriginal}/u],
  ["Copt", /\p{Script=Coptic}/u],
  ["Goth", /\p{Script=Gothic}/u],
  ["Runr", /\p{Script=Runic}/u],
  ["Geor", /\p{Script=Georgian}/u],
  ["Grek", /\p{Script=Greek}/u],
  ["Cyrl", /\p{Script=Cyrillic}/u],
  ["Latn", /\p{Script=Latin}/u],
];

/** The language-or-script code of one character, or "" if unknown. */
export function scriptOf(character) {
  for (const [code, test] of SCRIPTS) {
    if (test.test(character)) return code;
  }
  return "";
}

/**
 * Letters of a real script that none of the ranges covers. Common and
 * Inherited characters are left out: punctuation, digits, emoji and the
 * selectors and marks they are built from, and the "fancy" mathematical
 * letters some people put in their names. Those are not a language.
 */
export function missingLettersPattern(ranges, flags = "u") {
  return new RegExp(
    `(?=[\\p{L}\\p{M}])(?![\\p{Script=Common}\\p{Script=Inherited}])[^${rangesClass(ranges)}]`,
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
 * many with text; and whether the names are a reason.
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

  // "@አበበ" in an English message is that name again, not a language: it
  // prints as the name does.
  const mentioned = names.filter((name) => name && test.test(name));

  let total = 0;
  let missing = 0;
  for (const message of messages) {
    if (!message) continue;
    total++;
    let text = message;
    for (const name of mentioned) text = text.replaceAll(name, "");
    if (test.test(text)) {
      missing++;
      count(text);
    }
  }
  const namesMissing = tooManyNameless(names, ranges);

  if (!namesMissing && (!missing || missing < total * GAP_SHARE)) return null;

  for (const name of names) if (name) count(name);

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
