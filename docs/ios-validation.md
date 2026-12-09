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
| `pdf-download` | In the PDF tool, the first tap on the free preview's Download makes the PDF and the button says "Save PDF". The second tap opens the share sheet with the PDF, and its Save to Files puts the PDF in Files (#570). A one-tap download fails: Safari on an iPhone shows the PDF in place of the page and saves nothing. | tapped |
| `share` | A results card's share button opens the share sheet with an image. | tapped |
| `voice` | Voice messages as text with the real speech model, as a Pro user: the card offers the download for this device (without WebGPU, the CPU's 77 MB), the transcription runs in Safari and the text is shown under each voice message. The voice messages are made up and spoken by macOS for each run. Not in the default run (a 77 MB download): `--checks voice`. | scripted |

**The tapped flows need real taps.** The share sheet only opens on a real
user gesture. safaridriver loads pages and runs scripts in Simulator Safari,
but its taps never complete there. A WebDriver session also blocks taps from
outside. So these checks report **blocked** when scripted. Walk through
them with the iOS Simulator tool instead (Claude does this itself):

```bash
pnpm ios:web --checks none --stage-fixtures --open /tools/whatsapp-to-pdf/
```

`--stage-fixtures` copies `tests/fixtures/*.txt` to Files > On My iPhone.
Then tap: Make my PDF > Select Chat File > Browse > `chat_example`. Take a
screenshot of each step (`xcrun simctl io booted screenshot <file>`).

- **Print:** scroll to Print > tap > wait for "Open PDF to print" > tap.
  The share sheet must show the PDF, and its Print must open a print
  preview of every page.
- **Download:** scroll to the free preview's Download > tap > wait for
  "Save PDF" > tap. The share sheet must show the PDF (about 1.5 MB for
  `chat_example`). Tap Save to Files > Downloads > Save. The page must stay
  where it was, and the PDF must land in Files > On My iPhone > Downloads.
  To check from the Mac, list the simulator's Files folder (empty Downloads
  before you start, so an old file can't pass):

  ```bash
  ls "$(xcrun simctl get_app_container booted com.apple.DocumentsApp groups \
    | awk '/LocalStorage/ {print $2}')/File Provider Storage/Downloads"
  ```

### Touch, swipe and zoom

Playwright can't show what iOS Safari does with touches: it doesn't zoom
on a double tap, has no edge swipe and no pinch. Anything that handles
taps, swipes or scrolling (the Wrapped story above all) needs this list in
the simulator, with a screenshot after each step. The header is the
reference: if it moves or grows, the page was zoomed or scrolled.

1. **Fast taps:** six taps in a row (send them in one go) move six slides,
   and nothing zooms (#635: two quick taps zoomed the story in).
2. **Swipe:** sideways in both directions, from the middle and from near
   the left edge. The page doesn't move.
3. **Swipe, then tap at once:** the tap still counts, once.
4. **Long press, then drag:** the story pauses and goes on; nothing jumps.
5. **Pinch in, then pan sideways twice quickly:** both pans go the whole
   way (#635: a too-broad guard cut them short).
6. **Double tap while zoomed in:** zooms back out.
7. **Reload mid-way:** what was on screen comes back, or is redone without
   a second charge.

A WebDriver session blocks taps from outside, so this can't be scripted
with `pnpm ios:web`; use the iOS Simulator tool (tap, `touch_path`,
`touch2_path`).

### Before you hand a preview to someone

- **Real backend, one real run.** A PR preview calls the dev project's
  functions. If the PR changes `functions/`, deploy them there first: run
  "Deploy to Firebase Hosting on merge" by hand on the PR's branch (it
  deploys only that PR's functions to the dev project; run it on `main`
  again afterwards). Then run the feature once yourself without mocks. The
  e2e tests answer the callable themselves, so they never see the real model
  (#635: the first try showed nothing, because dev still had the old
  function).
- **Limits, not typical values.** Try the longest text a field or model may
  return, the longest names, the biggest group. A caption of the allowed
  110 characters didn't fit the card's three lines (#635).
- **Test around a fix, not only the symptom.** After fixing a gesture or a
  flow, walk the ones next to it again.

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
  file picker. The tapped flows above go through the real picker.

The cheap layer stays in CI: Playwright's e2e tests (`pnpm test:e2e`) run on
every PR, and `ios-safari.yml` runs the scripted simulator checks
(`big-chat`, `ai-start`) on a macOS runner for PRs that touch the PDF, file
import, sharing or the AI. Run the tapped flows before merging anything that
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
