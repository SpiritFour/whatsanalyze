/**
 * Encodes a rendered image to PNG off the main thread.
 *
 * Encoding the results image is the slow part after html2canvas has drawn it:
 * a long results page on a phone is many megapixels, and toDataURL on the page
 * froze iOS Safari for seconds, then handed a multi-megabyte base64 string to
 * a download link it never followed through on (#556). Here the page only
 * hands over a bitmap and gets a Blob back.
 */
self.onmessage = async (event: MessageEvent<{ bitmap: ImageBitmap }>) => {
  const { bitmap } = event.data;
  try {
    const canvas = new OffscreenCanvas(bitmap.width, bitmap.height);
    const context = canvas.getContext("2d");
    if (!context) throw new Error("No 2d context on OffscreenCanvas");
    context.drawImage(bitmap, 0, 0);
    bitmap.close();
    const blob = await canvas.convertToBlob({ type: "image/png" });
    self.postMessage({ blob });
  } catch (error) {
    self.postMessage({ error: String((error as Error)?.message || error) });
  }
};
