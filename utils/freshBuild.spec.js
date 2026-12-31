import { isKeptPage, isNewerBuild, isPlainPage } from "./freshBuild";

describe("isNewerBuild", () => {
  const page = { buildId: "a", builtAt: 1000 };

  test("a later build is newer", () => {
    expect(isNewerBuild({ id: "b", timestamp: 2000 }, page)).toBe(true);
  });

  test("the page's own build is not", () => {
    expect(isNewerBuild({ id: "a", timestamp: 2000 }, page)).toBe(false);
  });

  test("nor is the one before it, which a CDN edge can still name", () => {
    expect(isNewerBuild({ id: "0", timestamp: 500 }, page)).toBe(false);
  });

  test("nor is an answer that names none", () => {
    expect(isNewerBuild(null, page)).toBe(false);
    expect(isNewerBuild({}, page)).toBe(false);
  });
});

test.each([
  "/results/",
  "/de/results/",
  "/pwa-results/",
  "/s/",
  "/chats/",
  "/zh-hant/subscribe/",
  "/wrapped/results/",
  "/wrapped/subscription/success/",
])("%s is never reloaded", (path) => {
  expect(isKeptPage(path)).toBe(true);
});

test("a page whose address carries something is not a plain one", () => {
  const at = (path) => isPlainPage(new URL(path, "https://example.com"));
  expect(at("/")).toBe(true);
  expect(at("/de/tools/word-counter/")).toBe(true);
  expect(at("/?session_id=1")).toBe(false);
  expect(at("/#results")).toBe(false);
  expect(at("/results/")).toBe(false);
});
