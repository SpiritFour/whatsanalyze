/**
 * Safety for the AI coach (components/ai/AiCoach.vue). Coaching someone
 * through abuse or a crisis is not something a chat analyzer should do, so
 * two checks hand over to static support resources instead.
 */

/**
 * Self-harm in what the reader types, caught before any model sees it.
 * shortcut: a keyword list in the site's six languages misses paraphrases;
 * the model's own handover (insights.ts, "[SAFETY:self_harm]") is the
 * backstop for those. Only phrases that mean it: "cortarme" or "tagliarmi"
 * are as often about hair. The made-up cases it is checked against, misses
 * included, are in tests/fixtures/coach-safety/cases.json.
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
  ].join("|"),
  "i",
);

export const needsSupport = (text) => SELF_HARM.test(text);

/**
 * The model's handover, "[SAFETY]" or "[SAFETY:<reason>]": the markers of
 * coachOutcome in functions/src/ai/insights.ts, which the page reads.
 */
export const isSafetyReply = (reply) =>
  /\[SAFETY(?:\s*:\s*[a-z_]+)?\s*\]/i.test(reply);

/** Where reply help's explanation starts, in the languages the coach writes. */
const WHY =
  /(?:^|\n)\s*[*_]*\s*(why|warum|wieso|por qu[eé]|porqu[eê]|por que|pourquoi|perch[eé])\s*[*_]*\s*:/i;
const words = (text) =>
  String(text ?? "")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();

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
