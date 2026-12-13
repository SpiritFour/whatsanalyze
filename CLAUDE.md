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
  (no GA4 event disappears) and `ai-review`.
- **`ai-review` is the local AI review**: run `.claude/skills/pr-review/SKILL.md`
  on the PR's head commit (Claude Code offers it as the `pr-review` skill;
  other agents read the file). It ends with `pnpm ai-review <PR> OK <notes>`,
  which posts a comment naming the commit. CI reads that comment. A later
  commit that changes product code makes it stale: review again.
- Never post an OK for a commit you didn't review, and never write the
  review comment by hand. Agents never add the `release-override` label;
  only a partner does.
- Never force-push `main`. Agents don't merge into `main` unless a partner
  tells them to.

## Guardrails

Four people build this with different agents. These rules keep one agent
from quietly undoing what another person decided. Decisions, numbers and
other business context live in the private repo
`SpiritFour/whatsanalyze-internal`; clone it next to this one
(`../whatsanalyze-internal`) and read its `CLAUDE.md`.

- **Keep what you didn't mean to change.** Before opening a PR, compare what
  a user could see and use before and after: buttons, sections, links, the
  sample chat, GA4 events. List anything removed under "Removed or replaced"
  in the PR. When you touch a feature that has no test, add one.
- **Numbers before changing the money pages.** Before changing the order,
  wording, nudging or prices of `/`, `/subscribe`, the paywall and pricing
  texts, the PDF dialog or the AI analyzer, pull the current numbers
  (docs/agent-setup.md) into a findings file in `../whatsanalyze-internal`.
  In the PR, write in words what you expect to move.
- **Don't remove or rename GA4 events or their parameters.** Add new ones
  instead. The release gate fails when an event disappears.
- **Decisions live in `../whatsanalyze-internal/decisions/decisions.md`.**
  Don't reverse one in code; raise it with the others.
- **Anyone can decide, if the PR carries the case.** There are no code
  owners. Each of the four may change any part and merge it, once the PR
  states the reasoning, the expected effect and what it removes.
- **Production data is read-only for agents.** GA4, Search Console, Sentry,
  Stripe live mode and the production Firebase project are for reading.
  Writes go to Stripe test mode and the dev Firebase project. Never paste
  customer emails, chat text or payment details into issues, PRs or chats.
- **This repo is public.** Commits, code comments, PRs, issues and review
  comments are open to anyone. Keep revenue, purchase, conversion, checkout
  and visitor figures, user feedback, legal or compliance assessments and
  personal details out of them. Put those in `../whatsanalyze-internal` and
  describe the expected effect in words.
- **Secrets stay out of the repo.** They live in GitHub secrets, Firebase
  secrets and Bitwarden, never in `.mcp.json`, `.env` files or docs.

## Validating on iOS

Anything that touches printing, PDF download, the share sheet, file import,
big chats or the on-device AI behaves differently in iOS Safari.

The scripted checks (`big-chat`, `ai-start`) run in CI: `ios-safari.yml`
runs them in an iOS 26 simulator on a macOS runner for every PR that touches
those areas. Don't repeat them locally. Read the job's summary and look at the
screenshots in its `ios-safari-*` artifact. Run them locally
(`pnpm build:e2e && pnpm ios:web --checks big-chat,ai-start`) only to debug a
failure or to iterate before you push.

Print, PDF download and the share sheet behave differently only on an
iPhone: desktop WebKit and the `@ios` Playwright job pass where iOS fails
(#554, #570). They need real taps, which WebDriver can't deliver, so CI
can't check them. When a PR changes one of those paths, tap that flow
yourself in the iOS Simulator. Build the current checkout first, then open
the affected page. For the PDF tool, run

```bash
pnpm build:e2e
pnpm ios:web --checks none --stage-fixtures --open /tools/whatsapp-to-pdf/
```

Don't ask someone to try it on a phone. Take a screenshot of each step,
fix and run it again. The file picker
needs this only when a PR changes an `accept` attribute or the upload
input: iOS greys out files whose type it can't match. Other file import
changes are covered by the `@ios` Playwright tests.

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
