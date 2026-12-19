#!/usr/bin/env bash
# Real taps in the iOS Simulator's Safari (XCUITest), for the flows WebDriver
# can't tap: pdf-download (#570), pdf-print (#554), share and the Wrapped
# card then its link. Serves dist/ on 4380, stages the
# made-up chats in Files, runs the UI tests, then checks Files for the PDF.
#
#   pnpm build:e2e && scripts/ios-sim/safari-taps.sh
#   IOS_SIM_DEVICE=<udid> OUT=test-results/ios-sim/taps scripts/ios-sim/safari-taps.sh
set -euo pipefail

ROOT=$(cd "$(dirname "$0")/../.." && pwd)
PORT=${IOS_SIM_PORT:-4380}
OUT=${OUT:-$ROOT/test-results/ios-sim/taps-$(date +%Y%m%d-%H%M%S)}
mkdir -p "$OUT"

# The device: IOS_SIM_DEVICE, else our own "Safari Taps" iPhone on the newest
# iOS (English, and no one's settings changed), created on first use. Real
# taps don't need Remote Automation, so iOS 27 works here, unlike ios:web.
udid=${IOS_SIM_DEVICE:-}
if [ -z "$udid" ]; then
  udid=$(xcrun simctl list devices available -j | jq -r '[.devices[][] | select(.name == "Safari Taps")][0].udid // empty')
fi
if [ -z "$udid" ]; then
  runtime=$(xcrun simctl list runtimes -j | jq -c '[.runtimes[] | select(.isAvailable and .platform == "iOS")] | sort_by(.version | split(".") | map(tonumber)) | last // empty')
  test -n "$runtime" || { echo "No iOS simulator runtime (Xcode > Settings > Components)." >&2; exit 1; }
  # The newest "iPhone NN Pro" that runtime runs.
  type=$(jq -r '[.supportedDeviceTypes[] | select(.name | test("^iPhone [0-9]+ Pro$"))] | sort_by(.name | capture("(?<n>[0-9]+)").n | tonumber) | last | .identifier' <<<"$runtime")
  runtime=$(jq -r .identifier <<<"$runtime")
  udid=$(xcrun simctl create "Safari Taps" "$type" "$runtime")
fi
xcrun simctl boot "$udid" 2>/dev/null || true
xcrun simctl bootstatus "$udid" -b >/dev/null
# English, whatever the Mac's language: the tests find buttons by their labels.
if ! xcrun simctl spawn "$udid" defaults read -g AppleLanguages 2>/dev/null | grep -q '"en"'; then
  xcrun simctl spawn "$udid" defaults write -g AppleLanguages -array en
  xcrun simctl spawn "$udid" defaults write -g AppleLocale en_US
  xcrun simctl shutdown "$udid"
  xcrun simctl boot "$udid"
  xcrun simctl bootstatus "$udid" -b >/dev/null
fi
echo "device: $udid"
# CI boots it before the build, so it has settled by the time the tests run.
[ -n "${BOOT_ONLY:-}" ] && exit 0

# The site.
if ! curl -sf "http://localhost:$PORT" >/dev/null; then
  test -f "$ROOT/dist/index.html" || { echo "No dist/: run pnpm build:e2e first." >&2; exit 1; }
  (cd "$ROOT" && exec npx serve dist --listen "$PORT" --no-port-switching >/dev/null 2>&1) &
  server=$!
  trap 'pkill -P $server 2>/dev/null; kill $server 2>/dev/null || true' EXIT
  for _ in $(seq 60); do curl -sf "http://localhost:$PORT" >/dev/null && break; sleep 1; done
fi

# Files > On My iPhone: the made-up chats in, Downloads empty so an old PDF can't pass.
xcrun simctl launch "$udid" com.apple.DocumentsApp >/dev/null 2>&1 || true
sleep 3
xcrun simctl terminate "$udid" com.apple.DocumentsApp 2>/dev/null || true
storage="$(xcrun simctl get_app_container "$udid" com.apple.DocumentsApp groups \
  | awk -F'\t' '/LocalStorage/ {print $2}')/File Provider Storage"
mkdir -p "$storage/Downloads"
cp "$ROOT/tests/fixtures/chat_example.txt" "$storage/"
rm -f "$storage/Downloads/"*.pdf "$storage/"*.pdf
touch "$OUT/.started"

# Safari's first launch on a fresh simulator is slow enough that XCUITest's
# own launch times out: get it over with here.
xcrun simctl launch "$udid" com.apple.mobilesafari >/dev/null 2>&1 || true
sleep 5
xcrun simctl terminate "$udid" com.apple.mobilesafari 2>/dev/null || true

# The UI tests.
cd "$ROOT/scripts/ios-sim/safari-taps"
xcodegen generate --quiet
run_tests() {
  rm -rf "$OUT/SafariTaps.xcresult"
  status=0
  TEST_RUNNER_SITE_URL="http://localhost:$PORT" xcodebuild test \
    -project SafariTaps.xcodeproj -scheme SafariTaps \
    -destination "id=$udid" -derivedDataPath "$OUT/derived" \
    -resultBundlePath "$OUT/SafariTaps.xcresult" \
    CODE_SIGNING_ALLOWED=YES >"$OUT/xcodebuild.log" 2>&1 || status=$?
  grep -E "^Test Case|: error:" "$OUT/xcodebuild.log" | tail -20 || true
}
# The simulator failing to start Safari or the test runner is the runner's
# fault, not the code's: once more, and say so if it happens again.
infra='Failed to launch com.apple.mobilesafari|Timed out while (opening|launching)|Failed to (install|launch) the test runner|Test runner never began executing'
run_tests
if [ "$status" != 0 ] && grep -Eq "$infra" "$OUT/xcodebuild.log"; then
  echo "Simulator didn't start Safari or the test runner; retrying once." >&2
  cp "$OUT/xcodebuild.log" "$OUT/xcodebuild-1.log"
  xcrun simctl terminate "$udid" com.apple.mobilesafari 2>/dev/null || true
  run_tests
  if [ "$status" != 0 ] && grep -Eq "$infra" "$OUT/xcodebuild.log"; then
    echo "::error title=iOS runner infrastructure::The simulator didn't start Safari or the test runner, twice. Not the code: rerun the job."
  fi
fi

# The screenshots the tests took, as PNGs.
xcrun xcresulttool export attachments --path "$OUT/SafariTaps.xcresult" \
  --output-path "$OUT/screenshots" >/dev/null 2>&1 || true

# The PDF must be in Files.
pdf=$(find "$storage" -name '*.pdf' -newer "$OUT/.started" 2>/dev/null | head -1)
if [ -n "$pdf" ]; then
  echo "PDF in Files: ${pdf#"$storage"/} ($(du -k "$pdf" | cut -f1) kB)"
else
  echo "No PDF in Files > On My iPhone." >&2
  status=1
fi
echo "results: $OUT"
exit $status
