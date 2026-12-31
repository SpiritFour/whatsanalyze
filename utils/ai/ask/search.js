/**
 * "Ask your chat" searches the chat on the device before anything is sent:
 * a keyword (BM25) index over buildDigest's `messages`, which are already
 * anonymized ("Person A", [phone], [link]), so neither the index nor what it
 * finds ever holds a real name. No model, no download: plain counting.
 *
 * A question about the whole chat ("is she into me?", "who tries harder?")
 * keeps what the cloud read before, the even sample plus the counted facts.
 * A specific one (when, what did someone say about, a named thing or a
 * date) also gets the conversations that match it: each hit grows to its
 * whole conversation by the on-device reading's 3-hour rule
 * (onDevice/facts.js), and the newest conversation always comes along.
 *
 * Plain JS with no browser APIs, so it runs in the search worker
 * (search.worker.js), on the main thread as a fallback, and in Jest.
 */
import { CONVERSATION_GAP_MS, conversations } from "../onDevice/facts.js";
import { COMMON } from "../onDevice/slices.js";
import { idLine } from "./citations.js";

const K1 = 1.2;
const B = 0.75;
/**
 * Terms are cut to this many letters: a crude stemmer for the languages
 * that write spaces. Chinese, Japanese and Korean are cut into pairs of
 * characters instead (see terms).
 */
const STEM = 6;

/** Words that ask rather than name, on top of the common words. */
const ASKING = new Set(
  `what when where which who whom whose why how did does do was were has had said say says talk talked talking mention mentioned mentions ever never always about tell told time times first last chat message messages person persons was wann wer wie warum wieso welche welcher welches hat hatte haben sagte gesagt sagt geredet erwähnt über jemals nachricht nachrichten zum mal qué cuándo quién cómo dónde dijo dice dicho hablamos hablaste mencionó sobre alguna vez mensaje mensajes quoi quand qui comment pourquoi où dit parlé parle mentionné sur déjà fois message messages que quando quem como onde porque disse diz falamos falou mencionou sobre vez mensagem mensagens cosa quando chi come perché dove detto dice parlato parlando menzionato sul sulla volta messaggio messaggi`.split(
    /\s+/,
  ),
);

/**
 * Short words that never name anything, on top of the on-device reading's
 * common words (onDevice/slices.js COMMON): pronouns, articles,
 * prepositions and helpers in the six languages, accents off.
 */
const FUNCTION_WORDS = new Set(
  `a an in on at of to is am are be it me my mine we us our ours he him his she her hers they their them you your i do did does done has had have was were will would can could into onto from with for by as or if so up out off too ok oh no yes not de la le el en il di da del della dei das dem den der des ein eine im am zum zur vom bei mit fur aus nach ich mir mich du dir dich er ihm ihn sie ihr wir uns es ist sind war bin hat yo me mi mis tu te ti su sus nos lo los las un una al por con se je moi ma mon mes toi ta ton tes il elle on nous vous ils elles leur au aux et ou est sont io mi tu lui lei noi voi loro un una uno lo gli le al nel e o e eu meu minha voce ele ela nos eles elas um uma ao na no em com por`.split(
    /\s+/,
  ),
);

/**
 * Lowercase, accents off, so "café" finds "cafe" and "Müll" finds "mull".
 * Not Devanagari's vowel signs or the kana's voicing marks, which are half
 * of a letter rather than an accent on it; Hebrew's vowel points go. Put
 * back together after, so Korean stays in syllables.
 */
const fold = (text) =>
  String(text)
    .toLowerCase()
    .normalize("NFD")
    .replace(/(?![\p{Script=Devanagari}\u3099\u309A])\p{M}/gu, "")
    .normalize("NFC");

/** Words that ask and words that never name anything, in the newer languages. */
const foldedSet = (words) => new Set(words.split(/\s+/).map(fold));

/**
 * The same for Hindi and Hebrew, which write spaces, and for the character
 * pairs and single characters of Chinese, Japanese and Korean.
 */
