---
name: release-check
description: The deep manual check of a range of changes before they reach production (main), such as the last release of dev into main, a big or risky PR, or a stack of PRs. Validates every change on the web, in iOS Safari and with real content through the paid outputs. Then asks on a meta level whether each change is sound, whether the changes fit together, and whether something else should come first. Use it when someone asks for a full release check, to merge dev into main, or to dig into a PR the local AI review held. For the review every PR needs, use pr-review.
---

# Release check: dev → main

> **Workflow change.** `main` is becoming the only long-lived branch: PRs go
> to `main` and each gets the local AI review (`pr-review` skill,
> docs/release-process.md). This check stays the deep one. It is written for
> the last release of `dev` into `main`. For a big PR or a stack, read
> `origin/dev` below as the PR's head branch and skip the "release: …" PR
> steps.

`main` is production (GitHub Pages). `dev` collects merged PRs. Before a
"release: …" PR merges dev into main, this check answers two questions:

1. **Does it work?** On a real build, on a phone, in iOS Safari, with
   real-looking content through every paid output, not only the happy path
   the PR's own tests cover.
2. **Is it right?** Is each change sound and backed by data or a decision?
   Do the changes fit together? Is there something more important that
   should go first or instead?

Plan on about two hours, most of it builds and test runs in the
background. Don't skip part C because A and B passed: the worst problems
found so far passed every test.

Business context (decisions, numbers, earlier findings) is in the private
repo `../whatsanalyze-internal`; read its `CLAUDE.md` first. **This repo is
public:** figures go into the private repo, and the release PR describes
effects in words.

## 0. What is being released

```bash
git fetch origin
git log --oneline --first-parent origin/main..origin/dev   # the PRs in this release
git diff --stat origin/main origin/dev | tail -1
gh pr list --base dev --state open                         # what is not in it
```

For each PR in the release, read its description and note:

- **Unchecked parts:** anything under "Not checked yet", "Needs a human" or
  "Limits", or work that couldn't be run where it was built (often iOS).
  Those are yours now.
- **Removals:** what it removes or replaces, and which GA4 events it adds.
- **Money pages:** whether it touches `/`, `/subscribe`, the paywall, prices,
  the PDF dialog or the AI analyzer. Then the guardrails in `CLAUDE.md`
  require numbers in a findings file.

Then read `../whatsanalyze-internal/decisions/decisions.md` and the newest
files in `../whatsanalyze-internal/metrics/findings/` and `strategy/`.

## A. Does it work

Work on a clean local build of `origin/dev` in its own worktree. **Don't
judge the Firebase dev site**: a manual "Deploy to Firebase Hosting on
merge" run from a feature branch overwrites it. To see what it serves:

```bash
gh run list --workflow deployment-dev.yml --limit 3 --json headBranch,event,createdAt
```

Build and test. Use Node 22. After any text change, delete the cache, or
the build serves old translations:

```bash
rm -rf node_modules/.cache dist .output && pnpm build:e2e
npx jest --testPathIgnorePatterns "<rootDir>/node_modules/" "<rootDir>/tests/e2e/" "<rootDir>/.delta/" "<rootDir>/.claude/"
lsof -iTCP:4173 -sTCP:LISTEN          # must be free or this build
npx serve dist --listen 4173 --no-port-switching &
npx playwright test                    # desktop, Pixel 5, iPhone WebKit
```

- **Run the E2E suite alone,** not while the iOS checks or a browser load
  the same machine. Re-run failures with `npx playwright test --last-failed`.
- **Before calling a failure a regression,** run the same test three times
  (`--repeat-each=3`) on a build of `origin/main`. Fails there too: it's an
  old flake. Note it and move on.

**Walk the site yourself** at 393×852 (phone) and at desktop size. Check
the console for errors as you go.

1. Home: the first screen, the upload box and its help dialog.
2. The sample chat, then the results and the AI box.
3. The PDF dialog, `/subscribe` and Wrapped.
4. Every new page, language and messenger the release adds.

**iOS Safari,** following `docs/ios-validation.md`:

```bash
pnpm ios:web --device "iPhone 17 Pro"                     # scripted checks
pnpm ios:web --checks none --stage-fixtures --open /       # then tap through
```

Tap the file picker, the PDF download, print and share by hand, and take a
screenshot of each step. Copy any extra fixture into the folder the script
prints ("fixtures in Files > On My iPhone").

**Real content through every paid output.** For each new kind of input the
release adds (a messenger, a language, a script, a file format), take a
made-up fixture from `tests/fixtures/` all the way through:

