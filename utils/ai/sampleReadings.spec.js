import fs from "node:fs";
import { parseString } from "whatsapp-chat-parser";
import { markSystemMessages } from "../systemMessages";
import { buildDigest } from "./digest";
import {
  momentMessages,
  readingCites,
  readingQuotes,
  sentIds,
} from "./ask/citations";
import { namedFacts, readingFacts } from "./readingFacts";
import { AI_QUESTIONS } from "./questions";
import { SAMPLE_LANGUAGES } from "./languages";
import { LANGUAGES as ON_DEVICE_LANGUAGES } from "./onDevice/language";

/**
 * The sample chat's AI readings ship with the site (static/sample/ai/) and
 * are shown instead of asking the cloud (utils/ai/sample.ts). Readings made
 * from another version of the chat are ignored, and the sample falls back to
 * the cloud: every sample run a paid one, and the visitor's free preview
 * spent on it. So they must be made again whenever the chat changes
 * (scripts/sample-chat/readings.mjs).
 *
 * Private mode's are made by its two models (static/sample/ai-local/,
 * scripts/sample-chat/local-readings.mjs), in the languages the on-device
 * reading has; other languages read in English on the device. Out of date,
 * the sample's private mode downloads the model again for a real run.
 */
const LANGUAGES = SAMPLE_LANGUAGES;

let digest;
let people;
let sources;
let sent;
let facts;
beforeAll(async () => {
  const text = fs.readFileSync("static/sample/chat.txt", "utf8");
  const messages = markSystemMessages(await parseString(text)).map((m) => ({
    ...m,
    author: typeof m.author === "string" ? m.author.trim() : m.author,
  }));
  const built = buildDigest(messages, 400_000, { ids: true });
  digest = built.digest;
  people = Object.values(built.names);
  sources = built.sources;
  sent = sentIds(digest.transcript);
  facts = namedFacts(
    readingFacts(
      built.messages,
      digest.participants.map((p) => p.alias),
    ),
    built.names,
  );
});

/** Every reading the page can ask for (utils/ai/sample.ts, sampleReadingKey). */
const readingKeys = () => [
  "none",
  ...AI_QUESTIONS.flatMap((q) =>
    q.needsMe ? people.map((person) => `${q.id}:${person}`) : [q.id],
  ),
];

describe("the sample chat's readings", () => {
  test("the sample is the made-up couple, start to finish", () => {
    expect(people).toEqual(["Emma", "Leo"]);
  });

  test.each(LANGUAGES)(
    "%s: made from this chat, for every question",
    (lang) => {
      const file = JSON.parse(
        fs.readFileSync(`static/sample/ai/${lang}.json`, "utf8"),
      );
      expect(file.chat).toEqual({
        messages: digest.totalMessages,
        from: digest.firstDate,
        to: digest.lastDate,
      });

      expect(Object.keys(file.readings).sort()).toEqual(readingKeys().sort());
      for (const reading of Object.values(file.readings)) {
        expect(reading.summary).toBeTruthy();
        // The placeholders the AI saw are back to the real names.
        expect(JSON.stringify(reading)).not.toMatch(/Person [A-Z]\b/);
      }

      expect(file.coach).toHaveLength(5);
      for (const turn of file.coach) {
        expect(turn.prompt).toBeTruthy();
        expect(turn.reply).toBeTruthy();
        expect(turn.reply).not.toMatch(/Person [A-Z]\b/);
      }
    },
  );

  test.each(LANGUAGES)("%s: every reading shows its proof", (lang) => {
    const { readings, coach } = JSON.parse(
      fs.readFileSync(`static/sample/ai/${lang}.json`, "utf8"),
    );
    for (const [key, reading] of Object.entries(readings)) {
      // As many topics as a real reading has (insights.ts).
      expect(reading.topics).toHaveLength(2);
      // Reasons go with an answer, each with a real message under it.
      expect(reading.answerWhy.length).toBeGreaterThanOrEqual(
        key === "none" ? 0 : 3,
      );
      expect(reading.highlightCites).toHaveLength(reading.highlights.length);
      const lists = [
        ...reading.answerWhy.map((why) => why.cites),
        ...reading.dynamics.map((dynamic) => dynamic.cites),
        ...reading.topics.map((topic) => topic.cites),
        ...reading.highlightCites,
      ];
      for (const cites of lists) expect(cites.length).toBeGreaterThan(0);
      // Each message once, and each one in the chat.
      const cited = readingCites(reading);
      expect(cited).toHaveLength(lists.flat().length);
      expect(Object.keys(readingQuotes(reading, sent, sources))).toHaveLength(
        cited.length,
      );
      const badges = reading.dynamics
        .map((dynamic) => dynamic.badge)
        .filter((badge) => badge !== "none");
      expect(badges).toEqual(["reply", "weekly"]);
      const { try: attempt, ask, watch, watchBadge } = reading.nextSteps;
      expect(attempt && watch).toBeTruthy();
      expect(watchBadge).toBe("reply");
      // The coach has the answer to what it says to ask.
      expect(coach.map((turn) => turn.prompt)).toContain(ask);
    }
  });

  test("a message quoted under a point isn't quoted in the text above too", () => {
    const { readings } = JSON.parse(
      fs.readFileSync("static/sample/ai/en.json", "utf8"),
    );
    const letters = (text) => text.toLowerCase().replace(/[^a-z]/g, "");
    for (const reading of Object.values(readings)) {
      const shown = readingQuotes(reading, sent, sources);
      const pairs = [
        [reading.answer, reading.answerWhy.flatMap((why) => why.cites)],
        ...[...reading.dynamics, ...reading.topics].map((card) => [
          card.description,
          card.cites,
        ]),
        ...reading.highlights.map((text, i) => [
          text,
          reading.highlightCites[i],
        ]),
      ];
      for (const [text, cites] of pairs) {
        const quoted = [...text.matchAll(/“([^”]+)”/g)].map((m) =>
          letters(m[1]),
        );
        for (const id of cites) {
          const message = letters(shown[id].text);
          expect(
            quoted.filter((q) => q.length > 4 && message.includes(q)),
          ).toEqual([]);
        }
      }
    }
  });

  test("the quotes are the messages they were picked for", () => {
    const { readings } = JSON.parse(
      fs.readFileSync("static/sample/ai/en.json", "utf8"),
    );
    const texts = (key) =>
      Object.values(readingQuotes(readings[key], sent, sources)).map(
        (quote) => quote.text,
      );
    expect(texts("better")).toEqual(
      expect.arrayContaining([
        "you could have texted",
        "me too. I'll text when I'm running late. like an adult",
        "we're literally sitting next to each other",
      ]),
    );
    expect(texts("into:Leo")).toContain("🥞 yes");
  });
});

