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
   | `release-gate` | `release-gate.yml` | No GA4 event disappears |
   | preview | `deployment-pr.yml` | A Firebase preview of the PR, linked in the PR (dev project, Stripe test mode) |

3. **The iOS check**, if the PR touches the PDF, file import, sharing or the
   AI: the `@ios` tests in `e2e` gate it. The real Safari in the simulator
   (`ios-safari.yml`: real taps for the file picker, PDF download, print
   and share) runs nightly on `main`; start it once on
   the branch by hand when the PR changes one of those flows, and don't
   rerun it. A PR that changes one of those flows changes its test too.
4. **Backend changes** (`functions/`, `firestore.rules`): run "Deploy to
   Firebase Hosting on merge" (`deployment-dev.yml`) by hand on the PR's
   branch, so the preview uses the PR's functions. Say so in the team chat:
   all previews share the dev project's functions. Re-run it on `main`
   afterwards.
5. **Merge when it's finished and green.** Any loot goblin can merge.
   A merge commit or a squash: a merge commit keeps the commits of a
   stack intact (see below), a squash gives one tidy commit for a single
   PR. Rebase merges are off: they rewrite the commits. A merge is a
   release, so merge only what can go live now.

## Stacked PRs

When PRs build on each other, each targets the branch below it and the
bottom one targets `main`. CI runs on every PR in the stack.
Merge from the bottom, **with a merge commit**. GitHub retargets the next
PR to `main` when its base branch is deleted on merge. Its commits stay the
same, so its checks still count, and nothing has to be
rebased.

If you squash a PR that others are stacked on, its commits get rewritten,
and the next PR has to be rebased onto `main`:

```bash
git fetch origin
git rebase --onto origin/main <old base branch tip> <next branch>
git push --force-with-lease
```

`git rebase --update-refs` keeps every branch of a stack in place while you
work on it.

## Work that isn't ready to go live

- **Keep it in its PR,** open or as a draft.
- **Stack it** (see above).
- **Put it behind a switch** that is off by default, when the code should
  be in `main` before it is turned on (like `STRIPE_MANAGED_PAYMENTS`).

## After the merge

- "Build and Deploy" (`deployment-live.yml`) publishes the site, then
  deploys the production functions and Firestore rules. Every merge does,
  so a run that failed is made good by the next one.
- "Deploy to Firebase Hosting on merge" (`deployment-dev.yml`) does the
  same for the dev site and the dev project, so it mirrors production.
- Check that both runs passed (`gh run list --branch main --limit 3`),
  open the changed pages on https://whatsanalyze.com and try one key flow
  on a phone.

### When returning visitors see it

GitHub Pages sends every file with `max-age=600`, and we can't change that:
a browser or a CDN edge may show the previous page for up to 10 minutes. The
service worker revalidates pages on each load, and an open page from an
earlier build updates itself when nothing on it could be lost
(`plugins/fresh-build.client.js`). Your own tab with a chat open stays on the
build it started with until you reload it.

## What GitHub enforces on `main`

The ruleset is in `.github/rulesets/main.json`:

- changes come in through a PR, with no force pushes or deletion; merge
  commits and squashes allowed, rebase merges not;
- required checks: `ci`, `e2e` and `release-gate`;
- no approvals required; you can still ask for a second look;
- "branch must be up to date" is off: each PR's checks ran against its own
  base, and `main` runs CI again after every merge;
- repo admins can bypass the rules in an emergency, and GitHub logs it.

## When something breaks in production

Revert the PR on GitHub ("Revert" on the merged PR) and merge the revert.
That is the fastest way back. Then fix it in a new PR.

## The deep check

`.claude/skills/release-check/SKILL.md` is the long manual check (about
two hours on a Mac): for big or risky changes.
