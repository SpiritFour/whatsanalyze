/**
 * What the chat viewer does with a message's text: compare it without case or
 * accents, find where a search hit sits in it, and cut it into plain, linked
 * and marked pieces. The pieces are rendered as text by Vue, never as HTML:
 * what people wrote in a chat is not ours to trust.
 */

const COMBINING = /[\u0300-\u036f]/g;
// eslint-disable-next-line no-control-regex -- "only ASCII" is the question
const ASCII = /^[\x00-\x7f]*$/;

/** "Crème" and "creme", "It’s" and "it's" are the same search. */
export function fold(text) {
  const lower = text.toLowerCase();
  if (ASCII.test(lower)) return lower;
  return (
    lower
      // Only Latin, Greek and Cyrillic accents: a Hindi vowel sign or a
      // Japanese voicing mark makes another word.
      .normalize("NFD")
      .replace(COMBINING, "")
      .normalize("NFC")
      .replace(/ς/g, "σ")
      .replace(/[\u2018\u2019]/g, "'")
  );
}

/** What is searched for: folded, with the spaces around it gone. */
export const foldQuery = (query) => fold(query.trim());

/** Where the folded query sits in the text, as [start, end) pairs. */
export function matchRanges(text, foldedQuery) {
  if (!foldedQuery) return [];
  let folded = fold(text);
  if (!folded.includes(foldedQuery)) return [];
  let origin = null;
  if (!ASCII.test(text)) {
    // Folding can change the length ("é" written as two characters), so
    // remember which character of the text each folded one came from.
    folded = "";
    origin = [];
    for (const { 0: cluster, index } of text.matchAll(/\P{M}\p{M}*|\p{M}+/gu)) {
      const piece = fold(cluster);
      for (let i = 0; i < piece.length; i++) {
        origin.push([index, index + cluster.length]);
      }
      folded += piece;
    }
  }
  const ranges = [];
  let at = folded.indexOf(foldedQuery);
  while (at !== -1) {
    const last = at + foldedQuery.length - 1;
    ranges.push(
      origin ? [origin[at][0], origin[last][1]] : [at, at + foldedQuery.length],
    );
    at = folded.indexOf(foldedQuery, last + 1);
  }
  return ranges;
}

// Every repetition has an upper bound: a long word can't stall the page.
const LINK =
  /(?:https?:\/\/|www\.)[^\s<>"]+|\b(?:[a-z0-9-]{1,63}\.){1,5}(?:com|org|net|info|app|dev|io|me|ly|gl|gle|be|tv|eu|de|at|ch|fr|es|it|pt|br|mx|ar|uk|us|in|jp|kr|tw|hk|il|nl|pl|se|dk)\b(?:\/[^\s<>"]*)?/gi;

/** The links in a text, each with the http(s) address it opens. */
export function findLinks(text) {
  if (!text.includes(".") && !text.includes("://")) return [];
  const links = [];
  for (const match of text.matchAll(LINK)) {
    // "mail@example.com" and the end of "münchen.de" are no links.
    if (/[\p{L}\p{N}@._-]/u.test(text[match.index - 1] ?? "")) continue;
    const label = match[0].replace(/[.,;:!?'*_~)\]]+$/, "");
    try {
      const url = new URL(/^https?:/i.test(label) ? label : `https://${label}`);
      links.push({
        start: match.index,
        end: match.index + label.length,
        href: url.href,
      });
    } catch {
      // Not an address after all: it stays text.
    }
  }
  return links;
}

/**
 * The text cut into pieces: `href` for a link, and in each piece the bits
 * that are a search hit.
 */
export function textPieces(text, foldedQuery = "") {
  const marks = matchRanges(text, foldedQuery);
  const bits = (from, to) => {
    const out = [];
    let at = from;
    for (const [start, end] of marks) {
      if (end <= at || start >= to) continue;
      const markFrom = Math.max(start, at);
      const markTo = Math.min(end, to);
      if (markFrom > at) out.push({ text: text.slice(at, markFrom) });
      out.push({ text: text.slice(markFrom, markTo), mark: true });
      at = markTo;
    }
    if (at < to) out.push({ text: text.slice(at, to) });
    return out;
  };
  const pieces = [];
  let at = 0;
  for (const { start, end, href } of findLinks(text)) {
    if (start > at) pieces.push({ bits: bits(at, start) });
    pieces.push({ href, bits: bits(start, end) });
    at = end;
  }
  if (at < text.length) pieces.push({ bits: bits(at, text.length) });
  return pieces;
}

/** One line of the text around its first hit, for the result list. */
export function snippet(text, foldedQuery, before = 24, length = 140) {
  const first = matchRanges(text, foldedQuery)[0]?.[0] ?? 0;
  let from = first > before ? first - before : 0;
  // Not in the middle of a word, nor of an emoji.
  if (from) {
    const space = text.slice(from, first).search(/\s/);
    from = space === -1 ? first : from + space + 1;
  }
  const line = text
    .slice(from, from + length)
    // An emoji cut in half at the end.
    .replace(/[\ud800-\udbff]$/, "");
  return (from ? "…" : "") + line.replace(/\s+/g, " ");
}
