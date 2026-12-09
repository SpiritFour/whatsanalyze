# How a change goes live

There is one long-lived branch, `main`, and it is production. Merging a PR
into `main` is the release: GitHub Pages serves it within about five
minutes, and the functions follow once the site is up. There is no `dev`
branch to collect changes first, so the checks happen on each PR, before
the merge.

## The steps

1. **Branch from `main`** and open the PR against `main`.
2. **CI runs on the PR:** lint and unit tests, the Playwright E2E suite
   (desktop, Pixel 5, iPhone WebKit) and a Firebase preview. The preview
   link appears in the PR. It builds against the dev project (Stripe test
   mode) and expires after three days; push or re-run to renew it.
3. **The Claude review** runs by itself on the PR and posts one comment:
   `ship` or `hold`, with notes and what only a device can confirm. It also
   sets the `claude-review` status. See "The three checks" below.
4. **Run the release check** that fits the PR, and write in the PR
   description which one ran. The release gate reads the line:

   | The PR touches | Line in the PR | What runs |
   | --- | --- | --- |
   | `/`, `/subscribe`, the paywall, prices, the PDF, file import, sharing, the AI, `functions/`, or anything iOS Safari does differently | `Release check: full @ <commit> — ship` | `.claude/skills/release-check/SKILL.md` on that commit, including the iOS Simulator |
   | a small fix that the E2E suite covers | `Release check: e2e` | CI only |

   The gate decides which row applies from the changed files
   (`scripts/release-check/pr-facts.mjs`), not from the line. Write what
   ran and what didn't. Figures stay out of the PR; they go to
   `../whatsanalyze-internal`.
5. **Backend changes:** before merging a PR that changes `functions/` or
   `firestore.rules`, run "Deploy to Firebase Hosting on merge"
   (`deployment-dev.yml`) by hand on the PR's branch. That deploys the PR's
   functions to the dev project, so its preview uses them. Say so in the
   team chat: the dev project has one set of functions, shared by every
   preview. Re-run the workflow on `main` when you're done.
6. **New features:** post the preview link in the team chat and ask for
   feedback before merging. Fixes and small improvements don't need it.
7. **Merge when it's finished.** Anyone can merge their own PR. A merge is
   a release, so merge only what can go live now.

## Work that isn't ready to go live

- **Keep it in its PR.** Leave the PR open, or as a draft.
- **Stack it** when several PRs build on each other: each PR targets the
  branch below it, and the bottom one targets `main`. Merge from the bottom.
- **Put it behind a switch** that is off by default, when the code should
  be in `main` before it is turned on (like `STRIPE_MANAGED_PAYMENTS`).

## After the merge

- "Build and Deploy" (`deployment-live.yml`) publishes the site and then
  deploys the functions to production when `functions/` changed.
- "Deploy to Firebase Hosting on merge" (`deployment-dev.yml`) does the
  same for the dev site and the dev project.
- Check that both runs passed (`gh run list --branch main --limit 3`),
  open the changed pages on https://whatsanalyze.com and try one key flow
  on a phone.

## The three checks

| Check | Decides | How | Can be wrong? |
| --- | --- | --- | --- |
| **Release gate** (`release-gate.yml`) | Is the right check stated, on a commit of this PR? Does a GA4 event disappear? | A script (`scripts/release-check/gate.mjs`) with its own tests | Same input, same answer; its list of risky paths can miss a file |
| **Claude review** (`claude-review.yml`) | Removals not listed, tracking parameters, rule breaks, privacy, money pages without an expected effect, bugs, figures in public | Claude reads the diff and answers in a fixed format (`.claude/skills/release-check/ci-review.md`) | Yes, so see below |
| **Full release check** (local) | Does it work on a phone, in iOS Safari, through the PDF and the AI with real-looking content? Is it the right thing to ship? | `.claude/skills/release-check/SKILL.md` on a Mac | It's run by an agent, and the gate checks only that it was stated |

How the Claude review deals with answers that vary from run to run:

- **Facts come from a script.** Risky areas, GA4 events and backend changes
  are computed, not judged, and Claude gets them as given.
- **Hold only by rule.** Claude may hold only for seven listed rules (H1 to
  H7), each finding with a file, a line and quoted evidence. Anything
  uncertain is a note.
- **Second look.** Every hold goes to a second, independent pass. Only
  findings it confirms block; the rest become notes.
- **One commit, one verdict.** The verdict names the commit and is redone
  on every push. An old verdict never counts for new code.
- **People decide.** A partner can add the `release-override` label to
  merge anyway; the label shows in the PR who decided.
- **Calibrate first.** For the first two weeks the `claude-review` status
  is visible but not required. Then look at its holds: were they right? Make
  it required only if they were.

The review uses Claude Opus 5.5 and needs the repository secret
`ANTHROPIC_API_KEY` or `CLAUDE_CODE_OAUTH_TOKEN`; without one it skips.
It runs on every push to a non-draft PR, so keep PRs as drafts while an
agent is still pushing.

## What GitHub enforces on `main`

- No force pushes and no direct pushes, also for admins: every change
  comes through a PR.
- Required checks: `lint-and-prettify`, `e2e` and `release-gate`; after the
  calibration also `claude-review`.
- No approvals are required. Ask for one when you want a second look.

## When something breaks in production

Revert the PR on GitHub ("Revert" button on the merged PR) and merge the
revert: that is the fastest way back. Then fix it in a new PR.
