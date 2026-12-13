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
- For the scripted checks, an **iOS 26 simulator** (Xcode > Settings >
  Components). Safari in iOS 27 simulators doesn't accept WebDriver: it has
  no Remote Automation switch. Pass `--device "iPhone 17 Pro"` (or set
  `IOS_SIM_DEVICE`). Use iOS 27 for the tapped flows below.

## The website in Simulator Safari

```bash
pnpm build:e2e        # once per change: the static site in dist/
pnpm ios:web          # or: make ios-web
```

This serves `dist/` over http on port 4380, boots a simulator (or reuses a
booted one), opens the site with `xcrun simctl openurl`, and runs checks in
the real Safari through `safaridriver`. Each check writes screenshots of the
whole screen, native sheets included, plus a `report.md`, to
`test-results/ios-sim/<time>/`. **Look at the screenshots.** A check can pass
while the page looks wrong.

| Check | What it proves | How |
|---|---|---|
| `big-chat` | A 40,000-message chat is analysed, and the tab's memory stays under 1500 MB. | scripted |
| `ai-start` | The on-device AI starts, or says why it can't. In the simulator, WebGPU has no adapter, so the card must say so. | scripted |
| `pdf-print` | In the PDF tool, the first tap on Print makes the PDF and the button says "Open PDF to print". The second tap opens the share sheet with the PDF. No tab opens early, and no about:blank tab is left (#554). | tapped |
| `pdf-download` | In the PDF tool, the first tap on the free preview's Download makes the PDF and the button says "Save PDF". The second tap opens the share sheet with the PDF, and its Save to Files puts the PDF in Files (#570). A one-tap download fails: Safari on an iPhone shows the PDF in place of the page and saves nothing. | real taps: `safari-taps.sh` (CI job `taps`) |
| `share` | A results card's share button opens the share sheet with an image. | tapped |
| `voice` | Voice messages as text with the real speech model, as a Pro user: the card offers the download for this device (without WebGPU, the CPU's 77 MB), the transcription runs in Safari and the text is shown under each voice message. The voice messages are made up and spoken by macOS for each run. Not in the default run (a 77 MB download): `--checks voice`. | scripted |

**The tapped flows need real taps.** The share sheet only opens on a real
user gesture. safaridriver loads pages and runs scripts in Simulator Safari,
but its taps never complete there. A WebDriver session also blocks taps from
outside. So these checks report **blocked** when run through `ios:web`.

**Download is scripted with real taps.** `scripts/ios-sim/safari-taps.sh`
drives Safari with XCUITest, whose taps are real gestures: it picks
`chat_example` in the native picker, taps the free preview's Download twice,
saves the PDF from the share sheet to Files and checks that it's there. It
needs no Remote Automation, so it runs on iOS 27 as well as 26, on its own
"Safari Taps" simulator in English. CI runs it as the `taps` job of
`ios-safari.yml`.

```bash
brew install xcodegen      # once
pnpm build:e2e && scripts/ios-sim/safari-taps.sh
```

Screenshots of each step land in
`test-results/ios-sim/taps-<time>/screenshots/`.

**Print and share are still tapped by hand.** Walk through them with the
iOS Simulator tool (Claude does this itself):

```bash
pnpm ios:web --checks none --stage-fixtures --open /tools/whatsapp-to-pdf/
```

`--stage-fixtures` copies `tests/fixtures/*.txt` to Files > On My iPhone.
Then tap: Create my PDF > Skip to upload > Select Chat File > Browse > On My
iPhone > `chat_example`, and Skip at "Which one is you?". Take a screenshot
of each step (`xcrun simctl io booted screenshot <file>`).

- **Print:** scroll to Print > tap > wait for "Open PDF to print" > tap.
  The share sheet must show the PDF, and its Print must open a print
  preview of every page.
- **Share:** a results card's share button > tap. The share sheet must show
  the image.

Options:

```bash
pnpm ios:web --checks big-chat           # some checks
pnpm ios:web --checks voice              # voice messages with the real model
pnpm ios:web --checks voice --voice-model small   # with "More accurate"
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
- The scripted checks put the chat in from a script, not through the native
  file picker. `safari-taps.sh` and the hand-tapped flows go through the
  real picker.

The cheap layer stays in CI: Playwright's e2e tests (`pnpm test:e2e`) run on
every PR, and `ios-safari.yml` runs the scripted simulator checks
(`big-chat`, `ai-start`) on a macOS runner for PRs that touch the PDF, file
import, sharing or the AI, plus the PDF download with real taps (`taps`).
Before merging, tap through print or share when the PR changes that path,
and the file picker when it changes an `accept` attribute or the upload
input. Desktop WebKit can't stand in for these: iOS fails differently there
(#554) or greys out files the `accept` list doesn't match.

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

The scripted checks (`big-chat`, `ai-start`) and the PDF download with real
taps run in CI (`ios-safari.yml`, jobs `simulator` and `taps`). When they
pass, they need no further check. When one fails, read the job summary and
the screenshots in the `ios-safari-*` artifacts. Run them locally only to
debug a failure.

The hand-tapped flows are yours, and only for what the PR changes: print or
share when it changes that path, and the file picker when it changes an
`accept` attribute or the upload input. Do this yourself, and don't ask a
person to check on a phone. Build the current checkout with
`pnpm build:e2e`, then drive the simulator with the iOS Simulator tool
(tap, swipe, screenshot) after
`pnpm ios:web --checks none --stage-fixtures --open <path>`, then fix and
run it again. `voice` is scripted but not in CI (a 77 MB download): run
`--checks voice` when a PR touches voice messages. For the app,
`scripts/sim.sh test`.
