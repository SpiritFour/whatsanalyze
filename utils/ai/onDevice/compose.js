/**
 * The reading, assembled: numbers from facts.js in sentences from
 * templates.js, plus whatever slots the model filled and validate.js let
 * through. Same shape as the cloud's (ChatInsights in
 * functions/src/ai/insights.ts), so the page shows it the same way.
 */
import { T, fill } from "./templates.js";
import { MARKERS } from "./facts.js";
import { isInScript } from "./language.js";

const MIN = 60 * 1000;

/** "12 minutes", "an hour": a typical wait, rounded the way people say it. */
export function duration(ms, lang) {
  const t = T[lang] ?? T.en;
  const minutes = ms / MIN;
  if (minutes < 1.5) return t.unit.min[0];
  if (minutes < 55) return fill(t.unit.min[1], { n: Math.round(minutes) });
  const hours = minutes / 60;
  if (hours < 1.5) return t.unit.h[0];
  return fill(t.unit.h[1], { n: Math.round(hours) });
}

export const dateLabel = (ms, lang) => {
  try {
    return new Intl.DateTimeFormat(lang, {
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(new Date(ms));
  } catch {
    return new Date(ms).toISOString().slice(0, 10);
  }
};

const listOf = (items, lang) => {
  try {
    return new Intl.ListFormat(lang, { type: "conjunction" }).format(items);
  } catch {
    return items.join(", ");
  }
};

const pct = (x) => Math.round(x * 100);
/** A person's share of conversation starts, as the results page shows it. */
const startPct = (p) => p.startPct ?? pct(p.startShare);
const number = (x, lang) => {
  try {
    return new Intl.NumberFormat(lang, {
      maximumFractionDigits: x < 10 ? 1 : 0,
    }).format(x);
  } catch {
    return String(Math.round(x));
  }
};

/** Roles, from the trait each person stands out on most: no two alike. */
const TRAITS = [
  ["starter", (p) => p.startShare],
  [
    "fast",
    (p) => (p.replyMedianMs ? 1 / Math.max(p.replyMedianMs, 20_000) : 0),
  ],
  ["storyteller", (p) => p.avgWords],
  ["curious", (p) => p.questionRate],
  ["emoji", (p) => p.emojiRate],
  ["laugher", (p) => p.laughRate],
  ["night", (p) => p.nightRate],
  ["burst", (p) => p.burstRate],
  ["warm", (p) => p.warmRate],
  ["planner", (p) => p.planRate],
];

/**
 * A role has to show in the person's own numbers, not only beside the
 * others': "the affectionate one" with hearts in 1% of their messages read
 * as a joke.
 */
const MIN_TRAIT = {
  starter: (p) => p.startShare >= 0.55,
  fast: (p) => p.replyMedianMs !== null && p.replyMedianMs <= 10 * 60 * 1000,
  storyteller: (p) => p.avgWords >= 12,
  curious: (p) => p.questionRate >= 0.12,
  emoji: (p) => p.emojiRate >= 0.25,
  laugher: (p) => p.laughRate >= 0.08,
  night: (p) => p.nightRate >= 0.1,
  burst: (p) => p.burstRate >= 0.2,
  warm: (p) => p.warmRate >= 0.05,
  planner: (p) => p.planRate >= 0.08,
};
const enoughFor = (key, p) => !!p && (MIN_TRAIT[key]?.(p) ?? true);

export function roles(people) {
  const candidates = [];
  for (const p of people) {
    const others = people.filter((o) => o !== p);
    for (const [key, value] of TRAITS) {
      const mine = value(p);
      const theirs = others.length
        ? others.reduce((s, o) => s + value(o), 0) / others.length
        : 0;
      if (mine <= 0) continue;
      candidates.push({
        alias: p.alias,
        key,
        ratio: mine / Math.max(theirs, 1e-9),
      });
    }
  }
  candidates.sort((a, b) => b.ratio - a.ratio);
  const out = new Map();
  const used = new Set();
  for (const c of candidates) {
    if (out.has(c.alias) || used.has(c.key) || c.ratio < 1.2) continue;
    if (
      !enoughFor(
        c.key,
        people.find((p) => p.alias === c.alias),
      )
    )
      continue;
    out.set(c.alias, c.key);
    used.add(c.key);
  }
  for (const p of people) {
    if (!out.has(p.alias)) {
      out.set(
        p.alias,
        people.length > 2 && p.share < 0.5 / people.length ? "quiet" : "steady",
      );
    }
  }
  return out;
}

export function styleSentence(p, lang, role, group = false) {
  const s = (T[lang] ?? T.en).style;
  const words = Math.max(1, Math.round(p.avgWords));
  const parts = [
    // The label follows the number shown: 5.6 and 6.4 words both read
    // "about 6", so they can't be "short" and "medium".
    fill(s[words < 6 ? "short" : words < 14 ? "medium" : "long"], {
      words,
    }),
  ];
  // The evidence for their role, so the role is never a label alone and two
  // people's lines differ.
  const evidence = {
    starter: () => fill(s.evStarter, { pct: startPct(p) }),
    fast: () =>
      p.replyMedianMs && fill(s.evFast, { t: duration(p.replyMedianMs, lang) }),
    curious: () => fill(s.evCurious, { pct: pct(p.questionRate) }),
    emoji: () =>
      p.topEmoji &&
      fill(s.evEmoji, {
        pct: pct(Math.min(1, p.emojiRate)),
        emoji: p.topEmoji,
      }),
    laugher: () => fill(s.evLaugher, { pct: pct(p.laughRate) }),
    night: () => fill(s.evNight, { pct: pct(p.nightRate) }),
    burst: () => s.bursts,
    warm: () => fill(s.evWarm, { pct: pct(p.warmRate) }),
    planner: () => fill(s.evPlanner, { pct: pct(p.planRate) }),
  }[role]?.();
  if (evidence) parts.push(evidence);
  else if (p.emojiRate >= 0.12 && p.topEmoji) {
    parts.push(fill(s.emojiOften, { emoji: p.topEmoji }));
  } else if (p.emojiRate < 0.03) parts.push(s.emojiRare);
  if (group) parts.push(fill(s.share, { pct: Math.max(1, pct(p.share)) }));
  return `${parts.join(", ")}.`;
}

/**
 * The dynamics worth saying for this chat, strongest first, each with a
 * group so two about the same thing don't both make it.
 */
export function dynamics(facts, { heated } = {}, lang) {
  const d = (T[lang] ?? T.en).dyn;
  const people = facts.people;
  const [a, b] = people;
  const two = people.length === 2;
  // A share of someone's messages means little below a few dozen of them:
  // in a big group, 1 heart in 3 messages made someone "the most affectionate".
  const enough = people.filter(
    (p) => p.messages >= Math.max(20, facts.messages * 0.01),
  );
  const out = [];
  const add = (group, strength, title, description) =>
    out.push({ group, strength, title, description });

  if (a && facts.conversations >= 5) {
    if (two) {
      const starter = a.startShare >= b.startShare ? a : b;
      const other = starter === a ? b : a;
      const share = startPct(starter);
      const values = {
        p: starter.alias,
        q: other.alias,
        pct: share,
        rest: other.startPct ?? 100 - share,
      };
      if (share <= 55)
        add("starts", 0.3, d.startsTitle, fill(d.startsEven, values));
      else
        add(
          "starts",
          Math.min(1, (share - 50) / 30),
          d.startsTitle,
          fill(d.starts2, values),
        );
    } else {
      const starter = [...people].sort(
        (x, y) => y.startShare - x.startShare,
      )[0];
      add(
        "starts",
        Math.min(1, starter.startShare * 1.5),
        d.startsTitle,
        fill(d.startsGroup, { p: starter.alias, pct: startPct(starter) }),
      );
    }
  }

  // The results page shows the average reply, which a few replies hours
  // later stretch far past the typical one: say which this is.
  const averageDiffers = people.some(
    (p) =>
      p.avgReplyMs && p.replyMedianMs && p.avgReplyMs >= 3 * p.replyMedianMs,
  );
  const replyNote = averageDiffers ? ` ${d.replyNote}` : "";
  if (
    two &&
    a.replyMedianMs &&
    b.replyMedianMs &&
    a.replies >= 10 &&
    b.replies >= 10
  ) {
    const [fast, slow] = a.replyMedianMs <= b.replyMedianMs ? [a, b] : [b, a];
    const ratio = slow.replyMedianMs / Math.max(fast.replyMedianMs, 20_000);
    if (ratio >= 2 && slow.replyMedianMs >= 2 * MIN) {
      add(
        "reply",
        Math.min(1, Math.log2(ratio) / 3),
        d.replyTitle,
        fill(d.reply2, {
          p: fast.alias,
          q: slow.alias,
          t1: duration(fast.replyMedianMs, lang),
          t2: duration(slow.replyMedianMs, lang),
        }) + replyNote,
      );
    } else {
      add(
        "reply",
        0.2,
        d.replyTitle,
        fill(d.replyEven, {
          t1: duration(Math.max(a.replyMedianMs, b.replyMedianMs), lang),
        }) + replyNote,
      );
    }
  }

  if (facts.spanDays >= 120) {
    let best = null;
    for (const p of people.slice(0, 2)) {
      if (!p.replyEarlyMs || !p.replyLateMs) continue;
      const ratio = p.replyLateMs / p.replyEarlyMs;
      const diff = Math.abs(p.replyLateMs - p.replyEarlyMs);
      if ((ratio >= 2 || ratio <= 0.5) && diff >= 3 * MIN) {
        const strength = Math.min(1, Math.abs(Math.log2(ratio)) / 2.5);
        if (!best || strength > best.strength) best = { p, ratio, strength };
      }
    }
    if (best) {
      add(
        "shift",
        best.strength,
        d.shiftTitle,
        fill(best.ratio > 1 ? d.shiftSlower : d.shiftFaster, {
          p: best.p.alias,
          t1: duration(best.p.replyEarlyMs, lang),
          t2: duration(best.p.replyLateMs, lang),
        }),
      );
    }
  }

  if (two) {
    if (a.share >= 0.6) {
      add(
        "balance",
        Math.min(1, (a.share - 0.5) * 2.5),
        d.balanceTitle,
        fill(d.balance, { p: a.alias, pct: pct(a.share) }),
      );
    }
    const [long, short] = a.avgWords >= b.avgWords ? [a, b] : [b, a];
    const ratio = long.avgWords / Math.max(short.avgWords, 1);
    if (ratio >= 1.8) {
      add(
        "length",
        Math.min(1, (ratio - 1) / 3),
        d.balanceTitle,
        fill(d.balanceLength, {
          p: long.alias,
          q: short.alias,
          ratio: ratio.toFixed(1).replace(/\.0$/, ""),
        }),
      );
    }
  }

  if (facts.spanDays >= 270 && facts.perWeek >= 3) {
    const ratio = facts.recentPerWeek / facts.perWeek;
    const values = {
      // "About 0 messages a week" read as broken: below ten, one decimal.
      recent: number(facts.recentPerWeek, lang),
      avg: number(facts.perWeek, lang),
    };
    if (ratio <= 0.5) add("trend", 0.6, d.trendTitle, fill(d.quieter, values));
    else if (ratio >= 1.8)
      add("trend", 0.5, d.trendTitle, fill(d.busier, values));
  }

  const days = facts.silence ? Math.floor(facts.silence.ms / 864e5) : 0;
  if (days >= 14) {
    add(
      "silence",
      Math.min(1, days / 90) * 0.6,
      d.silenceTitle,
      fill(d.silence, {
        days,
        date: dateLabel(facts.silence.from, lang),
        p: facts.silence.brokenBy,
      }),
    );
  }

  if (heated) {
    add(
      "heated",
      0.65,
      d.heatedTitle,
      fill(d.heated, {
        date: dateLabel(heated.day, lang),
        n: heated.conversation.messages,
        dur: duration(Math.max(heated.conversation.ms, MIN), lang),
      }),
    );
  }

  const laugher = [...enough].sort((x, y) => y.laughs - x.laughs)[0];
  if (laugher && laugher.laughs > 0 && facts.laughRate >= 0.08) {
    add(
      "laugh",
      Math.min(0.8, facts.laughRate * 3),
      d.laughTitle,
      fill(d.laugh, { pct: pct(facts.laughRate), p: laugher.alias }),
    );
  }

  const warmest = [...enough].sort((x, y) => y.warmRate - x.warmRate)[0];
  if (warmest && warmest.warmRate >= 0.06) {
    add(
      "warm",
      Math.min(0.8, warmest.warmRate * 4),
      d.warmTitle,
      fill(d.warm, { p: warmest.alias, pct: pct(warmest.warmRate) }),
    );
  }

  if (facts.nightRate >= 0.15) {
    add(
      "night",
      0.4,
      d.nightTitle,
      fill(d.night, { pct: pct(facts.nightRate) }),
    );
  }

  return out.sort((x, y) => y.strength - x.strength);
}

/** The tone most slices share; a fight alone doesn't make a chat tense. */
export function dominantTone(tones) {
  const counts = new Map();
  for (const t of tones.filter(Boolean))
    counts.set(t, (counts.get(t) ?? 0) + 1);
  const ranked = [...counts.entries()].sort((a, b) => b[1] - a[1]);
  if (!ranked.length) return null;
  const top = ranked[0];
  if (top[0] === "tense" && ranked[1] && ranked[1][1] >= top[1] - 1)
    return ranked[1][0];
  return top[0];
}

/** The tone code can tell without the model, from the markers. */
export function toneFromFacts(facts) {
  const warm = Math.max(0, ...facts.people.map((p) => p.warmRate));
  if (warm >= 0.08) return "warm";
  if (facts.laughRate >= 0.08) return "playful";
  return "practical";
}

/**
 * The message a slice was picked for, when the model's pick didn't pass:
 * the longest one carrying its kind's marker (a heart, a laugh, the words
 * of a fight). Quoted as written, so it can't be made up either.
 */
export function telling(slice) {
  const marker = {
    warm: MARKERS.warm,
    funny: MARKERS.laugh,
    heated: MARKERS.tense,
  }[slice.kind];
  if (!marker) return null;
  // Real words only: an emoji's variation selector is not one.
  const words = (x) => (x.match(/[\p{L}\p{N}]+/gu) ?? []).length;
  return (
    slice.lines
      .filter((l) => marker.test(l.x) && !BLANKED.test(l.x) && words(l.x) >= 4)
      .sort((a, b) => b.x.length - a.x.length)[0] ?? null
  );
}

/** Share of the shorter text's longer words the other also has. */
function overlap(a, b) {
  const words = (x) =>
    new Set(
      String(x)
        .toLowerCase()
        .match(/\p{L}{4,}/gu) ?? [],
    );
  const A = words(a);
  const B = words(b);
  if (!A.size || !B.size) return 0;
  let shared = 0;
  for (const w of A) if (B.has(w)) shared += 1;
  return shared / Math.min(A.size, B.size);
}

/** A message with a link or number blanked out quotes badly. */
const BLANKED =
  /\[(?:phone|email|link|iban)\]|^(?:voice|video) call\b|^(?:sprach|video)anruf\b|^missed (?:voice|video) call|\bomitted\b|weggelassen|ausgeschlossen/i;

const hash = (text) =>
  [...String(text)].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);

/**
 * The whole reading.
 *
 * @param {{ facts: ReturnType<import("./facts.js").chatFacts>,
 *   slices: ReturnType<import("./slices.js").pickSlices>,
 *   described: Record<string, ReturnType<import("./validate.js").checkSlice> | undefined>,
 *   lang: string, answer?: string }} input
 */
export function composeReading({
  facts,
  slices,
  described,
  lang,
  answer = "",
}) {
  const t = T[lang] ?? T.en;
  const people = facts.people.slice(0, 8);

  const topics = [];
  for (const slice of slices) {
    const d = described[slice.id];
    // The excerpt's own most frequent word stands in for the model's topic,
    // but not one in another script: in an English reading of a Japanese
    // chat, that is a piece of a message ("宿は旅館にする"), not a subject.
    const fallback = slice.keywords.find((w) => isInScript(w, lang)) ?? null;
    const title =
      d?.topic ??
      (fallback && fallback.charAt(0).toUpperCase() + fallback.slice(1));
    if (!title) continue;
    const key = title.toLowerCase();
    const description =
      d?.about ??
      fill(t.topicFallback, {
        n: slice.lines.length,
        date: dateLabel(slice.day, lang),
      });
    // Two slices about the same thing make one topic.
    if (
      topics.some(
        (x) =>
          x.title.toLowerCase() === key ||
          (d?.about && overlap(x.description, description) >= 0.6),
      )
    ) {
      continue;
    }
    topics.push({
      // German capitalizes nouns, which is what a keyword nearly always is.
      raw: d?.raw ?? (lang === "de" ? title : fallback),
      title,
      description,
    });
  }

  // The heated excerpt was picked for its friction: it says nothing about
  // the chat's usual tone. And a whole chat is only tense or heavy if its
  // messages say so too: the 1B model reads "tense" into nearly anything.
  const tones = slices
    .filter((s) => s.kind !== "heated")
    .map((s) => described[s.id]?.tone);
  let tone = dominantTone(tones) ?? toneFromFacts(facts);
  if ((tone === "tense" || tone === "sad") && (facts.tenseRate ?? 0) < 0.03) {
    tone = toneFromFacts(facts);
  }

  const summaryTopics = topics.slice(0, 3).map((x) => x.raw);
  const two = people.length === 2;
  // With no topic left to name, the tone alone, rather than no summary.
  const opening = fill(
    summaryTopics.length
      ? two
        ? t.summary2
        : t.summaryGroup
      : two
        ? t.summaryTone2
        : t.summaryToneGroup,
    {
      p: people[0]?.alias,
      q: people[1]?.alias,
      n: facts.people.length,
      topics: listOf(summaryTopics, lang),
      tone: t.tone[tone],
    },
  );

  const roleOf = roles(people);
  const highlights = [];
  for (const slice of slices) {
    const n = described[slice.id]?.moment;
    const line = slice.lines.find((l) => l.n === n) ?? telling(slice);
    if (!line || slice.kind === "recent" || BLANKED.test(line.x)) continue;
    if (highlights.some((h) => h.includes(line.x))) continue;
    highlights.push(
      fill(t.highlight, {
        date: dateLabel(slice.day, lang),
        p: line.a,
        quote: line.x,
      }),
    );
    if (highlights.length === 3) break;
  }

  const seen = new Set();
  const dyn = dynamics(facts, { heated: heatedSlice(slices, described) }, lang)
    .filter((x) => !seen.has(x.group) && seen.add(x.group))
    .slice(0, 4)
    .map(({ title, description }) => ({ title, description }));

  // The strongest counted finding closes the summary: what the chat is
  // about, its tone, and the one thing the numbers say most clearly.
  const summary = [opening, dyn[0]?.description].filter(Boolean).join(" ");

  return {
    answer,
    summary,
    vibe: t.vibe[tone][hash(opening) % t.vibe[tone].length],
    topics: topics
      .slice(0, 5)
      .map(({ title, description }) => ({ title, description })),
    people: people.map((p) => ({
      name: p.alias,
      role: t.role[roleOf.get(p.alias)],
      style: styleSentence(p, lang, roleOf.get(p.alias), people.length > 2),
    })),
    dynamics: dyn,
    highlights,
  };
}

/**
 * The slice picked as the most heated, if the model read it so too: by its
 * markers alone, a long cheerful day in a busy group qualified.
 */
export const heatedSlice = (slices, described = {}) =>
  slices.find(
    (s) =>
      s.kind === "heated" &&
      [undefined, "tense", "sad"].includes(described[s.id]?.tone ?? undefined),
  );

/** Facts for a question, in words, as the answer may use them. */
export function factsFor(preset, facts, slices, lang, described = {}) {
  const dyn = dynamics(facts, { heated: heatedSlice(slices, described) }, lang);
  const by = (groups) =>
    dyn.filter((x) => groups.includes(x.group)).map((x) => x.description);
  const pick = {
    into: ["reply", "starts", "warm", "shift", "trend"],
    arguments: ["heated", "length", "balance", "starts"],
    worried: ["trend", "shift", "silence", "heated", "reply"],
    gift: ["warm", "laugh"],
    effort: ["starts", "balance", "length", "reply"],
    better: ["reply", "starts", "heated", "length", "shift"],
    newyear: ["reply", "starts", "warm", "laugh", "heated"],
  }[preset];
  const chosen = pick ? by(pick) : dyn.map((x) => x.description);
  return chosen.slice(0, 4);
}

/** The slice a question is best answered from. */
export function sliceFor(preset, slices, question = "") {
  const kind = {
    into: "warm",
    arguments: "heated",
    worried: "heated",
    gift: "warm",
    effort: "recent",
    better: "heated",
    newyear: "warm",
  }[preset];
  const byKind = slices.find((s) => s.kind === kind);
  if (byKind) return byKind;
  const words = new Set(
    String(question)
      .toLowerCase()
      .match(/\p{L}{4,}/gu) ?? [],
  );
  let best = null;
  for (const s of slices) {
    const hits = s.lines.reduce(
      (n, l) =>
        n +
        (l.x.toLowerCase().match(/\p{L}{4,}/gu) ?? []).filter((w) =>
          words.has(w),
        ).length,
      0,
    );
    if (hits && (!best || hits > best.hits)) best = { s, hits };
  }
  return best?.s ?? slices.find((s) => s.kind === "recent") ?? slices[0];
}

/**
 * The answer: what the question is about, the counted facts that bear on
 * it, and the model's note on the excerpt if it passed; otherwise a line
 * saying where this answer comes from.
 */
export function composeAnswer(preset, facts, topics, note, lang) {
  const a = (T[lang] ?? T.en).answer;
  const intro = note
    ? (a.intro[preset] ?? a.intro.customNote)
    : (a.intro[preset] ?? a.intro.custom);
  const body =
    preset === "gift" && topics.length
      ? [fill(a.giftHint, { topics: listOf(topics.slice(0, 3), lang) })]
      : facts;
  return [intro, ...body, note ?? a.outro].join(" ");
}
