import { participantMessages } from "~/utils/utils";
import { analyzeInactivity } from "~/utils/inactivity";
import { idLine } from "~/utils/ai/ask/citations";

/**
 * Reduce a chat to what an AI analysis is allowed to see.
 *
 * Runs in the browser for both the on-device and the cloud model, so the cloud
 * only ever receives this: excerpts sampled across the whole chat, with every
 * participant renamed to a placeholder and phone numbers, emails and links
 * blanked. The placeholders map back to the real names on the device
 * (`restoreNames`), so the answer still reads "Anna", without the cloud ever
 * having been told who Anna is.
 */

/** Messages in one excerpt. Long enough to follow a conversation. */
const WINDOW = 20;
/** A single message is cut here, so one wall of text can't eat the budget. */
const MAX_MESSAGE_CHARS = 280;
/**
 * Participants listed, the most active first: what the cloud function's
 * digestSchema accepts. A bigger group was sent whole and turned away as
 * "Malformed analysis request". The rest still appear in the transcript.
 */
const MAX_PARTICIPANTS = 50;

/** WhatsApp's stand-ins for media, in the languages it exports. */
const MEDIA_PLACEHOLDER =
  /^<.*(omitted|omitido|omis|weggelassen|ausgeschlossen|omessi|ocultad|non inclus|nicht einbezogen)>$|^(image|video|audio|sticker|GIF|document) omitted$/i;

const ESCAPE = /[.*+?^${}()|[\]\\]/g;

/**
 * Cut to at most `max` UTF-16 units from the start (`head`) or the end
 * (`tail`) without splitting an emoji in two: half of one makes OpenAI turn
 * the whole request down as invalid JSON.
 */
const isHighSurrogate = (code) => code >= 0xd800 && code <= 0xdbff;
const isLowSurrogate = (code) => code >= 0xdc00 && code <= 0xdfff;
const head = (text, max) =>
  text.length <= max
    ? text
    : text.slice(0, isHighSurrogate(text.charCodeAt(max - 1)) ? max - 1 : max);
const tail = (text, max) => {
  if (text.length <= max) return text;
  const start = text.length - max;
  return text.slice(isLowSurrogate(text.charCodeAt(start)) ? start + 1 : start);
};

const alias = (index) => {
  let label = "";
  let n = index;
  do {
    label = String.fromCharCode(65 + (n % 26)) + label;
    n = Math.floor(n / 26) - 1;
  } while (n >= 0);
  return `Person ${label}`;
};

/** A name as a whole word, in any script: "Ana" must not match "Banana". */
const wholeWord = (name) =>
  new RegExp(
    `(?<![\\p{L}\\p{N}])${name.replace(ESCAPE, "\\$&")}(?![\\p{L}\\p{N}])`,
    "giu",
  );

const pad = (n) => String(n).padStart(2, "0");
const stamp = (d) =>
  `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(
    d.getHours(),
  )}:${pad(d.getMinutes())}`;
const day = (d) => stamp(d).slice(0, 10);

/**
 * @param {import("~/composables/useChatTool").ChatMessage[]} messages
 * @param {number} maxChars transcript budget
 * @returns {{ digest: import("~/functions/src/ai/insights").ChatDigest,
 *   names: Record<string, string>, anonymize: (text: string) => string,
 *   messages: { t: number, a: string, x: string }[] }}
 *   `names` maps placeholder → real name, to undo the renaming in the
 *   answer; `anonymize` applies the same renaming to any other text;
 *   `messages` is every message as the model may see it, which stays on
 *   the device (the on-device reading counts over all of them); `sources`
 *   is the chat message each of those came from, also only on the device;
 *   `counts`
 *   is who starts conversations and the average reply, as the results
 *   page counts them (see sharedCounts).
 */
