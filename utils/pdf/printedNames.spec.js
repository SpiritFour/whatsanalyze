import { readFileSync } from "node:fs";
import { join } from "node:path";
import {
  drawableName,
  printedNames,
  tooManyNameless,
  withoutFancyLetters,
} from "./printedNames";

/** What the PDF's fonts can draw, from the generated files. */
const RANGES = [
  ["chatFontCoverage.ts", /default: (\[[\s\S]*?\n {2}\]),/],
  ["scriptFontCoverage.ts", /= (\[[\s\S]*\]);/],
].flatMap(([file, pattern]) =>
  JSON.parse(
    readFileSync(join(__dirname, file), "utf8")
      .match(pattern)[1]
      .replace(/,(\s*\])/g, "$1"),
  ),
);
const drawn = (name) => drawableName(name, RANGES);

describe("drawableName", () => {
  it("leaves a name alone that the PDF can draw", () => {
    for (const name of [
      "Anna",
      "Mom ❤️ 👩🏽‍💻",
      "سارة أحمد",
      "محمد 🇪🇬",
      "金子",
      "प्रिया",
      "ᴀɴɴᴀ",
      "\u202a+49 151 000\u202c",
      "Two  spaces",
      "★ Lee ★",
    ]) {
      expect(drawn(name)).toBe(name);
    }
  });

  it("prints fancy letters as plain ones", () => {
    expect(drawn("𝓢𝓪𝓻𝓪𝓱")).toBe("Sarah");
    expect(drawn("𝐁𝐞𝐧 𝟐")).toBe("Ben 2");
  });

  it("drops ornaments around a name", () => {
    expect(drawn("꧁༺Anna༻꧂")).toBe("Anna");
    expect(drawn("Anna (ᗰ)")).toBe("Anna");
  });

  it("gives up on a name with too little left", () => {
    expect(drawn("አበበ")).toBe("");
    // "Work" alone would be somebody else.
    expect(drawn("አበበ ከበደ (Work)")).toBe("");
    expect(drawn("꧁꧂")).toBe("");
  });

  it("drops the marks of a dropped letter with it", () => {
    expect(drawn("Annaᬓ\u0301")).toBe("Anna");
  });
});

describe("printedNames", () => {
  it("lists only the names that change, by place in the chat", () => {
    expect({
      ...printedNames(["Ben", "አበበ", "𝓛𝓮𝓮"], RANGES, "Persona"),
    }).toEqual({ አበበ: "Persona 2", "𝓛𝓮𝓮": "Lee" });
    expect(Object.keys(printedNames(["Ben", "سارة"], RANGES))).toEqual([]);
  });

  it("keeps everyone distinguishable", () => {
    const names = ["𝓢𝓪𝓻𝓪𝓱", "Sarah", "𝐒𝐚𝐫𝐚𝐡", "Person 5", "አበበ"];
    const printed = printedNames(names, RANGES);
    const all = names.map((name) => printed[name] ?? name);
    expect(all).toEqual([
      "Sarah 2",
      "Sarah",
      "Sarah 3",
      "Person 5",
      "Person 6",
    ]);
    expect(new Set(all).size).toBe(names.length);
  });
});

describe("tooManyNameless", () => {
  it("allows one, or a quarter of a group, but never everyone", () => {
    expect(tooManyNameless(["Ben", "አበበ"], RANGES)).toBe(false);
    expect(tooManyNameless(["አበበ", "ከበደ"], RANGES)).toBe(true);
    expect(tooManyNameless(["አበበ"], RANGES)).toBe(true);
    const group = Array.from({ length: 6 }, (_, i) => `Ben ${i}`);
    expect(tooManyNameless([...group, "አበበ", "ከበደ"], RANGES)).toBe(false);
    expect(tooManyNameless(["Ben", "Lee", "አበበ", "ከበደ"], RANGES)).toBe(true);
  });
});

describe("withoutFancyLetters", () => {
  it("changes only those", () => {
    expect(withoutFancyLetters("𝓗𝓲 ① ﬁ ２ 😀 𝟚")).toBe("Hi ① ﬁ ２ 😀 2");
  });
});
