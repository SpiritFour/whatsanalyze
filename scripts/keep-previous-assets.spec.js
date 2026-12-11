const fs = require("fs");
const os = require("os");
const path = require("path");
const {
  keepPreviousAssets,
  HISTORY_FILE,
} = require("./keep-previous-assets.js");

const DAY = 24 * 60 * 60 * 1000;

function makeSite(files) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "keep-assets-"));
  for (const [file, content] of Object.entries(files)) {
    fs.mkdirSync(path.dirname(path.join(dir, file)), { recursive: true });
    fs.writeFileSync(path.join(dir, file), content);
  }
  return dir;
}

function filesIn(dir, top = "_nuxt") {
  const walk = (sub) =>
    fs
      .readdirSync(path.join(dir, sub), { withFileTypes: true })
      .flatMap((e) =>
        e.isDirectory() ? walk(`${sub}/${e.name}`) : [`${sub}/${e.name}`],
      );
  return walk(top).sort();
}

function history(dir) {
  return JSON.parse(fs.readFileSync(path.join(dir, HISTORY_FILE), "utf8"))
    .retired;
}

describe("keepPreviousAssets", () => {
  const now = new Date("2026-12-08T00:16:00Z");

  it("keeps the live build's files the new build no longer has", () => {
    // The live site as the old deploy left it, before this script existed.
    const live = makeSite({
      "index.html": "old page",
      "_nuxt/DamuaG44.js": "old entry",
      "_nuxt/DamuaG44.js.map": "old map",
      "_nuxt/shared.js": "same in both builds",
      "_nuxt/builds/latest.json": '{"id":"old"}',
      "_nuxt/builds/meta/old.json": "{}",
    });
    const next = makeSite({
      "index.html": "new page",
      "_nuxt/B7ws-pQK.js": "new entry",
      "_nuxt/shared.js": "same in both builds",
      "_nuxt/builds/latest.json": '{"id":"new"}',
      "_nuxt/builds/meta/new.json": "{}",
    });

    const { kept } = keepPreviousAssets({ liveDir: live, newDir: next, now });

    expect(kept.sort()).toEqual([
      "_nuxt/DamuaG44.js",
      "_nuxt/builds/meta/old.json",
    ]);
    expect(filesIn(next)).toEqual([
      "_nuxt/B7ws-pQK.js",
      "_nuxt/DamuaG44.js",
      "_nuxt/builds/latest.json",
      "_nuxt/builds/meta/new.json",
      "_nuxt/builds/meta/old.json",
      "_nuxt/retired-assets.json",
      "_nuxt/shared.js",
    ]);
    // The new build's own files win, and nothing outside _nuxt is touched.
    expect(
      fs.readFileSync(path.join(next, "_nuxt/builds/latest.json"), "utf8"),
    ).toBe('{"id":"new"}');
    expect(fs.readFileSync(path.join(next, "index.html"), "utf8")).toBe(
      "new page",
    );
    expect(history(next)).toEqual({
      "_nuxt/DamuaG44.js": now.toISOString(),
      "_nuxt/builds/meta/old.json": now.toISOString(),
    });
  });

  it("keeps the live build's translations, whose URL changes with any text", () => {
    // On 11 Dec 2026 a page from the previous build asked for its own
    // messages, got a 404 and showed every text as its key.
    const live = makeSite({
      "_nuxt/shared.js": "same in both builds",
      "_i18n/06026ee81b/227ec3a5/en/messages.json": '{"old":"text"}',
      "_i18n/06026ee81b/227ec3a5/de/messages.json": '{"old":"Text"}',
    });
    const next = makeSite({
      "_nuxt/shared.js": "same in both builds",
      "_i18n/5e11d932f9/227ec3a5/en/messages.json": '{"new":"text"}',
      "_i18n/5e11d932f9/227ec3a5/de/messages.json": '{"new":"Text"}',
    });

    const { kept } = keepPreviousAssets({ liveDir: live, newDir: next, now });

    expect(kept.sort()).toEqual([
      "_i18n/06026ee81b/227ec3a5/de/messages.json",
      "_i18n/06026ee81b/227ec3a5/en/messages.json",
    ]);
    expect(filesIn(next, "_i18n")).toEqual([
      "_i18n/06026ee81b/227ec3a5/de/messages.json",
      "_i18n/06026ee81b/227ec3a5/en/messages.json",
      "_i18n/5e11d932f9/227ec3a5/de/messages.json",
      "_i18n/5e11d932f9/227ec3a5/en/messages.json",
    ]);
    expect(
      fs.readFileSync(
        path.join(next, "_i18n/06026ee81b/227ec3a5/en/messages.json"),
        "utf8",
      ),
    ).toBe('{"old":"text"}');
    // Kept a week like the scripts, in the same history.
    expect(history(next)).toEqual({
      "_i18n/06026ee81b/227ec3a5/de/messages.json": now.toISOString(),
      "_i18n/06026ee81b/227ec3a5/en/messages.json": now.toISOString(),
    });
    const weekLater = new Date(now.getTime() + 8 * DAY);
    const after = makeSite({ "_nuxt/shared.js": "same in both builds" });
    const { dropped } = keepPreviousAssets({
      liveDir: next,
      newDir: after,
      now: weekLater,
    });
    expect(dropped.sort()).toEqual([
      "_i18n/06026ee81b/227ec3a5/de/messages.json",
      "_i18n/06026ee81b/227ec3a5/en/messages.json",
    ]);
  });

  it("drops a file a week after it stopped being current", () => {
    const longAgo = new Date(now.getTime() - 8 * DAY).toISOString();
    const lately = new Date(now.getTime() - 6 * DAY).toISOString();
    const live = makeSite({
      "_nuxt/expired.js": "retired 8 days ago",
      "_nuxt/recent.js": "retired 6 days ago",
      "_nuxt/current.js": "the live build's own",
      [HISTORY_FILE]: JSON.stringify({
        retired: { "_nuxt/expired.js": longAgo, "_nuxt/recent.js": lately },
      }),
    });
    const next = makeSite({ "_nuxt/newest.js": "the new build" });

    const { kept, dropped } = keepPreviousAssets({
      liveDir: live,
      newDir: next,
      now,
    });

    expect(dropped).toEqual(["_nuxt/expired.js"]);
    expect(kept.sort()).toEqual(["_nuxt/current.js", "_nuxt/recent.js"]);
    expect(history(next)).toEqual({
      // Retired by this deploy, so its week starts now.
      "_nuxt/current.js": now.toISOString(),
      // Carried before, so it keeps the date it was first retired.
      "_nuxt/recent.js": lately,
    });
  });

  it("gives a file that comes back in a later build back to that build", () => {
    const live = makeSite({
      "_nuxt/back.js": "carried",
      [HISTORY_FILE]: JSON.stringify({
        retired: { "_nuxt/back.js": now.toISOString() },
      }),
    });
    const next = makeSite({ "_nuxt/back.js": "carried" });

    keepPreviousAssets({ liveDir: live, newDir: next, now });

    expect(history(next)).toEqual({});
  });

  it("starts the history fresh when there is no live site", () => {
    const next = makeSite({ "_nuxt/a.js": "a" });

    const { kept } = keepPreviousAssets({
      liveDir: path.join(next, "does-not-exist"),
      newDir: next,
      now,
    });

    expect(kept).toEqual([]);
    expect(history(next)).toEqual({});
  });
});
