# How a change goes live

`main` is production and the only long-lived branch. Merging a PR into
`main` is the release: GitHub Pages serves it within about five minutes,
and the functions follow once the site is up. So every check happens on
the PR, before the merge.

## The steps

1. **Branch from `main`** and open the PR against `main`. Keep it a draft
   while you or an agent are still pushing.
2. **CI runs on the PR**, whatever its base:

   | Check | Workflow | What it proves |
   | --- | --- | --- |
   | `ci` | `ci.yml` | Formatting, lint, frontend and release-script tests, Firebase Functions build and tests, and generated-site verification |
   | `e2e` | `ci.yml` | All three Chromium shards (desktop and `@mobile`) and the iPhone WebKit job (`@ios`) passed against the verified build |
   | `ios-safari` | `ios-safari.yml` | For PRs touching the PDF, file import, sharing or the AI: the scripted checks in a real iOS Simulator's Safari on a macOS runner |
   | `release-gate` | `release-gate.yml` | No GA4 event disappears |
   | `ai-review` | `ai-review.yml` | The local AI review (below) says OK, and no product code changed since |
   | preview | `deployment-pr.yml` | A Firebase preview of the PR, linked in the PR (dev project, Stripe test mode) |

3. **The local AI review.** Someone runs `.claude/skills/pr-review/SKILL.md`
   on their machine (in Claude Code: "review PR 123"), and it posts the
   result as a comment (below).
4. **The iOS check**, if the PR touches the PDF, file import, sharing or the
   AI: the scripted part runs in CI. Print, download and the share sheet
   need real taps, so when the PR changes one of them, the review taps it
   in the simulator or on a phone and says so in its notes. The file
   picker needs this only when an `accept` attribute or the upload input
   changes.
5. **Backend changes** (`functions/`, `firestore.rules`): run "Deploy to
   Firebase Hosting on merge" (`deployment-dev.yml`) by hand on the PR's
   branch, so the preview uses the PR's functions. Say so in the team chat:
   all previews share the dev project's functions. Re-run it on `main`
   afterwards.
6. **Merge when it's finished and green.** Anyone of the four can merge.
   A merge commit or a squash: a merge commit keeps the commits of a
   stack intact (see below), a squash gives one tidy commit for a single
   PR. Rebase merges are off: they rewrite the commits. A merge is a
   release, so merge only what can go live now.

## The local AI review

The review runs on a partner's machine with their own agent subscription
(the `pr-review` skill), because it needs a browser, sometimes the iOS
Simulator, and the private repo's decisions. Nothing runs an agent in CI.

It ends with `pnpm ai-review <N> OK|HOLD notes.md`, which posts a comment
naming the reviewed commit. `ai-review.yml` runs `scripts/ai-review/gate.mjs`
from the default branch on every review comment and after CI finishes on a
PR, and sets the `ai-review` status:

- **green** when the newest review by someone with write access says OK, and
  no later commit changed code in the PR's own files (docs, tests and
  merges from `main` that touch other files don't count);
- **pending** with no review, or after product code changed;
- **red** on HOLD, unless a partner (never an agent) added the
  `release-override` label.

A review only checks what the PR changes and tries the parts it affects.
When a change looks deliberate but its reason isn't clear (something
removed, a money page, a GA4 event, a change outside the PR's title), the
review stays OK and starts its notes with `🚨 Ensure this was changed on
purpose: …`. The status then reads "OK … ⚠ n alerts": read them before
merging. An obvious improvement, such as a page translated into its own
language, gets no alert.

Docs-only PRs pass without a review. The comment is a partner's statement,
like an approval, not proof an agent ran. What the gate guarantees is that
no product change merges unreviewed, and that a PR can't loosen its own
check.

## Stacked PRs

When PRs build on each other, each targets the branch below it and the
bottom one targets `main`. CI and the review run on every PR in the stack.
Merge from the bottom, **with a merge commit**. GitHub retargets the next
PR to `main` when its base branch is deleted on merge. Its commits stay the
same, so its checks and its AI review still count, and nothing has to be
rebased.

If you squash a PR that others are stacked on, its commits get rewritten,
and the next PR has to be rebased onto `main`:

```bash
git fetch origin
git rebase --onto origin/main <old base branch tip> <next branch>
git push --force-with-lease
```

A rebase changes the head commit, so that PR needs a new review.
`git rebase --update-refs` keeps every branch of a stack in place while you
work on it.

## Work that isn't ready to go live

- **Keep it in its PR,** open or as a draft.
- **Stack it** (see above).
- **Put it behind a switch** that is off by default, when the code should
  be in `main` before it is turned on (like `STRIPE_MANAGED_PAYMENTS`).

## After the merge

- "Build and Deploy" (`deployment-live.yml`) publishes the site, then
  deploys the production functions when `functions/` changed.
- "Deploy to Firebase Hosting on merge" (`deployment-dev.yml`) does the
  same for the dev site and the dev project, so it mirrors production.
- Check that both runs passed (`gh run list --branch main --limit 3`),
  open the changed pages on https://whatsanalyze.com and try one key flow
  on a phone.

## What GitHub enforces on `main`

The ruleset is in `.github/rulesets/main.json`:

- changes come in through a PR, with no force pushes or deletion; merge
  commits and squashes allowed, rebase merges not;
- required checks: `ci`, `e2e`, `release-gate` and `ai-review` (the last
  one only from GitHub Actions); `ios-safari` once it has proven stable;
- no approvals required: the AI review replaces them, and you can still
  ask for a second look;
- "branch must be up to date" is off: updating a branch makes a new head
  commit, which would ask for a new review each time. Each PR's checks ran
  against its own base, and `main` runs CI again after every merge;
- repo admins can bypass the rules in an emergency, and GitHub logs it.

## When something breaks in production

Revert the PR on GitHub ("Revert" on the merged PR) and merge the revert.
That is the fastest way back. Then fix it in a new PR.

## The deep check

`.claude/skills/release-check/SKILL.md` is the long manual check (about
two hours on a Mac): for big or risky changes, or when a review holds and
you need to dig.
