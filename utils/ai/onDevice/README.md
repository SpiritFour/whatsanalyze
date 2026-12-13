# The on-device reading

A small model (Qwen3.5-2B in the browser, Llama-3.2-1B on phones, Apple's
on-device model in the iOS app) can't write a whole chat reading: asked for
one, it linked moments years apart, invented people, quoted things nobody
wrote and cut its JSON off. So the work is split:

- **Code** counts everything that has a number and picks what to read.
- **The model** only describes a few short excerpts and, when asked, adds one
  note to the answer to the reader's question. Each answer is held to a JSON
  schema.
- **Code** checks every slot the model filled and writes the reading from
  counted facts, the slots that passed and templates.

Everything here is plain JavaScript with no imports from outside this folder,
no DOM, network or storage. It runs unchanged in a browser, in Node, and in
JavaScriptCore inside an iOS app. The model is a function you pass in.

## Steps

| Step | File | In | Out |
| --- | --- | --- | --- |
| 1. Facts | `facts.js` | every message | per person: share, words per message, emoji, questions, laughs, affection, apologies, late nights, conversations started, median reply time (whole chat, first third, last third); the chat: longest silence and who broke it, messages a week overall and in the last 90 days |
| 2. Slices | `slices.js` | messages | up to 6 (desktop) or 4 (phone) excerpts of ≤30 (24) messages and ≤2,400 (1,800) characters, each from **one conversation** (no pause of 3 h): `heated`, `warm`, `funny`, `longest`, `recent`, then `era` (one per stretch of time not yet covered) |
| 3. Describe | `tasks.js` `describeSlice` | one slice | `{ topic, about, tone, moment }` |
| 4. Check | `validate.js` `checkSlice` | the model's JSON | each slot kept or dropped, with reasons |
| 5. Question | `tasks.js` `answerQuestion` | a question of the reader's own, counted facts, one slice | `{ note }`, checked by `checkNote`. The page's preset questions are answered by the counted facts alone: on real chats the note read as nonsense or leaned against them too often |
| 6. Compose | `compose.js` | facts, slices, checked slots | the reading (`ChatInsights` in `functions/src/ai/insights.ts`) |

`pipeline.js` `readChat` runs them in order.

## Input

```js
readChat({
  messages,   // [{ t: ms, a: "Person A", x: "text" }], oldest first, anonymized
  aliases,    // ["Person A", "Person B", ...], most active first
  lang,       // "en" | "de" | "es" | "fr" | "pt" | "it": the reading's language
  ask,        // optional { question, preset, me }
  complete,   // async (task) => raw model text, see below
  device,     // "desktop" | "mobile": slice sizes
  onProgress, // ({ done, total, step }) => void
  saved,      // what onSave last got, to resume
  onSave,     // (state) => void, after every model step
  counts,     // optional { conversations, people: { [alias]: { starts, startPct, avgReplyMs } } }:
              // starts and average replies as the host app already shows them
})
// → { insights, slices, facts, log }
```

`counts` keeps the reading in step with the rest of the app: the web passes
the results page's own counts (`utils/inactivity.js`, a new conversation after
6 hours of quiet, media included), so "starts 61% of the conversations" is
the number the page shows one click away. Reply times stay the typical
(median) reply, said as such when the page's average reads far longer.

Messages come from `buildDigest` (`utils/ai/digest.js`), which already
renames people to placeholders, blanks phone numbers, emails, links and
IBANs, drops media and cuts each message at 280 characters. The real names go
back in on the device afterwards (`restoreNames`).

## Model tasks

`complete` gets a task and returns the model's raw text:

```js
{ name, system, prompt, schema, maxTokens, temperature }
```

`schema` is a JSON schema. In the browser it becomes WebLLM's
`response_format: { type: "json_object", schema }` (grammar-constrained). In
the iOS app it maps onto a `@Generable` type for guided generation:

```swift
@Generable struct SliceDescription {
  @Guide(description: "What they talk about, 1-4 words") var topic: String
  @Guide(description: "One short sentence on what happens, no names") var about: String
  @Guide(.anyOf(["warm", "playful", "practical", "supportive", "tense", "sad"])) var tone: String
  @Guide(description: "Number of the most memorable message") var moment: Int
}
@Generable struct QuestionNote { var note: String }
```

The prompts themselves are in `tasks.js`. A slice prompt is ~700 tokens
on desktop, ~550 on a phone; an answer prompt ~800. Both fit a 4,096-token
window with room for the answer (`maxTokens` 120).

## Checks and fallbacks

Each slot passes or falls back on its own, so one bad answer costs a
sentence, never the reading:

| Slot | Checked | Fallback |
| --- | --- | --- |
| `topic` | 1-5 words, ≤48 chars, in `lang`, not a person, not an empty topic ("chat", "Alltag") | the slice's most frequent distinctive word in `lang`'s script, else no topic |
| `about` | 4-28 words, in `lang`, no placeholder (who-did-what is where small models go wrong), no first name, number or quote the slice doesn't contain | "{n} messages about it on {date}." |
| `tone` | one of the six | the tone the markers suggest (hearts → warm, laughs → playful) |
| `moment` | a message number in the slice, ≥3 words | the longest message carrying the slice's marker (a heart, a laugh, a fight word) |
| `note` | 6-55 words, ≤2 sentences, in `lang`, no numbers, nothing the facts and slice don't contain | "This comes from counting the whole chat…" |

"In `lang`" means its script first: an English reading of a Japanese, Korean,
Chinese, Hindi or Hebrew chat (the site's other languages read in English on
the device, `utils/ai/languages.js`) gets the chat's lines copied into it by
the 1B model, and those have no word the language check could vote on. Text
in quotation marks (or 「」) may be in the chat's script; it is checked
against the chat instead. No slot may say the task's own instructions back
("Never a person, a subject, plan or event…"): five words in a row from
them, or a short slot found in them whole, fails. With no topic left, the
summary opens with the tone alone.

Every number, date, share, reply time and quote in the reading comes from
code, and every quote is a message quoted verbatim with its author and day.
The model can't make one up.

A model call that throws fails the run (the model didn't load, the GPU was
lost), so the page can say why and offer the cloud, unless the error carries
`recoverable: true`, which the browser sets for a prompt over the context.
Then only that step's slots fall back.

## Resuming

`onSave` gets `{ key, steps }` after every model step. Hand it back as `saved`
and the finished steps aren't asked again. `key` changes with the chat,
language and question. The browser keeps it in localStorage
(`whatsanalyze_ai_steps`) until the reading is done. The iOS app can keep it
across a `BGContinuedProcessingTask`.

## Evaluating

`scripts/ai-eval/` runs this pipeline with the real model in Chrome (WebGPU)
on test chats and scores completion, format, grounding, language and
usefulness; `scripts/ai-eval/dry-run.mjs` shows the code-only reading of a
chat in a second. See `scripts/ai-eval/README.md`.