const ASKING_MORE = foldedSet(
  `何 言 話 誰 麼時 時候 何時 什麼 甚麼 什么 怎麼 怎么 為什 为什 說了 说了 了什 提到 聊過 聊过 說過 说过 第一 一次 最後 最后 後一 后一 언제 뭐라 라고 말했 했어 얘기 이야 야기 처음 마지 지막 누가 어떻 떻게 왜 कब क्या कहा कही बात कौन कैसे क्यों पहली बार आखिरी आख़िरी מתי מה אמר אמרה אמרו דיברנו דיבר דיברה הזכיר הזכירה למה איך מי פעם ראשונה אחרונה`,
);
const ASKING_ALL = new Set([...ASKING, ...ASKING_MORE]);
const FUNCTION_WORDS_MORE = foldedSet(
  `我們 你們 他們 她們 我们 你们 他们 沒有 没有 可以 因為 因为 所以 這個 这个 那個 那个 自己 就是 不是 一下 一個 一个 還是 还是 已經 已经 真的 知道 覺得 觉得 現在 现在 私 僕 俺 君 事 方 人 時 本当 우리 그냥 진짜 너무 나는 내가 너는 네가 그거 이거 저거 있어 없어 하고 그래 근데 मैं मैंने तुमने उसने हमने किया दिया तुम आप वह वो है हैं था थी थे को का की के में से पर और नहीं भी तो ने हम यह ये मुझे मेरा मेरी तुम्हारा हो कर किया एक אני אתה את הוא היא אנחנו אתם הם של על עם לא כן זה זאת גם אבל או יש אין כל רק עוד שלי שלך לי לך`,
);

/**
 * Chinese and Japanese write no spaces, and Korean glues its particles on
 * ("여행을", "여행은"): their words are found by overlapping pairs of
 * characters, the usual way to index them without a dictionary. Katakana
 * runs are loanwords, kept whole; hiragana runs are mostly grammar, left
 * out.
 */
const RUNS =
  /[\p{Script=Han}\p{Script=Hangul}]+|[\p{Script=Katakana}\u30FC]+|[\p{Script=Hiragana}\u30FC]+|[^\p{Script=Han}\p{Script=Hangul}\p{Script=Katakana}\p{Script=Hiragana}\u30FC]+/gu;
const PAIRED = /^[\p{Script=Han}\p{Script=Hangul}]/u;
const HIRAGANA = /^[\p{Script=Hiragana}\u30FC]/u;

const pairs = (run) =>
  run.length === 1
    ? [run]
    : Array.from({ length: run.length - 1 }, (_, i) => run.slice(i, i + 2));

const PLACEHOLDER_TOKENS = new Set(["person", "persona", "personne", "pessoa"]);

/**
 * The words of a text as the index counts them: no common words, no
 * placeholders, no blanked [phone]s, cut to STEM letters.
 *
 * @param {string} text
 * @param {Set<string>} [stop] more words to leave out
 */
export function terms(text, stop = new Set()) {
  const out = [];
  const words = fold(
    text.replace(/\[(?:phone|email|link|iban)\]/gi, " "),
    // Marks too: what fold leaves of them is Devanagari's vowel signs,
    // which are part of the word.
  ).match(/[\p{L}\p{N}\p{M}]+/gu);
  const skip = (word) =>
    COMMON.has(word) ||
    FUNCTION_WORDS.has(word) ||
    FUNCTION_WORDS_MORE.has(word) ||
    stop.has(word) ||
    PLACEHOLDER_TOKENS.has(word);
  for (const run of (words ?? []).flatMap((word) => word.match(RUNS))) {
    if (PAIRED.test(run)) {
      for (const pair of pairs(run)) if (!skip(pair)) out.push(pair);
      continue;
    }
    if (HIRAGANA.test(run)) continue;
    if (run.length < 2 && !/\d/.test(run)) continue;
    if (skip(run)) continue;
    out.push(run.length > STEM ? run.slice(0, STEM) : run);
  }
  return out;
}

