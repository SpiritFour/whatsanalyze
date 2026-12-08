import { messages } from "./translations";

// /what-brandon-thinks-alternative makes claims about another company's
// product. Each one is from What Brandon Thinks' own pages, read on the date
// in pages/what-brandon-thinks-alternative.vue. These checks keep the six
// languages saying the same thing and keep the old, wrong figures out.
// Prices always have cents; "4 reports" written as a digit is no price.
const NUMBERS = /\d+[.,]\d{2}\b/g;

describe("the What Brandon Thinks page", () => {
  it.each(Object.keys(messages))("has every line it shows in %s", (locale) => {
    const b = messages[locale].brandonAlt;
    const keys = [
      ...[1, 2, 3, 4, 5, 6].flatMap((i) => [
        `row${i}Label`,
        `row${i}Us`,
        `row${i}Them`,
      ]),
      ...[1, 2, 3, 4, 5, 6].map((i) => `safeThem${i}`),
      ...[1, 2, 3, 4].map((i) => `safeUs${i}`),
      ...[1, 2, 3].flatMap((i) => [
        `coachThem${i}`,
        `coachUs${i}`,
        `priceCard${i}Title`,
        `priceCard${i}Text`,
      ]),
      "safeTitle",
      "safeText",
      "priceTitle",
      "coachTitle",
    ];
    for (const key of keys)
      expect([key, b[key]]).toEqual([key, expect.any(String)]);
    expect(b.sourceLead).toContain("{date}");
    expect(b.priceCard1Text).toContain("{price}");
  });

  it.each(Object.keys(messages))(
    "answers the questions people search in %s",
    (locale) => {
      const { seoTitle, seoDescription, safeTitle } =
        messages[locale].brandonAlt;
      expect(seoTitle).toContain("What Brandon Thinks");
      expect(seoTitle.length).toBeLessThanOrEqual(62);
      expect(seoDescription.length).toBeLessThanOrEqual(170);
      // "is what brandon thinks safe" is the question people bring most
      // often after the name itself.
      expect(safeTitle).toMatch(/What Brandon Thinks/);
      // Chinese and Japanese end a question with a full-width mark.
      expect(safeTitle).toMatch(/[?？]$/);
    },
  );

  it.each(Object.keys(messages))(
    "quotes the same prices as the English page in %s",
    (locale) => {
      const b = messages[locale].brandonAlt;
      const prices = (text) =>
        (text.match(NUMBERS) ?? []).map((n) => n.replace(",", "."));
      const en = messages.en.brandonAlt;
      expect(prices(b.row1Them)).toEqual(prices(en.row1Them));
      expect(prices(b.priceCard1Text)).toEqual(prices(en.priceCard1Text));
      expect(prices(b.coachThem2)).toEqual(prices(en.coachThem2));
      expect(prices(en.priceCard1Text)).toEqual(["44.99", "26.99"]);
      // The October 2026 figures, which its pages no longer show.
      for (const text of Object.values(b)) {
        expect(text).not.toMatch(/(?:€\s?|\b)(?:9[.,]99|29[.,]99)\b/);
      }
    },
  );
});
