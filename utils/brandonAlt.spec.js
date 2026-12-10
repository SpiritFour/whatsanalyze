import { eachLocale } from "~/tests/eachLocale";
import { messages } from "./translations";

// /what-brandon-thinks-alternative makes claims about another company's
// product. Each one is from What Brandon Thinks' own pages, read on the date
// in pages/what-brandon-thinks-alternative.vue. These checks keep every
// language saying the same thing and keep the old, wrong figures out.
// Prices always have cents; "4 reports" written as a digit is no price.
// That every language has every line is utils/translations.spec.js.
const NUMBERS = /\d+[.,]\d{2}\b/g;

describe("the What Brandon Thinks page", () => {
  it("answers the questions people search, in every language", () => {
    eachLocale(({ brandonAlt }) => {
      const { seoTitle, seoDescription, safeTitle } = brandonAlt;
      expect(seoTitle).toContain("What Brandon Thinks");
      expect(seoTitle.length).toBeLessThanOrEqual(62);
      expect(seoDescription.length).toBeLessThanOrEqual(170);
      // "is what brandon thinks safe" is the question people bring most
      // often after the name itself.
      expect(safeTitle).toMatch(/What Brandon Thinks/);
      // Chinese and Japanese end a question with a full-width mark.
      expect(safeTitle).toMatch(/[?？]$/);
    });
  });

  it("quotes the same prices as the English page, in every language", () => {
    const prices = (text) =>
      (text.match(NUMBERS) ?? []).map((n) => n.replace(",", "."));
    const en = messages.en.brandonAlt;
    expect(prices(en.priceCard1Text)).toEqual(["44.99", "26.99"]);
    eachLocale(({ brandonAlt: b }) => {
      expect(prices(b.row1Them)).toEqual(prices(en.row1Them));
      expect(prices(b.priceCard1Text)).toEqual(prices(en.priceCard1Text));
      expect(prices(b.coachThem2)).toEqual(prices(en.coachThem2));
      // The October 2026 figures, which its pages no longer show.
      for (const text of Object.values(b)) {
        expect(text).not.toMatch(/(?:€\s?|\b)(?:9[.,]99|29[.,]99)\b/);
      }
    });
  });
});
