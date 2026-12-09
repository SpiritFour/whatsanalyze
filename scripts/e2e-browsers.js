const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { projects } = require("../playwright.config.js");

const enginesByProject = new Map(
  projects.map(({ name, use }) => [
    name,
    use.browserName ?? use.defaultBrowserType ?? "chromium",
  ]),
);

function* tests(suites) {
  for (const suite of suites) {
    for (const spec of suite.specs ?? []) yield* spec.tests;
    yield* tests(suite.suites ?? []);
  }
}

const report = JSON.parse(readFileSync(process.argv[2], "utf8"));
const engines = new Set();
for (const { projectName } of tests(report.suites)) {
  const engine = enginesByProject.get(projectName);
  assert(engine, `Unknown Playwright project: ${projectName}`);
  engines.add(engine);
}
assert(engines.size, "No Playwright tests discovered for this shard");
console.log([...engines].join(" "));