describe("the landing pages' examples", () => {
  // Out of date: node scripts/sample-chat/example-proof.mjs
  const said = ({ author, text }) => `${author}: ${text}`;

  test.each(LANGUAGES)("%s: every message shown is in proof.json", (lang) => {
    const proof = JSON.parse(
      fs.readFileSync("static/sample/ai/proof.json", "utf8"),
    );
    const { readings } = JSON.parse(
      fs.readFileSync(`static/sample/ai/${lang}.json`, "utf8"),
    );
    for (const reading of Object.values(readings)) {
      const quotes = readingQuotes(reading, sent, sources);
      for (const [id, quote] of Object.entries(quotes)) {
        expect(said(proof.quotes[id])).toBe(said(quote));
      }
      const moments = momentMessages(reading, sent, sources);
      for (const [id, moment] of Object.entries(moments)) {
        expect(proof.moments[id].at).toBe(moment.at);
        expect(proof.moments[id].messages.map(said)).toEqual(
          moment.messages.map(said),
        );
      }
    }
  });

  test("the charts draw this chat's numbers", () => {
    const proof = JSON.parse(
      fs.readFileSync("static/sample/ai/proof.json", "utf8"),
    );
    expect(proof.coverage.total).toBe(digest.totalMessages);
    expect(proof.facts.people).toEqual(facts.people);
    expect(proof.facts.starts).toEqual(facts.starts);
    expect(proof.facts.charts.mood).toEqual(facts.charts.mood);
    expect(proof.facts.charts.balance).toEqual(facts.charts.balance);
  });
});

describe("private mode's readings of the sample", () => {
  const files = ["desktop", "mobile"].flatMap((kind) =>
    ON_DEVICE_LANGUAGES.map((lang) => [kind, lang]),
  );

  test.each(files)(
    "%s %s: made from this chat, for every question",
    (kind, lang) => {
      const file = JSON.parse(
        fs.readFileSync(`static/sample/ai-local/${kind}/${lang}.json`, "utf8"),
      );
      expect(file.chat).toEqual({
        messages: digest.totalMessages,
        from: digest.firstDate,
        to: digest.lastDate,
      });
      // Each kind of device's own model wrote them
      expect(file.model).toMatch(
        kind === "mobile" ? /^Llama-3\.2-1B/ : /^Qwen3\.5-2B/,
      );
      expect(Object.keys(file.readings).sort()).toEqual(readingKeys().sort());
      for (const [key, reading] of Object.entries(file.readings)) {
        expect(reading.summary).toBeTruthy();
        expect(JSON.stringify(reading)).not.toMatch(/Person [A-Z]\b/);
        expect(file.coverage[key].read).toBeGreaterThan(0);
        expect(file.coverage[key].parts).toBeGreaterThan(0);
      }
      // The cloud's turns, in its order; a draft the small model couldn't
      // rewrite is left out (local-readings.mjs), a question never is.
      const cloud = JSON.parse(
        fs.readFileSync(`static/sample/ai/${lang}.json`, "utf8"),
      ).coach;
      const ids = file.coach.map((turn) => turn.id);
      expect(ids).toEqual(
        cloud.map((turn) => turn.id).filter((id) => ids.includes(id)),
      );
      expect(file.coach.filter((turn) => turn.kind === "ask")).toHaveLength(
        cloud.filter((turn) => turn.kind === "ask").length,
      );
      for (const turn of file.coach) {
        expect(turn.reply).toBeTruthy();
        expect(turn.reply).not.toMatch(/Person [A-Z]\b/);
      }
    },
  );
});