/**
 * @param {{ t: number, a: string, x: string }[]} messages oldest first
 * @returns {{ n: number, avgLength: number, lengths: Uint16Array,
 *   postings: Map<string, number[]> }} postings: term → [message, count, …]
 */
export function buildIndex(messages) {
  const postings = new Map();
  const lengths = new Uint16Array(messages.length);
  let total = 0;
  messages.forEach((m, i) => {
    const counts = new Map();
    for (const term of terms(m.x))
      counts.set(term, (counts.get(term) ?? 0) + 1);
    let length = 0;
    for (const [term, count] of counts) {
      let list = postings.get(term);
      if (!list) postings.set(term, (list = []));
      list.push(i, count);
      length += count;
    }
    lengths[i] = Math.min(length, 65_535);
    total += length;
  });
  return {
    n: messages.length,
    avgLength: messages.length ? total / messages.length : 0,
    lengths,
    postings,
  };
}

/** How many messages a term is in. */
export const documentFrequency = (index, term) =>
  (index.postings.get(term)?.length ?? 0) / 2;

/**
 * Messages by BM25 score for these terms, best first.
 *
 * @returns {{ i: number, score: number }[]}
 */
export function search(index, queryTerms, { limit = 60 } = {}) {
  const scores = new Map();
  for (const term of new Set(queryTerms)) {
    const list = index.postings.get(term);
    if (!list) continue;
    const df = list.length / 2;
    const idf = Math.log(1 + (index.n - df + 0.5) / (df + 0.5));
    for (let k = 0; k < list.length; k += 2) {
      const i = list[k];
      const tf = list[k + 1];
      const norm = 1 - B + (B * index.lengths[i]) / (index.avgLength || 1);
      const score = (idf * tf * (K1 + 1)) / (tf + K1 * norm);
      scores.set(i, (scores.get(i) ?? 0) + score);
    }
  }
  return [...scores.entries()]
    .map(([i, score]) => ({ i, score }))
    .sort((a, b) => b.score - a.score || b.i - a.i)
    .slice(0, limit);
}

/** Month names in the site's six languages, folded, to their number. */
const MONTHS = (() => {
  const names = [
    "january jan januar janvier enero gennaio janeiro gen ene janv",
    "february feb februar fevrier febrero febbraio fevereiro fev fevr",
    "march mar marz mars marzo marco",
    "april apr avril abril aprile abr avr",
    "may mai mayo maggio maio mag",
    "june jun juni juin junio giugno junho giu",
    "july jul juli juillet julio luglio julho lug juil",
    "august aug august aout agosto ago",
    "september sep sept septembre septiembre settembre setembro set",
    "october oct oktober octobre octubre ottobre outubro okt ott out",
    "november nov novembre noviembre novembro",
    "december dec dez dezember decembre diciembre dicembre dezembro dic",
  ];
  const map = new Map();
  names.forEach((list, month) => {
    for (const name of list.split(" ")) map.set(name, month);
  });
  return map;
})();
const MONTH_WORDS = [...MONTHS.keys()].sort((a, b) => b.length - a.length);
const MONTH = `(${MONTH_WORDS.join("|")})\\.?`;

/**
 * Days or months a question names: "on 12 March", "im Juli 2024",
 * "2024-03-12", "12.03.", "in 2023". A month or day without a year is that
 * month or day in any year of the chat.
 *
 * @returns {{ year: number | null, month: number | null, day: number | null }[]}
 */
