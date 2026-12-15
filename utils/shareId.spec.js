import {
  cameViaShare,
  keptShare,
  sentShareId,
  shareIdOf,
  shareKindOf,
} from "./shareId";

const fakeStorage = () => {
  const map = new Map();
  return {
    map,
    getItem: (k) => (map.has(k) ? map.get(k) : null),
    setItem: (k, v) => map.set(k, String(v)),
  };
};
const at = (url) => {
  const u = new URL(url);
  return { pathname: u.pathname, search: u.search, hash: u.hash };
};

beforeEach(() => {
  global.window = { localStorage: fakeStorage() };
});
afterEach(() => {
  delete global.window;
});

describe("shareIdOf", () => {
  it("gives the sender's link and the opener's fragment the same id", () => {
    const sent = shareIdOf("https://whatsanalyze.com/de/s#AbC-_123");
    expect(sent).toMatch(/^[0-9a-z]{11}$/);
    expect(shareIdOf("#AbC-_123")).toBe(sent);
    expect(shareIdOf("#AbC-_124")).not.toBe(sent);
  });

  it("has no id for a link without a fragment", () => {
    expect(shareIdOf("https://whatsanalyze.com/wrapped/")).toBeUndefined();
  });
});

describe("shareKindOf", () => {
  it("knows /s links in any language, and tagged Wrapped and chart links", () => {
    expect(shareKindOf("/s", "")).toBe("s_link");
    expect(shareKindOf("/zh-hant/s/", "")).toBe("s_link");
    expect(
      shareKindOf("/de/wrapped/results/", "?utm_source=wrapped_share&ref=x"),
    ).toBe("wrapped");
    expect(shareKindOf("/", "?utm_source=chart_share")).toBe("chart");
    expect(shareKindOf("/sample", "")).toBeNull();
    expect(shareKindOf("/", "?utm_source=reminder")).toBeNull();
  });
});

describe("cameViaShare", () => {
  it("keeps the first share that brought the visitor in", () => {
    const first = cameViaShare(at("https://whatsanalyze.com/s#one"));
    expect(first).toEqual({ kind: "s_link", id: shareIdOf("#one") });
    expect(
      cameViaShare(at("https://whatsanalyze.com/?utm_source=chart_share")),
    ).toEqual(first);
    expect(keptShare()).toEqual(first);
  });

  it("ignores a visit that isn't a share", () => {
    expect(cameViaShare(at("https://whatsanalyze.com/tools/x/"))).toBeNull();
    expect(keptShare()).toBeNull();
  });

  it("doesn't count the sender opening their own link", () => {
    sentShareId("https://whatsanalyze.com/s#mine");
    expect(cameViaShare(at("https://whatsanalyze.com/s#mine"))).toBeNull();
    expect(keptShare()).toBeNull();
  });

  it("still counts the visit when storage is blocked", () => {
    window.localStorage.setItem = () => {
      throw new Error("blocked");
    };
    expect(
      cameViaShare(at("https://whatsanalyze.com/?utm_source=wrapped_share")),
    ).toEqual({ kind: "wrapped" });
  });
});
