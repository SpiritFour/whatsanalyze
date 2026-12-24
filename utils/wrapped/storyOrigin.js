/**
 * Whose story a Wrapped is, as GA4's `origin` on `wrapped_results_viewed`
 * and `wrapped_card_shared` says it: somebody else's, opened from a shared
 * link; the made-up sample; or the reader's own chat (an upload, a saved
 * chat opened again or a reload). A shared link wins over a sample still
 * marked in the store, since loading the link clears that only later.
 *
 * @param {{ isShared?: boolean, isSample?: boolean }} story
 * @returns {"shared_link" | "sample" | "own_upload"}
 */
export const storyOrigin = ({ isShared, isSample }) =>
  isShared ? "shared_link" : isSample ? "sample" : "own_upload";