export function namedDates(question) {
  const text = fold(question);
  const found = [];
  const year = (y) =>
    y ? (y.length === 2 ? 2000 + Number(y) : Number(y)) : null;
  for (const m of text.matchAll(/\b(\d{4})-(\d{1,2})-(\d{1,2})\b/g)) {
    found.push({
      year: Number(m[1]),
      month: Number(m[2]) - 1,
      day: Number(m[3]),
    });
  }
  for (const m of text.matchAll(
    /\b(\d{1,2})[./](\d{1,2})(?:[./](\d{4}|\d{2}))?\b(?![./]\d)/g,
  )) {
    const a = Number(m[1]);
    const b = Number(m[2]);
    // Day first, as five of the six languages write it; month first only
    // where the day can't be one.
    const [day, month] = b > 12 && a <= 12 ? [b, a] : [a, b];
    if (month >= 1 && month <= 12 && day >= 1 && day <= 31) {
      found.push({ year: year(m[3]), month: month - 1, day });
    }
  }
  // Chinese, Japanese and Korean: "2025年3月12日", "3월 12일", "7月".
  for (const m of text.matchAll(
    /(?:(\d{4})\s*[年년]\s*)?(\d{1,2})\s*[月월](?:\s*(\d{1,2})\s*[日일號号])?/g,
  )) {
    const month = Number(m[2]);
    const day = m[3] ? Number(m[3]) : null;
    if (month >= 1 && month <= 12 && (day === null || day <= 31)) {
      found.push({ year: m[1] ? Number(m[1]) : null, month: month - 1, day });
    }
  }
  const monthDate = new RegExp(
    `\\b(?:(\\d{1,2})(?:st|nd|rd|th|er|º|°)?\\.?\\s*(?:de\\s+)?)?${MONTH}(?:\\s+(\\d{1,2})(?:st|nd|rd|th)?\\b)?(?:,?\\s+(?:de\\s+)?(\\d{4}))?\\b`,
    "g",
  );
  for (const m of text.matchAll(monthDate)) {
    const month = MONTHS.get(m[2]);
    // "may", "mar", "set" are also words: a short name counts only next to
    // a day or a year.
    if (m[2].length <= 3 && !m[1] && !m[3] && !m[4]) continue;
    if (m[2] === "may" && !m[1] && !m[3]) continue;
    found.push({
      year: m[4] ? Number(m[4]) : null,
      month,
      day: m[1] ? Number(m[1]) : m[3] ? Number(m[3]) : null,
    });
  }
  if (!found.length) {
    for (const m of text.matchAll(
      /\b(?:in|im|en|em|nel|del|de|von|from)\s+((?:19|20)\d{2})\b|((?:19|20)\d{2})\s*(?:[年년]|में)|(?:בשנת\s*|ב-?)((?:19|20)\d{2})/g,
    )) {
      found.push({
        year: Number(m[1] ?? m[2] ?? m[3]),
        month: null,
        day: null,
      });
    }
  }
  return found;
}

const onDate = (t, date) => {
  const d = new Date(t);
  return (
    (date.year === null || d.getFullYear() === date.year) &&
    (date.month === null || d.getMonth() === date.month) &&
    (date.day === null || d.getDate() === date.day)
  );
};

/**
 * Asks about a moment or about what was said, in any of the six
 * languages: "when", "what did … say about", "did we ever talk about".
 */
