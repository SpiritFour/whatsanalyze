# whatsanalyze

## Branches and releases

- `main` is production, and the only long-lived branch. Start new branches
  from `main` and open pull requests against `main`. There is no `dev`
  branch anymore.
- **A merge into `main` is a release:** the site is live about five minutes
  later. Merge only what can go live now. Work that isn't ready stays in its
  PR (open, draft or stacked) or behind a switch that is off by default.
- **Three checks stand between a PR and production** (docs/release-process.md):
  - **Release gate** (`release-gate.yml`, a script, certain): the PR
    description names the release check that ran, a PR touching a risky area
    (`scripts/release-check/pr-facts.mjs`) had the full one, and no GA4 event
    disappears.
  - **Claude review** (`claude-review.yml`, judgement): reads the diff
    against the rules and posts a verdict comment and the `claude-review`
    status. It holds only for the rules in
    `.claude/skills/release-check/ci-review.md`, and only when a second look
    confirms the finding.
  - **Full release check** (local, on a Mac with the iOS Simulator) for PRs
    touching `/`, `/subscribe`, the paywall, prices, the PDF, file import,
    sharing, the AI, `functions/`, or what iOS Safari does differently:
    `.claude/skills/release-check/SKILL.md`.
- **The line in the PR description:** `Release check: e2e` for a small fix,
  or `Release check: full @ <commit> — ship` after the full check, naming
  the commit it ran on. The gate fails if a later commit touches a risky
  area again.
- A partner can merge despite a failing gate or a Claude hold with the
  `release-override` label. Agents never add it.
- **Backend changes** (`functions/`, `firestore.rules`): run
  `deployment-dev.yml` by hand on the PR's branch, test on the PR preview,
  then re-run it on `main`.
- Never force-push `main`. Agents don't merge into `main` unless a partner
  tells them to.

The whole process, for people: docs/release-process.md.

## Validating on iOS

Anything that touches printing, PDF download, the share sheet, file import,
big chats or the on-device AI behaves differently in iOS Safari. Check it in
the iOS Simulator yourself, don't ask someone to try it on a phone:

```bash
pnpm build:e2e && pnpm ios:web --device "iPhone 17 Pro"   # scripted checks
pnpm ios:web --checks none --stage-fixtures --open /path/  # then tap it through
```

Read `test-results/ios-sim/<time>/report.md` and look at the screenshots.
Print, download and share need real taps, which WebDriver can't deliver in
the simulator. Walk those flows with the iOS Simulator tool and take a
screenshot of each step.
Then fix and run it again. For the iOS app (`../whatsanalyze-ios`), use
`scripts/sim.sh test`. The full guide, with setup and limits, is in
docs/ios-validation.md.

- Simulator Safari needs http, so use `nuxt dev --no-https` (`--serve dev`).
- Port 4173 belongs to Playwright, and the simulator site uses 4380.
- Never use a real person's chat as a fixture. The made-up ones are in
  `tests/fixtures/`.

## The release check

`.claude/skills/release-check/SKILL.md` is the full check before a PR goes
live. Claude Code offers it as the `release-check` skill; other agents read
the file. It checks three things:

- that the change works, on a clean build, in iOS Safari, and with made-up
  content run through the PDF, the AI reading and the share images;
- what the tests can't see, like GA4 events, search, page weight,
  translations and privacy;
- whether the change is sound, fits with the other open PRs, and whether
  something else should ship first.

The verdict goes into the PR in words; figures go to
`../whatsanalyze-internal`. A partner merges.
