// Run with `npm test` in functions/ (Node 22 strips the TypeScript types).
import { test } from "node:test";
import assert from "node:assert/strict";
import { capToPreview, clientIp, toPreview } from "../src/ai/preview.ts";

const item = (title, cites = ["m1"]) => ({
  title,
  description: `${title} detail`,
  cites,
});
const full = {
  answer: "Yes, they are.",
  answerWhy: [
    { point: "A starts most chats", cites: ["m1", "m2"] },
    { point: "B replies fast", cites: ["m2", "m3"] },
  ],
  summary: "Two friends planning trips.",
  vibe: "Travel buddies",
  topics: [item("Trips"), item("Food", [])],
  people: [
    { name: "Person A", role: "Planner", style: "Long messages." },
    { name: "Person B", role: "Joker", style: "Memes." },
  ],
  dynamics: [item("A starts"), item("Warm"), item("Teasing", ["m4", "m5"])],
  highlights: ["The lost passport", "The birthday cake"],
  highlightCites: [["m6"], ["m7", "m8"]],
  nextSteps: {
    try: "Ask B first",
    ask: "How do I say it?",
    watch: "Who starts",
    watchBadge: "starts",
  },
};

test("toPreview keeps the verdict and a taste of each section, and counts the rest", () => {
  const { insights, locked } = toPreview(full);
  assert.equal(insights.answer, full.answer);
  assert.equal(insights.summary, full.summary);
  assert.equal(insights.vibe, full.vibe);
  assert.deepEqual(
    insights.dynamics.map((d) => d.title),
    ["A starts", "Warm"],
  );
  assert.deepEqual(insights.people, full.people.slice(0, 1));
  assert.deepEqual(
    insights.topics.map((d) => d.title),
    ["Trips"],
  );
  assert.deepEqual(insights.highlights, full.highlights.slice(0, 1));
  assert.equal(locked.people, 1);
  assert.equal(locked.dynamics, 1);
  assert.equal(locked.topics, 1);
  assert.equal(locked.highlights, 1);
});

test("toPreview cuts the proof and the next steps: reasons, quotes and steps are paid", () => {
  const { insights } = toPreview(full);
  assert.deepEqual(insights.answerWhy, []);
  // One sample of proof: the first dynamic's first quote (it has no badge).
  assert.deepEqual(insights.dynamics[0].cites, ["m1"]);
  for (const entry of [...insights.dynamics.slice(1), ...insights.topics]) {
    assert.deepEqual(entry.cites, []);
  }
  assert.ok(insights.dynamics.every((d) => d.badge === "none"));
  assert.deepEqual(insights.highlightCites, [[]]);
  assert.deepEqual(insights.nextSteps, {
    try: "",
    ask: "",
    watch: "",
    watchBadge: "none",
  });
  // Nothing of the cut cards' bodies reaches the browser.
  const sent = JSON.stringify(toPreview(full));
  for (const cut of [
    "Teasing detail",
    "B replies fast",
    "Ask B first",
    "Food detail",
  ]) {
    assert.ok(!sent.includes(cut), cut);
  }
});

test("toPreview names the locked cards: titles and how many messages they quote", () => {
  const { teasers } = toPreview(full).locked;
  assert.deepEqual(teasers.people, [{ name: "Person B", role: "Joker" }]);
  assert.deepEqual(teasers.dynamics, [{ title: "Teasing", quotes: 2 }]);
  assert.deepEqual(teasers.topics, [{ title: "Food", quotes: 0 }]);
  assert.deepEqual(teasers.highlights, [2]);
  assert.deepEqual(teasers.why, { points: 2, quotes: 3 });
  assert.equal(teasers.steps, true);
  // A reading without a question, or from before reasons: no "why".
  const plain = toPreview({ ...full, answer: "", answerWhy: [] }).locked;
  assert.equal(plain.teasers.why, null);
});

test("toPreview's sample is the kept badge that changed most, else a quote", () => {
  const badged = {
    ...full,
    dynamics: [
      { ...item("A starts", ["m1", "m2"]), badge: "starts" },
      { ...item("Quieter", ["m3"]), badge: "weekly" },
      { ...item("Slower"), badge: "reply" },
    ],
  };
  const sample = (notable) =>
    toPreview(badged, notable).insights.dynamics.map((d) => [d.badge, d.cites]);
  // The weekly pace moved most: its badge, and no quote anywhere.
  assert.deepEqual(sample(["reply", "weekly", "starts"]), [
    ["none", []],
    ["weekly", []],
  ]);
  assert.deepEqual(sample(["starts", "weekly"]), [
    ["starts", []],
    ["none", []],
  ]);
  // Nothing changed noticeably (or only a locked card's number): a quote.
  for (const notable of [[], ["reply"], undefined]) {
    assert.deepEqual(sample(notable), [
      ["none", ["m1"]],
      ["none", []],
    ]);
  }
});

test("toPreview never reports negative locked findings", () => {
  const { locked } = toPreview({
    ...full,
    people: [],
    dynamics: [item("Only one")],
    topics: [],
    highlights: [],
  });
  assert.equal(locked.people, 0);
  assert.equal(locked.dynamics, 0);
  assert.equal(locked.topics, 0);
  assert.equal(locked.highlights, 0);
});

test("clientIp takes the hop Google appended, not a spoofed one", () => {
  assert.equal(clientIp("6.6.6.6, 1.2.3.4", "9.9.9.9"), "1.2.3.4");
  assert.equal(clientIp(["5.6.7.8"], undefined), "5.6.7.8");
  assert.equal(clientIp(undefined, "9.9.9.9"), "9.9.9.9");
  assert.equal(clientIp("", undefined), "unknown");
});

test("capToPreview keeps a free coach reply at the preview's size, excerpts first", () => {
  const transcript = "x".repeat(150);
  // Fits: unchanged.
  assert.deepEqual(capToPreview("abc", "de", 100), {
    transcript: "abc",
    excerpts: "de",
  });
  // Too much: the excerpts up to half, then the newest of the sample.
  const capped = capToPreview(`old${transcript}new`, "e".repeat(80), 100);
  assert.equal(capped.excerpts.length, 50);
  assert.equal(capped.transcript.length, 50);
  assert.ok(capped.transcript.endsWith("new"));
  assert.equal(capToPreview("abc", undefined, 100).excerpts, undefined);
});
