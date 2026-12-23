import fs from "fs";

/**
 * The example Wrapped's AI cards ship with the site: seven in a file for each
 * language, four from the landing page's strings (aiSampleSlides.ts).
 */
const read = (path) => JSON.parse(fs.readFileSync(path, "utf8"));
const languages = fs
  .readdirSync("i18n/locales/wrapped")
  .map((file) => file.replace(".json", ""));
const shape = (value) =>
  Array.isArray(value)
    ? value.map(shape)
    : typeof value === "object"
      ? Object.fromEntries(Object.entries(value).map(([k, v]) => [k, shape(v)]))
      : typeof value === "string" && value.trim()
        ? "text"
        : "missing";

describe.each(languages)("the sample's AI cards in %s", (lang) => {
  it("have everything the English ones have", () => {
    const file = (name) => read(`static/sample/wrapped/${name}.json`);
    const strings = (name) =>
      read(`i18n/locales/wrapped/${name}.json`).home.aiCards.sample;
    expect(shape(file(lang))).toEqual(shape(file("en")));
    expect(shape(strings(lang))).toEqual(shape(strings("en")));
    expect(JSON.stringify(shape(file(lang)))).not.toContain("missing");
  });
});

it("quotes a message Leo really wrote", () => {
  const { quote } = read("i18n/locales/wrapped/en.json").home.aiCards.sample;
  const chat = fs.readFileSync("static/sample/chat.txt", "utf8");
  expect(chat).toContain(`Leo: ${quote}`);
});
