/**
 * Which emojis a text holds, for everything on the results page that ranks
 * them: the emoji card, the fun facts and the emoji cloud.
 */

const VARIATION = "\\uFE0E\\uFE0F";
const PICTURE = `\\p{Extended_Pictographic}[${VARIATION}\\p{Emoji_Modifier}]*`;

/**
 * One emoji as people see it: a flag (two letters, or 🏴 and a tag), or a
 * picture with whatever is joined to it, so 👩‍❤️‍👨 is one and not three.
 */
const EMOJI = new RegExp(
  "\\p{Regional_Indicator}{2}" +
    "|\\u{1F3F4}[\\u{E0020}-\\u{E007E}]+\\u{E007F}" +
    `|${PICTURE}(?:\\u200D${PICTURE})*`,
  "gu",
);

/** Most words hold none: a quick look before the search above. */
const MAY_HOLD_ONE = /[\p{Extended_Pictographic}\p{Regional_Indicator}]/u;
const IS_EMOJI = /\p{Emoji}/u;
const IS_COLOURED = /\p{Emoji_Presentation}/u;

/**
 * Signs of a text rather than emojis, though Unicode lists them as both:
 * © ® ™ ℹ Ⓜ, ‼ ⁉, arrows, ♀ ♂ and the small squares and play buttons.
 * Digits, # and * are no pictures to begin with, with a keycap or without.
 */
const TEXT_SIGN =
  /^[©®™ℹⓂ‼⁉♀♂\u2190-\u21FF\u2934\u2935\u27A1\u2B05-\u2B07\u25AA\u25AB\u25B6\u25C0\u25FB\u25FC]\uFE0F?$/u;

/**
 * One spelling per emoji. Phones write a heart as "❤️" or as a bare "❤", which
 * is black on some of them: both become the red one. Skin tones are left out,
 * so 👍🏽 and 👍 are one emoji.
 */
function spell(emoji) {
  return emoji
    .replace(/[\uFE0E\uFE0F]|\p{Emoji_Modifier}/gu, "")
    .split("\u200D")
    .map((part) =>
      /^\p{Extended_Pictographic}$/u.test(part) && !IS_COLOURED.test(part)
        ? `${part}\uFE0F`
        : part,
    )
    .join("\u200D");
}

/** The emojis in `text`, one entry for each time one is used. */
export function emojisIn(text) {
  const string = String(text ?? "");
  if (!MAY_HOLD_ONE.test(string)) return [];
  return (string.match(EMOJI) || [])
    .filter((emoji) => IS_EMOJI.test(emoji))
    .map(spell)
    .filter((emoji) => !TEXT_SIGN.test(emoji));
}

/**
 * The emojis in `[word, frequency]` pairs, most used first.
 *
 * Counted off the word frequencies rather than the messages: a chat has far
 * fewer different words than messages.
 */
export function rankEmojis(frequencies) {
  const counts = new Map();
  for (const [word, freq] of frequencies) {
    for (const emoji of emojisIn(word)) {
      counts.set(emoji, (counts.get(emoji) || 0) + freq);
    }
  }
  return [...counts]
    .sort((a, b) => b[1] - a[1])
    .map(([emoji, count]) => ({ emoji, count }));
}