const SPECIFIC_ASK =
  /\b(?:when|wann|cu[aá]ndo|quand|quando|what did .{1,40} (?:say|write|mean)|say(?:s)? about|talk(?:ed)? about|mention(?:ed)?|did (?:we|i|you|they|he|she) ever|first time|last time|was hat .{1,40} (?:gesagt|geschrieben)|(?:gesagt|geschrieben|geredet|gesprochen) (?:über|zu)|über .{1,40} (?:geredet|gesprochen|geschrieben)|erwähnt|qu[eé] dijo|dijo (?:sobre|de)|hablamos (?:de|sobre)|mencion[oó]|qu'a dit|a dit (?:sur|à propos)|parl[eé] de|mentionn[eé]|o que .{1,40} disse|disse sobre|falamos (?:de|sobre)|mencionou|cosa ha detto|ha detto (?:su|di)|parlato di|menzionat[oa]|primeira vez|[uú]ltima vez|primera vez|premi[eè]re fois|derni[eè]re fois|prima volta|ultima volta|erste[sn]? mal|letzte[sn]? mal)\b/i;

/**
 * The same in Japanese, Korean, Chinese, Hindi and Hebrew, whose letters
 * \b doesn't see as a word's: "いつ", "언제", "什麼時候", "कब", "מתי".
 */
const SPECIFIC_ASK_MORE = new RegExp(
  "いつ|何て言|って言っ|と言っ|話した|最初に|最後に|初めて|언제|뭐라고|말했|얘기했|이야기했|처음|마지막|什麼時候|甚麼時候|何時|什么时候|說了什麼|说了什么|說過|说过|提到|聊過|聊过|第一次|最後一次|最后一次|कब|क्या कहा|ने कहा|बात की|पहली बार|आखिरी बार|आख़िरी बार|מתי|אמר על|אמרה על|דיברנו על|הזכיר|בפעם הראשונה|בפעם האחרונה|פעם ראשונה|פעם אחרונה".normalize(
    "NFC",
  ),
);

/** "Person A", as the anonymized question names someone. */
const ALIAS = /\b(?:Person|Persona|Personne|Pessoa)\s+([A-Z]{1,2})\b/g;

/**
 * Global or specific, and what to search for.
 *
 * @param {string} question anonymized, as it is sent
 * @param {ReturnType<typeof buildIndex>} index
 * @returns {{ scope: "global" | "specific", terms: string[],
 *   people: string[], dates: ReturnType<typeof namedDates>,
 *   why: string[] }}
 */
export function classifyQuestion(question, index) {
  const why = [];
  const people = [
    ...new Set([...question.matchAll(ALIAS)].map((m) => `Person ${m[1]}`)),
  ];
  const dates = namedDates(question);
  if (dates.length) why.push("date");
  if (
    SPECIFIC_ASK.test(question) ||
    SPECIFIC_ASK_MORE.test(question.normalize("NFC"))
  )
    why.push("asks");
  const queryTerms = terms(question.replace(ALIAS, " "), ASKING_ALL).filter(
    (term) => !MONTHS.has(term) && !/^\d{1,4}$/.test(term),
  );
  const present = queryTerms.filter(
    (term) => documentFrequency(index, term) > 0,
  );
  // A named thing: a word the chat has, but in few of its messages. "Love"
  // in a couple's chat is everywhere and says nothing about where to look.
  const rare = present.filter(
    (term) => documentFrequency(index, term) <= Math.max(3, index.n * 0.02),
  );
  if (rare.length) why.push("named");
  return {
    scope: why.length ? "specific" : "global",
    terms: present,
    people,
    dates,
    why,
  };
}

/** Messages per conversation sent whole; a longer one, around its hits. */
const WHOLE = 60;
/** Messages either side of a hit in a long conversation. */
const AROUND = 12;

/** Which of `convs` holds message `i`. */
export function conversationOf(convs, i) {
  let lo = 0;
  let hi = convs.length - 1;
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1;
    if (convs[mid].start <= i) lo = mid;
    else hi = mid - 1;
  }
  return lo;
}

/**
 * The excerpts a specific question gets: whole conversations around the
 * messages that match it (by its words, the people it names and the dates
 * it names), the newest conversation always, within `maxChars`. Lines the
 * sample already holds are left out, so nothing is sent twice.
 *
 * @param {{ t: number, a: string, x: string }[]} messages
 * @param {ReturnType<typeof classifyQuestion>} plan
 * @param {ReturnType<typeof buildIndex>} index
 * @param {{ maxChars: number, sent?: Set<number>,
 *   convs?: { start: number, end: number }[] }} options `sent`: message
 *   indices the sample already has
 * @returns {{ text: string, ids: number[], conversations: number,
 *   hits: number }}
 */