- **Results:** charts, word cloud, emoji stats.
- **The PDF:** open the printed file, not just the preview. The preview
  uses the phone's fonts and can hide missing glyphs.
- **The AI reading:** the language it answers in. `AI_LANGUAGES` in
  `functions/src/ai/insights.ts` lists what the backend accepts.
- **Images:** the share image and the downloaded results image.
- **Names:** file names and titles.

Never use a real person's chat.

## B. Beyond the code

Go through this list for every release and write down each answer, even
when it's "fine".

- **Promises match the product.** Upload boxes, headlines and FAQs say
  what the site now supports ("works with …", languages, "nothing is
  uploaded"). Every promise holds for the new audience too.
- **GA4.** No event or parameter was removed or renamed. Calls that moved
  into shared code don't count as removed. List the new events, because
  the next findings will need them.
  `git diff origin/main origin/dev -- '*.vue' '*.ts' '*.js' | grep -E "^-.*analytics[A-Za-z]*\.[a-zA-Z]+\("`
- **Search.**
  - The home snippet stays WhatsApp-first (`utils/seoHome.spec.js`).
  - `dist/sitemap.xml` has the same pages in every language.
  - Canonical and hreflang are on new pages.
  - Firebase previews send `X-Robots-Tag: noindex`.
- **Page weight.** Compare with production; a jump on `/` costs phone
  visitors:
  `node scripts/release-check/page-weight.mjs https://whatsanalyze.com http://localhost:4173`
- **Translations.** Are new texts machine-made? Name the languages that need
  a native speaker, and say whether a wrong text would mislead about price,
  privacy or what the product does.
- **Privacy.** Check what is stored on the device, sent to third parties or
  shown before consent. Add new questions to
  `../whatsanalyze-internal/compliance/open-points.md`, not to the PR.
- **Money pages.** If changed, there's a findings file with numbers, and
  the PR states the expected effect.
- **Big chats.** The iOS `big-chat` check stays under its memory budget.

## C. Is it right (the meta level)

Step back from the diff. For each PR, then for the release as a whole:

1. **Why:** what problem does it solve, and where is that written down? A
   findings file, a decision, user feedback? "Seemed nice" is a finding
   too; write it down.
2. **Effect:**
   - What does it expect to move?
   - Which event will show it?
   - When will someone look?

   If nothing can measure the effect, say so.
3. **Removals:** what did it remove or push down, on purpose or not?
   Compare what a visitor sees and can do before and after.
4. **Decisions:** does it contradict anything in `decisions.md`? Then it's
   a conversation among the four of you, not a release.
5. **Fit:** do the changes work together?
   - A new audience invited before the paid outputs work for them.
   - Two PRs reshaping the same page differently.
   - A tracking change landing in the same release as the thing it should
     measure.
6. **Demand:** for any bet on a new audience (messenger, language,
   country), check the data.
   - Our own Search Console and GA4: `../whatsanalyze-internal/metrics/README.md`;
     a human runs the scripts.
   - Google Trends in the browser: compare within one query only. On a 429,
     open trends.google.com first, then retry. Never get around a CAPTCHA.
   - Public user numbers.
7. **Opportunity:** set the release against the newest findings and
   strategy. Is the biggest known leak or the top priority there addressed
   or ignored? Is there something that should ship before this, or
   instead? Name it as a follow-up; don't build it into the release.

## Verdict and write-up

Write `../whatsanalyze-internal/metrics/findings/findings-release-check-<date>.md`
with frontmatter like the other findings, and add it to `index.md`. Figures
go there. Structure:

- **Verdict:** ship, ship after a named fix, or hold.
- **What was checked and how:** commands and devices, with pass and fail
  counts.
- **Blockers,** with evidence (screenshots, the failing step).
- **Should fix soon,** and what's fine.
- **Part C** answers per PR, and for the release as a whole.
- **Process notes,** such as a dev site that serves something else.

Blockers become their own PRs against `dev`, each with its own session or
owner, before the release. Larger follow-ups become tasks, not part of the
release.

## The release itself

Only after the verdict is "ship" and a human agrees:

1. Open a PR from `dev` into `main` titled `release: <what changes, in
   words> (#PRs)`. List the PRs and what a visitor will notice, with no
   figures. Say which checks ran and which didn't.
2. A human merges it. Agents don't merge into `main`.
3. Afterwards, check that the "Build and Deploy" run on `main` passed
   (`gh run list --branch main --limit 2`). Open the new routes on
   https://whatsanalyze.com and check one key flow on a phone.
