import { MARKERS } from "./onDevice/facts.js";

/**
 * What a cloud reading's charts draw, counted here over every message: the
 * mood by month, who carries what, the score and the texting scales. The
 * model names and labels them; it never writes a number of theirs. Part of
 * readingFacts.js, which passes in what it has counted already.
 */

const DAY = 864e5;
/** Shorter than this, a line over time says nothing. */
const MIN_TIMELINE_DAYS = 28;
const MIN_TIMELINE_MESSAGES = 50;
/** Marked messages and months the mood chart needs to be worth drawing. */
const MIN_MOOD_MARKS = 20;
const MIN_MOOD_MONTHS = 3;
/** Bars the mood chart has room for; a longer chat gets wider steps. */
const MAX_MOOD_BARS = 24;
/**
 * Fewer than this in the last three months: a balance row shows the whole
 * chat. Fewer messages of any kind: every number does (readingFacts.js), and
 * there is no "What changed lately".
 */
export const MIN_ROW_RECENT = 20;
/** Fewer than this in the whole chat: no row. */
const MIN_ROW = 10;
/** The score and scales need this many messages between two people. */
const MIN_PAIR_MESSAGES = 100;
/** This share of warm or laughing messages is full marks for warmth. */
const FULL_WARMTH = 0.2;
/** Fewer sorrys than this don't say how the two make up. */
const MIN_SORRYS = 3;
/** This share of messages with an emoji puts the dot at "lots of emoji". */
const FULL_EMOJI = 0.5;
/** The reply scale, on a log axis: a minute to half a day. */
const SLOWEST_REPLY_MIN = 720;

/** A smaller move than this reads as no change (readingFacts.js too). */
export const NOTABLE_POINTS = 10;

const EMOJI = /\p{Extended_Pictographic}/u;
const clamp = (n) => Math.round(Math.min(100, Math.max(0, n)));
const mean = (xs) => xs.reduce((a, b) => a + b, 0) / xs.length;

/** Laughs, warm words and sorrys per month, or per few months. */
function moodByMonth(messages) {
  const month = (t) => {
    const d = new Date(t);
    return d.getFullYear() * 12 + d.getMonth();
  };
  const first = month(messages[0].t);
  const months = month(messages.at(-1).t) - first + 1;
  if (months < MIN_MOOD_MONTHS) return null;
  const step = Math.ceil(months / MAX_MOOD_BARS);
  const bars = Array.from({ length: Math.ceil(months / step) }, (_, i) => {
    const m = first + i * step;
    return {
      from: `${Math.floor(m / 12)}-${String((m % 12) + 1).padStart(2, "0")}`,
      laugh: 0,
      warm: 0,
      sorry: 0,
    };
  });
  let marks = 0;
  for (const m of messages) {
    const bar = bars[Math.floor((month(m.t) - first) / step)];
    for (const kind of ["laugh", "warm", "sorry"]) {
      if (!MARKERS[kind].test(m.x)) continue;
      bar[kind] += 1;
      marks += 1;
    }
  }
  // Chats in a language without a word list end up here too.
  return marks >= MIN_MOOD_MARKS ? bars : null;
}

/**
 * Who carries what: the first person's share of the two's, lately and
 * before. Too few lately, and it is the whole chat's, without a "before".
 */
function balanceRows({
  messages,
  earlier,
  recent,
  quiet,
  person,
  starts,
  chats,
}) {
  const share = (list, test) => {
    const hits = list.filter((m) => test(m.x));
    return {
      n: hits.length,
      pct:
        hits.length &&
        Math.round(
          (hits.filter((m) => m.a === person).length / hits.length) * 100,
        ),
    };
  };
  const row = (key, whole, then, now) => {
    if (then && now.n >= MIN_ROW_RECENT)
      return {
        key,
        now: now.pct,
        before: then.n >= MIN_ROW_RECENT ? then.pct : null,
        whole: false,
      };
    if (whole.n < MIN_ROW) return null;
    return { key, now: whole.pct, before: null, whole: quiet || !!then };
  };
  const counted = (key, test) =>
    row(
      key,
      share(messages, test),
      earlier && share(earlier, test),
      share(recent, test),
    );
  const started = (which) =>
    starts[which] && { n: chats[which], pct: starts[which][person] };
  return [
    row(
      "starts",
      started("whole"),
      earlier && started("earlier"),
      started("recent"),
    ),
    counted("messages", () => true),
    counted("questions", (x) => MARKERS.question.test(x)),
    counted("sorry", (x) => MARKERS.sorry.test(x)),
    counted("laughs", (x) => MARKERS.laugh.test(x)),
  ].filter(Boolean);
}

/**
 * How well the two go together, from how they text, 0-100: the mean of
 * - warmth: messages with a warm word or a laugh, FULL_WARMTH of them is 100;
 * - repair: sorrys followed by a warm word or a laugh, from either, within a
 *   day (left out below MIN_SORRYS);
 * - balance: 100 for an even split of starts, messages and questions, down to
 *   0 when one person does all of it.
 * Each part keeps the count its reason names.
 */
