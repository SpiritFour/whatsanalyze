/**
 * iOS Safari zooms in when the page is tapped twice quickly, and the story
 * is tapped through quickly all the time. `touch-action: manipulation` on
 * the story's frame does not stop it there (iOS 26), so after a few fast
 * taps the story stood zoomed in and cut off at the sides until the reader
 * pinched back out.
 *
 * Cancelling the second quick tap's `touchend` stops the zoom. The story
 * still steps on: it does so on `pointerup`, which comes before `touchend`.
 * Pinch zoom stays as it is. Form fields are left alone, so a quick second
 * tap on a checkbox still ticks it.
 */

/** Two taps closer than this are one double tap to Safari. */
export const DOUBLE_TAP_MS = 350;

const FIELDS = "input, select, textarea, label";

/** A `touchend` handler that cancels the second of two quick taps. */
export function doubleTapGuard(ms = DOUBLE_TAP_MS) {
  let last = -Infinity;
  return (event) => {
    if (event.touches?.length) return; // a finger is still down: a pinch
    const now = event.timeStamp;
    const quick = now - last < ms;
    last = now;
    if (!quick) return;
    const target = event.target;
    if (target?.closest?.(FIELDS)) return;
    if (event.cancelable) event.preventDefault();
  };
}
