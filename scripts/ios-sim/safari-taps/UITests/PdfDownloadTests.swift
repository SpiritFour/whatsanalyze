import XCTest

/// pdf-download (#570) with real taps: pick the chat in the native file
/// picker, tap the free preview's Download, wait for "Save PDF", tap again,
/// and save the PDF from the share sheet to Files. safari-taps.sh then checks
/// that the PDF is in Files > On My iPhone.
@MainActor
final class PdfDownloadTests: XCTestCase {
  let safari = XCUIApplication(bundleIdentifier: "com.apple.mobilesafari")

  override func setUp() async throws {
    continueAfterFailure = false
  }

  func testFreePreviewDownloadSavesToFiles() throws {
    let site = ProcessInfo.processInfo.environment["SITE_URL"] ?? "http://localhost:4380"
    safari.open(URL(string: site + "/tools/whatsapp-to-pdf/")!)
    dismissSafariWelcome()
    shot("opened")

    // The native picker: Create my PDF > Skip to upload > Select Chat File >
    // Browse > the file.
    // On a slow runner a tap before the page has hydrated does nothing, and
    // Safari's tip can show up late: tap until the wizard opens.
    var opened = false
    for _ in 0..<4 where !opened {
      closeSafariTip()
      tap(find("Create my PDF", exactly: true, scroll: true, timeout: 60))
      opened =
        query("Skip to upload", exactly: false).waitForExistence(timeout: 10)
        || query("Select Chat File", exactly: false).exists
    }
    shot("wizard")
    tapIfPresent("Skip to upload", timeout: 5)
    shot("upload-step")
    tap(find("Select Chat File", timeout: 20))
    shot("picker")
    tap(find("Browse", exactly: true, timeout: 15))
    tap(find("On My iPhone", timeout: 15))
    shot("on-my-iphone")
    tap(find("chat_example", timeout: 20))
    // "Which one is you?" (#653) comes up once the chat is read.
    tapIfPresent("Skip", exactly: true, timeout: 30)

    // First tap makes the PDF, the button then says "Save PDF".
    tap(find("Download free preview", scroll: true, timeout: 120))
    shot("download-tapped")
    let save = find("Save PDF", timeout: 240)
    shot("save-ready")

    // Second tap: the share sheet, with the PDF.
    tap(save)
    let toFiles = safari.cells.matching(
      NSPredicate(format: "identifier == 'actionGroupCell' AND label == 'Save to Files'")
    ).firstMatch
    XCTAssertTrue(toFiles.waitForExistence(timeout: 20), "no share sheet with Save to Files")
    shot("share-sheet")

    // The Files sheet. A tap while the share sheet still slides in is lost,
    // so tap until the sheet's Save button shows. The sheet may run in its
    // own process, so look there too.
    var saveButton: XCUIElement?
    for _ in 0..<5 where saveButton == nil {
      if toFiles.exists && toFiles.isHittable { toFiles.tap() }
      saveButton = filesSaveButton(timeout: 5)
    }
    guard let saveButton else {
      shot("missing-files-sheet")
      return XCTFail("no Files sheet:\n\(safari.debugDescription)")
    }
    // It opens on On My iPhone, where the script looks for the PDF.
    shot("files-sheet")
    saveButton.tap()
    sleep(3)
    shot("saved")

    // The page stays where it was: no PDF in place of the page.
    XCTAssertTrue(
      find("Save PDF", timeout: 5).exists, "the page left for the PDF (#570)")
  }

  // MARK: helpers

  /// The Save button of the Save to Files sheet, in Safari's tree or in the
  /// document picker's own process.
  private func filesSaveButton(timeout: TimeInterval) -> XCUIElement? {
    let apps = [safari] + [
      "com.apple.DocumentManagerUICore.Service", "com.apple.DocumentsApp",
    ].map { XCUIApplication(bundleIdentifier: $0) }
    let deadline = Date().addingTimeInterval(timeout)
    repeat {
      for app in apps {
        let button = app.navigationBars.buttons["Save"]
        if button.exists && button.isHittable { return button }
        let any = app.buttons.matching(NSPredicate(format: "label == 'Save'")).firstMatch
        if any.exists && any.isHittable { return any }
      }
      usleep(500_000)
    } while Date() < deadline
    return nil
  }

  /// Safari's first-run screens on a fresh simulator.
  private func dismissSafariWelcome() {
    for label in ["Continue", "Not Now", "OK"] {
      tapIfPresent(label, exactly: true, timeout: 2)
    }
    closeSafariTip(timeout: 3)
  }

  /// The tip that points at the "…" menu. It can come up any time early on.
  private func closeSafariTip(timeout: TimeInterval = 1) {
    let tip = safari.buttons["xmark.circle.fill"]
    if tip.waitForExistence(timeout: timeout) && tip.isHittable { tip.tap() }
  }

  /// Any element in Safari, or in a sheet it presents, whose label holds
  /// `text`. Web content is only in the tree near the screen, so `scroll`
  /// swipes the page up until it shows.
  private func find(
    _ text: String, exactly: Bool = false, scroll: Bool = false,
    timeout: TimeInterval, file: StaticString = #filePath, line: UInt = #line
  ) -> XCUIElement {
    let deadline = Date().addingTimeInterval(timeout)
    var element = query(text, exactly: exactly)
    while scroll && !(element.exists && element.isHittable) && Date() < deadline {
      safari.webViews.firstMatch.swipeUp(velocity: .slow)
      element = query(text, exactly: exactly)
    }
    if !element.waitForExistence(timeout: max(1, deadline.timeIntervalSinceNow)) {
      shot("missing-\(text)")
      XCTFail("no \"\(text)\" after \(Int(timeout))s:\n\(safari.debugDescription)",
        file: file, line: line)
    }
    return element
  }

  private func query(_ text: String, exactly: Bool) -> XCUIElement {
    let predicate =
      exactly
      ? NSPredicate(format: "label == %@", text)
      : NSPredicate(format: "label CONTAINS[c] %@", text)
    // Buttons first: a button's text also shows up as static text inside it.
    let button = safari.buttons.matching(predicate).firstMatch
    if button.exists { return button }
    return safari.descendants(matching: .any).matching(predicate).firstMatch
  }

  private func tapIfPresent(_ text: String, exactly: Bool = false, timeout: TimeInterval) {
    let element = query(text, exactly: exactly)
    if element.waitForExistence(timeout: timeout) && element.isHittable {
      element.tap()
    }
  }

  private func tap(_ element: XCUIElement) {
    element.tap()
  }

  private func shot(_ name: String) {
    let attachment = XCTAttachment(screenshot: XCUIScreen.main.screenshot())
    attachment.name = name
    attachment.lifetime = .keepAlways
    add(attachment)
  }
}
