#!/usr/bin/env node
/**
 * What a first visit to a page costs: the HTML plus the JS and CSS its HTML
 * loads up front, gzipped. Compares sites side by side, for example
 * production against a local build of dev before a release
 * (.claude/skills/release-check/SKILL.md).
 *
 *   node scripts/release-check/page-weight.mjs https://whatsanalyze.com http://localhost:4173
 *   node scripts/release-check/page-weight.mjs --path /ja/ https://whatsanalyze.com http://localhost:4173
 */
import { gzipSync } from "node:zlib";

const args = process.argv.slice(2);
const pathIndex = args.indexOf("--path");
const path = pathIndex >= 0 ? args.splice(pathIndex, 2)[1] : "/";
const sites = args;
if (!sites.length) {
  console.error("usage: page-weight.mjs [--path /x/] <origin> [<origin> ...]");
  process.exit(1);
}

const gzipped = async (url) => {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${response.status} ${url}`);
  const bytes = Buffer.from(await response.arrayBuffer());
  return { text: bytes.toString("utf8"), gz: gzipSync(bytes).length };
};

const kb = (bytes) => `${Math.round(bytes / 1024)} KB`;

for (const origin of sites) {
  const base = origin.replace(/\/$/, "");
  const response = await fetch(base + path, { method: "HEAD" });
  if (response.status === 404) {
    // A page the release adds isn't in production yet.
    console.log(`${base}${path}  not there (404)`);
    continue;
  }
  const page = await gzipped(base + path);
  const assets = (pattern) => [
    ...new Set([...page.text.matchAll(pattern)].map((match) => match[1])),
  ];
  const js = assets(/(?:href|src)="(\/_nuxt\/[^"]+\.js)"/g);
  const css = assets(/href="(\/_nuxt\/[^"]+\.css)"/g);
  const sum = async (files) => {
    let total = 0;
    for (const file of files)
      total += (await gzipped(base + encodeURI(file))).gz;
    return total;
  };
  console.log(
    `${base}${path}  html ${kb(page.gz)}  js ${js.length} files ${kb(await sum(js))}  css ${kb(await sum(css))}  (gzipped)`,
  );
}
