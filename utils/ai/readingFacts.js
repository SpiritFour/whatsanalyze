import {
  MIN_ROW_RECENT,
  NOTABLE_POINTS,
  chartFacts,
  chartText,
} from "./chartFacts.js";
import { conversations } from "./onDevice/facts.js";

/**
 * The numbers a cloud reading's badges show, earlier against the last three
 * months: who starts conversations, how fast each person replies, and
 * messages a week (a month or a quarter in a long, quiet chat). Counted here over every message, so the badge the page
 * draws and the sentence the model writes rest on the same numbers
 * (`factsText` goes into the prompt; insights.ts BADGES).
 *
 * Plain JS for Jest. A message is `{ t, a, x }` (utils/ai/digest.js).
 */

const DAY = 864e5;
/** "Lately": the last 90 days of the chat. */
const RECENT_DAYS = 90;
/** Too little before that to say "earlier": no then-and-now. */
const MIN_EARLIER_MESSAGES = 30;
/** Replies slower than this are a new start, not an answer. */
const REPLY_CAP_MS = 12 * 60 * 60 * 1000;
/** Points on the line of messages over time. */
const MAX_POINTS = 60;
/** What it can count by, finest first, in days. */
const STEPS = { week: 7, month: 365.25 / 12, quarter: 365.25 / 4 };
/** More empty points than this, and it counts by the next step up. */
const MAX_EMPTY = 1 / 3;
/** Fewer points than this make no line. */
const MIN_POINTS = 4;
/** People the badges name; a bigger group's quieter rest is left out. */
const MAX_PEOPLE = 3;

const median = (xs) => {
  if (!xs.length) return null;
  const s = [...xs].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
};

/** Each person's share of the conversations started in `messages`. */
function startShares(messages, people) {
  const starts = new Map(people.map((p) => [p, 0]));
  const convs = conversations(messages);
  for (const c of convs) {
    const a = messages[c.start].a;
    if (starts.has(a)) starts.set(a, starts.get(a) + 1);
  }
  if (!convs.length) return null;
  return Object.fromEntries(
    people.map((p) => [p, Math.round((starts.get(p) / convs.length) * 100)]),
  );
}

/** Each person's median reply time in `messages`, null without replies. */
function replyMedians(messages, people) {
  const gaps = new Map(people.map((p) => [p, []]));
  for (let i = 1; i < messages.length; i++) {
    const m = messages[i];
    const gap = m.t - messages[i - 1].t;
    if (messages[i - 1].a !== m.a && gap < REPLY_CAP_MS && gaps.has(m.a)) {
      gaps.get(m.a).push(gap);
    }
  }
  return Object.fromEntries(people.map((p) => [p, median(gaps.get(p))]));
}

/**
 * Messages over the whole chat in even stretches: by week if they fit and
 * most weeks have some, else by month, else by quarter. A chat of a few
 * messages a year is a flat line with spikes by the week.
 */
function pace(messages, span) {
  const first = messages[0].t;
  let chosen;
  for (const [step, days] of Object.entries(STEPS)) {
    const points = Math.max(1, Math.round(span / (days * DAY)));
    if (chosen && points < MIN_POINTS) break;
    const width = span / points;
    const counts = new Array(points).fill(0);
    for (const m of messages)
      counts[Math.min(points - 1, Math.floor((m.t - first) / width))] += 1;
    chosen = {
      step,
      series: counts.map((n) => Math.round((n / width) * days * DAY)),
    };
    const empty = counts.filter((n) => !n).length / points;
    if (points <= MAX_POINTS && empty <= MAX_EMPTY) break;
  }
  return chosen;
}

/**
 * Whether the last three months hold enough to compare with before. The one
 * place that decides it, for the reading and its page.
 *
 * @param {{ t: number }[]} messages oldest first, at least one
 * @returns {{ cut: number, thin: boolean, faded: boolean }} `cut`: the first
 *   recent message; `thin`: too few since then for any number of their own;
 *   `faded`: thin, but the chat used to write so much more in three months
 *   that the fall itself is sound. A chat that was always quiet has none.
 */
