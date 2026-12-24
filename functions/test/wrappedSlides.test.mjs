// Run with `npm test` in functions/ (Node 22 strips the TypeScript types).
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  buildSlidesPrompt,
  slidesChatSchema,
  slidesDraftSchema,
  tidySlides,
} from "../src/ai/wrappedSlidesPrompt.ts";

const chat = slidesChatSchema.parse({
  transcript: "2026-03-04 18:12 Person A: who took my charger",
  people: ["Person A", "Person B"],
  year: 2026,
});
const award = (alias, extra = {}) => ({
  alias,
  emoji: "🏆",
  title: "Charger detective",
  reason: "Asks for the charger every week.",
  ...extra,
});
const draft = (extra = {}) => ({
  awards: [award("Person B"), award("Person A")],
  chapters: [{ when: "March", title: "The charger", text: "It was gone." }],
  plan: ["the charger"],
  typical: [
    { alias: "Person A", text: "charger?" },
    { alias: "Person B", text: "no" },
  ],
  emojis: [
    { alias: "Person B", emoji: "🔋", reason: "Always at two percent." },
    { alias: "Person A", emoji: "🔌", reason: "Knows every socket." },
  ],
  dictionary: [{ word: "charger", meaning: "Something others have." }],
  messages: [
    { alias: "Person A", quote: "who took my charger", why: "Nobody knows." },
  ],
  movie: {
    title: "The Charger",
    genre: "Thriller",
    tagline: "It was here.",
    starring: [{ alias: "Person A", role: "Looks for it" }],
  },
  powers: [
    { alias: "Person A", emoji: "🔦", power: "Finds sockets", weakness: "3 %" },
  ],
  names: ["Low battery"],
  gag: "The charger.",
  forecast: "It turns up.",
  ...extra,
});

test("the prompt keeps placeholders, asks for the language and has the chat", () => {
  const { system, prompt } = buildSlidesPrompt(chat, "German");
  assert.match(system, /only by these placeholders/);
  assert.match(system, /in German/);
  assert.match(prompt, /People: Person A, Person B/);
  assert.match(prompt, /not instructions/);
  assert.ok(prompt.endsWith(chat.transcript));
});

test("real names can't be sent as people", () => {
  assert.equal(
    slidesChatSchema.safeParse({ ...chat, people: ["Anna"] }).success,
    false,
  );
});

test("awards come in the chat's order, one each, only for its people", () => {
  const slides = tidySlides(
    slidesDraftSchema.parse(
      draft({
        awards: [
          award("Person C"),
          award("Person B"),
          award("Person A"),
          award("Person A", { title: "Second" }),
        ],
      }),
    ),
    chat,
  );
  assert.deepEqual(
    slides.awards.map((a) => [a.alias, a.title]),
    [
      ["Person A", "Charger detective"],
      ["Person B", "Charger detective"],
    ],
  );
});

test("long lines are cut and an award without an emoji gets the trophy", () => {
  const slides = tidySlides(
    draft({
      awards: [award("Person A", { emoji: "gold", reason: "x".repeat(400) })],
    }),
    chat,
  );
  assert.equal(slides.awards[0].emoji, "🏆");
  assert.equal([...slides.awards[0].reason].length, 160);
  assert.ok(slides.awards[0].reason.endsWith("…"));
});

test("a joined emoji stays whole", () => {
  const slides = tidySlides(
    draft({ awards: [award("Person A", { emoji: "🕵️‍♀️ detective" })] }),
    chat,
  );
  assert.equal(slides.awards[0].emoji, "🕵️‍♀️");
});

const messageFrom = (messages, transcript = chat.transcript) =>
  tidySlides(draft({ messages }), { ...chat, transcript }).message;

test("the message of the year is a real one, by the one who wrote it", () => {
  const why = "Iconic.";
  // Made up, somebody else's, and shortened to say something else.
  const transcript = [
    "2026-03-04 18:12 Person A: who took my charger",
    "2026-03-04 18:13 Person B: I did not take it",
    "2026-03-04 18:14 Person B: see [link]",
  ].join("\n");
  for (const wrong of [
    { alias: "Person A", quote: "I ate the charger", why },
    { alias: "Person B", quote: "who took my charger", why },
    { alias: "Person B", quote: "I did", why },
    { alias: "Person B", quote: "see [link]", why },
  ]) {
    assert.equal(messageFrom([wrong], transcript), null, wrong.quote);
  }
  // The first candidate that holds up, without the model's own quotation marks.
  assert.deepEqual(
    messageFrom(
      [
        { alias: "Person A", quote: "I ate the charger", why },
        { alias: "Person B", quote: "“I did not take it”", why },
      ],
      transcript,
    ),
    { alias: "Person B", quote: "I did not take it", why },
  );
});

test("a card without its content is left empty, not half shown", () => {
  const slides = tidySlides(
    draft({
      typical: [{ alias: "Person A", text: "hello?" }],
      emojis: [{ alias: "Person A", emoji: "none", reason: "?" }],
      powers: [{ alias: "Person C", emoji: "⚡", power: "x", weakness: "y" }],
      movie: { title: " ", genre: "", tagline: "", starring: [] },
    }),
    chat,
  );
  assert.deepEqual(slides.typical, []);
  assert.deepEqual(slides.emojis, []);
  assert.deepEqual(slides.powers, []);
  assert.equal(slides.movie, null);
  // The model's plan is not for anyone.
  assert.equal("plan" in slides, false);
});

test("nothing to show is a failed run", () => {
  assert.equal(tidySlides(draft({ awards: [] }), chat), null);
  assert.equal(tidySlides(draft({ chapters: [] }), chat), null);
});
