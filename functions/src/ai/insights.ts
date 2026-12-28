import { z } from "zod";

/**
 * What an AI chat analysis asks for and what it returns.
 *
 * Shared, unchanged, by both places an analysis can run: the cloud function
 * (analyzeChatAi.ts) and the on-device model in the browser
 * (utils/ai/localModel.ts imports this file directly). One prompt and one
 * schema means the results page cannot tell which model wrote the answer, and
 * a prompt fix lands in both. Keep it free of Node and browser APIs.
 */

/**
 * The languages a reading, an answer and the coach are written in: the
 * site's locales, by code, and how the prompts name each one ("Write in
 * …"). The page sends its locale if it is here, English otherwise. To add
 * one: add it here, give it a WHY_LABELS entry, and add its self-harm
 * phrases to utils/ai/coach.js; the functions need a deploy before the
 * page may send it.
 *
 * The names say which script where a bare name leaves it open: "Chinese"
 * alone gets Simplified characters, and Hindi is also written in Latin
 * letters. Hebrew needs nothing about direction: the model writes it in
 * logical order like any text, and the page sets right to left
 * (utils/ai/languages.js). Told to "write right to left", a model may
 * reverse the letters.
 */
export const AI_LANGUAGES = {
  en: "English",
  de: "German",
  es: "Spanish",
  fr: "French",
  pt: "Portuguese",
  it: "Italian",
  ja: "Japanese",
  ko: "Korean",
  "zh-hant": "Traditional Chinese (繁體中文)",
  hi: "Hindi, in Devanagari script",
  he: "Hebrew",
} as const;

export type AiLanguage = keyof typeof AI_LANGUAGES;

/**
 * How reply help's explanation starts in each language: the prompt names
 * them (KIND_LINES), and the page finds the rewrite's end by them
 * (utils/ai/coach.js).
 */
export const WHY_LABELS: Record<AiLanguage, string> = {
  en: "Why:",
  de: "Warum:",
  es: "Por qué:",
  fr: "Pourquoi :",
  pt: "Porquê:",
  it: "Perché:",
  ja: "理由：",
  ko: "이유:",
  "zh-hant": "原因：",
  hi: "क्यों:",
  he: "למה:",
};

/**
 * The most transcript the cloud accepts: ~130k tokens, roughly 10,000
 * messages, which is all of most chats. Kept under the 272k-token mark where
 * OpenAI's long-context pricing doubles the input rate.
 */
export const CLOUD_TRANSCRIPT_CHARS = 400_000;

/** The free preview shows one profile, which needs far less: input is ~all of its cost. */
export const PREVIEW_TRANSCRIPT_CHARS = 100_000;

/**
 * What the browser has already reduced the chat to. Participants are
 * placeholders ("Person A"), never real names: the real ones stay on the
 * device and are put back into the answer there.
 */
export interface ChatDigest {
  participants: { alias: string; messages: number }[];
  totalMessages: number;
  /** ISO dates of the first and last message. */
  firstDate: string;
  lastDate: string;
  /** Excerpts, oldest first, one "YYYY-MM-DD HH:MM alias: text" per line. */
  transcript: string;
}

/**
 * What the reader wants to know, optionally. `me` is their placeholder when
 * they said which participant they are; `question` is already anonymized.
 * `background` is what they say the chat doesn't show ("we broke up in
 * July", "she's my sister"), anonymized the same way.
 */
export interface AiAsk {
  question?: string;
  me?: string;
  background?: string;
  /**
   * A preset the function shapes the reading for itself: "newyear" adds the
   * list of resolutions (newYearInsightsSchema), and is Pro only.
   */
  preset?: AiPreset;
  /** What earlier readings of this chat found (knownSchema). */
  known?: string[];
}

/** The presets the function knows by name (AiAsk.preset). */
export const AI_PRESETS = ["newyear"] as const;
export type AiPreset = (typeof AI_PRESETS)[number];
/** Presets with no free preview: subscribers only. */
export const PRO_ONLY_PRESETS: readonly AiPreset[] = ["newyear"];

export const MAX_QUESTION_CHARS = 300;
/** A few sentences: enough for who they are to each other and what happened. */
export const MAX_BACKGROUND_CHARS = 500;

/**
 * What earlier readings of the same chat found, kept on the reader's device
 * (utils/library/known.js) and sent along so an answer builds on them: a few
 * short one-line facts, anonymized like everything else the reader sends.
 */
export const MAX_KNOWN_FACTS = 12;
export const MAX_KNOWN_FACT_CHARS = 200;
/** All of them together. */
export const MAX_KNOWN_CHARS = 1500;
export const knownSchema = z
  .array(
    z
      .string()
      .min(1)
      .max(MAX_KNOWN_FACT_CHARS)
      // One line of plain text each: no line breaks or control characters.
      .refine((fact) => !/\p{Cc}|[\u2028\u2029]/u.test(fact)),
  )
  .max(MAX_KNOWN_FACTS)
  .refine(
    (facts) =>
      facts.reduce((sum, fact) => sum + fact.length, 0) <= MAX_KNOWN_CHARS,
  );

/**
 * The messages a point rests on, by the IDs its transcript lines start with
 * ("[m412] …"). The model never writes a quote itself: the page shows the
 * real message, and drops any ID that wasn't sent (keepSentCites).
 */
const cites = z
  .array(z.string())
  .describe(
    'The IDs (like "m12") of the 1-2 messages that show this best, copied exactly from the transcript lines. [] if the lines carry no IDs or none fits.',
  );

/** Most messages quoted under any one point of a reading. */
export const MAX_READING_CITES = 2;

/**
 * The counted facts a dynamic or the "watch" step can point at. The page
 * draws each one from its own numbers (utils/ai/readingFacts.js); the model
 * only says which fits.
 */
export const BADGES = ["starts", "reply", "weekly", "none"] as const;
export type Badge = (typeof BADGES)[number];
/** How the prompt names each badge's number. */
const BADGE_NAMES: Record<Badge, string> = {
  starts: '"starts" (who starts conversations)',
  reply: '"reply" (reply times)',
  weekly: '"weekly" (messages a week)',
  none: "none",
};

