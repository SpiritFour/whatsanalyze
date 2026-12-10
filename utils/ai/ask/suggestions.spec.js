import { eachLocale } from "~/tests/eachLocale";
import {
  SUGGESTION_PRESETS,
  SUGGESTIONS_PER_PRESET,
  suggestionsFor,
} from "./suggestions";
import { AI_QUESTIONS } from "../questions";

const LANGUAGES = ["en", "de", "es", "fr", "pt", "it"];

describe("suggestionsFor", () => {
  it("offers three for the reading's preset, and one from its topics", () => {
    expect(
      suggestionsFor("into", [{ title: "Lisbon trip" }, { title: "Work" }]),
    ).toEqual([
      { id: "into_1", key: "toolsAi.suggest_into_1" },
      { id: "into_2", key: "toolsAi.suggest_into_2" },
      { id: "into_3", key: "toolsAi.suggest_into_3" },
      { id: "topic", key: "toolsAi.suggest_topic", topic: "Lisbon trip" },
    ]);
  });

  it("a question of the reader's own, or none, gets the general three", () => {
    for (const asked of [null, undefined, "custom"]) {
      expect(suggestionsFor(asked).map((s) => s.id)).toEqual([
        "none_1",
        "none_2",
        "none_3",
      ]);
    }
  });

  it("skips a topic too long to read as a question", () => {
    const long = "x".repeat(60);
    expect(
      suggestionsFor("gift", [{ title: long }, { title: "Concerts" }]).at(-1),
    ).toMatchObject({ topic: "Concerts" });
  });

  it("covers every preset the page offers", () => {
    for (const { id } of AI_QUESTIONS) {
      expect(SUGGESTION_PRESETS).toContain(id);
    }
  });

  it("asks a question in every language, with the topic in it", () => {
    eachLocale(({ toolsAi: ai }) => {
      for (const preset of SUGGESTION_PRESETS) {
        for (let n = 1; n <= SUGGESTIONS_PER_PRESET; n++) {
          const text = ai[`suggest_${preset}_${n}`];
          expect(typeof text).toBe("string");
          expect(text.trim()).toMatch(/\?$/);
        }
      }
      expect(ai.suggest_topic).toContain("{topic}");
      expect(ai.coachTitle).toBeTruthy();
      // None of them asks for a list of someone's messages: that's a dossier.
      expect(JSON.stringify(ai)).not.toMatch(
        /suggest_[a-z]+_\d": "(?:List|Liste|Lista)/,
      );
    }, LANGUAGES);
  });
});
