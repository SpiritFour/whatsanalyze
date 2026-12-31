import { messages } from "../translations";
import {
  ALL_QUESTIONS,
  SEASONAL_QUESTIONS,
  freeFirst,
  inSeason,
  isProQuestion,
  isSeasonalQuestion,
  seasonalQuestionIds,
} from "./questions";
import { canSendReading, writeToReader } from "./sendReading";
import { suggestionsFor } from "./ask/suggestions";

// The functions' limit on a reader's question (functions/src/ai/insights.ts,
// MAX_QUESTION_CHARS): a prompt over it is cut off before the model sees it.
const MAX_QUESTION_CHARS = 300;

const at = (month, day) => new Date(2026, month - 1, day, 12);
const newYear = SEASONAL_QUESTIONS.find((q) => q.id === "newyear");

describe("the New Year's question's season", () => {
  it("runs from 20 December to 15 January, across the new year", () => {
    expect(inSeason(newYear, at(12, 19))).toBe(false);
    expect(inSeason(newYear, at(12, 20))).toBe(true);
    expect(inSeason(newYear, at(12, 31))).toBe(true);
    expect(inSeason(newYear, at(1, 1))).toBe(true);
    expect(inSeason(newYear, at(1, 15))).toBe(true);
    expect(inSeason(newYear, at(1, 16))).toBe(false);
    expect(inSeason(newYear, at(7, 1))).toBe(false);
  });

  it("offers it only then, though a link may still name it", () => {
    expect(seasonalQuestionIds(at(12, 26))).toEqual(["newyear"]);
    expect(seasonalQuestionIds(at(3, 1))).toEqual([]);
    expect(isSeasonalQuestion("newyear")).toBe(true);
    expect(isSeasonalQuestion("gift")).toBe(false);
  });

  it("keeps a question without a season always in season", () => {
    expect(inSeason({ id: "into" }, at(3, 1))).toBe(true);
  });
});

describe("the New Year's question", () => {
  it("is about both people, so the reading can be sent", () => {
    expect(writeToReader("newyear", ["Jane Doe", "John Doe"])).toBe(false);
    expect(
      canSendReading({ asked: { preset: "newyear", toReader: false } }),
    ).toBe(true);
  });

  it("offers its own three follow-up questions", () => {
    expect(suggestionsFor("newyear").map((s) => s.key)).toEqual([
      "toolsAi.suggest_newyear_1",
      "toolsAi.suggest_newyear_2",
      "toolsAi.suggest_newyear_3",
    ]);
  });

  it.each(Object.keys(messages))(
    "%s: has its label, prompt and follow-ups, the prompt within the limit",
    (lang) => {
      const ai = messages[lang].toolsAi;
      for (const q of ALL_QUESTIONS.filter((x) => x.season)) {
        expect(ai[`ask_${q.id}`]).toBeTruthy();
        for (const n of [1, 2, 3])
          expect(ai[`suggest_${q.id}_${n}`]).toBeTruthy();
        if (q.prompt) {
          const prompt = ai[`prompt_${q.id}`];
          expect(prompt).toBeTruthy();
          expect(prompt.length).toBeLessThanOrEqual(MAX_QUESTION_CHARS);
        }
      }
    },
  );
});

describe("Pro questions", () => {
  it("the New Year's question is for subscribers only, the others aren't", () => {
    expect(isProQuestion("newyear")).toBe(true);
    for (const q of ALL_QUESTIONS.filter((q) => q.id !== "newyear")) {
      expect(isProQuestion(q.id)).toBe(false);
    }
    expect(isProQuestion("custom")).toBe(false);
    expect(isProQuestion(null)).toBe(false);
  });

  it("come after the free ones, which keep their order", () => {
    expect(["newyear", "into", "effort", "custom"].sort(freeFirst)).toEqual([
      "into",
      "effort",
      "custom",
      "newyear",
    ]);
  });

  it("every language has the Pro gate's texts and the resolutions' heading", () => {
    for (const [lang, m] of Object.entries(messages)) {
      for (const key of [
        "proOnlyTag",
        "proOnlyNote",
        "proOnlyButton",
        "resolutionsTogether",
        "error_pro_only",
      ]) {
        expect([lang, key, typeof m.toolsAi[key]]).toEqual([
          lang,
          key,
          "string",
        ]);
      }
    }
  });
});
