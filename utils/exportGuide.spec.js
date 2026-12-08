import fs from "node:fs";
import path from "node:path";
import { messages } from "./translations";

// The export guide had 12–17k impressions a month at 0.3–0.5% CTR. Besides
// the steps, people ask what "Export chat" is (about 5.5k impressions in 16
// months, in English, Arabic and Hindi-English phrasings), why it is missing
// on WhatsApp Web (about 4.3k), and whether the other person finds out.
const GUIDES = {
  en: "",
  de: "de/",
  es: "es/",
  fr: "fr/",
  pt: "pt/",
  it: "it/",
};
const ANSWERS = [
  "{#what-is-export-chat}",
  "{#does-the-other-person-know}",
  "{#export-chat-not-available}",
];

const guide = (locale) =>
  fs.readFileSync(
    path.join(
      __dirname,
      "..",
      "content",
      `${GUIDES[locale]}how-to-export-your-whatsapp-chat.md`,
    ),
    "utf8",
  );

describe("the WhatsApp export guide", () => {
  it.each(Object.keys(GUIDES))(
    "answers the three questions in %s",
    (locale) => {
      const text = guide(locale);
      for (const anchor of ANSWERS) expect(text).toContain(anchor);
      // The Restricted chat answer is WhatsApp's own; link it.
      expect(text).toContain("](https://faq.whatsapp.com/715385484388016)");
      // Answers first, then the steps.
      expect(text.indexOf("{#does-the-other-person-know}")).toBeLessThan(
        text.indexOf("{#iphone}"),
      );
    },
  );

  it.each(Object.keys(messages))("has a snippet that fits in %s", (locale) => {
    const { exportGuideTitle, exportGuideDescription } = messages[locale].seo;
    expect(exportGuideTitle).toContain("WhatsApp");
    expect(exportGuideTitle).toMatch(/Web/);
    expect(exportGuideTitle).toMatch(/PDF/);
    expect(exportGuideTitle.length).toBeLessThanOrEqual(62);
    expect(exportGuideDescription).toContain("WhatsApp Web");
    expect(exportGuideDescription.length).toBeLessThanOrEqual(165);
  });
});
