# whatsanalyze

## Branches and releases

- `main` is production and the only long-lived branch. Start new branches
  from `main` and open pull requests against `main`. When PRs build on each
  other, stack them: each targets the branch below it.
- **A merge into `main` is a release:** the site is live about five minutes
  later. Merge only what can go live now. Work that isn't ready stays in its
  PR (open, draft or stacked) or behind a switch that is off by default.
- **Before a PR can merge** (docs/release-process.md), these checks must be
  green: `ci` (lint, unit tests, build), `e2e` (Playwright), `release-gate`
  (no GA4 event disappears).
- Agents never add the `release-override` label; only a loot goblin does.
- Never force-push `main`. Agents don't merge into `main` unless a loot goblin
  tells them to.

## Guardrails

The four loot goblins build this with different agents. These rules keep one agent
from quietly undoing what another person decided. Decisions, numbers and
other business context live in the private repo
`SpiritFour/whatsanalyze-internal`; clone it next to this one
(`../whatsanalyze-internal`) and read its `CLAUDE.md`.
- **Issues live only in `SpiritFour/whatsanalyze-internal`.** Issues are
  disabled in this repo; never open one here. Use `gh issue ... -R
  SpiritFour/whatsanalyze-internal` and close from a PR with `Closes
  SpiritFour/whatsanalyze-internal#N`.

- **Keep what you didn't mean to change.** Before opening a PR, compare what
  a user could see and use before and after: buttons, sections, links, the
  sample chat, GA4 events. List anything removed under "Removed or replaced"
  in the PR. When you touch a feature that has no test, add one.
- **Screenshots of what changed.** Every PR that changes something a user
  sees has before and after screenshots in its description: phone and
  desktop, one for each screen that changed. Take "before" from the live
  site and "after" from the branch build, with a chat from `tests/fixtures/`
  and analytics requests blocked. `gh` can't attach images, so push them to
  the orphan branch `pr-screenshots` under `pr-<number>/` and link them as
  `https://raw.githubusercontent.com/SpiritFour/whatsanalyze/pr-screenshots/pr-<number>/<file>.png`.
  Only screens with made-up data: this repo is public.
- **Page speed.** No UI component library, heavy code loads on use, and
  results never shift the page. Rules and how to measure: docs/performance.md.
- **Numbers before changing the money pages.** Before changing the order,
  wording, nudging or prices of `/`, `/subscribe`, the paywall and pricing
  texts, the PDF dialog or the AI analyzer, pull the current numbers
  (docs/agent-setup.md) into a findings file in `../whatsanalyze-internal`.
  In the PR, write in words what you expect to move.
- **Don't remove or rename GA4 events or their parameters.** Add new ones
  instead. The release gate fails when an event disappears.
- **A new event parameter needs no GA4 setup.** Reuse an existing generic
  name (`arm`, `outcome`, `from`, `reason`, `mode`, `step`, `origin`) before
  inventing one. Don't ask for a GA4 custom dimension: parameters are read
  from the BigQuery export (`../whatsanalyze-internal/metrics/tracking.md`).
- **Decisions live in `../whatsanalyze-internal/decisions/decisions.md`.**
  Don't reverse one in code; raise it with the others.
- **Anyone can decide, if the PR carries the case.** There are no code
  owners. Each loot goblin may change any part and merge it, once the PR
  states the reasoning, the expected effect and what it removes.
- **Production data is read-only for agents.** GA4, Search Console, Sentry,
  Stripe live mode and the production Firebase project are for reading.
  Writes go to Stripe test mode and the dev Firebase project. Never paste
  customer emails, chat text or payment details into issues, PRs or chats.
- **Never test against production AI.** No calls to a production model and
  no production key (the prod project's `AI_API_KEY` or any other prod
  secret) during development, PR previews or evals, not even a few, not as
  a workaround. Tests use the dev Firebase project (`whatsanalyze-wrapped`).
  If dev fails (spend limit reached, quota, function not deployed), stop
  and tell a human: they raise the limit or fix it.
- **This repo is public.** Commits, code comments, PRs, issues and review
  comments are open to anyone. Keep revenue, purchase, conversion, checkout
  and visitor figures, user feedback, legal or compliance assessments and
  personal details out of them. Put those in `../whatsanalyze-internal` and
  describe the expected effect in words.
- **Secrets stay out of the repo.** They live in GitHub secrets, Firebase
  secrets and Bitwarden, never in `.mcp.json`, `.env` files or docs. Shared
  dev secrets come sops-encrypted from `../whatsanalyze-internal/secrets`;
  `.envrc` loads them, `make secrets` edits them, and `.env.local` (ignored)
  holds your own.

## Validating on iOS

Anything that touches printing, PDF download, the share sheet, file import,
big chats or the on-device AI behaves differently in iOS Safari.

On a PR, the `@ios` tests in Playwright's `iphone-webkit` lane (`e2e`) are
the gate. `ios-safari.yml` runs the real Safari of an iOS simulator on a
macOS runner nightly on `main`, not on PRs. Its `taps` job gives real taps with XCUITest (`scripts/ios-sim/safari-taps.sh`): the
  chat picked in the native file picker, the free preview's PDF through the
  share sheet into Files (#570), Print through the share sheet to the print
  options (#554), a results card's Share to the share sheet with an
  image, and the Wrapped story's link and its image, each to the share sheet. The
  WebDriver checks (`pnpm ios:web`: `big-chat`, `ai-start`) run locally
  only.

When a PR changes one of the tapped flows, start it once on the branch
(`gh workflow run ios-safari.yml --ref <branch>`) and link the run in the
PR. Never rerun it: the hosted Mac often fails for its own reasons. A
failure with an `iOS runner infrastructure` error or a test that can't find
the screen it expects is the runner; say so in the PR and move on. A failed
nightly is looked at by whoever gets GitHub's mail about it. Run the checks
locally only to debug a failure or to iterate:

```bash
pnpm build:e2e && pnpm ios:web --checks big-chat,ai-start
pnpm build:e2e && scripts/ios-sim/safari-taps.sh   # needs xcodegen
```

When a PR changes one of these flows, change the test in
`scripts/ios-sim/safari-taps/UITests/` with it, rather than tapping it by
hand. The same goes for an `accept` attribute or the upload input: iOS
greys out files whose type it can't match, so add a fixture of the new type
to the picker test.

`voice` is a scripted check that CI leaves out because of its 77 MB model
download. Run `pnpm ios:web --checks voice` when a PR touches voice
messages. For the iOS app (`../whatsanalyze-ios`), use
`scripts/sim.sh test`. The full guide, with setup and limits, is in
docs/ios-validation.md.

- Simulator Safari needs http, so use `nuxt dev --no-https` (`--serve dev`).
- Port 4173 belongs to Playwright, and the simulator site uses 4380.
- Never use a real person's chat as a fixture. The made-up ones are in
  `tests/fixtures/`.

## The deep check

`.claude/skills/release-check/SKILL.md` is the long manual check, run by an
agent on a Mac: for big or risky changes, or when a review holds and you
need to dig. It includes the iOS check. Claude Code offers it as the
`release-check` skill. Findings with figures go to
`../whatsanalyze-internal`; the PR describes effects in words.
