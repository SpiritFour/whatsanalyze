/**
 * What a share link counts as in GA4. The sender and whoever opens the link
 * work out the same id from the link's fragment, so a share, its opens and
 * what the openers do later can be joined. Only a hash leaves the browser:
 * the fragment holds the key to the shared chat and never reaches a server.
 */

/**
 * 12 characters of the fragment's SHA-256; none when the link has none.
 * @returns {Promise<string | undefined>}
 */
export async function shareIdOf(link) {
  const fragment = link.split("#")[1];
  if (!fragment || typeof crypto === "undefined" || !crypto.subtle) return;
  const digest = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(fragment),
  );
  return btoa(String.fromCharCode(...new Uint8Array(digest).slice(0, 9)))
    .replace(/\+/g, "-")
    .replace(/\//g, "_");
}

/**
 * Which kind of share a page load came in through, if any.
 * @returns {"s_link" | "wrapped" | "chart" | null}
 */
export function shareKindOf(path, search) {
  if (/^(\/[a-z]{2}(-[a-z]+)?)?\/s\/?$/.test(path)) return "s_link";
  const source = new URLSearchParams(search).get("utm_source");
  if (source === "wrapped_share") return "wrapped";
  if (source === "chart_share") return "chart";
  return null;
}
