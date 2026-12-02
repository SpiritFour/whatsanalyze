/**
 * Which of the site's six languages a text is in, from its most common short
 * words. Good enough to tell a German sentence from an English one, which is
 * all it is for: checking that a small model wrote in the language it was
 * asked for (it drifts into English) and guessing a chat's own language.
 * Words two languages share ("a", "e", "de", "que") count for neither.
 */

const WORDS = {
  en: "the and you that is it to of was for are with have this not but what just they he she we my me be at so all if about would there your his her it's i'm don't can't im dont",
  de: "und ich nicht das die der ist du es zu mit auf ein eine sich auch wie aber noch mal schon wir sie hab habe bin bist was wenn dann doch ja jetzt nur oder mir dich dir mich gut heute morgen gerade weil kann einfach",
  es: "el los las y es en que no por con para una pero como más muy está estoy yo tú también eso esta este bien hoy ahora hay porque todo nada sí",
  fr: "le les et est je tu il elle nous vous pas une des du pour dans avec mais c'est ça oui très bien aussi suis mon ma tes ton qui sur",
  pt: "o os e é não um uma com para em do da dos das mas você eu tu também muito está estou isso aqui agora então tudo sim bem nós ele ela",
  it: "il gli e è non un una che per con ma sono sei io tu anche molto questo quello bene oggi adesso perché tutto sì noi lui lei della nel",
};

export const LANGUAGES = Object.keys(WORDS);

const SETS = Object.fromEntries(
  LANGUAGES.map((lang) => [lang, new Set(WORDS[lang].split(" "))]),
);

/** Words of more than one language say nothing about which. */
const SHARED = (() => {
  const seen = new Map();
  for (const set of Object.values(SETS)) {
    for (const word of set) seen.set(word, (seen.get(word) ?? 0) + 1);
  }
  return new Set([...seen].filter(([, n]) => n > 1).map(([w]) => w));
})();

const tokens = (text) =>
  String(text ?? "")
    .toLowerCase()
    .replace(/[’`]/g, "'")
    .match(/[\p{L}']+/gu) ?? [];

/**
 * Votes per language: how many of the text's words are that language's own.
 *
 * @param {string} text
 * @returns {Record<string, number>}
 */
export function languageVotes(text) {
  const votes = Object.fromEntries(LANGUAGES.map((l) => [l, 0]));
  for (const word of tokens(text)) {
    if (SHARED.has(word)) continue;
    for (const lang of LANGUAGES) if (SETS[lang].has(word)) votes[lang] += 1;
  }
  return votes;
}

/**
 * The language a text is most likely in, or null when it has too few telling
 * words to say (a name, an emoji, three words) or two languages tie.
 *
 * @param {string} text
 * @param {number} [minVotes] telling words needed before guessing
 * @returns {string | null}
 */
export function detectLanguage(text, minVotes = 2) {
  const ranked = Object.entries(languageVotes(text)).sort(
    (a, b) => b[1] - a[1],
  );
  const [best, second] = ranked;
  if (best[1] < minVotes || second[1] === best[1]) return null;
  return best[0];
}

/**
 * Is this text written in `lang`? Short texts with too few telling words
 * pass: there is nothing to hold against them. A text whose words lean to
 * another language fails.
 *
 * @param {string} text
 * @param {string} lang
 */
export function isInLanguage(text, lang) {
  const votes = languageVotes(text);
  const own = votes[lang] ?? 0;
  const other = Math.max(
    ...LANGUAGES.filter((l) => l !== lang).map((l) => votes[l]),
  );
  if (own + other < 2) return true;
  return own >= other;
}