export function pickExcerpts(
  messages,
  plan,
  index,
  { maxChars, sent = new Set(), convs = conversations(messages) },
) {
  if (!messages.length) return { text: "", ids: [], conversations: 0, hits: 0 };
  const convOf = (i) => conversationOf(convs, i);

  // Where to look: the best matches for the words, then any message on a
  // named date, weighed by who it names.
  const scored = new Map();
  for (const { i, score } of search(index, plan.terms, { limit: 80 })) {
    scored.set(i, score);
  }
  if (plan.dates.length) {
    for (let i = 0; i < messages.length; i++) {
      if (plan.dates.some((d) => onDate(messages[i].t, d))) {
        scored.set(i, (scored.get(i) ?? 0) + 1);
      }
    }
  }
  if (plan.people.length) {
    for (const [i, score] of scored) {
      if (plan.people.includes(messages[i].a)) scored.set(i, score * 1.5);
    }
  }
  const hits = [...scored.entries()].sort((a, b) => b[1] - a[1]);

  // Conversations in the order their best hit ranks, the newest first of
  // all: "lately" questions need it, and it costs little.
  const order = [convs.length - 1];
  const hitsIn = new Map();
  for (const [i] of hits) {
    const c = convOf(i);
    if (!hitsIn.has(c)) {
      hitsIn.set(c, []);
      if (!order.includes(c)) order.push(c);
    }
    hitsIn.get(c).push(i);
  }

  const chosen = new Set();
  const used = new Set();
  let chars = 0;
  for (const c of order) {
    const { start, end } = convs[c];
    let range;
    if (end - start <= WHOLE) {
      range = [[start, end]];
    } else if (hitsIn.has(c)) {
      range = hitsIn
        .get(c)
        .slice(0, 5)
        .map((i) => [
          Math.max(start, i - AROUND),
          Math.min(end, i + AROUND + 1),
        ]);
    } else {
      range = [[Math.max(start, end - WHOLE), end]];
    }
    const add = [];
    let size = 0;
    for (const [from, to] of range) {
      for (let i = from; i < to; i++) {
        if (sent.has(i) || chosen.has(i) || add.includes(i)) continue;
        // A new run of lines may need a "…" line before it, below.
        size += idLine(messages[i], i).length + (add.at(-1) === i - 1 ? 1 : 3);
        add.push(i);
      }
    }
    if (!add.length) {
      used.add(c);
      continue;
    }
    if (chars + size > maxChars) {
      if (chosen.size) break;
      // Even the first conversation is too big: its lines nearest the hits.
      continue;
    }
    for (const i of add) chosen.add(i);
    used.add(c);
    chars += size;
  }

  const ids = [...chosen].sort((a, b) => a - b);
  const lines = [];
  ids.forEach((i, k) => {
    if (k && i !== ids[k - 1] + 1) lines.push("…");
    lines.push(idLine(messages[i], i));
  });
  return {
    text: lines.join("\n"),
    ids,
    conversations: new Set(ids.map(convOf)).size,
    hits: hits.length,
  };
}

/**
 * A chat ready to be asked: its index, its conversations, and which
 * messages the even sample already sends.
 *
 * @param {{ t: number, a: string, x: string }[]} messages
 * @param {number[]} sample message indices in the sample
 */
export function prepareChat(messages, sample) {
  return {
    messages,
    index: buildIndex(messages),
    convs: conversations(messages),
    sample: new Set(sample),
  };
}

/**
 * One question: global or specific, its excerpts within `maxChars`, and
 * how much of the chat the cloud reads with it, sample included.
 *
 * @param {ReturnType<typeof prepareChat>} chat
 * @param {string} question anonymized
 * @param {number} maxChars what's left of the budget after the sample
 * @returns {{ scope: "global" | "specific", why: string[], excerpts: string,
 *   ids: number[], read: { messages: number, conversations: number } }}
 */
export function askChat(chat, question, maxChars) {
  const plan = classifyQuestion(question, chat.index);
  const picked =
    plan.scope === "specific" && maxChars > 0
      ? pickExcerpts(chat.messages, plan, chat.index, {
          maxChars,
          sent: chat.sample,
          convs: chat.convs,
        })
      : { text: "", ids: [] };
  const read = new Set(chat.sample);
  for (const i of picked.ids) read.add(i);
  const talks = new Set();
  for (const i of read) talks.add(conversationOf(chat.convs, i));
  return {
    scope: plan.scope,
    why: plan.why,
    excerpts: picked.text,
    ids: picked.ids,
    read: { messages: read.size, conversations: talks.size },
  };
}

/** The gap rule, for whoever counts conversations the same way. */
export { CONVERSATION_GAP_MS };
