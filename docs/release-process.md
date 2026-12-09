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
   | `e2e` | `ci.yml` | All four Playwright shards passed against the verified build from the `build` job, including desktop Chromium, mobile Chromium (`@mobile`) and iPhone WebKit (`@ios`) |
   | `ios-safari` | `ios-safari.yml` | For PRs touching the PDF, file import, sharing or the AI: the scripted checks in a real iOS Simulator's Safari on a macOS runner |
   | `release-gate` | `release-gate.yml` | No GA4 event disappears |
   | `ai-review` | `ai-review.yml` | The local AI review (below) is OK, for this exact commit |
   | preview | `deployment-pr.yml` | A Firebase preview of the PR, linked in the PR (dev project, Stripe test mode) |

3. **The local AI review.** Someone runs `.claude/skills/pr-review/SKILL.md`
   on their machine (in Claude Code: "review PR 123"), and it posts the
   result as a comment. Steps 3 to 5 below explain how.
4. **The iOS check**, if the PR touches the PDF, file import, sharing or the
   AI: the scripted part runs in CI. Print, download, the share sheet and
   the file picker need real taps in the simulator, so the review does them
   locally (`docs/ios-validation.md`) and states the result in its `ios:`
   line.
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

Why it runs locally: the review needs a browser, the iOS Simulator and the
private repo's context, and running an agent in CI on every push costs API
money. On a partner's machine it uses their own agent subscription and
reads `../whatsanalyze-internal` from their local clone, so nothing private
reaches this public repo's Actions logs.

How a local result becomes a required check:

```
partner's machine                          GitHub
─────────────────                          ──────
pr-review skill
  checks out the PR head
  pr-facts → areas, flows, iOS needed?
  reads diff, PR text, internal context
  runs lint, tests, build, e2e specs
  walks the flows, iOS sim if needed
  writes review.json
pnpm ai-review <N> review.json  ───────▶  heartbeat comment on the PR
                                           │
                                           ▼
                                    ai-review.yml (default branch's copy)
                                      scripts/ai-review/gate.mjs
                                        → status `ai-review` on head commit
```

The comment (format in `scripts/ai-review/format.mjs`):

````
<!-- ai-review:v1 -->
### AI review: OK @ 1a2b3c4

```text
verdict: OK
commit: 1a2b3c4…            (the full head commit)
agent: Claude Code, run locally
by: @partner
ios: ship @ 1a2b3c4         (or: not needed)
checks:
[x] diff      Read the whole diff; it does what the PR description says
[x] removed   Nothing a user could see or use is gone, or the PR lists it …
[x] tests     Lint, unit tests, the build and the e2e specs … pass locally
[x] flows     Walked the flows of the touched product areas in a browser …
[x] ga4       No GA4 event or parameter removed or renamed
[x] privacy   Chat content goes nowhere new; no tracking before consent …
[x] public    No figures, personal data or secrets in the diff, PR or comment
[x] decisions Fits the team's decisions in whatsanalyze-internal …
```
````

The gate turns the status green only when all of these hold:

- the comment is from someone with write access, and it is the newest one;
- its commit is the PR's current head, so any push makes it stale
  ("pending: review again");
- its verdict is OK and every check is ticked;
- for a PR in an iOS area, `ios:` says `ship` on one of the PR's commits,
  and no later commit touches an iOS area again.

Docs-only PRs (`docs/**/*.md`, `README.md`) pass without a review.

The gate runs on every review comment, and after `CI` and the release gate
finish on a PR. Those run on every push, label change and retarget, so the
status always follows the PR's newest commit.

**What it is and isn't.** The comment is a partner's statement that their
agent reviewed this commit, like an approval. It is not proof that the
agent ran: someone could type the comment by hand. With four partners that
is the trust we already have. What it does guarantee is that nobody merges
a commit that no review has seen, and that a PR can't loosen its own
check: the gate runs from the default branch, and branch protection accepts
the status only from GitHub Actions.

A partner (never an agent) can add the `release-override` label to merge
over a HOLD or a failed release gate. GitHub records who added it.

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