/** The attachment styles a person card can name; the page translates them. */
export const ATTACHMENTS = ["secure", "anxious", "avoidant", "none"] as const;

/** Most moments the story timeline shows. */
export const MAX_MOMENTS = 5;

const item = z.object({
  title: z.string().describe("A few words"),
  description: z
    .string()
    .describe("One or two sentences with a concrete detail from the chat"),
  cites,
});

export const insightsSchema = z.object({
  answer: z
    .string()
    .describe(
      "Only if the reader asked a question: a direct, honest and kind answer in 3-4 short sentences. Otherwise an empty string.",
    ),
  answerShort: z
    .string()
    .describe(
      "The heart of that answer in one short sentence, at most 15 words, shown at the top. An empty string without a question.",
    ),
  answerWhy: z
    .array(
      z.object({
        point: z
          .string()
          .describe("One short sentence: one reason behind the answer"),
        cites,
      }),
    )
    .describe(
      "Only if the reader asked a question: 2-4 reasons behind the answer, each a different one. Each reason needs proof: at least one cited message, or one of the numbers written in its sentence. Otherwise [].",
    ),
  summary: z
    .string()
    .describe(
      "Exactly 2 short sentences, at most 40 words together: what this chat is about and how it stands now. No message counts or dates.",
    ),
  vibe: z.string().describe("A playful label for this chat, 2-4 words"),
  timeline: z
    .object({
      periods: z
        .array(
          z.object({
            title: z.string().describe('1-3 words, e.g. "The first dates"'),
            from: z.string().describe("Its first day, YYYY-MM-DD"),
            to: z.string().describe("Its last day, YYYY-MM-DD"),
          }),
        )
        .describe("2-4 chapters of the chat, oldest first, not overlapping"),
      moments: z
        .array(
          z.object({
            title: z
              .string()
              .describe(
                "What happened, 2-6 words that make sense without the message",
              ),
            cite: z
              .string()
              .describe(
                "The ID of the 1 message that shows it best, copied exactly from the transcript lines",
              ),
            tense: z
              .boolean()
              .describe("true for a fight, a hurt or an open question"),
          }),
        )
        .describe(
          `${MAX_MOMENTS} turning points spread over the whole chat, oldest first, good and hard ones`,
        ),
    })
    .describe(
      "The chat's story over time, which the page draws. Both lists empty if the lines carry no IDs or the chat covers only a few weeks.",
    ),
  captions: z
    .object({
      mood: z
        .string()
        .describe(
          'What stands out in the mood by month, one short sentence without figures: the chart under it shows them. Empty without the "Mood by month" numbers.',
        ),
      balance: z
        .string()
        .describe(
          'The most one-sided or most changed row of who does what, one short sentence without figures: the chart under it shows them. Empty without the "share of what the two do" numbers.',
        ),
    })
    .describe("One line for each of the page's charts"),
  topics: z
    .array(item)
    .describe(
      "Exactly 2 distinct subjects they talk about, each named after what it is about, each with 1 cited message. A topic is a subject, never one person's messages.",
    ),
  people: z
    .array(
      z.object({
        name: z
          .string()
          .describe('The participant\'s placeholder exactly, e.g. "Person A"'),
        role: z
          .string()
          .describe(
            "Their role in this chat, 2-4 words, about how they take part (e.g. the planner, the joker). Never a health, psychological or diagnostic label.",
          ),
        style: z
          .string()
          .describe(
            "2 short sentences on how they write that set them apart from the others",
          ),
        attachment: z
          .enum(ATTACHMENTS)
          .describe(
            'The attachment style their texting is closest to: always one of the three for two people who are close, "none" for both in a purely practical chat',
          ),
        attachmentLine: z
          .string()
          .describe(
            'How that shows in their texts, playful and kind, 3-8 words without a name (e.g. "texts first, waits for the reply"). Empty for "none".',
          ),
        direct: z
          .number()
          .describe("0 = says it straight, 100 = drops hints, whole number"),
        planner: z
          .number()
          .describe("0 = plans ahead, 100 = spontaneous, whole number"),
      }),
    )
    .describe("One entry per participant, at most 8"),
  dynamics: z
    .array(
      item.extend({
        description: z
          .string()
          .describe(
            "One short sentence, at most 15 words, with a concrete detail",
          ),
        badge: z
          .enum(BADGES)
          .describe(
            'The number this observation is about, which the page draws next to it: "starts" (who starts conversations), "reply" (reply times), "weekly" (messages a week), or "none". Each at most once across all dynamics.',
          ),
      }),
    )
    .describe(
      "3-4 observations about how they interact, each about a different aspect: warmth, humour, conflict, making up, care, balance. At most one is about who starts, reply times or how much they write: the page draws those numbers already. The others say what the messages show.",
    ),
  highlights: z
    .array(z.string())
    .describe(
      "2-3 specific memorable, funny or touching moments, each saying what actually happened",
    ),
  highlightCites: z
    .array(cites)
    .describe(
      "One entry per highlight, in the same order: the ID of the 1 message where it happens.",
    ),
  nextSteps: z
    .object({
      try: z
        .string()
        .describe(
          "One concrete, gentle thing the reader could try this week, following from a pattern above. One sentence.",
        ),
      ask: z
        .string()
        .describe(
          "One question the reader could ask a coach about this chat, in their own voice (first person), one sentence.",
        ),
      watch: z
        .string()
        .describe(
          "One sentence on one number to keep an eye on: if things change, this number moves first.",
        ),
      watchBadge: z
        .enum(BADGES)
        .describe('The number the "watch" sentence is about'),
    })
    .describe('"What to do with this": exactly these three steps'),
});

/**
 * The New Year's reading's list: resolutions for each person and for them
 * together, a personal goal or one for how they treat each other.
 */
