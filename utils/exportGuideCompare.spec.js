import { eachLocale } from "~/tests/eachLocale";
import { messages } from "./translations";

// The export guide compares WhatsAnalyze with four other tools, each claim
// taken from that tool's own pages (config/competitors.js lists them). These
// checks keep every language saying the same thing: the same figures as the
// English, and no rating of the others. That every language shows the whole
// table is utils/translations.spec.js.
const ROWS = ["reads", "local", "gets", "price"];
const TOOLS = ["us", "exporter", "chatgpt", "brandon", "chatstats"];
const numbers = (text) => text.match(/\d+/g) ?? [];

describe("the comparison on the WhatsApp export guide", () => {
  it("quotes the same figures as the English, in every language", () => {
    const en = messages.en.exportGuidePage.compare;
    eachLocale(({ exportGuidePage: { compare: g } }) => {
      // Our prices come from utils/pricing, never typed into a translation
      // ("1회", once, is not a price).
      expect(g.price.us).not.toMatch(/\d[.,]\d{2}|[$€£]\s*\d/);
      for (const row of ROWS)
        for (const key of TOOLS)
          for (const n of numbers(en[row][key]))
            expect([row, key, numbers(g[row][key])]).toEqual([
              row,
              key,
              expect.arrayContaining([n]),
            ]);
    });
  });

  it("states facts rather than rating the other tools", () => {
    const text = JSON.stringify(messages.en.exportGuidePage.compare);
    expect(text).not.toMatch(
      /best|superior|top-notch|most affordable|expensive|risk|rating/i,
    );
  });
});
