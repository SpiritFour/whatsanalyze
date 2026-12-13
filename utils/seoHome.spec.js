import { eachLocale } from "~/tests/eachLocale";

// `/` brings about three quarters of search clicks, nearly all of them for
// WhatsApp, so its snippet speaks to WhatsApp. The other messengers have
// their own pages and descriptions (docs/decisions.md, 2026-12-07).
describe("the home page's search snippet", () => {
  it("stays WhatsApp-first in every language", () => {
    eachLocale(({ seo: { homeTitle, homeDescription } }) => {
      expect(homeTitle).toContain("WhatsApp");
      expect(homeDescription).toContain("WhatsApp");
      expect(homeDescription).not.toMatch(/Signal|Telegram|Instagram/);
    });
  });
});
