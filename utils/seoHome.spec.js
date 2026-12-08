import { messages } from "./translations";

// `/` brings about three quarters of search clicks, nearly all of them for
// WhatsApp, so its snippet speaks to WhatsApp. The other messengers have
// their own pages and descriptions (docs/decisions.md, 2026-12-07).
describe("the home page's search snippet", () => {
  it.each(Object.keys(messages))("stays WhatsApp-first in %s", (locale) => {
    const { homeTitle, homeDescription } = messages[locale].seo;
    expect(homeTitle).toContain("WhatsApp");
    expect(homeDescription).toContain("WhatsApp");
    expect(homeDescription).not.toMatch(/Signal|Telegram|Instagram/);
  });
});
