# TODO: switching to "main is production"

Repo settings and one-off steps that the PR introducing
`docs/release-process.md` can't make itself. An admin of
`SpiritFour/whatsanalyze` does them in this order. Tick them off here, and
delete this file in the last step.

No new secrets are needed: the AI review runs locally, and the gate uses the
workflow's own `GITHUB_TOKEN`.

## 1. Merge the workflow PR into `dev`

- [ ] `dev`'s branch protection requires the check `lint-and-prettify`,
      which this PR replaces with `ci`. In Settings → Branches → `dev`,
      swap `lint-and-prettify` for `ci` before merging, or merge with your
      admin bypass.

## 2. The last release: `dev` → `main`

- [ ] Run the release check (`.claude/skills/release-check/SKILL.md`) on a
      Mac, then open and merge the "release: …" PR from `dev` into `main`.
      Use a **merge commit**, so `main` gets `dev`'s history.
- [ ] Check that "Build and Deploy" and "Deploy to Firebase Hosting on
      merge" both passed on `main`:
      `gh run list --branch main --limit 4`.

## 3. Settings

1. [ ] **Default branch → `main`** (Settings → General → Default branch).
       From then on `issue_comment` runs the AI review gate from `main`.
2. [ ] **Retarget the open PRs** from `dev` to `main`. Do this before
       deleting `dev`, which would close them:

       ```bash
       for n in $(gh api 'repos/SpiritFour/whatsanalyze/pulls?base=dev&state=open&per_page=100' --jq '.[].number'); do
         gh api -X PATCH repos/SpiritFour/whatsanalyze/pulls/$n -f base=main --jq '"#\(.number) → \(.base.ref)"'
       done
       ```

3. [ ] **Create the override label:**

       ```bash
       gh api repos/SpiritFour/whatsanalyze/labels -f name=release-override \
         -f color=B60205 -f description="A partner merges despite a HOLD or a failed release gate"
       ```

4. [ ] **Merge buttons:** merge commits (keep stacked PRs intact) and
       squash (one commit for a single PR), no rebase merges; auto-merge on;
       PR title and description as the commit message:

       ```bash
       gh api -X PATCH repos/SpiritFour/whatsanalyze \
         -F allow_merge_commit=true -F allow_rebase_merge=false \
         -F allow_squash_merge=true -F allow_auto_merge=true \
         -F delete_branch_on_merge=true -F allow_update_branch=true \
         -f squash_merge_commit_title=PR_TITLE -f squash_merge_commit_message=PR_BODY \
         -f merge_commit_title=PR_TITLE -f merge_commit_message=PR_BODY
       ```

5. [ ] **Protect `main` with the ruleset** in `.github/rulesets/main.json`.
       It requires `ci`, `e2e`, `release-gate` and `ai-review`, all from
       GitHub Actions; allows merge commits and squashes; blocks force pushes and deletion;
       lets admins bypass:

       ```bash
       gh api -X POST repos/SpiritFour/whatsanalyze/rulesets --input .github/rulesets/main.json
       ```

       Then remove any classic branch protection rule on `main` (Settings
       → Branches), so the two don't disagree. The ruleset replaces it.
6. [ ] **Try the gate on a real PR:** run the `pr-review` skill on one of
       the retargeted PRs and `pnpm ai-review <N> <file>`. The `ai-review`
       status must turn green within a minute. Push a commit: it must go
       back to pending.

## 4. Archive `dev`

- [ ] Tag its last commit: `git fetch origin && git tag archive/dev origin/dev && git push origin archive/dev`.
- [ ] Lock it for a week: Settings → Branches → `dev` → "Lock branch"
      (read-only).
- [ ] After that week: `git push origin --delete dev`, and remove its
      protection rule.
- [ ] Everyone: `git fetch --prune`, branch from `main`, and fix agent
      memories or local notes that still say "PR into dev".

## 5. The dev Firebase project

- [ ] Run "Deploy to Firebase Hosting on merge" once on `main` (Actions →
      the workflow → Run workflow → `main`), so the dev site and the dev
      project's functions match production.

## 6. iOS Safari in CI

- [ ] Run "iOS Safari" by hand once (Actions → iOS Safari → Run workflow).
      Its first step lists the runner's Xcode and simulator runtimes. The
      scripted checks need an **iOS 26** simulator (iOS 27 Safari has no
      Remote Automation). If the `macos-26` image has none, pin an image or
      Xcode that has one in `ios-safari.yml`.
- [ ] After two weeks of reliable runs, add `ios-safari` to the required
      checks in `.github/rulesets/main.json` and update the ruleset:
      `gh api -X PUT repos/SpiritFour/whatsanalyze/rulesets/<id> --input .github/rulesets/main.json`.

## 7. Housekeeping

- [ ] `localhost-key.pem` and `rootCA.txt` are committed to this public
      repo. If they are only the self-signed localhost certificate, that's
      harmless. If `rootCA.txt` is a mkcert root CA that anyone's machine
      trusts, revoke it there (`mkcert -uninstall`), make a new one, and
      keep the files out of git.
- [ ] There are about 37 branches. Delete the merged and stale ones.
- [ ] Record the change in `whatsanalyze-internal/decisions/decisions.md`
      with who agreed (a draft entry is there).
- [ ] Delete this file.
