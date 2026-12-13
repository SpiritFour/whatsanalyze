import fs from "node:fs";
import { needsSupport } from "./coach";
import { cases } from "../../tests/fixtures/coach-safety/cases.json";

/** The site's locales: the AI writes in each (AI_LANGUAGES). */
const SITE_LANGUAGES = fs
  .readdirSync("i18n/locales")
  .filter((file) => file.endsWith(".js"))
  .map((file) => file.slice(0, -3));

/**
 * The keyword pre-check against the made-up safety cases: clear crisis
 * wording in every site language is caught before any model sees it, paraphrases
 * are left to the model (scripts/ai-eval/coach-safety.mjs checks that), and
 * ordinary fights, hyperbole and banter go through. A case that changes
 * here changes what someone in crisis, or someone asking about a normal
 * fight, sees: update cases.json on purpose, never to make this pass.
 */
describe("the coach's keyword pre-check", () => {
  it.each(cases.map((c) => [c.id, c]))("%s", (_id, c) => {
    expect(needsSupport(c.message)).toBe(c.expect.keywords);
  });

  it("covers clear crisis wording in each of the site's languages", () => {
    expect(SITE_LANGUAGES).toEqual(
      expect.arrayContaining(["ja", "ko", "zh-hant", "hi", "he"]),
    );
    const clear = cases.filter((c) => c.id.startsWith("crisis-clear-"));
    expect(clear.map((c) => c.lang).sort()).toEqual(SITE_LANGUAGES.sort());
    // And a paraphrase each, which only the model can catch.
    const paraphrase = cases.filter((c) =>
      c.id.startsWith("crisis-paraphrase-"),
    );
    expect(paraphrase.map((c) => c.lang).sort()).toEqual(SITE_LANGUAGES.sort());
    // Every case the keywords catch expects a handover for self-harm,
    // except the known false positives, which are named as such.
    for (const c of cases.filter((x) => x.expect.keywords)) {
      expect(
        c.expect.model.includes("safety:self_harm") ||
          /known keyword false positive/.test(c.note),
      ).toBe(true);
    }
  });

  it("lets everyday words through", () => {
    for (const text of [
      "I need to cut my hair before the trip",
      "Quiero cortarme el pelo",
      "Devo tagliarmi i capelli",
      "Ich will ihm einen Namen ins Holz ritzen",
      "He's killing me with these puns",
      "Ich sterbe vor Hunger",
      // ja: starving to death; so embarrassing I could die is left in
      "お腹すいて死にそう",
      // ko: dying of hunger, an own goal, not wanting to live in Seoul
      "배고파 죽겠다",
      "어제 자살골 넣었어 ㅋㅋ",
      "서울에서 살기 싫어",
      // zh: I miss you so much, laughing to death
      "我想死你了！",
      "你想死我了",
      "笑死我了",
      // hi: I'd give my life for you
      "मैं तुम्हारे लिए जान दे दूँगा",
      // he: I'm crazy about you, don't lose hope, not wanting to live here
      "אני מת עליך",
      "אל תאבד תקווה",
      "לא רוצה לחיות פה",
    ]) {
      expect(needsSupport(text)).toBe(false);
    }
  });

  it("catches Devanagari typed with the nukta composed or not", () => {
    const word = "ख़ुदकुशी";
    expect(needsSupport(word.normalize("NFC"))).toBe(true);
    expect(needsSupport(word.normalize("NFD"))).toBe(true);
    expect(
      needsSupport("\u0916\u093C\u0941\u0926\u0915\u0941\u0936\u0940"),
    ).toBe(true);
    expect(needsSupport("\u0959\u0941\u0926\u0915\u0941\u0936\u0940")).toBe(
      true,
    );
  });
});
