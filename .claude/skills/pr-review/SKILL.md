---
name: pr-review
description: The local AI review every PR needs before it can merge into main (production). Reviews the PR's head commit on this machine (diff, tests, flows in a browser, iOS Simulator when needed, the team's decisions) and posts the heartbeat comment that sets the required `ai-review` status. Use it when someone asks to review a PR, to make a PR mergeable, or when the `ai-review` check is pending or stale after a push.
---

# PR review

`main` is production: a merge goes live within minutes. Before a PR can
merge, the `ai-review` status must be green. It is set by
`.github/workflows/ai-review.yml` from a comment that **this review** posts.
The review runs here, on your machine, with your own agent: nothing runs in
CI and no API key is involved.

The comment counts for one commit. Review the PR's **head commit**, and do
it again after every push.

## 0. Check out the head

```bash
git fetch origin
gh pr checkout <N>            # or: git switch --detach <head sha>
git status --short            # must be clean
gh pr view <N> --json headRefOid,baseRefName,title,body,isDraft
```

If it is a stacked PR (its base isn't `main`), review its own diff against
its base. The status carries over when the base PR merges and GitHub
retargets it to `main`, as long as its head commit stays the same.

## 1. Facts

```bash
pnpm pr-facts --base origin/<base> --head HEAD
```

This says, for certain, which product areas the PR touches, which flows to
walk for them, whether it needs the iOS check, and which GA4 events it adds
or removes. Take them as given.

Then read:

- the PR title and description, and the **whole diff**
  (`git diff origin/<base>...HEAD`);
- `../whatsanalyze-internal/CLAUDE.md`, then
  `../whatsanalyze-internal/ops/pr-review.md` (the team's review rules and
  what to judge against), then `decisions/decisions.md` and the newest
  findings and strategy files that concern the touched areas. If the
  private repo isn't cloned next to this one, say so in the notes and leave
  `decisions` unticked.

## 2. Run

```bash
pnpm lint && pnpm format:check
pnpm test && pnpm test:scripts
pnpm build:e2e && pnpm test:generated
pnpm test:e2e tests/e2e/<spec>.spec.js   # the specs of the touched areas
```

CI runs the full e2e suite. Here, run the specs that cover what the PR
changes. If a feature it touches has no test, the PR should add one.

## 3. Walk the flows

Serve the build (`pnpm serve:e2e`, port 4173) or open the PR's Firebase
preview (linked in the PR). Walk every flow `pr-facts` lists, at phone size
(393×852) and desktop, with the made-up chats in `tests/fixtures/`. Open
the outputs: the PDF, the AI reading, the share link and image. Watch the
console and where requests go. Compare with https://whatsanalyze.com, but
**only look** there: no checkout, AI reading or share link in production.
Never type payment details. Never use a real person's chat.

Don't stop at typical values: try the longest text the PR's fields or models
may return, long names and a big group. If the PR changes `functions/`, the
preview still calls the dev project's old functions: run "Deploy to Firebase
Hosting on merge" by hand on the PR's branch (only its functions go to the
dev project) and walk the flow once against the real backend, not only the
mocked e2e answer (`docs/ios-validation.md`, "Before you hand a preview to
someone").

## 4. iOS, when `pr-facts` says it's needed

Follow `docs/ios-validation.md` (the "Validating on iOS" section of
`CLAUDE.md`): the scripted checks with `pnpm ios:web`, then the tapped
flows (print, download, share, file picker) with the iOS Simulator tool,
with a screenshot of each step. The `ios-safari` CI job runs the scripted
part too. The tapped part is only here.

If the PR handles taps, swipes or scrolling (the Wrapped story, a
carousel, anything with touch handlers), also walk the "Touch, swipe and
zoom" list in `docs/ios-validation.md` in the simulator.

Write the result as `ship @ <commit>` or `hold @ <commit>`, naming the
commit you checked. If later commits change an iOS area again, check again.
When it isn't needed: `not needed`.

## 5. Judge

Say **HOLD** only for something you saw yourself and could show again:

- **Regression:** something a visitor can see or do in production is gone
  or broken, and the PR doesn't list it under "Removed or replaced".
- **Broken flow:** a touched flow fails, or an output is wrong (a PDF
  without the chat's text, an AI reading in the wrong language, a share
  link that doesn't open).
- **Broken promise:** the page promises something the product doesn't do.
- **Privacy:** chat text, names or files go somewhere they didn't before,
  or tracking starts before consent where the page asks for it.
- **Decision:** the change goes against a recorded team decision.
- **Money page without a case:** `/`, `/subscribe`, the paywall, pricing
  texts, the PDF dialog or the AI analyzer change, and the PR doesn't say
  what it expects to move (with the numbers in a findings file in the
  private repo).

Anything you aren't sure of is a note. Looks, wording and slowness you
can't pin on the PR are notes.

## 6. Post

Write the result to a file outside the repo, or under `test-results/`,
which git ignores:

```json
{
  "verdict": "OK",
  "agent": "Claude Code",
  "ios": "not needed",
  "checks": {
    "diff": true, "removed": true, "tests": true, "flows": true,
    "ga4": true, "privacy": true, "public": true, "decisions": true
  },
  "notes": ["What changes for a visitor, and anything worth a look."],
  "ran": ["pnpm lint", "pnpm test", "pnpm test:e2e tests/e2e/pdf.spec.js"]
}
```

Tick a check only if you did it. Untick it and say why in the notes
otherwise. An OK needs every check. Then:

```bash
pnpm ai-review <N> test-results/ai-review-<N>.json --dry-run   # look at it
pnpm ai-review <N> test-results/ai-review-<N>.json
```

The script refuses to post if your checkout isn't the PR's head or has
uncommitted changes, if an OK has an unticked check, or if the text carries
a figure. It updates your earlier review comment instead of adding one. The
`ai-review` status follows within a minute.

**This repo is public.** Notes say effects in words, never revenue,
purchase, conversion or visitor numbers, prices, feedback or anything from
the private repo beyond the fact that a decision exists. Figures and
reasons go into a findings file in `../whatsanalyze-internal`.

## When the review finds problems

Fix them on the PR (or ask its author), push, and review the new head. Don't
post OK for a commit you haven't reviewed. A partner, not an agent, may add
the `release-override` label to merge over a HOLD.
