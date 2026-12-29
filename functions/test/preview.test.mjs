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
  answerShort: "Yes.",
  later: "a field added later",
  timeline: {
    periods: [
      { title: "The first trips", from: "2026-01-01", to: "2026-02-01" },
    ],
    moments: [
      {
        title: "The lost passport",
        cite: "m9",
        date: "2026-02-03",
        tense: true,
      },
    ],
  },
  captions: { mood: "Laughs peak in May", balance: "A asks more" },
  answerWhy: [
    { point: "A starts most chats", cites: ["m1", "m2"] },
    { point: "B replies fast", cites: ["m2", "m3"] },
  ],
  summary: "Two friends planning trips.",
  vibe: "Travel buddies",
  topics: [item("Trips"), item("Food", [])],
  people: [
    {
      name: "Person A",
      role: "Planner",
      style: "Long messages.",
      attachment: "anxious",
      attachmentLine: "texts first",
      direct: 20,
      planner: 10,
    },
    {
      name: "Person B",
      role: "Joker",
      style: "Memes.",
      attachment: "none",
      attachmentLine: "",
      direct: 70,
      planner: 90,
    },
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

test("toPreview keeps the verdict and what the charts need, and counts the rest", () => {
  const { insights, locked } = toPreview(full);
  assert.equal(insights.answer, full.answer);
  assert.equal(insights.answerShort, full.answerShort);
  assert.equal(insights.summary, full.summary);
  assert.equal(insights.vibe, full.vibe);
  // A single moment: what happened and when, not which message.
  assert.deepEqual(insights.timeline.moments, [
    { title: "The lost passport", date: "2026-02-03", tense: true, cite: "" },
  ]);
  // The first dynamic and topic come whole.
  assert.deepEqual(insights.dynamics, full.dynamics.slice(0, 1));
  assert.deepEqual(insights.topics, full.topics.slice(0, 1));
  assert.deepEqual(insights.timeline.periods, [
    { title: "", from: "2026-01-01", to: "2026-02-01" },
  ]);
  assert.equal(locked.people, 2);
  assert.equal(locked.dynamics, 2);
  assert.equal(locked.topics, 1);
  assert.equal(locked.highlights, 2);
});

test("toPreview cuts every other word of the AI's on the server", () => {
  const sent = JSON.stringify(toPreview(full));
  for (const cut of [
    "Warm detail",
    "Teasing",
    "Food detail",
    "B replies fast",
    "Ask B first",
    "Long messages.",
    "texts first",
    "anxious",
    "The first trips",
    "Laughs peak in May",
    "A asks more",
    "The birthday cake",
    "m9",
    "a field added later",
  ]) {
    assert.ok(!sent.includes(cut), cut);
  }
});

test("toPreview names the locked cards: titles and how many messages they quote", () => {
  const { teasers } = toPreview(full).locked;
  // The scale positions are numbers a chart draws, not words.
  assert.deepEqual(teasers.people, [
    { name: "Person A", role: "Planner", direct: 20, planner: 10 },
    { name: "Person B", role: "Joker", direct: 70, planner: 90 },
  ]);
  // Not the last one's: it is locked without a word.
  assert.deepEqual(teasers.dynamics, [{ title: "Warm", quotes: 1 }]);
  assert.deepEqual(teasers.topics, [{ title: "Food", quotes: 0 }]);
  assert.deepEqual(teasers.highlights, [1, 2]);
  assert.deepEqual(teasers.why, { points: 2, quotes: 3 });
  assert.equal(teasers.steps, true);
  // A reading without a question, or from before reasons: no "why".
  const plain = toPreview({ ...full, answer: "", answerWhy: [] }).locked;
  assert.equal(plain.teasers.why, null);
});

test("toPreview opens a list up in steps: whole, title only, nothing", () => {
  // Per list length: w(hole), t(itle), h(idden).
  const steps = ["", "t", "wt", "wth", "wwth", "wwtth", "wwtthh"];
  steps.forEach((expected, n) => {
    const moments = Array.from({ length: n }, (_, i) => ({
      title: `Moment ${i}`,
      cite: `m${i}`,
      date: "2026-02-03",
      tense: false,
    }));
    const dynamics = moments.map((m) => item(m.title));
    const { insights, locked } = toPreview({
      ...full,
      dynamics,
      timeline: { periods: [], moments },
    });
    const got = insights.timeline.moments.map((m) =>
      m.cite ? "w" : m.title ? "t" : "h",
    );
    assert.equal(got.join(""), expected);
    // The cards go the same way, and none gets lost.
    const titled = locked.teasers.dynamics.length;
    assert.equal(
      "w".repeat(insights.dynamics.length) +
        "t".repeat(titled) +
        "h".repeat(locked.dynamics - titled),
      expected,
    );
  });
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
