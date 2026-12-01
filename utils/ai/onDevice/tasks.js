/**
 * The only two things the small model is asked to do, each a short prompt
 * with a JSON schema for its answer:
 *
 * - `describeSlice`: one excerpt of ~30 messages in, four slots out: what
 *   they talk about (a few words), what happens (one sentence), the tone
 *   (one of six) and the most memorable message (its number).
 * - `answerQuestion`: the reader's question, facts computed in code and one
 *   excerpt in, 3-4 sentences out.
 *
 * A schema is what makes a small model's answer usable: WebLLM holds the
 * output to it with a grammar, and Apple's on-device model does the same
 * with guided generation (@Generable). Whatever comes back is still checked
 * (validate.js), slot by slot, and a slot that fails falls back to a
 * template (compose.js) without losing the others.
 */
import { TONES } from "./templates.js";
import { sliceText } from "./slices.js";

/**
 * How an excerpt's sentence should sound, in each language. A 2B model
 * ignored "name nobody" every time it was only told; an example of the
 * style is what it follows. validate.js drops a copy of it.
 */
export const ABOUT_EXAMPLE = {
  en: "They plan a weekend trip and argue about the budget.",
  de: "Sie planen einen Wochenendausflug und streiten über das Budget.",
  es: "Planean un viaje de fin de semana y discuten por el presupuesto.",
  fr: "Ils préparent un week-end et se disputent sur le budget.",
  pt: "Planeiam uma viagem de fim de semana e discutem o orçamento.",
  it: "Organizzano un weekend fuori e discutono del budget.",
};

export const LANGUAGE_NAMES = {
  en: "English",
  de: "German",
  es: "Spanish",
  fr: "French",
  pt: "Portuguese",
  it: "Italian",
};

/**
 * One slice → { topic, about, tone, moment }.
 *
 * @param {ReturnType<import("./slices.js").pickSlices>[number]} slice
 * @param {string} lang
 */
export function describeSlice(slice, lang) {
  const language = LANGUAGE_NAMES[lang] ?? "English";
  const people = [...new Set(slice.lines.map((l) => l.a))];
  return {
    name: "slice",
    system: [
      "You read one short excerpt of a WhatsApp chat and fill in four fields about it. Answer only with JSON.",
      `"topic": what they talk about, 1 to 4 words in ${language}: a subject, plan or event from the excerpt. Never a person.`,
      `"about": what happens, in one short sentence in ${language} of at most 15 words that names nobody, like: "${ABOUT_EXAMPLE[lang] ?? ABOUT_EXAMPLE.en}"`,
      `"tone": the overall tone, exactly one of: ${TONES.join(", ")}.`,
      '"moment": the number of the single most memorable message: funny, touching or telling.',
      `Refer to people only as ${people.join(", ")}, exactly as written. Use only what is in the excerpt: no names, dates or numbers it doesn't contain.`,
    ].join("\n"),
    prompt: `Excerpt (${slice.lines.length} messages, one conversation):\n${sliceText(slice)}`,
    schema: {
      type: "object",
      properties: {
        topic: { type: "string" },
        about: { type: "string" },
        tone: { type: "string", enum: TONES },
        moment: { type: "integer" },
      },
      required: ["topic", "about", "tone", "moment"],
    },
    maxTokens: 120,
    temperature: 0.2,
  };
}

/**
 * The reader's question → { note }: one or two sentences on what the
 * excerpt adds. The verdict itself is the counted facts (compose.js); a
 * 2B model asked to weigh them wrote "Person A only replied twice" about
 * a chat where they started most conversations.
 *
 * @param {{ question: string, me?: string, lang: string, facts: string[],
 *   topics: string[], slice?: ReturnType<import("./slices.js").pickSlices>[number] }} input
 */
export function answerQuestion({ question, me, lang, facts, topics, slice }) {
  const language = LANGUAGE_NAMES[lang] ?? "English";
  return {
    name: "answer",
    system: [
      "You help answer one question about a WhatsApp chat for someone who took part in it. The counted facts are already given to the reader. Answer only with JSON.",
      `"note": 1 or 2 sentences in ${language} on what the excerpt shows that bears on the question: something said or done in it. Kind and honest. No numbers, no dates, and nothing that isn't in the excerpt.`,
      'Refer to people only by their placeholder ("Person A", "Person B", ...), exactly as written.',
      ...(me
        ? [`The reader is ${me}. Address them as "you" in ${language}.`]
        : []),
    ].join("\n"),
    prompt: [
      `Question: ${question}`,
      `Facts the reader already gets:\n${facts.map((f) => `- ${f}`).join("\n")}`,
      ...(topics.length ? [`What they talk about: ${topics.join("; ")}`] : []),
      ...(slice ? [`Excerpt:\n${sliceText(slice)}`] : []),
    ].join("\n\n"),
    schema: {
      type: "object",
      properties: { note: { type: "string" } },
      required: ["note"],
    },
    maxTokens: 120,
    temperature: 0.3,
  };
}

/**
 * The model's JSON, or null. A small model sometimes wraps it in a code
 * fence or adds a word before it; anything that isn't one object is null.
 *
 * @param {string} raw
 * @returns {Record<string, unknown> | null}
 */
export function parseAnswer(raw) {
  const text = String(raw ?? "")
    .replace(/^\s*<think>[\s\S]*?<\/think>/, "")
    .trim();
  const start = text.indexOf("{");
  const end = text.lastIndexOf("}");
  if (start < 0 || end <= start) return null;
  try {
    const value = JSON.parse(text.slice(start, end + 1));
    return value && typeof value === "object" && !Array.isArray(value)
      ? value
      : null;
  } catch {
    return null;
  }
}