export function buildDigest(messages, maxChars) {
  const spoken = participantMessages(messages);
  if (!spoken.length) throw new Error("no_messages");

  const counts = new Map();
  for (const m of spoken) counts.set(m.author, (counts.get(m.author) ?? 0) + 1);
  const authors = [...counts.entries()].sort((a, b) => b[1] - a[1]);

  const names = {};
  const aliasOf = new Map();
  // Full names first, then first names, so "Anna Schmidt" is replaced whole
  // before "Anna" gets a chance to leave "Person A Schmidt" behind.
  const replacements = [];
  const firstNames = [];
  authors.forEach(([author], i) => {
    const a = alias(i);
    names[a] = author;
    aliasOf.set(author, a);
    replacements.push([wholeWord(author), a]);
    // The full name run together is a handle or a password, never a word:
    // match it anywhere ("janedoe92", "JaneDoeStreet").
    const joined = author.replace(/\s+/g, "");
    if (joined !== author && joined.length >= 6) {
      replacements.push([new RegExp(joined.replace(ESCAPE, "\\$&"), "gi"), a]);
    }
    const first = author.split(/\s+/)[0];
    // A one- or two-letter first name would match half the chat.
    if (first !== author && first.length >= 3 && !/^\+?\d/.test(first)) {
      firstNames.push([wholeWord(first), a]);
    }
  });
  replacements.push(...firstNames);

  // Also used on the reader's own question, which can name people too.
  const anonymize = (text) => {
    let out = text
      .replace(/\u200e/g, "")
      .replace(/https?:\/\/\S+|www\.\S+/gi, "[link]")
      .replace(/[\w.+-]+@[\w-]+\.[\w.-]+/g, "[email]")
      // Before phone numbers: an IBAN's digits would otherwise half match.
      .replace(
        /\b[A-Z]{2}\d{2}(?: ?[A-Z0-9]{4}){2,7}(?: ?[A-Z0-9]{1,3})?\b/g,
        "[iban]",
      )
      // Nine digits or more: a phone number, not a date like 12.10.2026.
      .replace(/\+?\d[\d\s\-/().]{6,}\d/g, (m) =>
        m.replace(/\D/g, "").length >= 9 ? "[phone]" : m,
      );
    for (const [pattern, a] of replacements) out = out.replace(pattern, a);
    return out.replace(/\s+/g, " ").trim();
  };
  const scrub = (text) => {
    const out = anonymize(text);
    return out.length > MAX_MESSAGE_CHARS
      ? `${head(out, MAX_MESSAGE_CHARS)}…`
      : out;
  };

  const lines = [];
  // The same messages as data, for the on-device pipeline
  // (utils/ai/onDevice): time, placeholder and the scrubbed text.
  const anonymized = [];
  // And the message each one came from, which stays on the device: where a
  // citation of "m412" opens the chat (components/ai/AiCoach.vue).
  const sources = [];
  for (const m of spoken) {
    const text = String(m.message ?? "")
      .replace(/\u200e/g, "")
      .trim();
    if (!text || m.attachment || MEDIA_PLACEHOLDER.test(text)) continue;
    const x = scrub(text);
    lines.push(`${stamp(m.date)} ${aliasOf.get(m.author)}: ${x}`);
    anonymized.push({ t: m.date.getTime(), a: aliasOf.get(m.author), x });
    sources.push(m);
  }
  if (!lines.length) throw new Error("no_messages");

  return {
    digest: {
      participants: authors
        .slice(0, MAX_PARTICIPANTS)
        .map(([author, count]) => ({
          alias: aliasOf.get(author),
          messages: count,
        })),
      totalMessages: spoken.length,
      firstDate: day(spoken[0].date),
      lastDate: day(spoken[spoken.length - 1].date),
      transcript: sample(lines, maxChars),
    },
    names,
    anonymize,
    messages: anonymized,
    sources,
    counts: sharedCounts(messages, aliasOf),
  };
}

/**
 * Who starts conversations and how long replies take, counted exactly as
 * the results page's lenses count them (utils/inactivity.js: a new
 * conversation after 6 hours of quiet, media included), by placeholder.
 * The on-device reading states these numbers, so it can never disagree
 * with the page one click away.
 */
function sharedCounts(messages, aliasOf) {
  const inactivity = analyzeInactivity(messages);
  if (!inactivity) return null;
  const people = {};
  for (const p of inactivity.participants) {
    const alias = aliasOf.get(p.name);
    if (!alias) continue;
    people[alias] = {
      starts: p.conversationStartersCount,
      startPct: p.conversationStartersPct,
      avgReplyMs: p.avgResponseTimeMs || null,
    };
  }
  return { conversations: inactivity.conversationInitiations.total, people };
}

/**
 * Every message as a transcript line that starts with its message ID, for
 * "Ask your chat": "[m412] 2026-01-01 12:00 Person A: hi". The ID is the
 * message's index in `messages`, so a citation leads back to it
 * (utils/ai/ask/citations.js).
 *
 * @param {{ t: number, a: string, x: string }[]} messages from buildDigest
 * @returns {string[]}
 */
export function idLines(messages) {
  return messages.map(idLine);
}

