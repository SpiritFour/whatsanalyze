/**
 * A browser's "Invalid regular expression: /…/iu: reason" without the pattern:
 * ours are built from the names in a chat, which must never leave the device.
 */
export const withoutPatternSource = (text) =>
  text.replace(
    /(invalid regular expression: )\/(?:[\s\S]*\/[a-z]*: ([^/]*)$|[\s\S]*)/i,
    "$1$2",
  );
