// Run with `npm test` in functions/ (Node 22 strips the TypeScript types).
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  buildSlidesPrompt,
  slidesChatSchema,
  slidesDraftSchema,
  tidySlides,
} from "../src/ai/wrappedSlidesPrompt.ts";
import { wrappedPurchaseProblem } from "../src/stripe/wrappedPurchase.ts";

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

test("nothing to show is a failed run", () => {
  assert.equal(tidySlides(draft({ awards: [] }), chat), null);
  assert.equal(tidySlides(draft({ chapters: [] }), chat), null);
});

const session = (extra = {}) => ({
  mode: "payment",
  status: "complete",
  payment_status: "paid",
  line_items: { data: [{ price: { id: "price_wrapped" } }] },
  payment_intent: { latest_charge: { refunded: false, disputed: false } },
  ...extra,
});

test("only a paid session for the slides' own price unlocks them", () => {
  const problem = (s, price = "price_wrapped") =>
    wrappedPurchaseProblem(s, price);
  assert.equal(problem(session()), null);
  assert.equal(problem(session({ payment_status: "unpaid" })), "not_paid");
  assert.equal(problem(session({ status: "open" })), "not_paid");
  assert.equal(problem(session({ mode: "subscription" })), "other_product");
  assert.equal(
    problem(session({ line_items: { data: [{ price: { id: "pdf" } }] } })),
    "other_product",
  );
  assert.equal(
    problem(session({ payment_intent: { latest_charge: { refunded: true } } })),
    "refunded",
  );
  // Not sold yet: an empty price must not match a line without one.
  assert.equal(
    problem(session({ line_items: { data: [{ price: { id: "" } }] } }), ""),
    "other_product",
  );
});
