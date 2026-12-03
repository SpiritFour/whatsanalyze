import PngEncoderWorker from "./pngEncoder.worker.ts?worker";

/**
 * The largest canvas iOS Safari will draw: 16,777,216 pixels. Past it the
 * canvas silently comes out blank, so a long results page has to be rendered
 * at a lower scale rather than at the screen's full density.
 */
export const MAX_CANVAS_PIXELS = 16_000_000;

/** The render scale for an area, kept under MAX_CANVAS_PIXELS. */
export function safeCanvasScale(
  width: number,
  height: number,
  preferred: number,
): number {
  const area = Math.max(1, width * height);
  return Math.max(
    0.25,
    Math.min(preferred, Math.sqrt(MAX_CANVAS_PIXELS / area)),
  );
}

function encodeInWorker(canvas: HTMLCanvasElement): Promise<Blob> {
  return createImageBitmap(canvas).then(
    (bitmap) =>
      new Promise<Blob>((resolve, reject) => {
        const worker = new PngEncoderWorker();
        worker.onmessage = (
          event: MessageEvent<{ blob?: Blob; error?: string }>,
        ) => {
          worker.terminate();
          if (event.data.blob) resolve(event.data.blob);
          else reject(new Error(event.data.error || "PNG encoding failed"));
        };
        worker.onerror = (event) => {
          worker.terminate();
          reject(new Error(event.message || "PNG worker failed"));
        };
        worker.postMessage({ bitmap }, [bitmap]);
      }),
  );
}

function encodeOnPage(canvas: HTMLCanvasElement): Promise<Blob> {
  return new Promise((resolve, reject) =>
    canvas.toBlob(
      (blob) => (blob ? resolve(blob) : reject(new Error("toBlob gave null"))),
      "image/png",
    ),
  );
}

/**
 * A canvas as a PNG Blob, encoded in a Web Worker where the browser can
 * (OffscreenCanvas: Safari 16.4+), and with the asynchronous toBlob otherwise
 * — never toDataURL, which blocks the page and builds a base64 string a third
 * larger than the file.
 */
export async function canvasToPngBlob(
  canvas: HTMLCanvasElement,
): Promise<Blob> {
  if (
    typeof OffscreenCanvas !== "undefined" &&
    typeof Worker !== "undefined" &&
    typeof createImageBitmap === "function"
  ) {
    try {
      return await encodeInWorker(canvas);
    } catch (error) {
      console.warn("PNG worker failed, encoding on the page:", error);
    }
  }
  return encodeOnPage(canvas);
}

/** iPhone and iPad, including iPadOS that reports itself as a Mac. */
export function isIos(): boolean {
  if (typeof navigator === "undefined") return false;
  return (
    /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)
  );
}

/**
 * Hands the image to the visitor. Must run inside a tap: iOS only lets a page
 * open the share sheet or a download from a user gesture, and the render takes
 * longer than that gesture lasts. The share sheet is iOS's way to "Save Image"
 * to Photos; elsewhere it is a plain download.
 */
export async function saveImage(blob: Blob, fileName: string): Promise<void> {
  const file =
    typeof File !== "undefined"
      ? new File([blob], fileName, { type: "image/png" })
      : null;
  if (isIos() && file && navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file] });
      return;
    } catch (error) {
      // Closing the sheet is not a failure, and there is nothing to fall back to.
      if ((error as Error)?.name === "AbortError") return;
    }
  }
  downloadBlob(blob, fileName);
}

export function downloadBlob(blob: Blob, fileName: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  // Revoked late: Safari reads the URL after the click has returned.
  setTimeout(() => URL.revokeObjectURL(url), 60_000);
}
