import { readFileSync } from "node:fs";
import { join } from "node:path";
import { findScriptGap, scriptNames, scriptOf } from "./scriptGap";

/**
 * The default PDF font's real character map, read from the generated file
 * (TypeScript, which Jest here does not load): what every PDF can draw.
 */
const DEFAULT_RANGES = (() => {
  const source = readFileSync(join(__dirname, "chatFontCoverage.ts"), "utf8");
  const block = source.match(/default: (\[[\s\S]*?\n {2}\]),/)[1];
  return JSON.parse(block.replace(/,(\s*\])/g, "$1"));
})();

/** And the script fonts' (scripts/build-pdf-script-fonts.mjs). */
const SCRIPT_RANGES = (() => {
  const source = readFileSync(join(__dirname, "scriptFontCoverage.ts"), "utf8");
  const block = source.match(/= (\[[\s\S]*\]);/)[1];
  return JSON.parse(block.replace(/,(\s*\])/g, "$1"));
})();

const gap = (messages, names = ["Anna", "Ben"]) =>
  findScriptGap({ messages, names }, DEFAULT_RANGES);

/** As the PDF dialog asks: with the script fonts. */
const printable = (messages, names = ["Anna", "Ben"]) =>
  findScriptGap({ messages, names }, [...DEFAULT_RANGES, ...SCRIPT_RANGES]);

describe("findScriptGap", () => {
  it("passes chats the default font can draw", () => {
    expect(
      gap([
        "Grüße aus München, naïve café, Straße — und…",
        "Привет! Как дела?",
        "Καλημέρα",
        "Tiếng Việt có dấu",
        "😂👍🏽 👨‍👩‍👧‍👦 🇩🇪 1️⃣",
      ]),
    ).toBeNull();
  });

  it("names Japanese, Korean and the other scripts the font lacks", () => {
    expect(gap(["おはよう！今日は何時に出る？"]).scripts).toEqual(["ja"]);
    expect(gap(["안녕하세요"]).scripts).toEqual(["ko"]);
    expect(gap(["我們明天見"]).scripts).toEqual(["zh"]);
    expect(gap(["नमस्ते"]).scripts).toEqual(["Deva"]);
    expect(gap(["שלום"]).scripts).toEqual(["he"]);
    expect(gap(["สวัสดี"]).scripts).toEqual(["th"]);
    expect(gap(["مرحبا"]).scripts).toEqual(["Arab"]);
  });

  it("counts Han next to kana as Japanese", () => {
    expect(gap(["駅で待ってるね", "今日"]).scripts).toEqual(["ja"]);
  });

  it("lists the most used script first", () => {
    expect(gap(["안녕하세요 친구들", "おはよう"]).scripts).toEqual([
      "ko",
      "ja",
    ]);
  });

  it("leaves a mostly German chat alone for one foreign word", () => {
    const messages = Array.from({ length: 200 }, (_, i) => `Nachricht ${i}`);
    messages.push("ありがとう");
    expect(gap(messages)).toBeNull();
    messages.push("また明日", "おやすみ");
    expect(gap(messages)).toMatchObject({ messages: 3, total: 203 });
  });

  it("prints a chat despite one name the font can't draw", () => {
    const messages = Array.from({ length: 200 }, (_, i) => `Hallo ${i}`);
    expect(gap(messages, ["Anna", "金子"])).toBeNull();
    // Mentions of it are that name too, not messages in another language.
    expect(
      gap(["Hallo", "@\u2068金子\u2069 kommt"], ["Anna", "金子"]),
    ).toBeNull();
    // With nobody's name left, no one could tell who wrote what.
    expect(gap(messages, ["春香", "金子"])).toMatchObject({
      names: true,
      messages: 0,
      scripts: ["zh"],
    });
  });

  it("names the letters people decorate names with", () => {
    expect(gap(["ᏚᎪᎡᎪ"]).scripts).toEqual(["Cher"]);
    expect(gap(["ᗩᑎᑎᗩ"]).scripts).toEqual(["Cans"]);
    expect(gap(["ꓮꓠꓠꓮ"]).scripts).toEqual(["Lisu"]);
    expect(gap(["ᴀɴɴᴀ"]).scripts).toEqual(["Latn"]);
  });

  it("is not a language: fancy letters, symbols and emoji", () => {
    expect(gap(["𝓢𝓪𝓻𝓪𝓱 ★ → ① ♪"], ["𝓢𝓪𝓻𝓪𝓱"])).toBeNull();
  });
});

describe("with the script fonts", () => {
  it("prints Japanese, Korean, Chinese and Hebrew", () => {
    expect(
      printable(["おはよう！今日は何時に出る？", "駅で待ってるね"]),
    ).toBeNull();
    expect(
      printable(["일요일에 등산 갈 사람? ㅋㅋㅋ"], ["민준", "서연"]),
    ).toBeNull();
    expect(printable(["我們明天見", "我们明天见"])).toBeNull();
    expect(printable(["שלום, מה שלומך?"], ["נועה"])).toBeNull();
  });

  it("prints Thai and Hindi, shaped", () => {
    expect(printable(["สวัสดีครับ พรุ่งนี้ว่างไหม"], ["น้ำฝน"])).toBeNull();
    expect(printable(["नमस्ते, क्या हाल है? ठीक हूँ।"], ["प्रिया"])).toBeNull();
  });

  it("prints Arabic, Persian and Urdu, shaped", () => {
    expect(printable(["مرحباً، هل أنت هنا؟ ١٢٣"], ["سارة"])).toBeNull();
    expect(printable(["می‌آیم؛ گچ و پژو", "ٹھیک ہے"], ["رضا"])).toBeNull();
  });

  it("prints small capitals, raised letters and Hausa", () => {
    expect(printable(["ᴀɴɴᴀ", "ᴬⁿⁿᵃ", "ƙarami ƴaƴa"])).toBeNull();
  });

  it("still can't print Amharic, Bengali or Tamil", () => {
    expect(printable(["ሰላም"]).scripts).toEqual(["Ethi"]);
    expect(printable(["নমস্কার"]).scripts).toEqual(["Beng"]);
    expect(printable(["வணக்கம்"]).scripts).toEqual(["Taml"]);
  });
});

describe("scriptOf", () => {
  it("knows the scripts of the site's languages", () => {
    expect(["ひ", "카", "漢", "ก", "א", "क"].map(scriptOf)).toEqual([
      "ja",
      "ko",
      "zh",
      "th",
      "he",
      "Deva",
    ]);
  });
});

describe("scriptNames", () => {
  it("names languages and scripts in the reader's language", () => {
    expect(scriptNames(["ja", "ko"], "en")).toBe("Japanese and Korean");
    expect(scriptNames(["ja"], "de")).toBe("Japanisch");
    expect(scriptNames(["Deva"], "en")).toBe("Devanagari");
  });

  it("says nothing it can't name", () => {
    expect(scriptNames([], "en")).toBe("");
  });
});
