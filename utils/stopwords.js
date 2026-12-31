import stopwordsDe from "stopwords-de";
import stopwordsEn from "stopwords-en";

/**
 * Words that say nothing about a chat, shared by everything that ranks words:
 * the word counter tool and the analyzer's word cloud. The two used to keep
 * their own lists, so "yes" was filtered on /tools/word-counter and ranked
 * third on the results page of the same chat.
 *
 * The English and German lists come from the packages; the other languages
 * have no package here, so their most common words stay listed by hand.
 */
export const COMMON_STOPWORDS = new Set([
  ...stopwordsEn,
  ...stopwordsDe,
  "the",
  "be",
  "to",
  "of",
  "and",
  "a",
  "in",
  "that",
  "have",
  "i",
  "it",
  "for",
  "not",
  "on",
  "with",
  "he",
  "as",
  "you",
  "do",
  "at",
  "this",
  "but",
  "his",
  "by",
  "from",
  "they",
  "we",
  "say",
  "her",
  "she",
  "or",
  "an",
  "will",
  "my",
  "one",
  "all",
  "would",
  "there",
  "their",
  "der",
  "die",
  "das",
  "und",
  "zu",
  "den",
  "nicht",
  "von",
  "sie",
  "ist",
  "des",
  "sich",
  "mit",
  "dem",
  "dass",
  "er",
  "es",
  "ein",
  "ich",
  "auf",
  "so",
  "eine",
  "auch",
  "als",
  "nach",
  "wie",
  "im",
  "für",
  "man",
  "aber",
  "aus",
  "durch",
  "wenn",
  "nur",
  "war",
  "noch",
  "de",
  "la",
  "que",
  "el",
  "en",
  "y",
  "los",
  "se",
  "del",
  "las",
  "un",
  "por",
  "con",
  "no",
  "una",
  "su",
  "para",
  "al",
  "e",
  "o",
  "da",
  "em",
  "um",
  "com",
  "não",
  "uma",
  "os",
  "na",
  "mais",
  "dos",
  "como",
  "mas",
  "le",
  "à",
  "être",
  "et",
  "avoir",
  "pour",
  "dans",
  "ce",
  "il",
  "qui",
  "ne",
  "sur",
  "pas",
  "plus",
  "pouvoir",
  "di",
  "che",
  "per",
  "sono",
  "non",
  "si",
  "dei",
  "ed",
  // Hindi, in Latin letters as most of it is typed, and in Devanagari.
  "hai",
  "hain",
  "nahi",
  "nhi",
  "nahin",
  "kya",
  "kyu",
  "kyun",
  "kyon",
  "toh",
  "bhi",
  "ka",
  "ki",
  "ke",
  "ko",
  "se",
  "mein",
  "mai",
  "hu",
  "hoon",
  "ho",
  "tha",
  "thi",
  "kar",
  "karo",
  "raha",
  "rahi",
  "rahe",
  "ye",
  "yeh",
  "wo",
  "woh",
  "aur",
  "ek",
  "koi",
  "kuch",
  "par",
  "pe",
  "tum",
  "tu",
  "aap",
  "mujhe",
  "mera",
  "meri",
  "tera",
  "teri",
  "hum",
  "na",
  "haan",
  "han",
  "ji",
  "abhi",
  "ab",
  "jo",
  "ne",
  "hi",
  "gaya",
  "gayi",
  "liye",
  "wala",
  "है",
  "हैं",
  "नहीं",
  "क्या",
  "क्यों",
  "तो",
  "भी",
  "का",
  "की",
  "के",
  "को",
  "से",
  "में",
  "मैं",
  "हूँ",
  "हूं",
  "हो",
  "था",
  "थी",
  "थे",
  "कर",
  "रहा",
  "रही",
  "रहे",
  "ये",
  "यह",
  "वो",
  "वह",
  "और",
  "एक",
  "कोई",
  "कुछ",
  "पर",
  "तुम",
  "तू",
  "आप",
  "मुझे",
  "मेरा",
  "मेरी",
  "हम",
  "ना",
  "हाँ",
  "हां",
  "जी",
  "अभी",
  "अब",
  "जो",
  "ने",
  "ही",
  "गया",
  "गई",
  "लिए",
  "<media",
  "omitted>",
  "omitted",
  "pm",
  "am",
  "null",
  "undefined",
]);

/**
 * Punctuation that sits around a word rather than inside it.
 *
 * Angle brackets and underscores are deliberately left alone: WhatsApp writes
 * its own markers as "<Medien ausgeschlossen>" and "_attached", and those are
 * recognised by their brackets — stripping them would turn a marker into the
 * word "medien". The variation selector and the zero-width joiner are left
 * alone for the same kind of reason: "❤️" ends in one, and an emoji stripped
 * of it stops counting as an emoji and drops out of the emoji podium. Flags are
 * made of letters and tags of their own (🇧🇷, 🏴󠁧󠁢󠁥󠁮󠁧󠁿), which are kept for it as well.
 */
// \p{M}: Hindi ends words in vowel signs ("है"), which are marks, not letters.
const KEPT =
  "\\p{L}\\p{M}\\p{N}\\p{Extended_Pictographic}\\uFE0F\\u200D<>_" +
  "\\p{Regional_Indicator}\\u{E0020}-\\u{E007F}";
// The joiner and the variation selector are in the class on purpose: the rule
// below guards against tearing emoji apart, which is the very thing keeping
// them here prevents.
// eslint-disable-next-line no-misleading-character-class
const KEPT_CHAR = new RegExp(`^[${KEPT}]$`, "u");

/**
 * One spelling per word. "Nice", "nice" and "nice!" are the same thing said
 * three times, and the word cloud used to give each of them its own entry —
 * which also meant none of them ever matched the stopword list.
 *
 * Scans inward from both ends one Unicode code point at a time instead of
 * running `^[^KEPT]+|[^KEPT]+$` with `/gu`: V8 compiles a quantified negated
 * Unicode property class in UTF-16 mode by pushing backtrack state per
 * character, which overflows the RegExp backtrack stack on long non-word runs
 * (WHATSANALYZE-11V) and backtracks quadratically on internal punctuation.
 */
export function normalizeWord(word) {
  const s = String(word).toLowerCase();
  const len = s.length;
  let start = 0;

  while (start < len) {
    const code = s.charCodeAt(start);
    const step =
      code >= 0xd800 &&
      code <= 0xdbff &&
      start + 1 < len &&
      s.charCodeAt(start + 1) >= 0xdc00 &&
      s.charCodeAt(start + 1) <= 0xdfff
        ? 2
        : 1;
    if (KEPT_CHAR.test(s.slice(start, start + step))) break;
    start += step;
  }

  if (start === len) return "";

  let end = len;
  while (end > start) {
    const code = s.charCodeAt(end - 1);
    const step =
      code >= 0xdc00 &&
      code <= 0xdfff &&
      end - 2 >= start &&
      s.charCodeAt(end - 2) >= 0xd800 &&
      s.charCodeAt(end - 2) <= 0xdbff
        ? 2
        : 1;
    if (KEPT_CHAR.test(s.slice(end - step, end))) break;
    end -= step;
  }

  return start === 0 && end === len ? s : s.slice(start, end);
}

export function isStopword(word) {
  return COMMON_STOPWORDS.has(normalizeWord(word));
}
