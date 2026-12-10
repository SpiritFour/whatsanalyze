---
name: pr-review
description: The local AI review every PR needs before it can merge into main (production). Reads the PR's diff against the team's decisions, walks the touched flows, and posts the comment that sets the required `ai-review` status. Use it when someone asks to review a PR, or when the `ai-review` check is pending.
---

# PR review

`main` is production. A PR merges only with a green `ai-review` status,
which the gate sets from the comment this review posts. CI already runs
lint, unit tests, the build, e2e and the scripted iOS Safari checks: don't
repeat them. This review is the judgment CI can't make.

## 1. Read

```bash
gh pr checkout <N> && git status --short     # clean, at the PR's head
pnpm pr-facts --base origin/main --head HEAD # touched areas, flows, GA4, iOS
```

Read the PR text and the whole diff. From `../whatsanalyze-internal`, read
`decisions/decisions.md` (and a findings file only if a decision links one
for the touched area). Look at the PR's checks: a red one is a HOLD until
it's explained.

## 2. Try it

Open the PR's preview (linked in the PR) and walk the flows `pr-facts`
lists, at phone size and desktop, with the made-up chats in
`tests/fixtures/`. Open what the flow produces (PDF, AI reading, share
link). If `pr-facts` says iOS: tap print, download and share in the iOS
Simulator (docs/ios-validation.md) or on a phone. Only look at
whatsanalyze.com, never buy, share or run the AI there.

## 3. Judge

HOLD only for something you saw and can show:

- something visitors have today is gone or broken, and the PR doesn't list
  it under "Removed or replaced";
- a touched flow or its output is broken;
- chat content goes somewhere new, or tracking starts before consent;
- it goes against a recorded decision;
- it changes a money page (`/`, `/subscribe`, paywall, prices, PDF dialog,
  AI analyzer) without saying what it expects to move.

Everything else is a note.

## 4. Post

Write a few lines to `test-results/review-<N>.md` (git ignores it): what
changes for a visitor, what you walked, anything worth a look. Words only,
no figures or private details: the comment is public.

```bash
pnpm ai-review <N> OK test-results/review-<N>.md     # or HOLD
```

The status follows within a minute. It stays valid until a later commit
changes product code in the PR; then review again. Only a partner may add
the `release-override` label to merge over a HOLD.
