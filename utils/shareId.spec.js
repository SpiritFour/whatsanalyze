import { shareIdOf, shareKindOf } from "./shareId";

describe("shareIdOf", () => {
  it("gives the sender's link and the opener's fragment the same id", async () => {
    const sent = await shareIdOf("https://whatsanalyze.com/de/s#AbC-_123");
    expect(sent).toMatch(/^[A-Za-z0-9_-]{12}$/);
    expect(await shareIdOf("#AbC-_123")).toBe(sent);
    expect(await shareIdOf("#other")).not.toBe(sent);
  });

  it("has no id for a link without a fragment", async () => {
    expect(
      await shareIdOf("https://whatsanalyze.com/wrapped/"),
    ).toBeUndefined();
  });
});

describe("shareKindOf", () => {
  it("knows /s links in any language, and tagged Wrapped and chart links", () => {
    expect(shareKindOf("/s", "")).toBe("s_link");
    expect(shareKindOf("/zh-hant/s/", "")).toBe("s_link");
    expect(
      shareKindOf("/de/wrapped/results/", "?utm_source=wrapped_share&ref=x"),
    ).toBe("wrapped");
    expect(shareKindOf("/", "?utm_source=chart_share&utm_medium=social")).toBe(
      "chart",
    );
    expect(shareKindOf("/sample", "")).toBeNull();
    expect(shareKindOf("/", "?utm_source=reminder")).toBeNull();
  });
});
