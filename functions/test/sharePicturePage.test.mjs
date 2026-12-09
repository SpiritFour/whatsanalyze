// Run with `npm test` in functions/ (Node 22 strips the TypeScript types).
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  PICTURE_ID,
  isJpeg,
  readingTarget,
  renderPicturePage,
} from "../src/ai/sharePicturePage.ts";

const SITES = [
  "https://whatsanalyze.com",
  "https://whatsanalyze-80665.web.app",
];

test("only our own reading pages are a picture's target", () => {
  assert.equal(
    readingTarget("https://whatsanalyze.com/s/", SITES),
    "https://whatsanalyze.com/s/",
  );
  assert.equal(
    readingTarget("https://whatsanalyze.com/de/s/?x=1#key", SITES),
    "https://whatsanalyze.com/de/s/",
  );
  assert.equal(
    readingTarget("https://whatsanalyze.com/zh-hant/s", SITES),
    "https://whatsanalyze.com/zh-hant/s",
  );
  assert.equal(
    readingTarget("https://whatsanalyze-80665--pr611-abc.web.app/s/", SITES),
    "https://whatsanalyze-80665--pr611-abc.web.app/s/",
  );
  for (const bad of [
    "https://evil.example/s/",
    "https://whatsanalyze.com.evil.example/s/",
    "https://other-80665.web.app/s/",
    "https://whatsanalyze.com/subscribe",
    "javascript:alert(1)",
    "not a url",
  ]) {
    assert.equal(readingTarget(bad, SITES), null, bad);
  }
});

test("the page carries the picture for previews and sends people on with the key", () => {
  const html = renderPicturePage({
    pictureUrl: "https://share.example/p/abc.jpg",
    title: "Startup with side quests",
    description: "Twelve plans, zero launches.",
    target: "https://whatsanalyze.com/s/",
  });
  assert.match(
    html,
    /<meta property="og:image" content="https:\/\/share.example\/p\/abc.jpg">/,
  );
  assert.match(
    html,
    /<meta name="twitter:card" content="summary_large_image">/,
  );
  assert.match(html, /og:title" content="Startup with side quests"/);
  assert.match(
    html,
    /location\.replace\("https:\/\/whatsanalyze.com\/s\/" \+ location\.hash\)/,
  );
  assert.match(html, /noindex/);
});

test("nothing a reading says can break out of the page", () => {
  const html = renderPicturePage({
    pictureUrl: "https://share.example/p/abc.jpg",
    title: '"><script>alert(1)</script>',
    description: "</script><img onerror=alert(1)>",
    target: "https://whatsanalyze.com/s/",
  });
  assert.doesNotMatch(html, /<script>alert/);
  assert.doesNotMatch(html, /<img onerror/);
  assert.match(html, /&lt;script&gt;alert\(1\)&lt;\/script&gt;/);
});

test("pictures are JPEGs, under an unguessable id", () => {
  assert.equal(isJpeg(new Uint8Array([0xff, 0xd8, 0xff, 0xe0])), true);
  assert.equal(isJpeg(new Uint8Array([0x89, 0x50, 0x4e, 0x47])), false);
  assert.ok(PICTURE_ID.test("AAAAAAAAAAAAAAAAAAAAAA"));
  assert.ok(!PICTURE_ID.test("../../etc/passwd"));
  assert.ok(!PICTURE_ID.test("short"));
});

test("a picture that is gone leaves no empty image tags", () => {
  const html = renderPicturePage({
    pictureUrl: "",
    title: "WhatsAnalyze",
    description: "",
    target: "https://whatsanalyze.com/s/",
  });
  assert.doesNotMatch(html, /og:image/);
  assert.doesNotMatch(html, /<img/);
  assert.match(html, /location\.replace/);
});
