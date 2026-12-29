/**
 * Everything the on-device reading says with a number, computed here from
 * every message rather than asked of the model: who starts conversations,
 * who answers how fast and how that changed, who writes more and longer,
 * the longest silence, late nights, and where the chat gets heated, warm or
 * funny. The model never counts; it reads a few short excerpts these facts
 * point to (slices.js).
 *
 * Plain JS with no imports from outside this folder, so the same steps can
 * run anywhere JavaScript runs (see README.md).
 *
 * A message is `{ t, a, x }`: time in ms, the author's placeholder
 * ("Person A") and the text, already anonymized (utils/ai/digest.js).
 */

/** A pause this long starts a new conversation. */
export const CONVERSATION_GAP_MS = 3 * 60 * 60 * 1000;
/** Replies slower than this are a new start, not an answer. */
const REPLY_CAP_MS = 12 * 60 * 60 * 1000;

const EMOJI = /\p{Extended_Pictographic}/gu;

/**
 * Words and signs that mark a message. Laughs, warm words and sorrys cover
 * every language a reading is written in (insights.ts AI_LANGUAGES); the rest
 * the six the on-device reading knows. "\b" only knows Latin letters, so the
 * other scripts stand outside it.
 */
export const MARKERS = {
  laugh:
    /(?:\b(?:ha(?:ha)+h?|he(?:he)+|hihi+|lol+|lmao|lmfao|rofl|xd+|ja(?:ja)+|je(?:je)+|mdr|ptdr|kkk+|rsrs+|ah(?:ah)+|hah(?:a)+)\b|😂|🤣|😆|😹|笑|ｗ|(?:^|[^a-z])w{2,}(?![a-z.])|うける|ウケる|ㅋㅋ|ㅎㅎ|하하|哈哈|हाहा|हा हा|חחח)/iu,
  warm: /(?:❤|♥|😘|🥰|😍|💕|💖|💗|💓|💞|😚|🤗|\b(?:love you|luv u|ily|miss you|miss u|proud of you|hab dich (?:lieb|gern)|liebe dich|vermiss(?:e)? dich|stolz auf dich|te quiero|te amo|te echo de menos|je t'aime|tu me manques|ti amo|ti voglio bene|mi manchi|amo-te|saudades?)\b|amo você|大好き|だいすき|愛してる|会いたい|사랑해|보고 ?싶|좋아해|[愛爱想]你|喜[歡欢]你|抱抱|प्यार करत|लव यू|याद आ रह|אוהבת? אות[ךם]|מתגעגע|נשיקות)/iu,
  tense:
    /(?:😡|😠|🙄|😤|💢|\?!|!\?|\b(?:why do you|why did you|you always|you never|whatever|forget it|leave me|seriously|i'm done|not fair|unfair|annoy(?:ed|ing)|upset|angry|pissed|hurt me|your fault|stop it|warum (?:hast|bist|machst|kannst|musst)|du immer|du nie|immer wenn|egal|vergiss es|lass mich|ernsthaft|nicht fair|genervt|nervt|sauer|wütend|verletzt|deine schuld|por qué (?:no|me|siempre)|siempre (?:haces|igual)|nunca (?:me|haces)|olvídalo|déjame|enfadad[oa]|molest[oa]|tu culpa|pourquoi tu|tu (?:fais )?toujours|laisse[- ]moi|n'importe quoi|énervée?|fâchée?|ta faute|perché (?:non|mi|sempre)|lascia(?:mi| stare)|arrabbiat[oa]|colpa tua|por que (?:você|tu)|deixa(?:-me)? em paz|chatead[oa]|sua culpa)\b)/iu,
  sorry:
    /(?:\b(?:sorry|i'm sorry|apologi[sz]e|tut mir leid|entschuldig\w*|lo siento|perdón|perdona|pardon|scusa(?:mi)?|mi dispiace|desculpa|perdão)\b|désolé|ごめん|すみません|すまん|申し訳|미안|죄송|[對对]不起|抱歉|不好意思|माफ़?\s?कर|माफ़ी|माफी|सॉरी|סליחה|מצטער)/iu,
  plan: /\b(?:tomorrow|tonight|weekend|at \d{1,2}(?::\d{2})?|o'clock|meet|morgen|heute abend|wochenende|um \d{1,2}|uhr|treffen|mañana|esta noche|finde|quedamos|demain|ce soir|week-end|on se voit|domani|stasera|ci vediamo|amanhã|hoje à noite|fim de semana)\b/iu,
  question: /[?？؟]\s*\p{Extended_Pictographic}*\s*$/u,
};

const wordCount = (text) => (text.match(/[\p{L}\p{N}']+/gu) ?? []).length;

const median = (xs) => {
  if (!xs.length) return null;
  const s = [...xs].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
};

/**
 * Consecutive messages with no pause of CONVERSATION_GAP_MS between them,
 * as index ranges into `messages`.
 *
 * @param {{ t: number }[]} messages oldest first
 * @returns {{ start: number, end: number }[]} end exclusive
 */
export function conversations(messages) {
  const out = [];
  let start = 0;
  for (let i = 1; i <= messages.length; i++) {
    if (
      i === messages.length ||
      messages[i].t - messages[i - 1].t >= CONVERSATION_GAP_MS
    ) {
      out.push({ start, end: i });
      start = i;
    }
  }
  return out;
}

const newPerson = (alias) => ({
  alias,
  messages: 0,
  words: 0,
  emoji: 0,
  emojiCounts: new Map(),
  questions: 0,
  laugh: 0,
  warm: 0,
  plan: 0,
  sorry: 0,
  night: 0,
  starts: 0,
  replies: [],
  repliesEarly: [],
  repliesLate: [],
  bursts: 0,
});

/**
 * The facts a reading is built on.
 *
 * @param {{ t: number, a: string, x: string }[]} messages oldest first
 * @param {string[]} aliases participants, most active first
 * @param {{ conversations: number, people: Record<string, { starts: number,
 *   startPct: number, avgReplyMs: number | null }> } | null} [counts]
 *   conversation starts and average replies as the host app already shows
 *   them (the web's results page: utils/ai/digest.js sharedCounts). Given,
 *   they replace this file's own count, so the two never disagree.
 */
export function chatFacts(messages, aliases, counts = null) {
  const n = messages.length;
  const convs = conversations(messages);
  const people = new Map(aliases.map((alias) => [alias, newPerson(alias)]));
  const person = (alias) => {
    if (!people.has(alias)) people.set(alias, newPerson(alias));
    return people.get(alias);
  };

  const third = Math.floor(n / 3);
  for (let i = 0; i < n; i++) {
    const m = messages[i];
    const p = person(m.a);
    p.messages += 1;
    p.words += wordCount(m.x);
    const emoji = m.x.match(EMOJI) ?? [];
    p.emoji += emoji.length;
    for (const e of emoji)
      p.emojiCounts.set(e, (p.emojiCounts.get(e) ?? 0) + 1);
    if (MARKERS.question.test(m.x)) p.questions += 1;
    if (MARKERS.laugh.test(m.x)) p.laugh += 1;
    if (MARKERS.warm.test(m.x)) p.warm += 1;
    if (MARKERS.plan.test(m.x)) p.plan += 1;
    if (MARKERS.sorry.test(m.x)) p.sorry += 1;
    const hour = new Date(m.t).getHours();
    if (hour >= 23 || hour < 4) p.night += 1;
    if (i > 0) {
      const prev = messages[i - 1];
      const gap = m.t - prev.t;
      if (prev.a !== m.a && gap < REPLY_CAP_MS) {
        p.replies.push(gap);
        if (i < third) p.repliesEarly.push(gap);
        else if (i >= n - third) p.repliesLate.push(gap);
      }
      if (prev.a === m.a && gap < 2 * 60 * 1000) p.bursts += 1;
    }
  }
  for (const c of convs) person(messages[c.start].a).starts += 1;

  const list = [...people.values()]
    .filter((p) => p.messages > 0)
    .sort((a, b) => b.messages - a.messages)
    .map((p) => ({
      alias: p.alias,
      messages: p.messages,
      share: p.messages / n,
      avgWords: p.words / p.messages,
      emojiRate: p.emoji / p.messages,
      topEmoji:
        [...p.emojiCounts.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] ??
        null,
      questionRate: p.questions / p.messages,
      laughRate: p.laugh / p.messages,
      laughs: p.laugh,
      warmRate: p.warm / p.messages,
      planRate: p.plan / p.messages,
      sorryRate: p.sorry / p.messages,
      nightRate: p.night / p.messages,
      burstRate: p.bursts / p.messages,
      starts: counts?.people?.[p.alias]?.starts ?? p.starts,
      startShare: counts?.people?.[p.alias]
        ? counts.people[p.alias].starts / Math.max(1, counts.conversations)
        : convs.length
          ? p.starts / convs.length
          : 0,
      /** As the host shows it, rounded the same way; else from startShare. */
      startPct: counts?.people?.[p.alias]?.startPct ?? null,
      avgReplyMs: counts?.people?.[p.alias]?.avgReplyMs ?? null,
      replyMedianMs: median(p.replies),
      replyEarlyMs: median(p.repliesEarly),
      replyLateMs: median(p.repliesLate),
      replies: p.replies.length,
    }));

  // The longest pause between two messages, and who broke it.
  let silence = null;
  for (const c of convs.slice(1)) {
    const gap = messages[c.start].t - messages[c.start - 1].t;
    if (!silence || gap > silence.ms) {
      silence = {
        ms: gap,
        from: messages[c.start - 1].t,
        to: messages[c.start].t,
        brokenBy: messages[c.start].a,
      };
    }
  }

  const first = messages[0]?.t ?? 0;
  const last = messages[n - 1]?.t ?? 0;
  const spanDays = Math.max(1, (last - first) / 864e5);
  // Lately: the last 90 days of the chat against the whole of it.
  const recentFrom = last - 90 * 864e5;
  let recent = 0;
  for (let i = n - 1; i >= 0 && messages[i].t >= recentFrom; i--) recent += 1;
  const laughs = list.reduce((s, p) => s + p.laughs, 0);
  let tense = 0;
  for (const m of messages) if (MARKERS.tense.test(m.x)) tense += 1;

  return {
    messages: n,
    first,
    last,
    spanDays,
    conversations: counts?.conversations ?? convs.length,
    people: list,
    silence,
    perWeek: (n / spanDays) * 7,
    recentPerWeek: (recent / Math.min(90, spanDays)) * 7,
    nightRate:
      list.reduce((s, p) => s + p.nightRate * p.messages, 0) / Math.max(1, n),
    laughRate: laughs / Math.max(1, n),
    tenseRate: tense / Math.max(1, n),
  };
}
