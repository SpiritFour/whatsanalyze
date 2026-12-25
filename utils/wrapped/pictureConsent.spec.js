import fs from "node:fs";
import path from "node:path";

/**
 * The question before the story's picture (results.story.picture.askText)
 * says what leaves the device and to whom. It never promises that the
 * excerpts aren't stored: the cloud AI makes no such promise
 * (decisions: never claim zero retention), so no language may say it.
 */
const WRAPPED = path.resolve(__dirname, "../../i18n/locales/wrapped");
const askText = Object.fromEntries(
  fs
    .readdirSync(WRAPPED)
    .filter((file) => file.endsWith(".json"))
    .map((file) => [
      file.replace(/\.json$/, ""),
      JSON.parse(fs.readFileSync(path.join(WRAPPED, file), "utf8")).results
        .story.picture.askText,
    ]),
);

/** Words for "stored", "kept", "saved" or "deleted", per language. */
const STORAGE_CLAIM = {
  en: /\b(stor|kept|keep|retain|sav|delet)/i,
  de: /speicher|gespeichert|aufbewahrt|gelöscht/i,
  es: /guarda|almacen|conserva|borra|elimina/i,
  fr: /conserv|stock|enregistr|supprim/i,
  he: /נשמר|שומר|נמחק|מוחק/,
  hi: /सेव|स्टोर|संग्रह|डिलीट/,
  it: /conserv|salvat|memorizz|archivi|cancellat/i,
  ja: /保存|保管|削除|記録/,
  ko: /저장|보관|삭제|기록/,
  pt: /guard|armazen|conserv|apagad/i,
  "zh-hant": /保存|儲存|保留|刪除|存/,
};

describe("the Wrapped picture's consent text", () => {
  it("is checked in every language", () => {
    expect(Object.keys(askText).sort()).toEqual(
      Object.keys(STORAGE_CLAIM).sort(),
    );
  });

  it.each(Object.keys(STORAGE_CLAIM))(
    "names OpenAI in %s and doesn't say the excerpts aren't stored",
    (locale) => {
      const text = askText[locale];
      expect(text).toContain("OpenAI");
      expect(text).toMatch(/A\b|A”|A」|A“/);
      expect(text).not.toMatch(STORAGE_CLAIM[locale]);
    },
  );
});
