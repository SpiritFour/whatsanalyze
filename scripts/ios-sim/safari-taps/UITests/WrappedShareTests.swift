import XCTest

/// The Wrapped finale with real taps: "Share my Wrapped" opens the share
/// sheet with the story's link, and "Save image" opens it with the image
/// alone (components/wrapped/Stories/Finale.vue).
final class WrappedShareTests: SafariTapsCase {
  func testLinkThenImage() throws {
    // The plain card: no picture question, nothing for an AI to draw.
    open("/wrapped/?picture_test=control")
    shot("opened")

    // The flow to the native file picker, as for the PDF tool.
    var opened = false
    for _ in 0..<4 where !opened {
      closeSafariTip()
      tap(find("Create my Wrapped", exactly: true, scroll: true, timeout: 60))
      opened =
        query("Skip to upload", exactly: false).waitForExistence(timeout: 10)
        || query("Select Chat File", exactly: false).exists
    }
    tapIfPresent("Skip to upload", timeout: 5)
    tap(find("Select Chat File", timeout: 20))
    tap(find("Browse", exactly: true, timeout: 60))
    tap(find("On My iPhone", timeout: 15))
    tap(find("chat_example", timeout: 20))
    // "Which one is you?"
    tapIfPresent("Skip", exactly: true, timeout: 30)
    shot("story")

    // Through the story: a tap on the right steps on. High on the slide,
    // clear of the guesses' and cards' buttons.
    let share = safari.webViews.buttons.matching(
      NSPredicate(format: "label == 'Share my Wrapped'")
    ).firstMatch
    let page = safari.webViews.firstMatch
    for _ in 0..<45 where !(share.exists && share.isHittable) {
      page.coordinate(withNormalizedOffset: CGVector(dx: 0.88, dy: 0.22)).tap()
      usleep(450_000)
    }
    // The story's link is worked out once the finale is up. Until then the
    // button is disabled, so tapUntilShareSheet taps again.
    shot("finale")

    guard let copyLink = tapUntilShareSheet(share, shows: "Copy") else {
      shot("missing-link-share-sheet")
      return XCTFail("no share sheet for the link:\n\(safari.debugDescription)")
    }
    shot("link-share-sheet")
    // Copy finishes the share, as sending it to an app would.
    copyLink.tap()

    let saveImage = find("Save image", exactly: true, timeout: 30)
    guard tapUntilShareSheet(saveImage, shows: "Save Image") != nil else {
      shot("missing-image-share-sheet")
      return XCTFail("no share sheet for the image:\n\(safari.debugDescription)")
    }
    shot("image-share-sheet")
    closeShareSheet()
  }
}