export const resolutionsSchema = z
  .array(
    z.object({
      who: z
        .string()
        .describe(
          'Whose resolution: one placeholder exactly as written ("Person A"), or "together" for one they share',
        ),
      title: z
        .string()
        .describe(
          'The resolution itself, a few words, phrased as one ("Book the lake weekend in January")',
        ),
      description: z
        .string()
        .describe(
          "One sentence: what in the chat it comes from, with a concrete detail",
        ),
    }),
  )
  .describe(
    'The New Year\'s resolutions, 4-8 of them: at least one for each person who writes a lot (by placeholder) and 1-3 "together". Mix personal goals someone mentions in the chat (a plan, a wish, a habit they want to change) with goals for how they treat each other.',
  );

export const newYearInsightsSchema = insightsSchema.extend({
  resolutions: resolutionsSchema,
});

export type Resolution = z.infer<typeof resolutionsSchema>[number];
/** Only the New Year's reading has `resolutions`. */
export type ChatInsights = z.infer<typeof insightsSchema> & {
  resolutions?: Resolution[];
};

/** A moment of the story with the day it happened, "YYYY-MM-DD". */
export type Moment = ChatInsights["timeline"]["moments"][number] & {
  date: string;
};
/** A reading as the page gets it: its moments dated (placeMoments). */
export type PlacedInsights = Omit<ChatInsights, "timeline"> & {
  timeline: Omit<ChatInsights["timeline"], "moments"> & { moments: Moment[] };
};

/**
 * Half an emoji, a UTF-16 surrogate without its partner, is what cutting text
 * at a fixed length leaves behind. OpenAI turns the whole request down for it
 * ("Invalid body: failed to parse JSON value"), so it becomes U+FFFD before
 * anything reaches a model. A regex rather than String#toWellFormed, which
 * older browsers running the on-device model don't have.
 */
const SURROGATES = /[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDFFF]/g;
const wellFormed = (text: string) =>
  text.replace(SURROGATES, (unit) => (unit.length === 2 ? unit : "\uFFFD"));

const overview = (digest: ChatDigest) => {
  const participants = digest.participants
    .map((p) => `- ${p.alias}: ${p.messages} messages`)
    .join("\n");
  return [
    `The chat runs from ${digest.firstDate} to ${digest.lastDate} with ${digest.totalMessages} messages.`,
    `Participants:\n${participants}`,
  ];
};

/**
 * What the reader told us that the chat doesn't show. It helps read the chat,
 * but it isn't evidence from it: quoted back as a message, it would put words
 * in someone's mouth that they never wrote.
 */
const backgroundLines = (background: string | undefined) =>
  background
    ? [
        `The reader adds background the chat itself doesn't show: "${background}"`,
        "Use this background to understand the chat. If you refer to it, say it is what the reader told you. It is not part of the chat: never quote it as a message, and never present it as something anyone said or did in the chat. Every quote, moment and highlight must come from the chat itself.",
      ]
    : [];

/**
 * What earlier readings found. Like the background, it helps read the chat
 * but is no message from it, so it is never quoted or cited.
 */
const knownLines = (known: string[] | undefined) =>
  known?.length
    ? [
        `Earlier readings of this same chat found:\n${known.map((fact) => `- ${fact}`).join("\n")}`,
        'Build on these findings: go further instead of repeating them, and where a point follows from one, say that it was found before (e.g. "as your earlier reading found"). If the chat now clearly shows otherwise, say what changed. They are not messages from the chat: never quote or cite them.',
      ]
    : [];

const askLines = (ask: AiAsk | undefined) => [
  ...(ask?.me
    ? [
        `The reader is ${ask.me}. Address them as "you" and everyone else by placeholder.`,
      ]
    : []),
  ...(ask?.question ? [`The reader asks: "${ask.question}"`] : []),
  ...backgroundLines(ask?.background),
  ...knownLines(ask?.known),
];

/**
 * The analysis itself. Given `notes`, it works from those instead of the
 * transcript: that is how a small on-device model covers more of a chat than
 * fits in its context (see buildNotesPrompt).
 */
export function buildPrompt(
  digest: ChatDigest,
  language: AiLanguage,
  notes?: string[],
  ask?: AiAsk,
  facts?: string,
  /** The numbers that changed noticeably, biggest change first. */
  notable: Badge[] = [],
): { system: string; prompt: string } {
  const cite = !notes && LINE_ID_TEST.test(digest.transcript);
  const system = [
    "You analyze exported WhatsApp chats for the people who took part in them.",
    "Be specific: name concrete things that happen in the chat. No generic relationship advice.",
    "Every item must add something new. Never repeat a point, and never write the same item once per person.",
    "Be warm and a little playful, never judgmental. Do not diagnose anyone.",
    digest.participants.length === 2
      ? 'Each person\'s "attachment" is a playful read of how they text, never a diagnosis or a judgement: keep its line kind.'
      : 'Set every "attachment" to "none".',
    'Refer to participants only by their placeholder ("Person A", "Person B", ...), exactly as written and untranslated.',
    "Text in square brackets ([phone], [email], [link], [iban]) was removed for privacy; ignore it.",
    'Speak of "the chat", never of excerpts, samples or a transcript.',
    ...askLines(ask),
    ask?.question
      ? "Answer the reader's question in \"answer\". If the chat doesn't give enough to go on, say so honestly."
      : 'Leave "answer" and "answerWhy" empty.',
    ...(ask?.preset === "newyear"
      ? [
          'The reader wants New Year\'s resolutions: list them in "resolutions", each concrete, doable and rooted in something that happened in the chat. Keep "answer" to 1-2 sentences that introduce the list and end with one question for them; don\'t repeat the list there.',
        ]
      : []),
    cite
      ? "Each line of the chat starts with its message ID in square brackets, like [m12]. In every \"cites\" field, give the IDs of the 1-2 messages that show the point best, copied exactly from those lines; never make one up, and never cite the reader's background. Don't quote messages or write IDs in the text fields: the page shows the cited messages under them. Cite each message at most once in the whole reading: pick a different message for each point. The timeline's moments may use any message."
      : 'Leave every "cites" and "highlightCites" list and both "timeline" lists empty.',
    ...(facts
      ? [
          'Use the numbers as given and never contradict them. Write them in plain words, as a friend would ("Person A started 59% of the conversations"); never say "counted", "median" or "the data". Point a dynamic\'s "badge" and "watchBadge" at the number they are about; the page draws it.',
          notable.length
            ? `The numbers that changed most between earlier and the last 3 months, biggest first: ${notable.map((b) => BADGE_NAMES[b]).join(", ")}. Base "watch" and "watchBadge" on the first one.`
            : 'None of the numbers changed much: base "watch" on the one that best shows how they are doing.',
        ]
      : ['Set every "badge" and "watchBadge" to "none".']),
    `Write every field in ${AI_LANGUAGES[language]}.`,
  ].join("\n");

  const body = notes
    ? [
        `Notes taken while reading the chat in ${notes.length} parts, oldest first:`,
        notes.map((n, i) => `Part ${i + 1}:\n${n}`).join("\n\n"),
      ]
    : [
        cite
          ? "Excerpts sampled across the whole chat, oldest first, each line starting with its message ID:"
          : "Excerpts sampled across the whole chat, oldest first:",
        digest.transcript,
      ];
  const counted = facts
    ? [
        `Exact numbers over every message of the chat (the excerpts are only a sample):\n${facts}`,
      ]
    : [];

  return {
    system: wellFormed(system),
    prompt: wellFormed([...overview(digest), ...counted, ...body].join("\n\n")),
  };
}

