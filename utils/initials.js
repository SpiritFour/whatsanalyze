const LETTER = /[\p{L}\p{N}]/u;
// "Omar (عمر)": what stands in brackets says more about the name, it isn't it.
const IN_BRACKETS = /\([^)]*\)|\[[^\]]*\]|\{[^}]*\}|（[^）]*）|【[^】]*】/gu;
// A flag, or an emoji with its skin tone and whatever is joined to it.
const EMOJI =
  /\p{Regional_Indicator}{2}|\p{Extended_Pictographic}[\uFE0F\p{Emoji_Modifier}]*(?:\u200D\p{Extended_Pictographic}[\uFE0F\p{Emoji_Modifier}]*)*/u;

const lettersIn = (text, max) =>
  text
    .split(/\s+/)
    .map((word) => word.match(LETTER)?.[0])
    .filter(Boolean)
    .slice(0, max);

/**
 * The first letter or digit of a name's first words, at most `max`. Words
 * without one (an emoji, a dash) are skipped, and brackets are only looked
 * into when there is nothing else. Empty for a name without any.
 */
export function initialLetters(name, max = 2) {
  const text = String(name ?? "");
  const letters = lettersIn(text.replace(IN_BRACKETS, " "), max);
  return letters.length ? letters : lettersIn(text, max);
}

/** For a name without a letter or digit: its first emoji, else "?". */
const withoutLetters = (name) => String(name ?? "").match(EMOJI)?.[0] ?? "?";

/** One letter for a person's circle, written as in the name. */
export function firstLetter(name) {
  return initialLetters(name, 1)[0] ?? withoutLetters(name);
}

/** Up to two capital initials for a person's circle: "Łukasz Żak" is "ŁŻ". */
export function initials(name, separator = "") {
  return (
    initialLetters(name).join(separator).toUpperCase() || withoutLetters(name)
  );
}
