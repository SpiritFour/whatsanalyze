# TODO: switching to "main is production"

What's left of the switch to `main` as the only long-lived branch. An admin
of `SpiritFour/whatsanalyze` does these. Tick them off here, and delete this
file in the last step.

Done: the workflows, the `main` ruleset (`.github/rulesets/main.json`), the
merge buttons, the `release-override` label, the last release from `dev`,
retargeting the open PRs, deleting `dev` (its last commit, `a04b7d3`, is in
`main`'s history), the dev Firebase deploy from `main`, and a first green
iOS Safari run.

## 1. Merge settings

- [ ] Optional: turn on auto-merge and "Always suggest updating pull request
      branches":

      ```bash
      gh api -X PATCH repos/SpiritFour/whatsanalyze \
        -F allow_auto_merge=true -F allow_update_branch=true
      ```

## 2. iOS Safari as a required check

- [ ] After two weeks of reliable runs, add `ios-safari` to the required
      checks in `.github/rulesets/main.json` and update the ruleset:
      `gh api -X PUT repos/SpiritFour/whatsanalyze/rulesets/<id> --input .github/rulesets/main.json`.
      macOS runners are sometimes scarce: a run that waits too long for one
      is cancelled, and a re-run fixes it.

## 3. Housekeeping

- [ ] `localhost-key.pem` and `rootCA.txt` are committed to this public
      repo. If `rootCA.txt` is a mkcert root CA that someone's machine
      trusts, revoke it there (`mkcert -uninstall`), make a new one, and
      keep the files out of git.
- [ ] Delete merged and stale branches.
- [ ] Record the change in `whatsanalyze-internal/decisions/decisions.md`
      with who agreed (a draft entry is on the branch
      `claude/whatsanalyze-workflow-upgrade-6b9mpq` there).
- [ ] Delete this file.