export function pairScore(messages, rows) {
  const happy = (m) => MARKERS.warm.test(m.x) || MARKERS.laugh.test(m.x);
  const warm = messages.filter(happy).length / messages.length;
  const sorrys = messages.flatMap((m, i) =>
    MARKERS.sorry.test(m.x) ? [i] : [],
  );
  const repaired = sorrys.filter((i) => {
    for (let j = i + 1; j < messages.length; j++) {
      if (messages[j].t - messages[i].t > DAY) return false;
      if (happy(messages[j])) return true;
    }
    return false;
  }).length;
  const shared = rows.filter((r) =>
    ["starts", "messages", "questions"].includes(r.key),
  );
  const skew = (r) => Math.abs(r.now - 50);
  const parts = {
    warmth: {
      score: clamp((warm / FULL_WARMTH) * 100),
      pct: clamp(warm * 100),
    },
    repair:
      sorrys.length >= MIN_SORRYS
        ? {
            score: clamp((repaired / sorrys.length) * 100),
            n: repaired,
            total: sorrys.length,
          }
        : null,
    balance: shared.length
      ? {
          score: clamp(100 - 2 * mean(shared.map(skew))),
          // The most one-sided row is the reason.
          row: [...shared].sort((a, b) => skew(b) - skew(a))[0].key,
        }
      : null,
  };
  return {
    total: Math.round(
      mean(
        Object.values(parts)
          .filter(Boolean)
          .map((p) => p.score),
      ),
    ),
    ...parts,
  };
}

/**
 * @param {object} counted
 * @param {{ t: number, a: string, x: string }[]} counted.messages oldest first
 * @param {typeof counted.messages | null} counted.earlier before "lately"
 * @param {typeof counted.messages} counted.recent the whole chat without an
 *   `earlier`
 * @param {boolean} counted.quiet too few lately to compare with before
 * @param {string[]} counted.aliases everyone in the chat, most active first
 * @param {Record<"whole" | "earlier" | "recent", Record<string, number> | null>} counted.starts
 * @param {Record<"whole" | "earlier" | "recent", number>} counted.chats
 *   conversations in each stretch
 * @param {Record<string, { recent: number | null }>} counted.reply
 */
export function chartFacts(counted) {
  const { messages, earlier, recent, quiet, aliases, reply } = counted;
  const from = messages[0].t;
  const to = messages.at(-1).t;
  const laughs = (list, days) =>
    Math.round(
      (list.filter((m) => MARKERS.laugh.test(m.x)).length / Math.max(1, days)) *
        30,
    );
  const recentDays = (to - recent[0].t) / DAY;
  // The score, the scales and the balance board are drawn for two people.
  const pair = aliases.length === 2 && messages.length >= MIN_PAIR_MESSAGES;
  const rows = pair ? balanceRows({ ...counted, person: aliases[0] }) : [];
  const scale = (value) =>
    Object.fromEntries(aliases.map((a) => [a, value(a)]));
  return {
    from,
    to,
    timeline:
      to - from >= MIN_TIMELINE_DAYS * DAY &&
      messages.length >= MIN_TIMELINE_MESSAGES,
    mood: moodByMonth(messages),
    changed: !!earlier,
    quiet,
    laughs: earlier
      ? {
          earlier: laughs(earlier, (recent[0].t - from) / DAY),
          recent: laughs(recent, recentDays),
        }
      : null,
    balance: rows.length > 1 ? rows : null,
    score: pair ? pairScore(messages, rows) : null,
    scales: pair
      ? {
          // 0 is the left end: quick replies, lots of emoji.
          reply: scale((a) =>
            reply[a]?.recent
              ? clamp(
                  (Math.log(Math.max(1, reply[a].recent / 60_000)) /
                    Math.log(SLOWEST_REPLY_MIN)) *
                    100,
                )
              : null,
          ),
          emoji: scale((a) => {
            const theirs = messages.filter((m) => m.a === a);
            const rate =
              theirs.filter((m) => EMOJI.test(m.x)).length /
              Math.max(1, theirs.length);
            return clamp(100 - (rate / FULL_EMOJI) * 100);
          }),
        }
      : null,
  };
}

/** The charts' numbers for the prompt, so its captions can rest on them. */
export function chartText(charts, person) {
  const lines = [];
  if (charts.mood)
    lines.push(
      `Mood by month, laughs/warm words/sorrys: ${charts.mood
        .map((b) => `${b.from} ${b.laugh}/${b.warm}/${b.sorry}`)
        .join(", ")}.`,
    );
  if (charts.balance)
    lines.push(
      `${person}'s share of what the two do (the rest is the other's): ${charts.balance
        .map(
          (r) =>
            `${r.key} ${r.now}%${
              r.before === null
                ? " overall"
                : Math.abs(r.now - r.before) < NOTABLE_POINTS
                  ? ", about the same as before"
                  : ` lately, ${r.before}% before`
            }`,
        )
        .join("; ")}.`,
    );
  return lines;
}

/** The two people's colours in every chart, the most active first. */
export const PERSON_COLORS = ["#21a68d", "#818cf8"];
