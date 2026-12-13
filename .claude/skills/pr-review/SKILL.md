---
name: pr-review
description: The local AI review every PR needs before it can merge into main (production). Checks only what the PR changes, tries only the parts it affects, and posts the comment that sets the required `ai-review` status. Use it when someone asks to review a PR, or when the `ai-review` check is pending.
---

# PR review

`main` is production. A PR merges only with a green `ai-review` status,
which the gate sets from the comment this review posts.

Review **only what the PR changes**, and try **only the parts those changes
affect**. Keep it short.

**Don't check:** lint, unit tests, the build, e2e and the scripted iOS
Safari checks (CI runs them); pages and flows the diff doesn't touch; code
style and wording taste.

## 1. Read the change

```bash
gh pr checkout <N> && git status --short     # clean, at the PR's head
pnpm pr-facts --base origin/<base> --head HEAD # which areas and flows it touches
git diff origin/<base>...HEAD                  # <base>: main, or the branch below in a stack
```

For each changed file, ask: what does a visitor see or do differently now?
Read `../whatsanalyze-internal/decisions/decisions.md` only for the lines
about the touched areas (if that repo isn't cloned, say so in the notes).
Glance at the PR's checks: a red one needs a reason.

## 2. Try the affected parts

Open the PR's preview (linked in the PR). Try only the flows `pr-facts`
lists for the touched areas, on a phone size and on desktop, with a made-up
chat from `tests/fixtures/`. If the change produces something (a PDF, an AI
reading, a share link or picture), open it. If `pr-facts` says iOS, tap the
affected one of print, download or share in the iOS Simulator
(docs/ios-validation.md) or on a phone. Never buy, share or run the AI on
whatsanalyze.com.

A docs, test or CI change has nothing to try: say so.

## 3. Verdict

**HOLD** only for a problem you saw and can show:

- a changed flow or its output is broken;
- chat content goes somewhere new, or tracking starts before consent;
- the diff adds a secret, personal data, a real chat or business figures
  (the repo is public);
- it contradicts a line in `decisions.md`.

Otherwise **OK**. Alert only when a person should stop and confirm the
intent, one line each at the top of the notes:

```
🚨 Ensure this was changed on purpose: <what changed, in a few words>
```

Alert, don't hold, when the PR:

- removes or hides something visitors have today;
- changes what a money page says or does: `/`, `/subscribe`, the paywall,
  prices or pricing text, the PDF dialog, the AI analyzer;
- removes or renames a GA4 event;
- changes something outside what its title says.

Don't alert on an obvious improvement whose reason is clear without asking:
a page translated into its own language, a typo or broken link fixed,
unused code or keys removed, a test or CI fix. A French page showing French
needs no alert, even on a money page.

## 4. Post

Write the notes to `test-results/review-<N>.md` (git ignores it): the
alerts, if any, then at most two short lines: what changes for a visitor
(or "nothing") and what you tried. Add a line only for a changed feature
that has no test, or a check you couldn't do. Words only, no figures or
private details: the comment is public.

```bash
pnpm ai-review <N> OK test-results/review-<N>.md     # or HOLD
```

The status follows within a minute, and shows ⚠ when there are alerts.
It stays valid until a later commit changes product code in the PR; then
review again. Only a partner may add the `release-override` label to merge
over a HOLD.