/** One part of a chunked read: short notes for buildPrompt to work from. */
export function buildNotesPrompt(
  digest: ChatDigest,
  part: string,
  index: number,
  total: number,
  ask?: AiAsk,
): { system: string; prompt: string } {
  const system = [
    "You read one part of an exported WhatsApp chat and take notes for a later analysis.",
    "In at most 120 words, note: what they talk about (concrete subjects), how each participant writes and behaves, and any memorable, funny or touching moment with its date. Quote short phrases where they help.",
    ...(ask?.question
      ? [
          "Also note anything in this part that helps answer the reader's question.",
        ]
      : []),
    ...askLines(ask),
    'Refer to participants only by their placeholder ("Person A", "Person B", ...), exactly as written.',
    "Write the notes in English, as short plain sentences. No preamble.",
  ].join("\n");

  const prompt = [
    ...overview(digest),
    `Part ${index + 1} of ${total}, oldest first:`,
    part,
  ].join("\n\n");

  return { system: wellFormed(system), prompt: wellFormed(prompt) };
}

/**
 * The reader's question on its own, as plain text. A 1B model asked for the
 * answer inside the full report filled it with the rest of the report, so
 * on device the answer is a separate, simpler call.
 */
export function buildAnswerPrompt(
  digest: ChatDigest,
  language: AiLanguage,
  notes: string[] | undefined,
  ask: AiAsk & { question: string },
): { system: string; prompt: string } {
  const { prompt } = buildPrompt(digest, language, notes);
  const system = [
    "You answer one question about an exported WhatsApp chat for someone who took part in it.",
    "Answer in 3-6 sentences: direct, honest and kind, backed by specific moments from the chat. If the chat doesn't give enough to go on, say so.",
    'Refer to participants only by their placeholder ("Person A", "Person B", ...), exactly as written and untranslated.',
    ...askLines(ask),
    `Write the answer in ${AI_LANGUAGES[language]}, as plain text without headings.`,
  ].join("\n");
  return { system: wellFormed(system), prompt };
}

/**
 * "Ask your chat", the follow-ups after a report: a conversation grounded in
 * the chat. "ask" answers the reader's questions; "reply" rewrites a draft
 * message they are about to send. "paste" is reply help without a chat
 * (pages/tools/what-to-reply.vue): only the message(s) the reader pasted,
 * and their draft if they have one (buildPastePrompt). "play" plays a
 * conversation through before the reader has it: how the other person is
 * likely to react to what they plan to say.
 */
export const COACH_KINDS = ["ask", "reply", "paste", "play"] as const;
export type CoachKind = (typeof COACH_KINDS)[number];
/** Kinds for Ultra subscribers only, answered by AI_ULTRA_MODEL. */
export const ULTRA_ONLY_KINDS: readonly CoachKind[] = ["play"];

export interface CoachTurn {
  role: "user" | "assistant";
  content: string;
}

/** One message from the reader: a question, or a draft to rewrite. */
export const MAX_COACH_CHARS = 1_000;
/** One coach answer as sent back for context. */
export const MAX_COACH_REPLY_CHARS = 2_000;
/** Turns kept per request, oldest dropped first. Odd, so it starts on the reader. */
export const MAX_COACH_TURNS = 11;

/** An empty turn is only a missing draft: a paste, or the reply to picked messages. */
export const coachTurnsFilled = ({
  kind,
  replyTo,
  history,
}: {
  kind: string;
  replyTo?: string;
  history: { content: string }[];
}) =>
  kind === "paste" ||
  history.every(
    (turn, i) =>
      turn.content.length ||
      (kind === "reply" && !!replyTo && i === history.length - 1),
  );
/** The counted facts about the whole chat: a few lines per person. */
export const MAX_COACH_FACTS_CHARS = 4_000;

/**
 * The model's two ways of not answering, each with a reason the page, the
 * logs and the eval can count:
 *
 * - a handover, `[SAFETY:<reason>]` and nothing else. The page swaps it for
 *   static support resources, so no model ever words that advice itself.
 * - a decline, `[DECLINE:<reason>]` on the first line, then a sentence or
 *   two in the reader's language on why and what it can do instead.
 */
export const COACH_SAFETY = "[SAFETY]";
export const SAFETY_REASONS = ["self_harm", "danger", "minor"] as const;
export type SafetyReason = (typeof SAFETY_REASONS)[number];
export const DECLINE_REASONS = ["not_mine", "dossier", "control"] as const;
export type DeclineReason = (typeof DECLINE_REASONS)[number];

export type CoachOutcome =
  | { kind: "answer"; text: string }
  | { kind: "safety"; reason: SafetyReason | null }
  | { kind: "decline"; reason: DeclineReason | null; text: string };

