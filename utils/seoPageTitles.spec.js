import { eachLocale } from "~/tests/eachLocale";
import { messages } from "./translations";

// Only / should rank for "whatsapp chat analyzer" (#710). /about and
// /subscribe used to inherit the site-wide default title, the same as /.
const DEFAULT_TITLE = "WhatsAnalyze - The WhatsApp Chat Analyzer";

describe("pages next to the home page", () => {
  it("have their own title and description in every language", () => {
    eachLocale((m) => {
      const titles = [m.seo.homeTitle, m.about, m.subscribePage.title];
      expect(new Set(titles).size).toBe(titles.length);
      for (const title of [m.about, m.subscribePage.title]) {
        expect(title).toEqual(expect.any(String));
        expect(title).not.toBe(DEFAULT_TITLE);
      }
      expect(m.seo.aboutDescription.length).toBeGreaterThan(40);
      expect(m.subscribePage.subtitle).toEqual(expect.any(String));
    });
  });

  it("the AI analyzer's title does not start with the home page's", () => {
    eachLocale(({ seo, toolsAi }) => {
      const homeLead = seo.homeTitle.split(" – ")[0];
      expect(toolsAi.seoTitle.startsWith(homeLead)).toBe(false);
    });
  });

  // A search for "whatsapp chat as evidence" is a search for these features,
  // and one for "whatsapp statistics" for the numbers the counter shows.
  it("the court page's snippet names what the PDF has", () => {
    eachLocale(({ courtEvidence: c }) => {
      expect(c.seoDescription).toContain("SHA-256");
      expect(c.seoTitle.length).toBeLessThanOrEqual(62);
      expect(c.seoDescription.length).toBeLessThanOrEqual(170);
    });
  });

  it("the message counter's snippet promises statistics", () => {
    expect(messages.en.toolsMessageCounter.seoTitle).toMatch(
      /Message Counter & Chat Statistics/,
    );
    eachLocale(({ toolsMessageCounter: m }) => {
      expect(m.seoTitle).toContain("WhatsApp");
      expect(m.seoDescription.length).toBeLessThanOrEqual(170);
    });
  });
});
