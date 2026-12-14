import XCTest

/// pdf-download (#570) with real taps: pick the chat in the native file
/// picker, tap the free preview's Download, wait for "Save PDF", tap again,
/// and save the PDF from the share sheet to Files. safari-taps.sh then checks
/// that the PDF is in Files > On My iPhone.
final class PdfDownloadTests: SafariTapsCase {
  func testFreePreviewDownloadSavesToFiles() throws {
    openPdfToolWithChat()

    // First tap makes the PDF, the button then says "Save PDF".
    // A tap that lands while the page still scrolls only stops it, so tap
    // again while the button hasn't changed. It's disabled while the PDF is
    // made, so a tap then starts nothing.
    let download = find("Download free preview", scroll: true, timeout: 120)
    var save = query("Save PDF", exactly: false)
    for attempt in 0..<4 where !save.exists {
      bringIntoView(download)
      if download.exists && download.isHittable { tap(download) }
      if attempt == 0 { shot("download-tapped") }
      save = query("Save PDF", exactly: false)
      _ = save.waitForExistence(timeout: 60)
    }
    save = find("Save PDF", timeout: 5)
    shot("save-ready")

    // Second tap: the share sheet, with the PDF.
    guard let toFiles = tapUntilShareSheet(save, shows: "Save to Files") else {
      shot("missing-share-sheet")
      return XCTFail("no share sheet with Save to Files:\n\(safari.debugDescription)")
    }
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
}
