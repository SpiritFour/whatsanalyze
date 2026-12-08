# whatsanalyze

## Branches

- `dev` is the main working branch. Start new branches from `dev` and open
  pull requests against `dev`, not `main`.
- `main` is only updated by merging `dev` into it (release merges).

## Guardrails

Four people build this with different agents. These rules keep one agent
from quietly undoing what another person decided. Decisions, numbers and
other business context live in the private repo
`SpiritFour/whatsanalyze-internal`; clone it next to this one
(`../whatsanalyze-internal`) and read its `CLAUDE.md`.

- **Keep what you didn't mean to change.** Before opening a PR, compare what
  a user could see and use before and after: buttons, sections, links, the
  sample chat, GA4 events. List anything removed under "Removed or replaced"
  in the PR. When you touch a feature that has no test, add one.
- **Numbers before changing the money pages.** `/`, `/subscribe`, the
  paywall and pricing texts, the PDF dialog and the AI analyzer earn the
  revenue, and `/` brings most of the search traffic. Before changing their
  order, wording, nudging or prices, pull the current numbers
  (docs/agent-setup.md) into a findings file in `../whatsanalyze-internal`,
  and write in the PR what you expect to move and why.
- **Don't remove or rename GA4 events or their parameters.** Reports and the
  release reviews depend on them. Add new ones instead.
- **Decisions live in `../whatsanalyze-internal/decisions/decisions.md`.**
  Don't reverse one in code; raise it with the others. Record new product
  decisions there with the date and who decided. Price changes need three of
  the four partners.
- **Anyone can decide, if the PR carries the case.** There are no code
  owners: each of the four may change any part and merge it, once the PR
  states the reasoning, the expected effect and what it removes.
- **Production data is read-only for agents.** GA4, Search Console, Sentry,
  Stripe live mode and the production Firebase project are for reading.
  Writes go to Stripe test mode and the dev Firebase project. No refunds,
  cancellations or price changes by an agent. Never paste customer emails,
  chat text or payment details into issues, PRs or chats.
- **This repo is public.** Commits, code comments, PRs and issues are open
  to anyone. Keep revenue, purchase, conversion and checkout figures, user
  feedback, legal or compliance assessments and partners' personal or tax
  details out of them. Put those in `../whatsanalyze-internal`, and describe
  the expected effect in the PR in words.
- **Secrets stay out of the repo.** They live in GitHub secrets, Firebase
  secrets and Bitwarden, never in `.mcp.json`, `.env` files or docs.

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
