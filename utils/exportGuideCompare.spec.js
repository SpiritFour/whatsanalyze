import { messages } from "./translations";

// The export guide compares WhatsAnalyze with four other tools, each claim
// taken from that tool's own pages (config/competitors.js lists them). These
// checks keep every language showing the whole table and saying the same
// thing: the same figures as the English, and no rating of the others.
const ROWS = ["reads", "local", "gets", "price"];
const TOOLS = ["us", "exporter", "chatgpt", "brandon", "chatstats"];
const numbers = (text) => text.match(/\d+/g) ?? [];

describe("the comparison on the WhatsApp export guide", () => {
  it.each(Object.keys(messages))("has every line it shows in %s", (locale) => {
    const g = messages[locale].exportGuidePage;
    for (const key of [
      "compareEyebrow",
      "compareTitle",
      "compareText",
      "compareBrandonLink",
    ])
      expect([key, g[key]]).toEqual([key, expect.any(String)]);
    expect(g.compareSourceLead).toContain("{date}");
    for (const row of ROWS)
      for (const key of ["label", ...TOOLS])
        expect([row, key, g.compare[row][key]]).toEqual([
          row,
          key,
          expect.any(String),
        ]);
    // Our prices come from utils/pricing, never typed into a translation
    // ("1회", once, is not a price).
    expect(g.compare.price.us).toContain("{pdfPrice}");
    expect(g.compare.price.us).toContain("{proPrice}");
    expect(g.compare.price.us).not.toMatch(/\d[.,]\d{2}|[$€£]\s*\d/);
  });

  it.each(Object.keys(messages))(
    "quotes the same figures as the English in %s",
    (locale) => {
      const g = messages[locale].exportGuidePage.compare;
      const en = messages.en.exportGuidePage.compare;
      for (const row of ROWS)
        for (const key of TOOLS)
          for (const n of numbers(en[row][key]))
            expect([row, key, numbers(g[row][key])]).toEqual([
              row,
              key,
              expect.arrayContaining([n]),
            ]);
    },
  );

  it("states facts rather than rating the other tools", () => {
    const text = JSON.stringify(messages.en.exportGuidePage.compare);
    expect(text).not.toMatch(
      /best|superior|top-notch|most affordable|expensive|risk|rating/i,
    );
  });
});
