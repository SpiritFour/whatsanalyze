# Validating on iOS without a phone

iOS Safari prints, downloads, shares, runs out of memory and runs WebGPU
differently from desktop Chrome. These commands run the site and the iOS app
in the iOS Simulator on a Mac, so you or Claude can check iOS behaviour before
anyone picks up a phone.

## What you need (once)

- A Mac with Xcode 27 (`xcodebuild -version`), selected with
  `sudo xcode-select -s /Applications/Xcode_27.2.app`, plus an iOS simulator
  runtime (Xcode > Settings > Components).
- Node 22 and pnpm 8 for this repo (see the README).
- For the app: `brew install xcodegen xcbeautify`, and
  [whatsanalyze-ios](https://github.com/SpiritFour/whatsanalyze-ios) cloned
  next to this repo (`../whatsanalyze-ios`). Keep both out of iCloud-synced
  folders: iCloud evicts files and builds stall.
- **iOS 27 simulators only:** turn on Settings > Apps > Safari > Advanced >
  Remote Automation once in that simulator. iOS 26 simulators get it from
  the script. Without it Safari refuses WebDriver, and the script says so.

## The website in Simulator Safari

```bash
pnpm build:e2e        # once per change: the static site in dist/
pnpm ios:web          # or: make ios-web
```

This serves `dist/` over http on port 4380, boots a simulator (or reuses a
booted one), opens the site with `xcrun simctl openurl`, and runs these
checks in the real Safari through `safaridriver`:

| Check | What it proves |
|---|---|
| `pdf-print` | In the PDF tool, the first tap on Print makes the PDF and turns the button into "Open PDF to print". The second tap opens the share sheet with the PDF. No tab opens early, and no about:blank tab is left (#554). |
| `pdf-download` | Download makes the PDF and leaves no blank tab. The screenshot shows iOS's download prompt. |
| `share` | A results card's share button opens the share sheet with an image. |
| `big-chat` | A 40,000-message chat is analysed, and the tab's memory stays under 1500 MB. |
| `ai-start` | The on-device AI finds a GPU and starts loading the model, or says why it can't. The download is stopped right after it starts. |

Each check writes screenshots of the whole screen, share sheets included, to
`test-results/ios-sim/<time>/`, with a `report.md`. **Look at the
screenshots.** A check can pass while the page looks wrong.

Options:

```bash
pnpm ios:web --checks pdf-print,share    # some checks
pnpm ios:web --checks none --open /wrapped/   # just open a page and screenshot it
pnpm ios:web --serve dev                 # nuxt dev (http) instead of dist/
pnpm ios:web --base-url https://whatsanalyze-80665--pr564-….web.app   # a PR preview
pnpm ios:web --device "iPhone 17 Pro"    # or IOS_SIM_DEVICE=<name|udid>
pnpm ios:web --big-chat-messages 80000 --memory-budget-mb 1500
```

Limits:

- The simulator runs on the Mac's memory. iOS kills tabs on a real iPhone
  long before the Mac would, so `big-chat` measures resident memory against
  a budget instead. A pass is a good sign, not a guarantee.
- WebGPU in the simulator runs on the Mac's GPU, so `ai-start` shows that
  the start works, not how fast the model runs on a phone.
- Checks pick the chat file from a script, not through the native file
  picker. To test the picker itself, tap through it with the iOS Simulator
  tool.

The cheap layer stays in CI: Playwright's e2e tests (`pnpm test:e2e`) run on
every PR into `dev`. Run the simulator checks before merging anything that
touches printing, downloads, sharing, file import or the on-device AI.

## The iOS app

From `../whatsanalyze-ios`:

```bash
scripts/sim.sh run                  # build without signing, install, launch
scripts/sim.sh test                 # UI smoke tests: sample chat → analysis → PDF → Wrapped → paywall
scripts/sim.sh import ../whatsanalyze/tests/fixtures/chat_example.txt
scripts/sim.sh screenshot
```

`test` exports a screenshot of every screen it visits to
`build/sim/screenshots/`. `import` places the chat where the share extension
places one, and the app takes it in when it comes to the front. Use the
made-up chats in `tests/fixtures/`, never a real person's chat.

On pull requests, the iOS repo's CI runs the same smoke tests on a macOS
runner, before anything reaches `main` and TestFlight.

## For Claude

Run the loop yourself, don't ask a person to check on a phone: build,
`pnpm ios:web` (or `scripts/sim.sh test`), read `report.md`, look at the
screenshots, fix, and run again. For anything the scripts don't cover, drive
the simulator with the iOS Simulator tool (tap, swipe, screenshot) after
`pnpm ios:web --checks none --open <path>`.
