# How a change goes live

There is one long-lived branch, `main`, and it is production. Merging a PR
into `main` is the release: GitHub Pages serves it within about five
minutes, and the functions follow once the site is up. There is no `dev`
branch to collect changes first, so the checks happen on each PR, before
the merge.

## The steps

1. **Branch from `main`** and open the PR against `main`. Keep it a draft
   while you or an agent are still pushing: the product check runs on
   every push to a PR that isn't a draft.
2. **CI runs on the PR:** lint and unit tests, the Playwright E2E suite
   (desktop, Pixel 5, iPhone WebKit), the release gate and a Firebase
   preview. The preview link appears in the PR. It builds against the dev
   project (Stripe test mode) and expires after three days; push or re-run
   to renew it.
3. **The product check** starts by itself once the preview is up, if the PR
   touches a product area. An agent walks the affected flows on the preview
   and in production and posts one comment: `ship` or `hold`, flow by flow.
   See "The three checks" below.
4. **The iOS check**, if the PR touches the PDF, file import, sharing or the
   AI: run it in the iOS Simulator (docs/ios-validation.md) and add this
   line to the PR description, naming the commit you checked:

   ```
   iOS check: @ <commit> — ship
   ```

   The release gate reads it. If a later commit touches those areas again,
   check again.
5. **Backend changes:** before the product check runs on a PR that changes
   `functions/` or `firestore.rules`, run "Deploy to Firebase Hosting on
   merge" (`deployment-dev.yml`) by hand on the PR's branch. That deploys
   the PR's functions to the dev project, so its preview uses them. Say so
   in the team chat: the dev project has one set of functions, shared by
   every preview. Re-run the workflow on `main` when you're done.
6. **New features:** post the preview link in the team chat and ask for
   feedback before merging. Fixes and small improvements don't need it.
7. **Merge when it's finished** and the checks are green. Anyone can merge
   their own PR. A merge is a release, so merge only what can go live now.

## The three checks

| Check | Where | Decides | Varies between runs? |
| --- | --- | --- | --- |
| **Release gate** (`release-gate.yml`) | CI, this repo | No GA4 event disappears; a PR touching the PDF, import, sharing or the AI names the iOS check that ran on one of its commits | No: a script (`scripts/release-check/gate.mjs`) with its own tests. Its list of product areas can miss a file. |
| **Product check** (`product-check` status) | CI, `whatsanalyze-internal` | Does the product still work and do what it promises, compared with production? Does the change fit the team's decisions and numbers? | Yes, it's an agent. See below. |
| **iOS check** (the line in the PR) | A Mac with the iOS Simulator | Print, download, share and the file picker in iOS Safari, which no CI browser has | The gate checks only that it was stated, on which commit. |

Tests and E2E cover the code. The product check covers what tests miss: a
PDF without the chat's letters, a button that's gone, a promise the page
doesn't keep, chat text going somewhere new.

### The product check

For a PR that touches a product area (money pages, PDF, file import,
sharing, AI, Wrapped, backend), an agent with a headless browser:

1. walks the flows that area needs (listed in
   `scripts/release-check/pr-facts.mjs`) on the preview and on
   whatsanalyze.com, at phone and desktop size, with the made-up chats in
   `tests/fixtures/`;
2. opens the outputs: the downloaded PDF, the AI reading, the share link;
3. watches the console and where requests go;
4. judges the change against the team's decisions, findings and strategy
   in the private repo.

It runs in the private repo because it reads figures that must not reach
this repo's public logs. Here you see its comment and the `product-check`
status; the partners can open the run for screenshots and the context
review. PRs that touch no product area get the status at once. Its rules
are in `whatsanalyze-internal/ops/product-check/`.

How it deals with answers that vary from run to run:

- **The plan is fixed.** The flows come from a script on `main`, not from
  the agent or the PR.
- **Hold only with evidence.** A hold needs one of six rules (a regression
  against production, a broken flow, a broken promise, privacy, a team
  decision, a money page without a case), the URL, the steps and a
  screenshot. Doubt is a note.
- **Holds must reproduce.** A second, independent pass re-walks each
  blocking finding. Only what happens again blocks.
- **One commit, one verdict.** Every push starts a new check; an old verdict
  never counts for new code.
- **People decide.** A partner can add the `release-override` label to
  merge anyway; GitHub shows who added it.
- **No figures in public.** Public text with an amount, a percentage or a
  count of people or sales is withheld from the comment.
- **Calibrate first.** For the first two weeks the `product-check` status
  is visible but not required. The partners note in the private repo
  whether its holds were right, then make it required.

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

## What GitHub enforces on `main`

- No force pushes and no direct pushes, also for admins: every change
  comes through a PR.
- Required checks: `lint-and-prettify`, `e2e` and `release-gate`; after the
  calibration also `product-check`.
- No approvals are required. Ask for one when you want a second look.

## When something breaks in production

Revert the PR on GitHub ("Revert" button on the merged PR) and merge the
revert: that is the fastest way back. Then fix it in a new PR.
