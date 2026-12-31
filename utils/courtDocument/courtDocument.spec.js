import { buildTranscript } from "~/utils/courtEvidence";
import { selectPeriod } from "~/utils/courtPeriod";
import {
  COURT_LANGUAGES,
  COURT_TEXTS,
  courtFileName,
  courtLanguage,
  courtLanguageFor,
} from "./index";

const placeholders = (text) => (text.match(/\{\w+\}/g) ?? []).sort();
const codes = Object.keys(COURT_TEXTS);

describe("the court document's languages", () => {
  it("all have every text, with the same values in it", () => {
    expect(COURT_LANGUAGES.map(({ code }) => code)).toEqual(codes);
    for (const code of codes) {
      const texts = COURT_TEXTS[code];
      expect([code, Object.keys(texts)]).toEqual([
        code,
        Object.keys(COURT_TEXTS.en),
      ]);
      for (const [key, text] of Object.entries(texts)) {
        expect([code, key, text.trim() !== ""]).toEqual([code, key, true]);
        expect([code, key, placeholders(text)]).toEqual([
          code,
          key,
          placeholders(COURT_TEXTS.en[key]),
        ]);
      }
    }
  });

  it("leave no English in the German", () => {
    const english =
      /\b(the|and|of|is|are|not|this|message|messages|page|file|line|sender|time|date|excerpt|chat's|export's|exhibit|annex|source|transcript|preview|copy|unknown|loaded|year|month|with|from|to)\b/i;
    for (const [key, text] of Object.entries(COURT_TEXTS.de)) {
      // the placeholders' names are ours, not the document's
      const words = text.replace(/\{\w+\}/g, "").match(english);
      expect([key, words?.[0]]).toEqual([key, undefined]);
    }
  });

  it("start with the page's language, else with English", () => {
    expect(courtLanguageFor("de")).toBe("de");
    expect(courtLanguageFor("fr")).toBe("en");
    expect(courtLanguageFor("constructor")).toBe("en");
  });
});

