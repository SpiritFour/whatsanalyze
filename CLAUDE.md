# whatsanalyze

## Branches and releases

- `main` is production, and the only long-lived branch. Start new branches
  from `main` and open pull requests against `main`. There is no `dev`
  branch anymore.
- **A merge into `main` is a release:** the site is live about five minutes
  later. Merge only what can go live now. Work that isn't ready stays in its
  PR (open, draft or stacked) or behind a switch that is off by default.
- **Before a PR goes live** (docs/release-process.md):
  - **Release gate** (`release-gate.yml`, a script): no GA4 event
    disappears, and a PR touching the PDF, file import, sharing or the AI
    names the iOS check that ran on one of its commits.
  - **Product check** (an agent, run from `../whatsanalyze-internal`): for
    a PR touching a product area (`scripts/release-check/pr-facts.mjs`), an
    agent walks the affected flows on the PR preview and in production and
    judges them with the team's context. It posts one comment and the
    `product-check` status. Its rules live in the internal repo, so a PR
    here can't change what it checks.
  - **iOS check** (local, in the iOS Simulator) for the PDF, file import,
    sharing and the AI: run it (see "Validating on iOS" below), then add
    `iOS check: @ <commit> — ship` to the PR description.
- A partner can merge despite a failing gate or a product check hold with
  the `release-override` label. Agents never add it.
- **Backend changes** (`functions/`, `firestore.rules`): run
  `deployment-dev.yml` by hand on the PR's branch before the product check
  runs, so the preview uses the PR's functions; re-run it on `main` after.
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

## The full release check

`.claude/skills/release-check/SKILL.md` is the deep check, run by an agent
on a Mac: for big or risky changes, or when the product check holds and you
need to dig. It includes the iOS check. Claude Code offers it as the
`release-check` skill; other agents read the file. Findings with figures go
to `../whatsanalyze-internal`; the PR describes effects in words.
