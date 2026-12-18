import XCTest

/// Shared by the tests that drive Simulator Safari with real taps
/// (safari-taps.sh). XCUITest taps are real gestures, so they open the
/// native file picker and the share sheet, which WebDriver taps can't.
@MainActor
class SafariTapsCase: XCTestCase {
  let safari = XCUIApplication(bundleIdentifier: "com.apple.mobilesafari")

  override func setUp() async throws {
    continueAfterFailure = false
    // A fresh Safari: a sheet the last test left open would cover the page.
    safari.terminate()
  }

  /// Opens `path` of the site in Safari, past its first-run screens.
  func open(_ path: String) {
    let site = ProcessInfo.processInfo.environment["SITE_URL"] ?? "http://localhost:4380"
    safari.open(URL(string: site + path)!)
    dismissSafariWelcome()
    // After a relaunch Safari can come up in its tab overview, with the page
    // as a small thumbnail: tap it to go into the tab.
    let page = safari.webViews.firstMatch
    for _ in 0..<3 {
      guard page.waitForExistence(timeout: 30) else { break }
      if page.frame.width > safari.frame.width * 0.8 { break }
      shot("tab-overview")
      page.tap()
      sleep(2)
    }
  }

  /// The PDF tool with `chat_example` loaded: Create my PDF > Skip to
  /// upload > Select Chat File > Browse > On My iPhone > the file, then
  /// Skip at "Which one is you?".
  func openPdfToolWithChat() {
    open("/tools/whatsapp-to-pdf/")
    shot("opened")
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
    // The picker is slow to load the first time on a cold runner.
    tap(find("Browse", exactly: true, timeout: 60))
    tap(find("On My iPhone", timeout: 15))
    shot("on-my-iphone")
    tap(find("chat_example", timeout: 20))
    // "Which one is you?" (#653) comes up once the chat is read.
    tapIfPresent("Skip", exactly: true, timeout: 30)
  }

  /// An action of the share sheet, by its label. Actions are cells on some
  /// iOS versions and buttons on others, so match any element.
  func shareAction(_ label: String) -> XCUIElement {
    safari.descendants(matching: .any).matching(
      NSPredicate(format: "label == %@", label)
    ).firstMatch
  }

  /// Taps `button` until the share sheet shows `action`: a tap that lands
  /// while the page still scrolls only stops it.
  func tapUntilShareSheet(_ button: XCUIElement, shows action: String) -> XCUIElement? {
    let target = shareAction(action)
    for _ in 0..<3 where !target.exists {
      bringIntoView(button)
      if button.exists && button.isHittable { tap(button) }
      _ = target.waitForExistence(timeout: 20)
    }
    return target.exists ? target : nil
  }

  /// Closes the share sheet, if one is up.
  func closeShareSheet() {
    for label in ["Close", "Cancel"] {
      let button = safari.buttons[label]
      if button.exists && button.isHittable { return button.tap() }
    }
  }

  /// The Save button of the Save to Files sheet, in Safari's tree or in the
  /// document picker's own process.
  func filesSaveButton(timeout: TimeInterval) -> XCUIElement? {
    let apps = [safari] + [
      "com.apple.DocumentManagerUICore.Service", "com.apple.DocumentsApp",
    ].map { XCUIApplication(bundleIdentifier: $0) }
    let deadline = Date().addingTimeInterval(timeout)
    repeat {
      // Asking an app that isn't running fails the test, so skip those.
      for app in apps where app == safari || app.state == .runningForeground {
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
  func dismissSafariWelcome() {
    for label in ["Continue", "Not Now", "OK"] {
      tapIfPresent(label, exactly: true, timeout: 2)
    }
    closeSafariTip(timeout: 3)
  }

  /// The tip that points at the "…" menu. It can come up any time early on.
  func closeSafariTip(timeout: TimeInterval = 1) {
    let tip = safari.buttons["xmark.circle.fill"]
    if tip.waitForExistence(timeout: timeout) && tip.isHittable { tip.tap() }
  }

  /// Any element in Safari, or in a sheet it presents, whose label holds
  /// `text`. Web content is only in the tree near the screen, so `scroll`
  /// swipes the page up until it shows.
  func find(
    _ text: String, exactly: Bool = false, scroll: Bool = false,
    timeout: TimeInterval, file: StaticString = #filePath, line: UInt = #line
  ) -> XCUIElement {
    let deadline = Date().addingTimeInterval(timeout)
    var element = query(text, exactly: exactly)
    while scroll && !(element.exists && element.isHittable) && Date() < deadline {
      scrollPage(down: true, by: 400)
      element = query(text, exactly: exactly)
    }
    if !element.waitForExistence(timeout: max(1, deadline.timeIntervalSinceNow)) {
      shot("missing-\(text)")
      XCTFail("no \"\(text)\" after \(Int(timeout))s:\n\(safari.debugDescription)",
        file: file, line: line)
    }
    return element
  }

  /// Scrolls toward `element` in short drags until it can be tapped.
  func bringIntoView(_ element: XCUIElement) {
    let page = safari.webViews.firstMatch
    for _ in 0..<12 where element.exists && !element.isHittable {
      scrollPage(down: element.frame.midY > page.frame.midY, by: 250)
    }
  }

  /// Drags the page along its left margin: a drag in the middle can land in
  /// a box that scrolls on its own, like the chat preview. The hold at the
  /// end stops the page there, so a tap right after isn't spent on momentum.
  func scrollPage(down: Bool, by points: CGFloat) {
    let start = safari.webViews.firstMatch.coordinate(
      withNormalizedOffset: CGVector(dx: 0.03, dy: 0.6))
    let end = start.withOffset(CGVector(dx: 0, dy: down ? -points : points))
    start.press(
      forDuration: 0.1, thenDragTo: end, withVelocity: .slow, thenHoldForDuration: 0.3)
  }

  func query(_ text: String, exactly: Bool) -> XCUIElement {
    let predicate =
      exactly
      ? NSPredicate(format: "label == %@", text)
      : NSPredicate(format: "label CONTAINS[c] %@", text)
    // Buttons first: a button's text also shows up as static text inside it.
    let button = safari.buttons.matching(predicate).firstMatch
    if button.exists { return button }
    return safari.descendants(matching: .any).matching(predicate).firstMatch
  }

  func tapIfPresent(_ text: String, exactly: Bool = false, timeout: TimeInterval) {
    let element = query(text, exactly: exactly)
    // isHittable fails the test outright on an element with no frame yet
    // (one that's still animating in): treat that as not there.
    if element.waitForExistence(timeout: timeout) && !element.frame.isEmpty
      && element.isHittable
    {
      element.tap()
    }
  }

  func tap(_ element: XCUIElement) {
    element.tap()
  }

  func shot(_ name: String) {
    let attachment = XCTAttachment(screenshot: XCUIScreen.main.screenshot())
    attachment.name = name
    attachment.lifetime = .keepAlways
    add(attachment)
  }
}
