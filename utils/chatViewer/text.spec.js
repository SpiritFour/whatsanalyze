import {
  findLinks,
  fold,
  foldQuery,
  matchRanges,
  snippet,
  textPieces,
} from "./text";

const marked = (text, query) =>
  matchRanges(text, foldQuery(query)).map(([from, to]) => text.slice(from, to));

describe("the chat viewer's text search", () => {
  it("ignores case, accents and curly apostrophes", () => {
    expect(marked("Crème brûlée, CREME", "creme")).toEqual(["Crème", "CREME"]);
    expect(marked("It’s fine", "it's")).toEqual(["It’s"]);
    expect(marked("BAHNHOFSTRASSE 12", " bahnhofstr ")).toEqual(["BAHNHOFSTR"]);
    expect(marked("ΟΔΟΣ", "οδος")).toEqual(["ΟΔΟΣ"]);
  });

  it("marks the right characters after ones that fold to another length", () => {
    // "é" as two characters, "İ" as one that lowercases to two, and an emoji.
    expect(marked("cafe\u0301 👩‍👩‍👧 İstanbul bar", "bar")).toEqual(["bar"]);
    expect(marked("cafe\u0301 bar", "café")).toEqual(["cafe\u0301"]);
    expect(marked("İstanbul", "istanbul")).toEqual(["İstanbul"]);
  });

  it("keeps marks apart that make another word", () => {
    expect(marked("かぎ", "がぎ")).toEqual([]);
    expect(marked("की", "कि")).toEqual([]);
    expect(marked("안녕하세요", "안녕")).toEqual(["안녕"]);
  });

  it("finds every hit, and none for an empty search", () => {
    expect(marked("aaaa", "aa")).toEqual(["aa", "aa"]);
    expect(marked("text", "  ")).toEqual([]);
    expect(fold("abc")).toBe("abc");
  });

  it("finds links and gives them an http(s) address only", () => {
    const hrefs = (text) => findLinks(text).map(({ href }) => href);
    expect(hrefs("see https://example.com/a?b=1, or www.example.org.")).toEqual(
      ["https://example.com/a?b=1", "https://www.example.org/"],
    );
    expect(hrefs("maps.google.com/?q=48.1,11.5")).toEqual([
      "https://maps.google.com/?q=48.1,11.5",
    ]);
    expect(
      hrefs("javascript:alert(1) a.b mail@example.com 12.30 ok.then"),
    ).toEqual([]);
  });

  it("does not stall on a very long word", () => {
    const started = performance.now();
    findLinks("a.".repeat(40_000) + "x".repeat(40_000));
    findLinks("a-".repeat(40_000));
    expect(performance.now() - started).toBeLessThan(1000);
  });

  it("cuts a message into plain, linked and marked pieces", () => {
    const text = "Look: https://example.com/look now";
    const pieces = textPieces(text, "look");
    expect(pieces).toEqual([
      { bits: [{ text: "Look", mark: true }, { text: ": " }] },
      {
        href: "https://example.com/look",
        bits: [{ text: "https://example.com/" }, { text: "look", mark: true }],
      },
      { bits: [{ text: " now" }] },
    ]);
    // Markup stays the text it is.
    expect(textPieces("<img src=x onerror=alert(1)>")).toEqual([
      { bits: [{ text: "<img src=x onerror=alert(1)>" }] },
    ]);
  });

  it("shows the hit in its line of the result list", () => {
    const text = "word ".repeat(40) + "Tierpark\nat eight";
    const line = snippet(text, "tierpark");
    expect(line).toMatch(/^…(?:word )+Tierpark at eight$/);
    expect(snippet("short one", "one")).toBe("short one");
  });
});
