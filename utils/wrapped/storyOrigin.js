/**
 * Whose story a Wrapped is, as GA4's `origin` on `wrapped_results_viewed`
 * and `wrapped_card_shared` says it: somebody else's, opened from a shared
 * link; the made-up sample; the reader's own chat (an upload, a saved chat
 * opened again or a reload); or no story at all, the results page with
 * nothing in the store ("No Wrapped yet"). A shared link wins over a sample
 * still marked in the store, since loading the link clears that only later,
 * and over an empty store, since its story is still on its way in.
 *
 * @param {{ isShared?: boolean, isSample?: boolean, isEmpty?: boolean }} story
 * @returns {"shared_link" | "sample" | "own_upload" | "empty"}
 */
export const storyOrigin = ({ isShared, isSample, isEmpty }) => {
  if (isShared) return "shared_link";
  if (isEmpty) return "empty";
  return isSample ? "sample" : "own_upload";
};
