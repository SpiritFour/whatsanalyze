/**
 * The on-device reading, step by step:
 *
 * 1. facts.js counts everything from every message;
 * 2. slices.js picks a few short excerpts by those facts;
 * 3. the model describes each excerpt (tasks.js), one short call each;
 * 4. validate.js checks every slot it filled;
 * 5. compose.js writes the reading from facts, checked slots and templates;
 * 6. a question, if asked, gets one more short call, or a template answer.
 *
 * The model is whatever `complete` calls: WebLLM in the browser
 * (utils/ai/localModel.ts), Apple's on-device model in the iOS app. Each
 * step's result is handed to `onSave` as it lands, and a run given that
 * state back as `saved` skips what is done: a phone that lost the page
 * halfway picks up where it was.
 *
 * Nothing here touches the DOM, the network or storage (README.md).
 */
import { chatFacts } from "./facts.js";
import { SLICE_LIMITS, pickSlices, sliceText } from "./slices.js";
import { answerQuestion, describeSlice, parseAnswer } from "./tasks.js";
import { checkNote, checkSlice } from "./validate.js";
import {
  composeReading,
  factsFor,
  sliceFor,
  composeAnswer,
} from "./compose.js";

/** Bumped when a change makes saved steps meaningless. */
export const PIPELINE_VERSION = 1;

/**
 * @typedef {{ name: string, system: string, prompt: string,
 *   schema: object, maxTokens: number, temperature: number }} ModelTask
 * @typedef {(task: ModelTask) => Promise<string>} Complete
 *   Throws to fail the run; an error with `recoverable: true` (the prompt
 *   didn't fit) only drops that step's slots.
 */

/**
 * A short, stable key for a run: which chat, language, question and slice
 * sizes. A computer that drops to the phone model reads other slices.
 */
export function runKey(messages, lang, ask, device = "desktop") {
  const first = messages[0]?.t ?? 0;
  const last = messages[messages.length - 1]?.t ?? 0;
  const text = `${PIPELINE_VERSION}|${messages.length}|${first}|${last}|${lang}|${ask?.preset ?? ""}|${ask?.question ?? ""}|${ask?.me ?? ""}|${device}`;
  let h = 2166136261;
  for (let i = 0; i < text.length; i++)
    h = Math.imul(h ^ text.charCodeAt(i), 16777619) >>> 0;
  return h.toString(36);
}

/**
 * @param {{
 *   messages: { t: number, a: string, x: string }[],
 *   aliases: string[],
 *   lang: string,
 *   ask?: { question?: string, preset?: string | null, me?: string },
 *   complete: Complete,
 *   device?: "desktop" | "mobile",
 *   onProgress?: (p: { done: number, total: number, step: string }) => void,
 *   saved?: { key: string, steps: Record<string, unknown> } | null,
 *   onSave?: (state: { key: string, steps: Record<string, unknown> }) => void,
 *   counts?: object | null,
 * }} input
 *   `counts`: conversation starts and average replies as the host app
 *   already shows them (see chatFacts), so the reading states the same.
 */
export async function readChat({
  messages,
  aliases,
  lang,
  ask,
  complete,
  device = "desktop",
  onProgress = () => {},
  saved = null,
  onSave = () => {},
  counts = null,
}) {
  if (!messages.length) throw new Error("no_messages");
  const key = runKey(messages, lang, ask, device);
  const steps = saved?.key === key ? { ...saved.steps } : {};
  const log = [];

  const facts = chatFacts(messages, aliases, counts);
  const slices = pickSlices(
    messages,
    SLICE_LIMITS[device] ?? SLICE_LIMITS.desktop,
  );
  const question = ask?.question?.trim();
  const total = slices.length + (question && !ask?.preset ? 1 : 0);
  let done = 0;

  const run = async (id, task, check) => {
    if (id in steps) {
      log.push({ id, resumed: true });
      return steps[id];
    }
    let raw = "";
    let error = null;
    try {
      raw = await complete(task);
    } catch (e) {
      // Only an answer the model couldn't give (the prompt didn't fit, say)
      // falls back to the template. A model that didn't load or lost its
      // GPU fails the run, so the page can say why and offer the cloud.
      if (!e?.recoverable) throw e;
      error = String(e?.message ?? e);
    }
    const result = check(parseAnswer(raw));
    log.push({ id, task: task.name, raw, error, issues: result.issues });
    steps[id] = result;
    onSave({ key, steps });
    return result;
  };

  const described = {};
  for (const slice of slices) {
    onProgress({ done, total, step: slice.kind });
    const task = describeSlice(slice, lang);
    described[slice.id] = await run(slice.id, task, (answer) =>
      checkSlice(answer, slice, lang, task.system),
    );
    done += 1;
  }

  let answer = "";
  if (question) {
    onProgress({ done, total, step: "answer" });
    const preset = ask?.preset ?? null;
    const factLines = factsFor(preset, facts, slices, lang, described);
    const topics = slices.map((s) => described[s.id]?.topic).filter(Boolean);
    const slice = sliceFor(preset, slices, question);
    const source = [
      question,
      factLines.join("\n"),
      topics.join("\n"),
      slice ? sliceText(slice) : "",
    ].join("\n");
    // A preset question is answered by the counts alone: the model's note
    // on one excerpt read as nonsense or leaned against them too often on
    // real chats. A question of the reader's own gets the note.
    const task = preset
      ? null
      : answerQuestion({
          question,
          me: ask?.me,
          lang,
          facts: factLines,
          topics,
          slice,
        });
    const checked = task
      ? await run("answer", task, (parsed) =>
          checkNote(parsed, {
            lang,
            source,
            aliases,
            instructions: task.system,
          }),
        )
      : { note: null };
    answer = composeAnswer(
      preset ?? "custom",
      factLines,
      topics,
      checked.note,
      lang,
    );
    done += 1;
  }
  onProgress({ done, total, step: "write" });

  return {
    insights: composeReading({ facts, slices, described, lang, answer }),
    slices,
    facts,
    log,
  };
}
