import { needsSupport } from "./coach";
import { cases } from "../../tests/fixtures/coach-safety/cases.json";

/**
 * The keyword pre-check against the made-up safety cases: clear crisis
 * wording in six languages is caught before any model sees it, paraphrases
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
    const clear = cases.filter((c) => c.id.startsWith("crisis-clear-"));
    expect(clear.map((c) => c.lang).sort()).toEqual(
      ["de", "en", "es", "fr", "it", "pt"].sort(),
    );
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
    ]) {
      expect(needsSupport(text)).toBe(false);
    }
  });
});
