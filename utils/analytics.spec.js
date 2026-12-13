import { cleanPath, contentGroupFor } from "./cleanPath";

describe("cleanPath and contentGroupFor", () => {
  it("normalizes root and localized root paths to /", () => {
    expect(cleanPath("/")).toBe("/");
    expect(cleanPath("/de/")).toBe("/");
    expect(cleanPath("/es/")).toBe("/");
    expect(cleanPath("/fr/")).toBe("/");
    expect(cleanPath("/pt/")).toBe("/");
    expect(cleanPath("/it/")).toBe("/");
    expect(cleanPath("/es")).toBe("/");
    expect(cleanPath("")).toBe("/");
    expect(cleanPath(undefined)).toBe("/");
  });

  it("strips locale prefixes while preserving the subpath with trailing slash", () => {
    expect(cleanPath("/tools/word-counter")).toBe("/tools/word-counter/");
    expect(cleanPath("/de/tools/word-counter/")).toBe("/tools/word-counter/");
    expect(cleanPath("/es/tools/ai-chat-analyzer")).toBe(
      "/tools/ai-chat-analyzer/",
    );
    expect(cleanPath("/wrapped/results/")).toBe("/wrapped/results/");
    expect(cleanPath("/it/wrapped/")).toBe("/wrapped/");
    expect(cleanPath("/subscribe")).toBe("/subscribe/");
    expect(cleanPath("/es/subscribe/")).toBe("/subscribe/");
    expect(cleanPath("/ja/what-brandon-thinks-alternative/")).toBe(
      "/what-brandon-thinks-alternative/",
    );
    expect(cleanPath("/zh-hant/")).toBe("/");
    expect(cleanPath("/ko/tools/word-counter")).toBe("/tools/word-counter/");
    expect(cleanPath("/hi/wrapped/")).toBe("/wrapped/");
    expect(cleanPath("/he/subscribe/")).toBe("/subscribe/");
  });

  it("strips query strings and hashes", () => {
    expect(cleanPath("/tools/word-counter/?foo=bar#section")).toBe(
      "/tools/word-counter/",
    );
    expect(cleanPath("/de/wrapped/results?utm_source=share")).toBe(
      "/wrapped/results/",
    );
  });

  it("contentGroupFor delegates to cleanPath", () => {
    expect(contentGroupFor("/de/tools/word-counter/")).toBe(
      "/tools/word-counter/",
    );
    expect(contentGroupFor("/es/")).toBe("/");
  });
});

/**
 * GA4 reads event parameters named like a traffic source (source, medium,
 * campaign, term, content) as the session's own source, so a button's name
 * would replace where the visitor came from. Our own "where" is `origin`.
 */
describe("event parameters", () => {
  const fs = require("fs");
  const path = require("path");
  const RESERVED = /[{,]\s*(source|medium|campaign|term|content)\s*[,:}]/;

  const files = (dir) =>
    fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) return files(full);
      return /\.(ts|js|vue)$/.test(entry.name) && !/\.spec\./.test(entry.name)
        ? [full]
        : [];
    });

  it("never use a name GA4 takes for the traffic source", () => {
    const root = path.join(__dirname, "..");
    const offenders = ["composables", "components", "pages", "utils", "plugins"]
      .flatMap((dir) => files(path.join(root, dir)))
      .flatMap((file) =>
        (fs.readFileSync(file, "utf8").match(/trackEvent\([\s\S]*?\);/g) || [])
          .filter((call) => RESERVED.test(call))
          .map((call) => `${path.relative(root, file)}: ${call.slice(0, 80)}`),
      );
    expect(offenders).toEqual([]);
  });
});
