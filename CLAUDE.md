# whatsanalyze

## Branches

- `dev` is the main working branch. Start new branches from `dev` and open
  pull requests against `dev`, not `main`.
- `main` is only updated by merging `dev` into it (release merges).

## Validating on iOS

Anything that touches printing, PDF download, the share sheet, file import,
big chats or the on-device AI behaves differently in iOS Safari. Check it in
the iOS Simulator yourself, don't ask someone to try it on a phone:

```bash
pnpm build:e2e && pnpm ios:web --device "iPhone 17 Pro"   # scripted checks
pnpm ios:web --checks none --stage-fixtures --open /path/  # then tap it through
```

Read `test-results/ios-sim/<time>/report.md` and look at the screenshots.
Print, download and share need real taps, which WebDriver can't deliver in
the simulator. Walk those flows with the iOS Simulator tool and take a
screenshot of each step.
Then fix and run it again. For the iOS app (`../whatsanalyze-ios`), use
`scripts/sim.sh test`. The full guide, with setup and limits, is in
docs/ios-validation.md.

- Simulator Safari needs http, so use `nuxt dev --no-https` (`--serve dev`).
- Port 4173 belongs to Playwright, and the simulator site uses 4380.
- Never use a real person's chat as a fixture. The made-up ones are in
  `tests/fixtures/`.
