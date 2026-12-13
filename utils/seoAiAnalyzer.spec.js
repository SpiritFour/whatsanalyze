import { eachLocale } from "~/tests/eachLocale";

// The AI analyzer's search snippet has to name the thing people type, in
// their language:
// "ai whatsapp chat analyzer", "chat analysis ai", "whatsapp chat analyse",
// "analizador de chats de whatsapp", "analyse conversation whatsapp",
// "analisi chat whatsapp".
const AI = {
  en: "AI",
  de: "KI",
  es: "IA",
  pt: "IA",
  fr: "IA",
  it: "IA",
  ja: "AI",
  ko: "AI",
  "zh-hant": "AI",
  hi: "AI",
  he: "AI",
};
const ANALYSIS = {
  en: /Chat Analy/,
  de: /Chat Analyse/,
  es: /Analizador de chats/,
  pt: /Análise de conversas/,
  fr: /Analyse de conversation/,
  it: /Analisi chat/,
  ja: /チャット分析/,
  ko: /채팅 분석/,
  "zh-hant": /聊天分析/,
  hi: /चैट विश्लेषण/,
  he: /ניתוח צ'אט/,
};

// Japanese, Korean and Chinese say in 30 characters what takes 80 in English.
const DENSE = new Set(["ja", "ko", "zh-hant"]);

describe("the AI analyzer's search snippet", () => {
  it("names the search in every language", () => {
    eachLocale(({ toolsAi: { seoTitle, seoDescription } }, locale) => {
      expect(seoTitle).toContain("WhatsApp");
      expect(seoTitle).toContain(AI[locale]);
      expect(seoTitle).toMatch(ANALYSIS[locale]);
      expect(seoDescription).toContain("WhatsApp");
      // Google cuts titles at about 600px and descriptions at about 160
      // characters; past that the end of the line is lost.
      expect(seoTitle.length).toBeLessThanOrEqual(62);
      expect(seoDescription.length).toBeLessThanOrEqual(170);
    });
  });

  it("answers every FAQ the page shows, in every language", () => {
    eachLocale(({ toolsAi: ai }, locale) => {
      for (let n = 1; n <= 8; n++) {
        expect(ai[`faq${n}Q`]).toEqual(expect.any(String));
        expect(ai[`faq${n}A`].length).toBeGreaterThan(
          DENSE.has(locale) ? 30 : 80,
        );
      }
      // People also search for "chatgpt whatsapp chat analysieren" and the
      // like; the page answers it.
      expect(ai.faq7Q).toContain("ChatGPT");
    });
  });

  it("is linked by name from the export guide and Wrapped, in every language", () => {
    eachLocale((m, locale) => {
      expect(m.exportGuidePage.cardAiTitle).toContain(AI[locale]);
      const { landingLead, landingLink } = m.wrappedAiTeaser;
      expect(landingLead).toEqual(expect.any(String));
      expect(landingLink).toContain("WhatsApp");
      expect(landingLink).toContain(AI[locale]);
    });
  });
});