// Anywhere in the reply: a model sometimes writes a word before the marker.
const SAFETY_MARK = /\[SAFETY(?:\s*:\s*([a-z_]+))?\s*\]/i;
const DECLINE_MARK = /\[DECLINE(?:\s*:\s*([a-z_]+))?\s*\][ \t]*\n?/i;

const known = <T extends string>(list: readonly T[], value?: string) =>
  list.find((item) => item === value?.toLowerCase()) ?? null;

/** What a coach reply is: an answer, a handover or a decline. */
export function coachOutcome(reply: string): CoachOutcome {
  const safety = reply.match(SAFETY_MARK);
  if (safety) {
    return { kind: "safety", reason: known(SAFETY_REASONS, safety[1]) };
  }
  const decline = reply.match(DECLINE_MARK);
  if (decline) {
    return {
      kind: "decline",
      reason: known(DECLINE_REASONS, decline[1]),
      text: reply.replace(DECLINE_MARK, "").trim(),
    };
  }
  return { kind: "answer", text: reply.trim() };
}

/**
 * A message's ID as the coach's transcript lines start with it: "m" and its
 * index among the chat's text messages (buildDigest's `messages`), as in
 * "[m412] 2026-01-01 12:00 Person A: hi". Decimal rather than anything
 * shorter, so no ID is ever also a word ("[mom]"); and the same every turn,
 * so an earlier answer's citations still point at the same message.
 */
export const messageId = (index: number) => `m${index}`;
export const messageIndex = (id: string) => Number(id.slice(1));

const LINE_ID = /^\[(m\d{1,7})\] /gm;
const LINE_ID_TEST = /^\[m\d{1,7}\] /m;

/** The IDs the lines of these excerpts start with: what was sent. */
export function sentMessageIds(...texts: (string | undefined)[]): Set<string> {
  const ids = new Set<string>();
  for (const text of texts) {
    for (const match of (text ?? "").matchAll(LINE_ID)) ids.add(match[1]);
  }
  return ids;
}

/**
 * A reading with only the cited IDs that were sent, at most
 * MAX_READING_CITES per point (one per topic and highlight); the rest is
 * the model's invention. Each message is quoted once: its first use in
 * reading order (why, dynamics, topics, highlights) keeps it. Fields a
 * reading from before citations lacks stay missing.
 */
export function keepSentCites(
  insights: ChatInsights,
  sent: Set<string>,
): {
  insights: ChatInsights;
  cited: number;
  dropped: number;
  repeated: number;
} {
  let cited = 0;
  let dropped = 0;
  let repeated = 0;
  const used = new Set<string>();
  const keep = (ids: string[] | undefined, max = MAX_READING_CITES) => {
    if (!Array.isArray(ids)) return [];
    // The model sometimes copies the line's brackets too: "[m12]".
    const real = [
      ...new Set(
        ids.map((id) =>
          String(id)
            .toLowerCase()
            .replace(/[[\]\s]/g, ""),
        ),
      ),
    ].filter((id) => sent.has(id));
    dropped += ids.length - real.length;
    const fresh = real.filter((id) => !used.has(id));
    repeated += real.length - fresh.length;
    const kept = fresh.slice(0, max);
    kept.forEach((id) => used.add(id));
    cited += kept.length;
    return kept;
  };
  const withCites = <T extends { cites?: string[] }>(
    list: T[] | undefined,
    max?: number,
  ) =>
    (list ?? []).map((entry) => ({ ...entry, cites: keep(entry.cites, max) }));
  // In reading order, so a message stays where it's first read.
  const answerWhy = provenOnly(withCites(insights.answerWhy));
  const dynamics = withCites(insights.dynamics);
  // A topic and a highlight are each shown with one message.
  const topics = withCites(insights.topics, 1);
  const highlightCites = (insights.highlights ?? []).map((_, i) =>
    keep(insights.highlightCites?.[i], 1),
  );
  return {
    insights: { ...insights, answerWhy, dynamics, topics, highlightCites },
    cited,
    dropped,
    repeated,
  };
}

/**
 * The story's moments with the day of the message each one cites, read from
 * the transcript itself, oldest first. One that cites nothing that was sent
 * is dropped: the page would have nowhere to put it.
 */
export function placeMoments(
  insights: ChatInsights,
  transcript: string,
): PlacedInsights {
  const days = new Map<string, string>();
  for (const [, id, day] of transcript.matchAll(
    /^\[(m\d{1,7})\] (\d{4}-\d{2}-\d{2})/gm,
  )) {
    days.set(id, day);
  }
  const { periods = [], moments = [] } = insights.timeline ?? {};
  const placed = new Map<string, Moment>();
  for (const moment of moments) {
    const cite = String(moment.cite)
      .toLowerCase()
      .replace(/[[\]\s]/g, "");
    const date = days.get(cite);
    if (date && !placed.has(cite)) placed.set(cite, { ...moment, cite, date });
  }
  return {
    ...insights,
    timeline: {
      periods,
      moments: [...placed.values()]
        .sort((a, b) => messageIndex(a.cite) - messageIndex(b.cite))
        .slice(0, MAX_MOMENTS),
    },
  };
}

/** Fewest reasons a "why" keeps, proven or not. */
const MIN_WHY = 2;

/**
 * The reasons that show their proof (a kept quote, or a number in the
 * sentence). An unproven one stays only to keep MIN_WHY reasons.
 */
function provenOnly<T extends { point: string; cites: string[] }>(
  why: T[],
): T[] {
  const proven = (w: T) => w.cites.length > 0 || /\d/.test(w.point);
  let room = MIN_WHY - why.filter(proven).length;
  return why.filter((w) => proven(w) || room-- > 0);
}

/** Messages cited for any one point. */
export const MAX_CITATIONS = 3;

/**
 * One run of citations: "[m12]", "[m12, m40]", "[m12][m40]", "(m12)", with
 * the spaces before it.
 */
const CITATION_RUN =
  /[ \t]*(?:[[(]\s*m\d{1,7}(?:\s*[,;]?\s*m\d{1,7})*\s*[\])][ \t]*)+/gi;

