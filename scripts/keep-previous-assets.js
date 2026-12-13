#!/usr/bin/env node
/**
 * Carries the previous deploys' build assets into a new deploy.
 *
 * Every build names its scripts and styles after their content
 * (/_nuxt/DamuaG44.js), and a deploy used to replace the whole site, so the
 * previous build's files were gone the moment the new one went live. GitHub
 * Pages lets a browser keep the HTML for 10 minutes (max-age=600, which we
 * cannot change there), and a tab that is already open keeps its page for as
 * long as it stays open. Either way that page asks for scripts the server no
 * longer has, gets a 404, and never comes to life: every button is dead.
 *
 * The translations go the same way. Their URL changes with every text
 * (/_i18n/<hash>/en/messages.json, see config/i18n-messages-hash.js), and a
 * page from the previous build asks for its own. On 11 Dec 2026 that came
 * back 404, and the page swapped every text for its key
 * ("homeLanding.heroTitle").
 *
 * So each deploy copies the files under _nuxt/ and _i18n/ that the live site
 * still has and the new build does not into the new build, for
 * RETENTION_DAYS after they stopped being current. When a file stopped being
 * current is kept in _nuxt/retired-assets.json, which travels with the
 * deploy; without it (the first run) every file of the live site counts as
 * current until now.
 *
 * Source maps are left behind: no browser asks for them (the build hides
 * them) and Sentry already has them.
 *
 *   node scripts/keep-previous-assets.js <live-site> <new-build> [--days 7]
 *
 * <live-site> is a checkout of what is deployed now (it only needs _nuxt/
 * and _i18n/); a missing folder means there is nothing to keep.
 */
const fs = require("fs");
const path = require("path");

const ASSETS_DIR = "_nuxt";
// Every folder whose files a page from an earlier build may still ask for.
const KEPT_DIRS = [ASSETS_DIR, "_i18n"];
const HISTORY_FILE = `${ASSETS_DIR}/retired-assets.json`;
const RETENTION_DAYS = 7;
const DAY_MS = 24 * 60 * 60 * 1000;

const listKeptFiles = (root) =>
  KEPT_DIRS.flatMap((dir) => listFiles(root, dir));

function listFiles(root, dir) {
  const absolute = path.join(root, dir);
  if (!fs.existsSync(absolute)) return [];
  return fs.readdirSync(absolute, { withFileTypes: true }).flatMap((entry) => {
    const relative = `${dir}/${entry.name}`;
    if (entry.isDirectory()) return listFiles(root, relative);
    return entry.isFile() ? [relative] : [];
  });
}

function readHistory(liveDir) {
  try {
    const history = JSON.parse(
      fs.readFileSync(path.join(liveDir, HISTORY_FILE), "utf8"),
    );
    return history && typeof history.retired === "object"
      ? history.retired
      : {};
  } catch {
    return {};
  }
}

/**
 * Copies what the new build lacks from liveDir into newDir and records when
 * each copied file stopped being current. Returns what it did.
 */
function keepPreviousAssets({
  liveDir,
  newDir,
  now = new Date(),
  retentionDays = RETENTION_DAYS,
}) {
  const current = new Set(listKeptFiles(newDir));
  const previouslyRetired = readHistory(liveDir);
  const cutoff = now.getTime() - retentionDays * DAY_MS;
  const retired = {};
  const kept = [];
  const dropped = [];
  let keptBytes = 0;

  for (const file of listKeptFiles(liveDir)) {
    if (current.has(file) || file === HISTORY_FILE || file.endsWith(".map")) {
      continue;
    }
    // A file the live site still built itself stops being current now; one it
    // had carried over keeps the date it was first retired.
    const recorded = previouslyRetired[file];
    const since = Number.isFinite(Date.parse(recorded))
      ? recorded
      : now.toISOString();
    if (Date.parse(since) < cutoff) {
      dropped.push(file);
      continue;
    }
    const from = path.join(liveDir, file);
    const to = path.join(newDir, file);
    fs.mkdirSync(path.dirname(to), { recursive: true });
    fs.copyFileSync(from, to);
    retired[file] = since;
    kept.push(file);
    keptBytes += fs.statSync(from).size;
  }

  fs.mkdirSync(path.join(newDir, ASSETS_DIR), { recursive: true });
  fs.writeFileSync(
    path.join(newDir, HISTORY_FILE),
    JSON.stringify(
      {
        about:
          "Assets of earlier deploys kept so pages still open or cached keep working, and when each stopped being current. Written by scripts/keep-previous-assets.js.",
        retentionDays,
        retired: Object.fromEntries(Object.entries(retired).sort()),
      },
      null,
      1,
    ) + "\n",
  );

  return { kept, dropped, keptBytes };
}

function main(argv) {
  const args = argv.slice(2);
  const daysAt = args.indexOf("--days");
  const retentionDays =
    daysAt === -1 ? RETENTION_DAYS : Number(args.splice(daysAt, 2)[1]);
  const [liveDir, newDir] = args;
  if (!liveDir || !newDir || !(retentionDays >= 0)) {
    console.error(
      "usage: keep-previous-assets.js <live-site> <new-build> [--days 7]",
    );
    return 2;
  }
  if (!fs.existsSync(path.join(newDir, ASSETS_DIR))) {
    console.error(`${newDir}/${ASSETS_DIR} does not exist: build first.`);
    return 1;
  }
  const { kept, dropped, keptBytes } = keepPreviousAssets({
    liveDir,
    newDir,
    retentionDays,
  });
  console.log(
    `Kept ${kept.length} files (${(keptBytes / 1048576).toFixed(1)} MB) of earlier deploys; ` +
      `dropped ${dropped.length} retired more than ${retentionDays} days ago.`,
  );
  return 0;
}

module.exports = { keepPreviousAssets, HISTORY_FILE, RETENTION_DAYS };

if (require.main === module) process.exitCode = main(process.argv);
