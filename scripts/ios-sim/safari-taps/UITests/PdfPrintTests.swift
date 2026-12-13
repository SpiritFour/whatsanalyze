import XCTest

/// pdf-print (#554) with real taps: the first tap on Print makes the PDF and
/// the button says "Open PDF to print"; the second opens the share sheet with
/// the PDF, and its Print opens the print options with a preview.
final class PdfPrintTests: SafariTapsCase {
  func testPrintOpensShareSheetThenPrintOptions() throws {
    openPdfToolWithChat()

    let print = find("Print", exactly: true, scroll: true, timeout: 120)
    var ready = query("Open PDF to print", exactly: false)
    for attempt in 0..<4 where !ready.exists {
      bringIntoView(print)
      if print.exists && print.isHittable { tap(print) }
      if attempt == 0 { shot("print-tapped") }
      ready = query("Open PDF to print", exactly: false)
      _ = ready.waitForExistence(timeout: 60)
    }
    ready = find("Open PDF to print", timeout: 5)
    shot("print-ready")

    // Second tap: the share sheet, with the PDF and its Print action.
    guard let printAction = tapUntilShareSheet(ready, shows: "Print") else {
      shot("missing-share-sheet")
      return XCTFail("no share sheet with Print:\n\(safari.debugDescription)")
    }
    shot("share-sheet")

    // The print options ("Options" on iOS 27, "Print Options" before),
    // with a preview of the first page.
    let preview = safari.cells.matching(
      NSPredicate(format: "label BEGINSWITH 'Page 1 of'")
    ).firstMatch
    for _ in 0..<3 where !preview.exists {
      if printAction.exists && printAction.isHittable { printAction.tap() }
      _ = preview.waitForExistence(timeout: 15)
    }
    guard preview.exists else {
      shot("missing-print-options")
      return XCTFail("no print options:\n\(safari.debugDescription)")
    }
    shot("print-options")
    let cancel = safari.navigationBars.buttons["Cancel"]
    if cancel.exists { cancel.tap() }
  }
}