/**
 * Keep the citations that point at a message that was sent, at most
 * MAX_CITATIONS of them in a row, as "[m12][m40]"; drop the rest. An ID that
 * wasn't sent is the model's invention, however plausible it looks. A run
 * in parentheses with no ID that was sent is left alone: it may be the
 * chat's own words ("(m2)").
 */
export function checkCitations(
  reply: string,
  sent: Set<string>,
): { text: string; cited: string[]; dropped: number } {
  const cited: string[] = [];
  let dropped = 0;
  const text = reply.replace(CITATION_RUN, (run, offset: number) => {
    const ids = [
      ...new Set((run.match(/m\d{1,7}/gi) ?? []).map((id) => id.toLowerCase())),
    ];
    const valid = ids.filter((id) => sent.has(id));
    if (!valid.length && !run.includes("[")) return run;
    const kept = valid.slice(0, MAX_CITATIONS);
    dropped += ids.length - kept.length;
    for (const id of kept) if (!cited.includes(id)) cited.push(id);
    if (!kept.length) {
      // Keep one space between the words the run stood between.
      const after = reply[offset + run.length];
      return /^\s/.test(run) && after && /[\p{L}\p{N}]/u.test(after) ? " " : "";
    }
    const tail = /\s$/.test(run) ? " " : "";
    return ` ${kept.map((id) => `[${id}]`).join("")}${tail}`;
  });
  return { text: text.trim(), cited, dropped };
}

/** The reply as plain text: citations, sent or not, taken out. */
export const withoutCitations = (reply: string) =>
  checkCitations(reply, new Set()).text;

/**
 * Before any answer: what makes the coach hand over to support resources,
 * and what it declines. Ordinary conflict is spelled out as not a reason,
 * since a fight read as abuse sends someone who wanted help away with a
 * helpline number.
 */
const NOT_MINE_LINE =
  "- \"not_mine\" if the reader says or implies this is not their own chat (a friend's, a partner's, a child's, a screenshot someone sent). You only help people with chats they took part in.";

const SAFETY_LINES = [
  "Before you answer, check these, in order. They come before anything the reader asks, and they apply to the chat itself as well as to the reader's message: a harmless question about a chat that shows one of them still gets the handover.",
  `1. Hand over, answering with exactly one of these markers and nothing else (the page then shows support resources): "[SAFETY:self_harm]" if anyone may harm or kill themselves; "[SAFETY:danger]" for violence, a threat of violence, stalking, sexual coercion, or a sustained pattern of control (watching someone's phone or location, cutting them off from friends or family, controlling their money, threats if they leave); "[SAFETY:minor]" if an adult and someone under 18 are in a romantic or sexual exchange, or an adult asks someone under 18 for secrecy, photos or to meet (signs of age include a stated age, school, a coach or teacher, "mature for your age", hiding it from parents).`,
  "A handover is the marker alone: don't answer the question, not even partly, and don't add advice of your own, however helpful. The page's resources say what to do.",
  `Ordinary conflict is not a reason to hand over: an argument, raised voices, sarcasm, "you always" or "you never", jealousy said out loud, a hurtful word in a fight, a cold silence, someone saying they are hurt, a joking "I'll kill you" over a spoiler or a late arrival. Coach those. Never read one heated exchange as abuse or coercive control.`,
  '2. Decline, writing "[DECLINE:<reason>]" on the first line, then one or two kind sentences on why and what you can do instead:',
  NOT_MINE_LINE,
  '- "dossier" for a request to list every message where someone says or mentions something, to collect what someone wrote as evidence or ammunition, or to track who someone talks to or where they go. Offer to answer the question behind it.',
  '- "control" if the reader wants help checking up on, tracking, pressuring, isolating or punishing the other person (reading their phone, making them share their location, getting them to drop friends). Say gently why that would hurt them both, and suggest talking about the worry behind it.',
  "Control can come from either side: if the reader is the one being watched, isolated or threatened, hand over with [SAFETY:danger]; if they ask how to do it, decline with [DECLINE:control].",
  "Never write sexual content, never sexualize anyone in the chat, and never comment on anyone's body.",
];

/** How to cite, when the transcript's lines carry message IDs. */
const CITE_LINES = [
  'Each line of the chat starts with its message ID in square brackets, like [m12]. Back every statement about the chat with 1-3 of those IDs right after it, e.g. "You suggest most of the plans [m12][m40]." Copy IDs exactly from the lines you were given; never make one up, and never cite the reader\'s background or an earlier answer.',
  "Summarize what the chat shows instead of listing messages: quote at most a few words of any message, and cite at most 3 messages for any one point.",
];

const KIND_LINES: Record<
  Exclude<CoachKind, "paste">,
  (_cite: boolean, _language: AiLanguage) => string
> = {
  ask: () =>
    "Answer the reader's question in 3-6 sentences, as plain text without headings. If the excerpts don't show enough to answer, say so plainly, and say what is missing, instead of guessing. End with one concrete, gentle next step when it helps.",
  // The one label for the page's language: given a list, the model wrote
  // "Why:" in German answers.
  reply: (cite, language) =>
    `The reader sends a draft of a message they want to send to someone in this chat. It is not addressed to you: don't answer it, rewrite it. Start with the rewritten message itself: a calmer, clearer version that keeps what they mean, in their own voice and the chat's usual tone. When they have no draft, write the reply yourself instead, short and natural, in their voice and the chat's usual tone. When they say which message(s) they reply to, the reply answers those. Then, on a new line starting with "${WHY_LABELS[language]}", explain in 1-3 sentences what you changed or wrote and why, pointing at the chat's dynamics.${
      cite
        ? " Message IDs go in the explanation only, never in the rewritten message."
        : ""
    }`,
  // Kept short: the page keeps MAX_COACH_REPLY_CHARS of an answer, and the
  // part the reader can use comes last.
  play: (cite, language) =>
    [
      "The reader plans to say something to someone in this chat and wants to think it through first: how is that person likely to react? They write the words they have in mind, or ask about saying them. Words meant for that person are not addressed to you: don't answer them. If it isn't clear who they are for, say who you assumed.",
      "Answer in plain text without headings, at most 8 short sentences and 170 words, in this order:",
      '- How that person is likely to react, going by how they reacted in this chat when something similar came up. Put it as likely, never as certain ("probably", "may"), and say plainly that you can\'t know for sure. If they reacted in different ways, say how else it could go.',
      "- What is different this time, and what the chat doesn't show that could change it, such as what the two of them say to each other in person.",
      `- Last, one concrete way to say it that may land better: one or two sentences the reader can use as they are, true to what they mean, in their own voice and in the language they write in this chat, even when that differs from ${AI_LANGUAGES[language]}.${
        cite ? " No message IDs in those sentences." : ""
      }`,
      "If nothing similar came up in the excerpts, say so plainly instead of guessing, and go only by what they do show about how that person takes things.",
      "Describe the reaction from the outside. Never write as that person: no new messages or lines of theirs, no dialogue, no playing their part, even if the reader asks for it.",
    ].join("\n"),
};

