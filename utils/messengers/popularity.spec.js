import {
  SHOWN_MESSENGERS,
  browserRegion,
  messengersByUse,
  shownMessengers,
} from "./popularity";
import { SUPPORTED_MESSENGERS } from "./supported";

const ids = (locale, region) =>
  messengersByUse(locale, region).map((app) => app.id);

describe("messengersByUse", () => {
  it("keeps WhatsApp first and lists every messenger once", () => {
    for (const locale of ["en", "de", "ja", "ko", "zh-hant", "he", "xx"]) {
      const order = ids(locale);
      expect(order[0]).toBe("whatsapp");
      expect([...order].sort()).toEqual(
        SUPPORTED_MESSENGERS.map((app) => app.id).sort(),
      );
    }
  });

  it("puts each market's own app right after WhatsApp", () => {
    expect(ids("ja")[1]).toBe("line");
    expect(ids("ko")[1]).toBe("kakaotalk");
    expect(ids("zh-hant")[1]).toBe("line");
    expect(ids("he")[1]).toBe("instagram");
  });

  it("follows the region where it chats differently", () => {
    expect(ids("zh-hant", "zh-HK")[1]).toBe("instagram");
    expect(ids("en", "en-JP")[1]).toBe("line");
    expect(ids("de", "de-DE")).toEqual(ids("de"));
  });
});

describe("shownMessengers", () => {
  const shown = (locale, selected) =>
    shownMessengers(messengersByUse(locale), selected).map((app) => app.id);

  it("shows WhatsApp and the market's two biggest apps", () => {
    expect(SHOWN_MESSENGERS).toBe(3);
    expect(shown("en", "whatsapp")).toEqual([
      "whatsapp",
      "instagram",
      "telegram",
    ]);
    expect(shown("ja", "whatsapp")).toEqual(["whatsapp", "line", "instagram"]);
    expect(shown("ko", "whatsapp")).toEqual([
      "whatsapp",
      "kakaotalk",
      "instagram",
    ]);
  });

  it("always shows the selected app and the page's own, in their place", () => {
    expect(
      shownMessengers(messengersByUse("en"), ["telegram", "signal"]).map(
        (app) => app.id,
      ),
    ).toEqual(["whatsapp", "instagram", "telegram", "signal"]);
    expect(
      shownMessengers(messengersByUse("en"), ["line", "signal"]).map(
        (app) => app.id,
      ),
    ).toEqual(["whatsapp", "instagram", "telegram", "line", "signal"]);
    expect(shown("en", "signal")).toEqual([
      "whatsapp",
      "instagram",
      "telegram",
      "signal",
    ]);
    expect(shown("en", "telegram")).toEqual([
      "whatsapp",
      "instagram",
      "telegram",
    ]);
  });
});

describe("browserRegion", () => {
  it("reads the region of the site's language first", () => {
    expect(browserRegion("zh-hant", ["en-US", "zh-Hant-HK"])).toBe("zh-HK");
    expect(browserRegion("zh-hant", ["zh-TW"])).toBe("zh-TW");
  });

  it("falls back to any language with a region", () => {
    expect(browserRegion("en", ["ja", "en-JP"])).toBe("en-JP");
    expect(browserRegion("en", ["en"])).toBeNull();
    expect(browserRegion("en", [])).toBeNull();
    expect(browserRegion("en", ["not a tag!"])).toBeNull();
  });
});