/**
 * Something the reader typed for the AI (their question, background the
 * chat doesn't show) as the model may see it: through the chat's own
 * `anonymize`, capped after it, since a name can come out longer as its
 * placeholder. Undefined when there is nothing left to send.
 *
 * @param {(text: string) => string} anonymize from buildDigest
 * @param {string | null | undefined} text
 * @param {number} maxChars
 * @returns {string | undefined}
 */
export function readerText(anonymize, text, maxChars) {
  const out = head(anonymize(String(text ?? "")), maxChars).trim();
  return out || undefined;
}

/**
 * Whole conversations from across the chat rather than its first N lines:
 * evenly spaced windows of consecutive messages, the last one always ending
 * on the most recent message.
 */
const SEPARATOR = "\n…\n";

export function sample(lines, maxChars) {
  const all = lines.join("\n");
  if (all.length <= maxChars) return all;

  const avgLine = all.length / lines.length;
  const windows = Math.max(
    1,
    Math.floor(maxChars / (avgLine * WINDOW + SEPARATOR.length)),
  );
  const lastStart = Math.max(0, lines.length - WINDOW);
  const starts = Array.from({ length: windows }, (_, i) =>
    windows === 1 ? lastStart : Math.round((lastStart * i) / (windows - 1)),
  );

  // Newest first, so if the estimate overshoots it is the oldest excerpt
  // that is dropped, never the latest.
  const chunks = [];
  let used = 0;
  for (const start of [...new Set(starts)].reverse()) {
    const chunk = lines.slice(start, start + WINDOW).join("\n");
    const need = chunks.length ? chunk.length + SEPARATOR.length : chunk.length;
    if (used + need > maxChars) continue;
    chunks.unshift(chunk);
    used += need;
  }
  // A single window bigger than the budget still has to say something.
  if (!chunks.length) return tail(all, maxChars);
  return chunks.join(SEPARATOR);
}

/**
 * Put the real names back wherever the model wrote a placeholder — including
 * where it translated "Person" into the language it was asked to answer in,
 * then with or without a space ("人物A", "사람 A", "אדם A").
 */
const PLACEHOLDER =
  /(?:\b(?:Person|Persona|Personne|Pessoa)\s+|(?:人物|パーソン|사람|인물|व्यक्ति|אדם) ?)([A-Z]{1,2})\b/g;

export function restoreNames(insights, names) {
  const restore = (text) =>
    text.replace(
      PLACEHOLDER,
      (match, label) => names[`Person ${label}`] ?? match,
    );
  return JSON.parse(JSON.stringify(insights), (_key, value) =>
    typeof value === "string" ? restore(value) : value,
  );
}

/**
 * Cut a transcript into consecutive parts of at most `maxChars`, on line
 * boundaries, for a model that cannot read it in one go.
 */
export function splitParts(transcript, maxChars) {
  const parts = [];
  let current = [];
  let size = 0;
  for (const line of transcript.split("\n")) {
    if (size + line.length + 1 > maxChars && current.length) {
      parts.push(current.join("\n"));
      current = [];
      size = 0;
    }
    current.push(line);
    size += line.length + 1;
  }
  if (current.length) parts.push(current.join("\n"));
  return parts;
}

/** Messages in a transcript (or part), not counting the "…" between excerpts. */
export const countLines = (transcript) =>
  transcript.split("\n").filter((line) => line && line !== "…").length;

/**
 * What a report can show: blanks dropped, repeats dropped, lists capped. A
 * small model leaves empty items and says the same thing twice; a big one
 * occasionally does too, and an empty card reads as broken either way.
 */
export function tidyInsights(insights) {
  const text = (value) => (typeof value === "string" ? value.trim() : "");
  const unique = (items, key, max) => {
    const seen = new Set();
    return items
      .filter((item) => {
        const k = key(item).toLowerCase();
        if (!k || seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, max);
  };
  const items = (list, max) =>
    unique(
      (list ?? [])
        .map((i) => ({
          title: text(i.title),
          description: text(i.description),
        }))
        .filter((i) => i.description),
      (i) => i.description,
      max,
    );
  return {
    answer: text(insights.answer),
    summary: text(insights.summary),
    vibe: text(insights.vibe),
    topics: items(insights.topics, 5),
    people: unique(
      (insights.people ?? [])
        .map((p) => ({
          name: text(p.name),
          role: text(p.role),
          style: text(p.style),
        }))
        .filter((p) => p.name),
      (p) => p.name,
      8,
    ),
    dynamics: items(insights.dynamics, 4),
    highlights: unique((insights.highlights ?? []).map(text), (h) => h, 3),
  };
}