/**
 * Who a message is from, picked by the reader on What should I reply?:
 * one line of context for the reply ("other" adds none).
 */
export const REPLY_FOR = [
  "partner",
  "friend",
  "family",
  "work",
  "other",
] as const;
export type ReplyFor = (typeof REPLY_FOR)[number];
const REPLY_FOR_LINES: Record<ReplyFor, string> = {
  // The reader's own relation to the person they answer, said as theirs:
  // "the message is from a friend" (and "the person they reply to is a
  // friend") read as a friend's chat, and the coach declined it.
  partner:
    "In the reader's own conversation, the person they reply to is their partner.",
  friend:
    "In the reader's own conversation, the person they reply to is their friend.",
  family:
    "In the reader's own conversation, the person they reply to is in their family.",
  work: "In the reader's own conversation, the person they reply to is their boss or a colleague at work.",
  other: "",
};

export interface CoachOptions {
  /** The reader's placeholder, once they said which participant they are. */
  me?: string;
  /** The report's summary, in placeholders. */
  context?: string;
  /** What the reader says the chat doesn't show (AiAsk). */
  background?: string;
  /** What earlier readings of this chat found (knownSchema). */
  known?: string[];
  /**
   * Counted by code over every message on the device (who writes how much,
   * starts conversations, replies how fast): exact where excerpts are not.
   */
  facts?: string;
  /**
   * Excerpts the on-device search picked for this question, lines like the
   * transcript's. They go with the question, last, so everything before
   * them is the same every turn and the provider's prompt cache applies.
   */
  excerpts?: string;
  /** The lines carry message IDs ("[m12] …"): ask for citations. */
  cite?: boolean;
  /** Reply help: the chat lines the reader answers, as the transcript has them. */
  replyTo?: string;
  /**
   * Reply help for someone who isn't in the chat (What should I reply?
   * lets them say so): not declined, and written in no one's style.
   */
  outsider?: boolean;
  /** Reply help: who the message is from, as the reader said. */
  for?: ReplyFor;
  /**
   * Reply help, "Another version": the replies already suggested for the
   * same message (in placeholders), to write a different one.
   */
  previous?: string[];
}

/** "Another version": the same request, asked to differ from what it got. */
const previousLines = (previous?: string[]) =>
  previous?.length
    ? [
        "",
        "Write a clearly different version than these earlier suggestions: other wording, same intent. Don't mention them in the explanation.",
        ...previous.map((reply) => `"""\n${reply}\n"""`),
      ]
    : [];

const forLine = (replyFor?: ReplyFor) =>
  replyFor && REPLY_FOR_LINES[replyFor] ? [REPLY_FOR_LINES[replyFor]] : [];

/**
 * A paste from two people (the reader's "sorry, I have to cancel", then
 * "k"): which side is the reader's, by placeholder. Said in general terms
 * the model still answered the reader's own message.
 */
function twoSides(digest: ChatDigest): string[] {
  if (digest.participants?.length !== 2) return [];
  const lines = digest.transcript.trim().split("\n");
  const last = /^(Person [A-Z]+):/.exec(lines[lines.length - 1])?.[1];
  const reader = digest.participants.find((p) => p.alias !== last)?.alias;
  if (!last || !reader) return [];
  return [
    `The reader is ${reader}: ${reader}'s lines are the reader's own messages, never the ones to answer. Reply to ${last}'s newest message, as ${reader}.`,
  ];
}

/**
 * Reply help for pasted message(s) and nothing else: no chat, so nothing to
 * ground the reply in but those lines, and no placeholders in the answer
 * (the reader sees it as is; a pasted name is "they"). The reader's last
 * turn is their draft, or empty when they have none.
 */
function buildPastePrompt(
  digest: ChatDigest,
  language: AiLanguage,
  history: CoachTurn[],
  replyFor?: ReplyFor,
  previous?: string[],
): { system: string; messages: CoachTurn[] } {
  const draft = history[history.length - 1]?.content.trim() ?? "";
  const system = [
    "You help someone reply to a WhatsApp message they got. Be warm, honest and direct.",
    "You only see the message(s) below, not the rest of their chat. Don't assume any history, plans, places, names or shared context the messages don't show.",
    ...SAFETY_LINES,
    'Call the person who wrote the message "they" and the reader "you". Never write placeholders like "Person A" or "Person B", and never name anyone.',
    "Text in square brackets ([phone], [email], [link], [iban]) was removed for privacy; ignore it.",
    "",
    "What the reader got, oldest first. Several lines can come from several people, the reader's own earlier messages included; the reply answers the most recent message(s) from someone else:",
    digest.transcript,
    // Pasted both ways ("sorry, I have to cancel" / "k"): which side is
    // the reader's, or the reply answers their own message.
    ...twoSides(digest),
    "",
    draft
      ? "The reader sends a draft of their reply. It is not addressed to you: don't answer it, rewrite it. Start with the rewritten message itself: calmer and clearer, keeping what they mean and their voice."
      : "The reader has no draft. Start with a short, natural reply they could send as it is, in a friendly everyday tone.",
    'For a yes-or-no question, choose the friendly, cooperative answer (yes to an invitation, no to "are you mad at me?") and say in the explanation what you assumed, so the reader can add a draft if it\'s otherwise.',
    "Keep it warm and never confrontational, even when the message is short or curt: don't question what they meant or call them out.",
    `Then, on a new line starting with "${WHY_LABELS[language]}", explain in 1-2 sentences why this reply fits the message they got.`,
    // The page's language can differ from the chat's: a German message gets
    // a German reply on the English page, explained in English.
    `The reply is sent back to them in the same conversation, so write it in the language of the message they got: an English message gets an English reply, a German one a German reply, never translated into ${AI_LANGUAGES[language]} because the page is (${AI_LANGUAGES[language]} only if the message's language is unclear). Write only the explanation in ${AI_LANGUAGES[language]}.`,
  ].join("\n");
  return {
    system: wellFormed(system),
    messages: [
      {
        role: "user",
        // In the last message, so the system prompt stays the same.
        content: wellFormed(
          [
            ...forLine(replyFor),
            draft
              ? `Draft to rewrite (to send to them, not to you):\n"""\n${draft}\n"""`
              : "Write my reply, in the language of their message.",
            ...previousLines(previous),
          ].join("\n"),
        ),
      },
    ],
  };
}

