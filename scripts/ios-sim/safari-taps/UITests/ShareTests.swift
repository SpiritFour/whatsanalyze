import XCTest

/// share with a real tap: on the home page's sample chat, a results card's
/// share button opens the share sheet with the card as an image.
final class ShareTests: SafariTapsCase {
  func testResultsCardSharesAnImage() throws {
    open("/")
    shot("opened")

    // Tap until the sample chat loads: a tap before hydration does nothing.
    // The page's own Share buttons, not Safari's.
    let share = safari.webViews.buttons.matching(
      NSPredicate(format: "label == 'Share'")
    ).firstMatch
    let sample = find("See a sample chat", timeout: 60)
    for _ in 0..<4 where sample.exists && !share.exists {
      closeSafariTip()
      if sample.isHittable { tap(sample) }
      _ = share.waitForExistence(timeout: 30)
    }
    for _ in 0..<20 where !(share.exists && share.isHittable) {
      scrollPage(down: true, by: 400)
    }
    shot("results")

    guard tapUntilShareSheet(share, shows: "Save Image") != nil else {
      shot("missing-share-sheet")
      return XCTFail("no share sheet with Save Image:\n\(safari.debugDescription)")
    }
    shot("share-sheet")
    closeShareSheet()
  }
}