describe("dates and numbers", () => {
  const date = new Date(2025, 2, 4, 9, 5, 7);
  const [en, de] = ["en", "de"].map(courtLanguage);

  it("name the month wherever days could be mixed up", () => {
    expect(en.time(date, false)).toBe("2025-03-04 09:05");
    expect(de.time(date, false)).toBe("4. März 2025, 09:05");
    expect(de.time(date, true)).toBe("4. März 2025, 09:05:07");
    expect(en.day("2025-03-04")).toBe("4 March 2025");
    expect(de.day("2025-03-04")).toBe("4. März 2025");
    expect(en.month("2025-03")).toBe("2025-03");
    expect(de.month("2025-03")).toBe("März 2025");
    expect(de.time("not a date")).toBe("");
  });

  it("write numbers the language's way", () => {
    expect(en.number(21304)).toBe("21,304");
    expect(de.number(21304)).toBe("21.304");
    expect(de.size("2.4 MB")).toBe("2,4 MB");
  });

  it("say when it was made, with the offset", () => {
    const made = "2025-03-04 09:05:07 (UTC+01:00, Europe/Berlin)";
    expect(en.madeAt(made, date)).toBe(made);
    expect(de.madeAt(made, date)).toMatch(
      /^4\. März 2025, 09:05:07 \(UTC\+01:00/,
    );
    expect(de.madeAt(made, date)).not.toContain("Europe");
  });
});

describe("an excerpt says that it is one", () => {
  const extent = {
    first: "4,112",
    last: "5,890",
    total: "21,304",
    omitted: "19,525",
    from: "1 March 2025",
    to: "30 June 2025",
    precision: "",
    hash: "",
  };

  it("in its title, declaration and integrity section, with its bounds", () => {
    for (const [code, word, whole] of [
      ["en", /excerpt/i, /not the complete chat/],
      ["de", /Auszug/i, /nicht der vollständige Chat/],
    ]) {
      const { t } = courtLanguage(code);
      for (const key of ["titleExcerpt", "documentTitleExcerpt"]) {
        expect(t(key)).toMatch(word);
      }
      for (const key of ["integrityExcerpt", "declarationExcerpt"]) {
        const text = t(key, extent);
        expect(text).toMatch(word);
        expect(text).toMatch(whole);
        for (const key of ["first", "last", "total", "omitted", "from", "to"]) {
          expect(text).toContain(extent[key]);
        }
        expect(text).not.toMatch(/[{}]/);
      }
    }
    // What the whole chat's declaration says is not true of an excerpt.
    expect(COURT_TEXTS.en.declarationExcerpt).not.toContain(
      "reproduces the chat completely",
    );
    expect(COURT_TEXTS.de.declarationExcerpt).not.toContain(
      "gibt den Chat vollständig",
    );
  });

  it("before its first message and after its last", () => {
    const { t } = courtLanguage("en");
    expect(t("before", { count: 4111 })).toBe(
      "4,111 earlier messages are not part of this excerpt.",
    );
    expect(t("before", { count: 1 })).toMatch(/^1 earlier message is /);
    expect(t("after", { count: 0 })).toMatch(/^No later messages/);
    expect(courtLanguage("de").t("after", { count: 15414 })).toBe(
      "15.414 spätere Nachrichten sind nicht Teil dieses Auszugs.",
    );
  });

  it("in its file name", () => {
    const period = { from: "2025-03-01", to: "2025-06-30" };
    expect(courtFileName({ language: "en", name: "Sam" })).toBe(
      "WhatsAnalyze Court Transcript - Sam.pdf",
    );
    expect(courtFileName({ language: "de", name: "Sam", period })).toBe(
      "WhatsAnalyze Chat-Abschrift - Auszug 2025-03-01 bis 2025-06-30 - Sam.pdf",
    );
  });
});

describe("an excerpt's messages", () => {
  const photo = (day, fileName) => ({
    author: "Alex",
    message: `${fileName} (file attached)`,
    date: new Date(2025, 2, day),
    attachment: { fileName },
  });
  const chat = [
    photo(1, "a.jpg"),
    { author: "Sam", message: "Hi", date: new Date(2025, 2, 2, 9, 5, 7) },
    photo(3, "b.jpg"),
    { author: "Sam", message: "Bye", date: new Date(2025, 2, 4) },
  ];

  it("keep the numbers and labels they have in the whole chat", () => {
    const { first, last } = selectPeriod(chat, {
      from: "2025-03-03",
      to: "2025-03-03",
    });
    const { rows, exhibits, stats } = buildTranscript(
      chat.slice(first, last + 1),
      ["Alex", "Sam"],
      { chat, offset: first, language: courtLanguage("de") },
    );
    expect(rows).toMatchObject([
      { lineNumber: 3, exhibit: "A-02", text: "b.jpg (file attached)" },
    ]);
    expect(exhibits).toMatchObject([{ label: "A-02", lineNumber: 3 }]);
    expect(stats).toMatchObject({ total: 1, media: 1 });
    // The source file has seconds, even if none of these messages shows it.
    expect(stats.timePrecision).toBe("seconds");
    expect(rows[0].timestamp).toBe("3. März 2025, 00:00:00");
  });
});

describe("the placeholders our importers write", () => {
  it("are in the document's language, the messages are not touched", () => {
    const { placeholders: german } = courtLanguage("de");
    expect(german("<image omitted>")).toBe("<Foto weggelassen>");
    expect(german("<attached: voice note.ogg>\nlisten to this")).toBe(
      "<Anhang: Sprachnachricht note.ogg>\nlisten to this",
    );
    expect(german("<attached: IMG 1.jpg>")).toBe("<Anhang: IMG 1.jpg>");
    expect(german("This message was deleted")).toBe(
      "Diese Nachricht wurde gelöscht",
    );
    expect(german("later <This message was edited>")).toBe(
      "later <Diese Nachricht wurde bearbeitet>",
    );
    expect(german("I said: This message was deleted")).toBe(
      "I said: This message was deleted",
    );
    expect(courtLanguage("en").placeholders("<image omitted>")).toBe(
      "<image omitted>",
    );
  });
});