export function lately(messages) {
  const last = messages.at(-1).t;
  const recentFrom = last - RECENT_DAYS * DAY;
  const cut = messages.findIndex((m) => m.t >= recentFrom);
  const thin = messages.length - cut < MIN_ROW_RECENT;
  const usual =
    (cut / Math.max(DAY, recentFrom - messages[0].t)) * RECENT_DAYS * DAY;
  return {
    cut,
    thin,
    faded:
      thin &&
      cut >= MIN_EARLIER_MESSAGES &&
      usual >= MIN_ROW_RECENT * NOTABLE_RATIO,
  };
}

/**
 * @param {{ t: number, a: string, x: string }[]} messages oldest first
 * @param {string[]} aliases participants, most active first
 * @returns {null | {
 *   people: string[],
 *   recentFrom: number,
 *   starts: { earlier: Record<string, number> | null,
 *     recent: Record<string, number> | null },
 *   reply: Record<string, { earlier: number | null, recent: number | null }>,
 *   weekly: { step: "week" | "month" | "quarter", earlier: number | null,
 *     recent: number, series: number[] },
 *   charts: ReturnType<typeof chartFacts>,
 * }} starts in percent, replies in ms, weekly in messages a `step`
 */
export function readingFacts(messages, aliases) {
  if (messages.length < 2) return null;
  const people = aliases.slice(0, MAX_PEOPLE);
  const first = messages[0].t;
  const last = messages[messages.length - 1].t;
  const recentFrom = last - RECENT_DAYS * DAY;
  const { cut, thin, faded } = lately(messages);
  // Hardly anything lately to hold against before: every number is the whole
  // chat's then, on the page and in the prompt, but for a fall in messages.
  const quiet = cut >= MIN_EARLIER_MESSAGES && thin;
  const earlier =
    cut >= MIN_EARLIER_MESSAGES && !quiet ? messages.slice(0, cut) : null;
  const recent = earlier ? messages.slice(cut) : messages;

  const earlierReply = earlier ? replyMedians(earlier, people) : null;
  const recentReply = replyMedians(recent, people);
  const starts = {
    earlier: earlier ? startShares(earlier, people) : null,
    recent: startShares(recent, people),
  };
  const reply = Object.fromEntries(
    people.map((p) => [
      p,
      { earlier: earlierReply?.[p] ?? null, recent: recentReply[p] },
    ]),
  );

  const span = Math.max(DAY, last - first);
  const { step, series } = pace(messages, span);
  const perStep = (n, ms) =>
    Math.round((n / Math.max(ms, DAY)) * STEPS[step] * DAY);

  return {
    people,
    recentFrom,
    starts,
    reply,
    weekly: {
      step,
      earlier: earlier || faded ? perStep(cut, recentFrom - first) : null,
      // There is always a last message: never "0" for a few.
      recent: faded
        ? Math.max(1, perStep(messages.length - cut, RECENT_DAYS * DAY))
        : perStep(
            recent.length,
            quiet ? span : Math.min(span, RECENT_DAYS * DAY),
          ),
      series,
    },
    charts: chartFacts({
      messages,
      earlier,
      recent,
      quiet,
      aliases,
      starts: { ...starts, whole: startShares(messages, people) },
      chats: {
        whole: conversations(messages).length,
        earlier: earlier ? conversations(earlier).length : 0,
        recent: conversations(recent).length,
      },
      reply,
    }),
  };
}

/** "4 min", "3 h", "2 days": a reply time as a person would say it. */
export function duration(ms) {
  if (ms === null || ms === undefined) return null;
  const min = ms / 60_000;
  if (min < 1) return "under 1 min";
  if (min < 90) return `${Math.round(min)} min`;
  const hours = min / 60;
  if (hours < 36) return `${Math.round(hours)} h`;
  return `${Math.round(hours / 24)} days`;
}

/** The same in the page's language: "5 min", "3 hr", "2 days". */
export function localDuration(ms, locale) {
  if (ms === null || ms === undefined) return null;
  const min = ms / 60_000;
  const [value, unit] =
    min < 90
      ? [Math.max(1, Math.round(min)), "minute"]
      : min < 36 * 60
        ? [Math.round(min / 60), "hour"]
        : [Math.round(min / 1440), "day"];
  return new Intl.NumberFormat(locale, {
    style: "unit",
    unit,
    unitDisplay: "short",
  }).format(value);
}