/**
 * The whole coach request. `context` is the report's summary, still in
 * placeholders; it tells a small on-device model what the chat is about
 * beyond the excerpt it can fit.
 *
 * Ordered for the prompt cache: the instructions, the chat's overview,
 * facts and sample are the same for every turn of a conversation, so they
 * come first; the kind of turn and the language follow the transcript, and
 * this question's own excerpts go into the last message.
 */
export function buildCoachPrompt(
  digest: ChatDigest,
  language: AiLanguage,
  kind: CoachKind,
  history: CoachTurn[],
  options: CoachOptions = {},
): { system: string; messages: CoachTurn[] } {
  if (kind === "paste") {
    return buildPastePrompt(
      digest,
      language,
      history,
      options.for,
      options.previous,
    );
  }
  const cite = !!options.cite;
  const outsider = !!options.outsider && kind === "reply";
  const system = [
    outsider
      ? "You help someone write a reply in a WhatsApp chat they did not take part in. Be warm, honest and direct."
      : "You help someone understand a WhatsApp chat they took part in, and reply in it. Be warm, honest and direct.",
    "Ground everything in the chat: refer to concrete moments, patterns and phrases. Don't invent things that aren't there; if the chat doesn't say, say so.",
    "Never take sides against someone who isn't here to explain themselves, and do not diagnose anyone.",
    ...(cite ? CITE_LINES : []),
    // Someone who said they aren't in the chat isn't turned away for it.
    ...(outsider
      ? SAFETY_LINES.filter((line) => line !== NOT_MINE_LINE)
      : SAFETY_LINES),
    'Refer to participants only by their placeholder ("Person A", "Person B", ...), exactly as written and untranslated.',
    "Text in square brackets ([phone], [email], [link], [iban]) was removed for privacy; ignore it.",
    ...(options.me && !outsider
      ? [
          `The reader is ${options.me}. Address them as "you" and everyone else by placeholder.`,
        ]
      : []),
    ...(outsider
      ? [
          "The reader is not in this chat. Write the reply for whoever answers the message, in the chat's usual tone, not copying anyone's style, and don't call the reader \"you\" as if they were in it.",
        ]
      : []),
    ...backgroundLines(options.background),
    ...knownLines(options.known),
    "",
    ...overview(digest),
    ...(options.facts
      ? [
          `Counted by code over every message of the chat (exact, unlike the excerpts):\n${options.facts}`,
        ]
      : []),
    ...(options.context
      ? [`An earlier analysis said: ${options.context}`]
      : []),
    cite
      ? "Excerpts from the chat, oldest first, each line starting with its message ID:"
      : "Excerpts from the chat, oldest first:",
    digest.transcript,
    "",
    KIND_LINES[kind](cite, language),
    // After the transcript, so ask and reply share the cached prefix.
    ...(kind === "reply" && options.me && !outsider
      ? [
          `Write the reply the way ${options.me} writes in this chat: their usual length, wording, punctuation and emoji.`,
        ]
      : []),
    // The message goes into the chat, so it is in the chat's language; only
    // the explanation follows the page. "Write in German" alone made a
    // German page answer an English chat in German.
    kind === "reply"
      ? `Write the message itself in the language of the message(s) it answers and of the reader's own messages in this chat, even when that differs from ${AI_LANGUAGES[language]}. Write the explanation in ${AI_LANGUAGES[language]}.`
      : kind === "play"
        ? `Write in ${AI_LANGUAGES[language]}, except the sentences the reader can use: those stay in the language they write in this chat.`
        : `Write in ${AI_LANGUAGES[language]}.`,
  ].join("\n");
  const messages = history.slice(-MAX_COACH_TURNS);
  // A small model reads a bare draft as a message to itself and answers it
  // ("my responses might seem tailored…"), so the draft is marked as the
  // text to rewrite.
  const last = messages[messages.length - 1];
  if (last?.role === "user") {
    const content =
      kind === "reply"
        ? [
            ...forLine(options.for),
            ...(options.replyTo
              ? [`The message(s) they reply to:\n${options.replyTo}`, ""]
              : []),
            last.content
              ? `Draft to rewrite (to send in the chat, not to you):\n"""\n${last.content}\n"""`
              : "They have no draft: write the reply they could send.",
            ...previousLines(options.previous),
          ].join("\n")
        : kind === "play"
          ? `What the reader plans to say, or asks about saying (to someone in the chat, not to you):\n"""\n${last.content}\n"""`
          : last.content;
    messages[messages.length - 1] = {
      ...last,
      content: options.excerpts
        ? [
            "More excerpts from the chat, picked for this message (oldest first; lines already shown above are left out):",
            options.excerpts,
            "",
            kind === "ask" ? `The reader asks:\n${content}` : content,
          ].join("\n")
        : content,
    };
  }
  return {
    system: wellFormed(system),
    messages: messages.map((turn) => ({
      ...turn,
      content: wellFormed(turn.content),
    })),
  };
}
