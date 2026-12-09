---
name: release-check
description: Deep manual check of a PR before it goes live (a merge into main is a release), including the iOS check. Validates the change on the web, in iOS Safari and with real content through the paid outputs, then asks whether it is sound, fits the other open PRs, and whether something else should come first. The product check in CI covers most PRs; use this for big or risky changes, when the product check holds and needs digging, or when someone asks to release, merge or check a PR by hand.
---

# Release check: PR → main

`main` is production (GitHub Pages), and a merge into it goes live within
minutes. There is no `dev` branch collecting changes first. Before a PR
merges, this check answers two questions:

1. **Does it work?** On a real build, on a phone, in iOS Safari, with
   real-looking content through every paid output, not only the happy path
   the PR's own tests cover.
2. **Is it right?** Is the change sound and backed by data or a decision?
   Does it fit with what is live and with the other open PRs? Is there
   something more important that should go first or instead?

Most PRs don't need this by hand: the product check in CI walks the
affected flows on the preview and judges them with the team's context, and
the iOS check covers iOS Safari (`docs/release-process.md`). Run this full
check for big or risky changes, or when the product check holds and you
need to dig. Plan on up to two hours, most of it builds and test runs in
the background. Don't skip part C because A and B passed: the worst problems
found so far passed every test.

Business context (decisions, numbers, earlier findings) is in the private
repo `../whatsanalyze-internal`; read its `CLAUDE.md` first. **This repo is
public:** figures go into the private repo, and the PR describes
effects in words.

## 0. What goes live

```bash
git fetch origin
gh pr view <N> --json title,body,headRefName,baseRefName,files
git diff --stat origin/main...origin/<branch> | tail -1
gh pr list --base main --state open        # what else is about to land
```

For stacked PRs, check the top of the stack: its branch holds the PRs
below it. Each PR still gets its own line in its description.

Read the product check's comment on the PR first: its failed flows, notes
and "Not checked" list are where to start. Then read the PR's
description (and those of the PRs below it in a stack) and note:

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

Work on a clean local build of the PR's branch, merged with the newest
`origin/main`, in its own worktree: that is what will go live.

```bash
git worktree add ../wa-release-check origin/<branch>
cd ../wa-release-check && git merge --no-edit origin/main
```

The PR preview (the link in the PR) is a real hosted build against the dev
project. If the PR changes `functions/` or `firestore.rules`, its functions
are only there after someone ran `deployment-dev.yml` on the PR's branch:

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
4. Every new page, language and messenger the PR adds.

**iOS Safari,** following `docs/ios-validation.md`:

```bash
pnpm ios:web --device "iPhone 17 Pro"                     # scripted checks
pnpm ios:web --checks none --stage-fixtures --open /       # then tap through
```

Tap the file picker, the PDF download, print and share by hand, and take a
screenshot of each step. Copy any extra fixture into the folder the script
prints ("fixtures in Files > On My iPhone").

**Real content through every paid output.** For each new kind of input the
PR adds (a messenger, a language, a script, a file format), take a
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

Go through this list for every full check and write down each answer, even
when it's "fine".

- **Promises match the product.** Upload boxes, headlines and FAQs say
  what the site now supports ("works with …", languages, "nothing is
  uploaded"). Every promise holds for the new audience too.
- **GA4.** No event or parameter was removed or renamed. Calls that moved
  into shared code don't count as removed. List the new events, because
  the next findings will need them.
  `git diff origin/main...HEAD -- '*.vue' '*.ts' '*.js' | grep -E "^-.*analytics[A-Za-z]*\.[a-zA-Z]+\("`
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

Step back from the diff. For the PR (and each PR below it in a stack):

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
   a conversation among the four of you, not a merge.
5. **Fit:** does it work with what is live and with the other open PRs?
   - A new audience invited before the paid outputs work for them.
   - Two PRs reshaping the same page differently.
   - A tracking change going live at the same time as the thing it should
     measure.
6. **Demand:** for any bet on a new audience (messenger, language,
   country), check the data.
   - Our own Search Console and GA4: `../whatsanalyze-internal/metrics/README.md`;
     a human runs the scripts.
   - Google Trends in the browser: compare within one query only. On a 429,
     open trends.google.com first, then retry. Never get around a CAPTCHA.
   - Public user numbers.
7. **Opportunity:** set the PR against the newest findings and
   strategy. Is the biggest known leak or the top priority there addressed
   or ignored? Is there something that should ship before this, or
   instead? Name it as a follow-up; don't build it into this PR.

## Verdict and write-up

Put the verdict in the PR description, in words and without figures. If
you ran the iOS part, start with the line the release gate reads, naming
the commit you checked:

```
iOS check: @ <commit> — ship
Checked: clean build merged with main, E2E (all three projects), iOS
Simulator (scripted, and PDF/share by hand), the Japanese LINE fixture
through results, PDF and AI. Not run: …
```

- **Verdict:** ship, ship after a named fix, or hold.
- **What was checked and how:** commands and devices, with pass and fail
  counts.
- **Blockers,** with evidence (screenshots, the failing step).
- **Should fix soon,** and what's fine.
- **Part C** answers, in words.

When figures are involved (a money page, a demand check, page weight that
matters) or there's a blocker worth remembering, also write
`../whatsanalyze-internal/metrics/findings/findings-release-check-<topic>-<date>.md`
with frontmatter like the other findings and add it to `index.md`. The
public PR doesn't link it. Note process problems there too.

Blockers are fixed in the same PR, or in a PR stacked below it, before the
merge. Larger follow-ups become issues or their own PRs, not part of this
one.

## The merge

Only after the verdict is "ship":

1. A partner merges, or tells their agent to. Agents don't merge into
   `main` on their own.
2. Afterwards, check that "Build and Deploy" and "Deploy to Firebase
   Hosting on merge" passed (`gh run list --branch main --limit 3`). Open
   the changed routes on https://whatsanalyze.com and check one key flow on
   a phone.
3. If production broke, revert the PR on GitHub and merge the revert, then
   fix it in a new PR.