/** The facts as the prompt gets them: English, in placeholders. */
export function factsText(facts) {
  if (!facts) return "";
  const { earlier, recent } = facts.starts;
  const shares = (s) => facts.people.map((p) => `${p} ${s[p]}%`).join(", ");
  const then = earlier ? "earlier" : "overall";
  const lines = [
    `Who starts conversations (a pause of 3 hours starts a new one): ${[
      earlier && `earlier ${shares(earlier)}`,
      recent && `${earlier ? "last 3 months " : ""}${shares(recent)}`,
    ]
      .filter(Boolean)
      .join("; ")}.`,
    `Typical reply time: ${facts.people
      .map((p) => {
        const r = facts.reply[p];
        const now = duration(r.recent);
        const before = duration(r.earlier);
        if (!now) return `${p} unknown`;
        return before
          ? `${p} ${before} earlier, ${now} in the last 3 months`
          : `${p} ${now}`;
      })
      .join("; ")}.`,
    `Messages a ${facts.weekly.step}: ${
      facts.weekly.earlier !== null
        ? `${facts.weekly.earlier} earlier, ${facts.weekly.recent} in the last 3 months`
        : `${facts.weekly.recent} ${then}`
    }.`,
    ...chartText(facts.charts, facts.people[0]),
    ...(facts.charts.quiet
      ? [
          facts.weekly.earlier === null
            ? "These numbers are for the whole chat. It rarely has many messages in any 3 months, too few to compare lately with before: don't say that the pace, replies, starts or shares changed lately."
            : `The fall in messages a ${facts.weekly.step} is the one recent change these numbers show. The others are for the whole chat, as too few messages came lately to count apart: don't say how replies, starts or shares changed lately.`,
        ]
      : []),
  ];
  return lines.join("\n");
}

/**
 * The facts as a report keeps them: names instead of placeholders, so the
 * badges read the same in a share link or a saved reading.
 *
 * @param {ReturnType<typeof readingFacts>} facts
 * @param {Record<string, string>} names placeholder → real name
 */
export function namedFacts(facts, names) {
  if (!facts) return null;
  const name = (alias) => names[alias] ?? alias;
  const rename = (record) =>
    record
      ? Object.fromEntries(Object.entries(record).map(([k, v]) => [name(k), v]))
      : null;
  return {
    ...facts,
    people: facts.people.map(name),
    starts: {
      earlier: rename(facts.starts.earlier),
      recent: rename(facts.starts.recent),
    },
    reply: rename(facts.reply),
    charts: {
      ...facts.charts,
      scales: facts.charts.scales && {
        reply: rename(facts.charts.scales.reply),
        emoji: rename(facts.charts.scales.emoji),
      },
    },
  };
}

/** Below these, earlier and lately read as the same: not worth a badge. */
const NOTABLE_RATIO = 1.5;

/**
 * The badges whose number changed noticeably between earlier and the last
 * three months, biggest change first: what a free preview's one sample
 * badge may be (functions/src/ai/preview.ts).
 *
 * @param {ReturnType<typeof readingFacts>} facts
 * @returns {("starts" | "reply" | "weekly")[]}
 */
export function notableBadges(facts) {
  if (!facts) return [];
  const ratio = (a, b) =>
    a > 0 && b > 0 ? Math.max(a, b) / Math.min(a, b) : 0;
  const { earlier, recent } = facts.starts;
  const scores = {
    starts:
      earlier && recent
        ? Math.max(
            ...facts.people.map((p) => Math.abs(recent[p] - earlier[p])),
          ) / NOTABLE_POINTS
        : 0,
    reply:
      Math.max(
        0,
        ...facts.people.map((p) =>
          ratio(facts.reply[p]?.earlier, facts.reply[p]?.recent),
        ),
      ) / NOTABLE_RATIO,
    weekly: ratio(facts.weekly.earlier, facts.weekly.recent) / NOTABLE_RATIO,
  };
  return Object.keys(scores)
    .filter((k) => scores[k] >= 1)
    .sort((a, b) => scores[b] - scores[a]);
}
