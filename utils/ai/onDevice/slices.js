/**
 * The few short excerpts the small model reads, picked by data: the most
 * heated stretch, the warmest, the funniest, the longest exchange, the most
 * recent conversation, and for a long chat one from each stretch of time.
 *
 * Each slice is one window of consecutive messages from a single
 * conversation, so the model never sees two moments years apart side by
 * side and can't link them. Messages are numbered; the model points at one
 * by its number and the code quotes it, so a quote can't be made up.
 */
import { MARKERS, conversations } from "./facts.js";

/**
 * How big a slice may be: at most `messages` messages, each cut at
 * `messageChars`, and `chars` in all (about 700 tokens on desktop), so a
 * call stays far inside a 4k context and a phone's reading stays short.
 */
export const SLICE_LIMITS = {
  desktop: { messages: 30, chars: 2400, messageChars: 200, slices: 6 },
  mobile: { messages: 24, chars: 1800, messageChars: 160, slices: 4 },
};

/** Why a slice was picked, in the order they are worth reading. */
export const SLICE_KINDS = [
  "heated",
  "warm",
  "funny",
  "longest",
  "recent",
  "era",
];

/** Words that say nothing about a subject, for a slice's keywords. */
export const COMMON = new Set(
  `the and you that this with have for are was but not just what they there them then than your yours about would could should will can cant can't dont don't im i'm its it's yes yeah yea okay haha like know think good really also some when where want going gonna wanna been were here very much more time today tomorrow tonight now well still back only even make made need come came get got see ill one two first last sure thing things maybe actually wirklich eigentlich nochmal genau i'll ive i've youre you're thats that's und ich nicht das die der ist du es zu mit auf ein eine einen einem sich auch wie aber noch mal schon wir sie hab habe bin bist was wenn dann doch ja jetzt nur oder mir dich dir mich gut heute morgen gerade weil kann einfach okay oki ganz dass sind war hast hat wird würde kannst muss echt wieder halt eben gleich bitte danke sehr viel mehr alles nichts immer nie hier dort los machen mach geht gehen kommt kommen haben schön glaube vielleicht los el los las que por con para una pero como más muy está estoy también eso esta este bien hoy ahora hay porque todo nada pues jaja les est je tu il elle nous vous pas une des du pour dans avec mais c'est ça oui très bien aussi suis mon ma tes ton qui sur gli che per con sono sei anche molto questo quello bene oggi adesso perché tutto noi lui lei della nel non um uma com para em do da dos das mas você eu também muito está estou isso aqui agora então tudo bem nós ele ela kkkk`.split(
    /\s+/,
  ),
);

/** One-word non-topics small models offer, beyond the common words. */
export const FILLER = new Set(
  "natürlich guten another same little document überall richtig voice omitted image video audio sticker media medien ausgeschlossen weggelassen nachricht nachrichten message messages thanks danke dankeschön sorry okay alles nothing something everything thing things stuff sache sachen".split(
    " ",
  ),
);

/** Lines that say nothing about a subject: calls, media, blanked links. */
const NOISE =
  /^(?:voice|video|missed voice|missed video) call\b|^(?:sprach|video)anruf\b|\bomitted\b|weggelassen|ausgeschlossen|\[(?:phone|email|link|iban)\]/i;

