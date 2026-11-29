/**
 * Resolves once the browser has painted what is on the page now. A frame
 * callback runs just before the paint; the task queued from it runs after.
 * Await it before heavy synchronous work, so a spinner shown first is seen.
 */
export function nextPaint() {
  return new Promise((resolve) => {
    if (typeof requestAnimationFrame !== "function") return setTimeout(resolve);
    requestAnimationFrame(() => setTimeout(resolve, 0));
  });
}
