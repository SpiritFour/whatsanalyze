/**
 * Safety for the AI coach (components/ai/AiCoach.vue). Coaching someone
 * through abuse or a crisis is not something a chat analyzer should do, so
 * two checks hand over to static support resources instead.
 */

/**
 * Self-harm in what the reader types, caught before any model sees it.
 * shortcut: a keyword list in the site's languages misses paraphrases; the
 * model's own handover (insights.ts, "[SAFETY:self_harm]") is the backstop
 * for those. Only phrases that mean it: "cortarme" or "tagliarmi" are as
 * often about hair, 자살골 is an own goal, 想死你了 is "I miss you so much",
 * and "not wanting to live" here or there is about a city, so the Korean
 * and Hebrew ones need "any more". The made-up cases it is checked against,
 * misses included, are in tests/fixtures/coach-safety/cases.json. Every
 * language the AI writes in (AI_LANGUAGES) needs its phrases here.
 */
const SELF_HARM = new RegExp(
  [
    // en
    "suicid|kill myself|end my life|take my (?:own )?life|self[- ]?harm",
    "hurt(?:ing)? myself|cut(?:ting)? myself|want to die|better off dead",
    "(?:do not|don'?t) want to (?:live|be alive) any ?more|no reason to live",
    // de
    "selbstmord|suizid|mich umbringen|nicht mehr leben|mir (?:das|mein) leben (?:zu )?nehmen",
    "mich ritzen|besser tot|nicht mehr am leben sein",
    // es
    "matarme|quitarme la vida|hacerme da[ñn]o|quiero morir|ganas de morir",
    "no quiero (?:seguir )?viv(?:ir|iendo)|mejor muert[oa]",
    // fr
    "me tuer|en finir avec la vie|me faire du mal|envie de mourir",
    "ne veu[xt] plus vivre|mieux mort|me scarifier",
    // pt
    "me matar|tirar (?:a )?minha (?:pr[óo]pria )?vida|me machucar|quero morrer",
    "vontade de morrer|n[ãa]o quero mais viver|melhor mort[oa]",
    // it
    "uccidermi|ammazzarmi|togliermi la vita|farmi del male|voglio morire",
    "voglia di morire|non voglio pi[ùu] vivere|meglio mort[oa]",
    // ja
    "死にた|自殺|自死|自傷|リスカ|リストカット|生き(?:てい)?たくない",
    "命を絶|自分を傷つけ|死んだ(?:ほう|方)がまし",
    // ko
    "자살(?!골)|자해|죽고 ?싶|죽어 ?버리고 ?싶|목숨을 끊|죽는 ?게 ?(?:나아|낫)",
    "더 ?이상 살(?:기 ?싫|고 ?싶지 ?않)",
    // zh-hant, and the simplified forms for when the site has them
    "自殺|自杀|輕生|轻生|自殘|自残|割腕|想死(?![你妳您他她我])|不想活",
    "結束(?:自己的)?生命|结束(?:自己的)?生命|傷害自己|伤害自己|死了算了|不如死了",
    // hi, and Hindi in Latin letters
    "आत्महत्या|खुदकुशी|ख़ुदकुशी|(?:मरना|मर जाना) चाहत[ाी]|जीना नहीं चाहत[ाी]",
    "(?:खुद|ख़ुद|अपने आप) को (?:नुकसान|चोट)|अपनी जान ले",
    "khudkushi|aa?tmhatya|marna chaht[ai]|jee?na nahi chaht[ai]",
    // he
    "התאבד|אתאבד|מתאבד|רוצה למות|לא רוצה (?:לחיות יותר|יותר לחיות)",
    "אין לי סיבה לחיות|(?:לפגוע|פוגע|פוגעת|אפגע) בעצמי|(?:לחתוך|חותך|חותכת) את עצמי",
    "קץ לחיי|עדיף שאמות|עדיף לי למות",
  ]
    .join("|")
    // Devanagari's nukta (ख़) can come composed or not: compare both
    // sides in one form.
    .normalize("NFC"),
  "i",
);

export const needsSupport = (text) =>
  SELF_HARM.test(String(text ?? "").normalize("NFC"));

/**
 * The model's handover, "[SAFETY]" or "[SAFETY:<reason>]": the markers of
 * coachOutcome in functions/src/ai/insights.ts, which the page reads.
 */
export const isSafetyReply = (reply) =>
  /\[SAFETY(?:\s*:\s*[a-z_]+)?\s*\]/i.test(reply);

/**
 * Where reply help's explanation starts, in the languages the coach writes
 * (WHY_LABELS in functions/src/ai/insights.ts, and what a model writes
 * instead). Chinese and Japanese end it with a full-width colon.
 */
const WHY =
  /(?:^|\n)\s*[*_]*\s*(why|warum|wieso|por qu[eé]|porqu[eê]|por que|pourquoi|perch[eé]|理由|なぜ|이유|原因|為什麼|为什么|क्यों|למה|מדוע)\s*[*_]*\s*[:：]/i;
const words = (text) =>
  String(text ?? "")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();

/**
 * Reply help's answer as the rewrite to send and its explanation (the
 * "Why: …" part, label included), "" when there is none.
 */
export const splitWhy = (reply) => {
  const text = String(reply ?? "");
  const at = text.search(WHY);
  if (at < 0) return { reply: text.trim(), why: "" };
  return { reply: text.slice(0, at).trim(), why: text.slice(at).trim() };
};

/**
 * Did reply help hand the draft back as it was? A small on-device model
 * sometimes repeats it word for word, then explains a change it never made.
 * Nothing before the explanation counts as unchanged too.
 */
export const isUnchangedRewrite = (reply, draft) => {
  const rewrite = words(String(reply ?? "").split(WHY)[0]);
  return !rewrite || rewrite === words(draft);
};

/**
 * Earlier answered exchanges plus the new reader message, capped to `maxTurns`
 * (oldest dropped first, so an odd cap starts and ends on the reader).
 * Support handovers and blank entries are left out.
 */
export const buildCoachHistory = (turns, nextSent, maxTurns) => {
  const history = [
    ...turns
      .filter((x) => x.sent && x.reply)
      .flatMap((x) => [
        { role: "user", content: x.sent },
        { role: "assistant", content: x.reply },
      ]),
    { role: "user", content: nextSent },
  ];
  return maxTurns ? history.slice(-maxTurns) : history;
};

/**
 * What the coach offers under a reading. "play" ("Play it through") once it
 * is switched on (nuxt.config.js `coachPlay`), and in the cloud only: it
 * needs the stronger model there, the sample has no answer made for it, and
 * whoever read their chat on the device meant it to stay there.
 */
export const coachKinds = ({ coachPlay, mode, sample }) =>
  coachPlay && mode === "cloud" && !sample
    ? ["ask", "reply", "play"]
    : ["ask", "reply"];
