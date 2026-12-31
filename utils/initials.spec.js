import { firstLetter, initialLetters, initials } from "~/utils/initials";

describe("initials", () => {
  it.each([
    ["Łukasz Żak", "ŁŻ"],
    ["Mia", "M"],
    ["emma schneider", "ES"],
    ["Ana Maria Silva", "AM"],
    ["Person 9", "P9"],
    ["O'Brien", "O"],
    ["Anna-Lena Schmidt", "AS"],
    ["美咲 田中", "美田"],
    ["עומר כהן", "עכ"],
    ["प्रिया शर्मा", "पश"],
  ])("leaves a normal name as it was: %s", (name, expected) => {
    expect(initials(name)).toBe(expected);
    expect(firstLetter(name)).toBe([...name][0]);
  });

  it.each([
    ["Omar (عمر)", "O"],
    ["Omar (عمر) Farouk", "OF"],
    ["Anna [Work] Berg", "AB"],
    ["(Omar)", "O"],
    ['"Omar" Farouk', "OF"],
    ["«Omar» – Farouk", "OF"],
    ["Emma 🌻 Schneider", "ES"],
    ["🌻 Emma", "E"],
    ["~Mia", "M"],
    ["\u200eMia \u200eBerg", "MB"],
    ["Omar (عمر", "Oع"],
  ])("takes letters and digits only: %s", (name, expected) => {
    expect(initials(name)).toBe(expected);
  });

  it("falls back to a phone number's digits, then an emoji, then ?", () => {
    expect(initials("+49 151 234567")).toBe("41");
    expect(firstLetter("+49 151 234567")).toBe("4");
    expect(initials("🌻🎉")).toBe("🌻");
    expect(firstLetter("(👩🏽‍💻)")).toBe("👩🏽‍💻");
    expect(initials("🇧🇷")).toBe("🇧🇷");
    for (const nothing of ["", "...", null, undefined]) {
      expect(initials(nothing)).toBe("?");
      expect(firstLetter(nothing)).toBe("?");
      expect(initialLetters(nothing)).toEqual([]);
    }
  });

  it("puts a separator between two letters only", () => {
    expect(initials("عمر خالد", "\u200c")).toBe("ع\u200cخ");
    expect(initials("عمر", "\u200c")).toBe("ع");
  });
});
