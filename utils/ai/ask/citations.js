/**
 * "Ask your chat" cites the messages its answers rest on. Every transcript
 * line the coach sends starts with the message's ID ("[m412] 2026-01-01
 * 12:00 Person A: hi"), the model puts those IDs after each claim, and this
 * file takes them back out of the answer: only IDs that were sent this turn
 * count, at most MAX_CITATIONS in a row; anything else is the model's
 * invention, however plausible it looks.
 *
 * The cloud function runs the same check (checkCitations in
 * functions/src/ai/insights.ts) for its logs and its reply; this one is the
 * page's own, for the on-device model too and whatever a function sends.
 * Kept in plain JS for Jest; the ID format is insights.ts's messageId.
 */

/** Messages cited for any one point; the same as insights.ts. */
export const MAX_CITATIONS = 3;

/** A message's ID: "m" and its index in buildDigest's `messages`. */
export const messageId = (index) => `m${index}`;

const pad = (n) => String(n).padStart(2, "0");

/** "2026-01-01 12:00", local time: how transcript lines date a message. */
export const stamp = (t) => {
  const d = new Date(t);
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(
    d.getHours(),
  )}:${pad(d.getMinutes())}`;
};

/**
 * One message as the coach's transcript line, starting with its ID:
 * "[m412] 2026-01-01 12:00 Person A: hi".
 *
 * @param {{ t: number, a: string, x: string }} m
 * @param {number} index its index in buildDigest's `messages`
 */
export const idLine = (m, index) =>
  `[${messageId(index)}] ${stamp(m.t)} ${m.a}: ${m.x}`;

/** The message an ID points at, or -1 for something that isn't one. */
export const messageIndex = (id) =>
  /^m\d{1,7}$/.test(id) ? Number(id.slice(1)) : -1;

const LINE_ID = /^\[(m\d{1,7})\] /gm;

/** The IDs the lines of these excerpts start with: what was sent. */
export function sentIds(...texts) {
  const ids = new Set();
  for (const text of texts) {
    for (const match of String(text ?? "").matchAll(LINE_ID)) ids.add(match[1]);
  }
  return ids;
}

/** One run of citations, "[m12]", "[m12, m40]", "[m12][m40]" or "(m12)". */
const RUN =
  /[ \t]*(?:[[(]\s*m\d{1,7}(?:\s*[,;]?\s*m\d{1,7})*\s*[\])][ \t]*)+/gi;

/**
 * An answer cut into text and the citations between it: the page draws
 * each citation as chips that open the chat at that message.
 *
 * @param {string} reply
 * @param {Set<string>} sent
 * @returns {{ segments: ({ text: string } | { cite: string[] })[],
 *   cited: string[], dropped: number }}
 */
export function citationSegments(reply, sent) {
  const text = String(reply ?? "");
  const segments = [];
  const cited = [];
  let dropped = 0;
  let at = 0;
  const pushText = (value) => {
    if (!value) return;
    const lastSegment = segments[segments.length - 1];
    if (lastSegment && "text" in lastSegment) lastSegment.text += value;
    else segments.push({ text: value });
  };
  for (const match of text.matchAll(RUN)) {
    const run = match[0];
    const ids = [
      ...new Set((run.match(/m\d{1,7}/gi) ?? []).map((id) => id.toLowerCase())),
    ];
    const valid = ids.filter((id) => sent.has(id));
    // Parentheses with nothing that was sent may be the chat's own words.
    if (!valid.length && !run.includes("[")) continue;
    const kept = valid.slice(0, MAX_CITATIONS);
    dropped += ids.length - kept.length;
    pushText(text.slice(at, match.index));
    at = match.index + run.length;
    if (kept.length) {
      for (const id of kept) if (!cited.includes(id)) cited.push(id);
      segments.push({ cite: kept });
    }
    // Keep a space between the words the run stood between.
    const after = text[at];
    if (
      /\s$/.test(run) ||
      (/^\s/.test(run) && /[\p{L}\p{N}]/u.test(after ?? ""))
    ) {
      pushText(" ");
    }
  }
  pushText(text.slice(at));
  const first = segments[0];
  if (first && "text" in first) first.text = first.text.trimStart();
  const last = segments[segments.length - 1];
  if (last && "text" in last) last.text = last.text.trimEnd();
  return {
    segments: segments.filter((s) => !("text" in s) || s.text),
    cited,
    dropped,
  };
}

/** The answer with every citation taken out, as plain text. */
export const withoutCitations = (reply) =>
  citationSegments(reply, new Set())
    .segments.map((s) => ("text" in s ? s.text : ""))
    .join("");

/**
 * The answer with only the citations that were sent, written "[m12][m40]",
 * as it goes back to the model in the next turn's history.
 */
export const checkedReply = (reply, sent) =>
  citationSegments(reply, sent)
    .segments.map((s) =>
      "text" in s ? s.text : ` ${s.cite.map((id) => `[${id}]`).join("")}`,
    )
    .join("")
    .replace(/^ /, "");

/** Messages of the chat shown around one of the story's moments. */
const MOMENT_BEFORE = 1;
const MOMENT_AFTER = 3;
/** Further apart than this, they aren't the same conversation. */
const MOMENT_GAP_MS = 3 * 60 * 60 * 1000;

/** The longest quote a reading keeps of a message. */
const MAX_QUOTE_CHARS = 240;

/** Every message ID a reading cites, in the order it shows them. */
export function readingCites(insights) {
  const all = [
    ...(insights?.answerWhy ?? []).flatMap((w) => w.cites ?? []),
    ...(insights?.dynamics ?? []).flatMap((d) => d.cites ?? []),
    ...(insights?.topics ?? []).flatMap((d) => d.cites ?? []),
    ...(insights?.highlightCites ?? []).flat(),
  ];
  return [...new Set(all)];
}

/**
 * The messages a reading quotes, by ID, as the chat has them: real names,
 * the real text. Only IDs that were sent (`sent`) count. Kept with the
 * report, so a saved reading or a share link shows them without the chat.
 *
 * @param {object} insights a reading with `cites`
 * @param {Set<string>} sent the IDs its transcript carried
 * @param {{ author: string, message: string, date: Date }[]} sources
 *   buildDigest's `sources`: the chat message behind each ID
 * @returns {Record<string, { author: string, text: string, t: number }>}
 */
export function readingQuotes(insights, sent, sources) {
  const quotes = {};
  for (const id of readingCites(insights)) {
    const source = sent.has(id) ? sources[messageIndex(id)] : undefined;
    if (source) quotes[id] = quoteOf(source);
  }
  return quotes;
}

/** A chat message as a reading keeps it. */
function quoteOf(source) {
  const text = String(source.message ?? "")
    .replace(/‎/g, "")
    .trim();
  return {
    author: source.author,
    text:
      text.length > MAX_QUOTE_CHARS
        ? `${text.slice(0, MAX_QUOTE_CHARS - 1)}…`
        : text,
    t: new Date(source.date).getTime(),
  };
}

/**
 * The messages around each of the story's moments, by the ID it cites: what
 * the timeline opens. `at` is the cited one's place among them.
 *
 * @returns {Record<string, { at: number,
 *   messages: { author: string, text: string, t: number }[] }>}
 */
export function momentMessages(insights, sent, sources) {
  const out = {};
  for (const { cite } of insights?.timeline?.moments ?? []) {
    const i = sent.has(cite) ? messageIndex(cite) : -1;
    if (!sources[i]) continue;
    const near = (j) =>
      sources[j] &&
      Math.abs(new Date(sources[j].date) - new Date(sources[i].date)) <
        MOMENT_GAP_MS;
    let from = i;
    let to = i;
    while (i - from < MOMENT_BEFORE && near(from - 1)) from -= 1;
    while (to - i < MOMENT_AFTER && near(to + 1)) to += 1;
    out[cite] = {
      at: i - from,
      messages: sources.slice(from, to + 1).map(quoteOf),
    };
  }
  return out;
}
