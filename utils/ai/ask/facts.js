/**
 * The counted facts "Ask your chat" sends with every question: who writes
 * how much, who starts conversations, how fast replies come, how the chat
 * changed lately. Counted by code over every message on the device
 * (onDevice/facts.js), so a question about the whole chat ("who tries
 * harder?") rests on numbers rather than on what a sample happens to show.
 *
 * English, in placeholders, and the same for every turn about one chat, so
 * it sits in the cached part of the prompt (insights.ts buildCoachPrompt).
 */
import { MIN_ROW_RECENT } from "../chartFacts.js";
import { chatFacts } from "../onDevice/facts.js";
import { lately } from "../readingFacts.js";

/** Whatever fits the cloud's field; insights.ts MAX_COACH_FACTS_CHARS. */
const MAX_FACTS_CHARS = 4_000;
/** People listed one by one; a big group's quieter rest are summed up. */
const MAX_PEOPLE = 8;

const pad = (n) => String(n).padStart(2, "0");
const day = (t) => {
  const d = new Date(t);
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
};
const pct = (x) => `${Math.round(x * 100)}%`;

/** "4 min", "2.5 h", "3 days": a reply time as a person would say it. */
export function duration(ms) {
  if (ms === null || ms === undefined || !Number.isFinite(ms)) return null;
  const min = ms / 60_000;
  if (min < 1) return "under 1 min";
  if (min < 90) return `${Math.round(min)} min`;
  const hours = min / 60;
  if (hours < 36) return `${Math.round(hours * 10) / 10} h`;
  return `${Math.round(hours / 24)} days`;
}

/**
 * @param {{ t: number, a: string, x: string }[]} messages from buildDigest
 * @param {string[]} aliases participants, most active first
 * @param {Parameters<typeof chatFacts>[2]} [counts] buildDigest's `counts`:
 *   conversation starts and replies as the results page shows them
 * @returns {string} lines, at most MAX_FACTS_CHARS
 */
export function factLines(messages, aliases, counts = null) {
  if (!messages.length) return "";
  const f = chatFacts(messages, aliases, counts);
  // The reading's rule: hardly anything lately to hold against before.
  const { cut, thin, faded } = lately(messages);
  const quiet = cut > 0 && thin;
  // "Early" and "lately" below are the chat's first and last third.
  const thirds = !quiet && Math.floor(f.messages / 3) >= MIN_ROW_RECENT;
  const lines = [
    `${f.messages} text messages from ${day(f.first)} to ${day(f.last)}, in ${f.conversations} conversations.`,
    `Messages a week: ${f.perWeek.toFixed(1)} on average${
      quiet && !faded
        ? ""
        : `, ${f.recentPerWeek.toFixed(1)} in the last 90 days`
    }.`,
    ...(quiet
      ? [
          `Only a few messages came in the last 90 days, too few to compare with before${
            faded
              ? ", but for the fall in messages itself. All other numbers here are"
              : ". All numbers here are"
          } for the whole chat. If asked how replies, starts, warmth or effort changed lately, say plainly that there is too little recent chat to tell, and don't make a trend of a few messages.`,
        ]
      : []),
  ];
  for (const p of f.people.slice(0, MAX_PEOPLE)) {
    const reply = duration(p.avgReplyMs ?? p.replyMedianMs);
    const early = duration(p.replyEarlyMs);
    const late = duration(p.replyLateMs);
    const parts = [
      `${p.messages} messages (${pct(p.share)})`,
      `starts ${p.startPct !== null ? `${p.startPct}%` : pct(p.startShare)} of conversations`,
      `${p.avgWords.toFixed(1)} words a message`,
      ...(reply
        ? [
            `replies in ${reply}${p.avgReplyMs ? " on average" : " (median)"}${
              thirds && early && late && early !== late
                ? `, ${early} early in the chat and ${late} lately`
                : ""
            }`,
          ]
        : []),
      `${pct(p.questionRate)} of messages ask something`,
      `${pct(p.warmRate)} affectionate`,
      `${pct(p.laughRate)} laughing`,
      `${pct(p.sorryRate)} apologize`,
      ...(p.topEmoji ? [`favourite emoji ${p.topEmoji}`] : []),
    ];
    lines.push(`- ${p.alias}: ${parts.join(", ")}.`);
  }
  const rest = f.people.slice(MAX_PEOPLE);
  if (rest.length) {
    const sum = rest.reduce((s, p) => s + p.messages, 0);
    lines.push(`- ${rest.length} more people: ${sum} messages between them.`);
  }
  if (f.silence) {
    lines.push(
      `Longest silence: ${duration(f.silence.ms)}, from ${day(f.silence.from)} to ${day(f.silence.to)}, broken by ${f.silence.brokenBy}.`,
    );
  }
  lines.push(`Messages sent between 23:00 and 04:00: ${pct(f.nightRate)}.`);
  let out = "";
  for (const line of lines) {
    if (out.length + line.length + 1 > MAX_FACTS_CHARS) break;
    out += (out ? "\n" : "") + line;
  }
  return out;
}