const tokens = (text) =>
  (
    String(text)
      .toLowerCase()
      .match(/\p{L}[\p{L}'-]{4,}/gu) ?? []
  ).filter((w) => !COMMON.has(w) && !FILLER.has(w) && w !== "person");

/** How strongly a run of messages shows one kind, per message. */
function density(messages, start, end, kind) {
  let hits = 0;
  let alternations = 0;
  for (let i = start; i < end; i++) {
    const x = messages[i].x;
    if (kind === "heated") {
      if (MARKERS.tense.test(x)) hits += 2;
      if (MARKERS.sorry.test(x)) hits += 1;
      // Shouting, and long paragraphs back and forth.
      if (/\b\p{Lu}{4,}\b/u.test(x)) hits += 0.5;
      if (x.length > 160) hits += 0.5;
    } else if (kind === "warm") {
      if (MARKERS.warm.test(x)) hits += 1;
    } else if (kind === "funny") {
      if (MARKERS.laugh.test(x)) hits += 1;
    }
    if (i > start && messages[i].a !== messages[i - 1].a) alternations += 1;
  }
  const len = Math.max(1, end - start);
  // A monologue is no exchange: weigh by how much they go back and forth.
  return (hits / len) * (0.5 + 0.5 * Math.min(1, alternations / (len * 0.4)));
}

/** The best window of `size` messages inside [start, end) for a kind. */
function bestWindow(messages, start, end, size, kind) {
  if (end - start <= size) {
    return { start, end, score: density(messages, start, end, kind) };
  }
  let best = null;
  const step = Math.max(1, Math.floor(size / 4));
  for (let s = start; s + size <= end; s += step) {
    const score = density(messages, s, s + size, kind);
    if (!best || score > best.score) best = { start: s, end: s + size, score };
  }
  return best;
}

/** The middle of a conversation, where the exchange is in full swing. */
const middle = (conv, size) => {
  const start = Math.max(
    conv.start,
    Math.floor((conv.start + conv.end - size) / 2),
  );
  return { start, end: Math.min(conv.end, start + size) };
};

/** Below these a kind isn't there: one "why?" is no fight. */
const MIN_DENSITY = { heated: 0.12, warm: 0.12, funny: 0.15 };

/**
 * The slices to read, most telling first.
 *
 * @param {{ t: number, a: string, x: string }[]} messages oldest first
 * @param {{ messages: number, chars: number, messageChars: number, slices: number }} limits
 */
export function pickSlices(messages, limits) {
  const convs = conversations(messages).filter((c) => c.end - c.start >= 6);
  if (!convs.length && messages.length)
    convs.push({ start: 0, end: messages.length });
  const size = limits.messages;
  const picked = [];
  const taken = (c) => picked.some((p) => p.conv === c);
  const take = (kind, conv, window) => picked.push({ kind, conv, ...window });

  // Ten messages or more, where a chat has such exchanges: a burst of
  // hearts in a six-message goodnight says less than a real conversation.
  const substantial = convs.filter((c) => c.end - c.start >= 10);
  const pool = substantial.length >= 3 ? substantial : convs;
  // Over a long chat, the reading should span its years: of two similar
  // exchanges the more recent wins, and one from a month already read
  // counts for less. `spread` is 1 for a chat of a year or more.
  const first = messages[0]?.t ?? 0;
  const last = messages[messages.length - 1]?.t ?? 0;
  const spread = Math.min(1, (last - first) / (365 * 864e5));
  // "Nearby": within a stretch of a twelfth of the chat, at least 3 months.
  const near = Math.max(90 * 864e5, (last - first) / (2 * limits.slices));
  const weigh = (conv, score) => {
    const t = messages[conv.start].t;
    const recency = last > first ? (t - first) / (last - first) : 1;
    const nearby = picked.some((p) => Math.abs(messages[p.start].t - t) < near);
    return (
      score * (1 + 0.3 * spread * recency) * (nearby ? 1 - 0.3 * spread : 1)
    );
  };

  for (const kind of ["heated", "warm", "funny"]) {
    let best = null;
    for (const conv of pool) {
      if (taken(conv)) continue;
      const w = bestWindow(messages, conv.start, conv.end, size, kind);
      // A burst in 30 messages beats one in 6.
      const density = w.score * Math.min(1, (w.end - w.start) / 12);
      const score = weigh(conv, density);
      if (!best || score > best.score) best = { conv, ...w, score, density };
    }
    if (best && best.density >= MIN_DENSITY[kind]) {
      take(kind, best.conv, {
        start: best.start,
        end: best.end,
        score: best.score,
      });
    }
  }

  // The latest exchange of a few messages, even if shorter than the rest:
  // "lately" is about when, not how long.
  const recent = conversations(messages)
    .filter((c) => c.end - c.start >= 4)
    .reverse()
    .find((c) => !picked.some((p) => p.start < c.end && c.start < p.end));
  if (recent) {
    take("recent", recent, {
      start: Math.max(recent.start, recent.end - size),
      end: recent.end,
      score: 1,
    });
  }

  const longest = convs
    .filter((c) => !taken(c))
    .map((c) => ({ c, score: weigh(c, c.end - c.start) }))
    .sort((a, b) => b.score - a.score)[0]?.c;
  if (longest) {
    take("longest", longest, {
      ...middle(longest, size),
      score: longest.end - longest.start,
    });
  }

  // A long chat: cut its time into as many stretches as there are slices,
  // and read the busiest conversation of each stretch nothing came from yet,
  // so the reading isn't only about one season.
  if (last - first > 180 * 864e5) {
    const n = limits.slices;
    const stretch = (i) =>
      Math.min(
        n - 1,
        Math.floor(((messages[i].t - first) / (last - first + 1)) * n),
      );
    const covered = new Set(picked.map((p) => stretch(p.start)));
    const busiest = new Map();
    for (const c of convs) {
      const k = stretch(c.start);
      if (covered.has(k) || taken(c)) continue;
      const best = busiest.get(k);
      if (!best || c.end - c.start > best.end - best.start) busiest.set(k, c);
    }
    const eras = [...busiest.values()].sort(
      (a, b) => b.end - b.start - (a.end - a.start),
    );
    for (const conv of eras.slice(0, Math.max(0, n - picked.length))) {
      take("era", conv, { ...middle(conv, size), score: 0 });
    }
  }

  return picked
    .sort((a, b) => SLICE_KINDS.indexOf(a.kind) - SLICE_KINDS.indexOf(b.kind))
    .slice(0, limits.slices)
    .map((p, k) => toSlice(messages, p, limits, k));
}

/** Cut without splitting an emoji (a UTF-16 surrogate pair) in two. */
function cut(text, max) {
  if (text.length <= max) return text;
  const code = text.charCodeAt(max - 1);
  return `${text.slice(0, code >= 0xd800 && code <= 0xdbff ? max - 1 : max)}…`;
}

/** A picked window as the model reads it: numbered, cut to size. */
function toSlice(messages, picked, limits, k) {
  const lines = [];
  let chars = 0;
  for (let i = picked.start; i < picked.end; i++) {
    const m = messages[i];
    const x = cut(m.x, limits.messageChars);
    const size = m.a.length + x.length + 6;
    if (chars + size > limits.chars && lines.length >= 6) break;
    lines.push({ n: lines.length + 1, a: m.a, x, i });
    chars += size;
  }
  const counts = new Map();
  for (const line of lines) {
    if (NOISE.test(line.x)) continue;
    for (const w of new Set(tokens(line.x)))
      counts.set(w, (counts.get(w) ?? 0) + 1);
  }
  const keywords = [...counts.entries()]
    .filter(([, c]) => c >= 2)
    .sort((a, b) => b[1] - a[1] || b[0].length - a[0].length)
    .slice(0, 2)
    .map(([w]) => w);
  return {
    id: `s${k + 1}`,
    kind: picked.kind,
    day: messages[picked.start].t,
    lines,
    keywords,
    /** The whole conversation the window comes from: its size and length. */
    conversation: {
      messages: picked.conv.end - picked.conv.start,
      ms: messages[picked.conv.end - 1].t - messages[picked.conv.start].t,
    },
  };
}

/** A slice as the prompt shows it: "3 Person B: text" per line. */
export const sliceText = (slice) =>
  slice.lines.map((l) => `${l.n} ${l.a}: ${l.x}`).join("\n");
