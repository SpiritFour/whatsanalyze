/**
 * What a share link counts as in GA4. The sender and whoever opens the link
 * work out the same id from the link's fragment, so a share, its opens and
 * what the openers do later can be joined. Only a hash leaves the browser:
 * the fragment holds the key to the shared chat and never reaches a server.
 *
 * The hash is synchronous on purpose: a share event is sent inside the tap
 * that hands off to WhatsApp, and iOS may suspend the page before an awaited
 * crypto.subtle digest comes back.
 */

const SENT_KEY = "wa-sent-shares";
const CAME_KEY = "wa-came-via-share";

/**
 * 53 bits of cyrb53 over the fragment, base36. Not for secrecy of short
 * input: the fragment carries 128+ random bits, which 53 bits can't give back.
 * @returns {string | undefined}
 */
export function shareIdOf(link) {
  const fragment = String(link || "").split("#")[1];
  if (!fragment) return undefined;
  let h1 = 0xdeadbeef;
  let h2 = 0x41c6ce57;
  for (let i = 0; i < fragment.length; i++) {
    const c = fragment.charCodeAt(i);
    h1 = Math.imul(h1 ^ c, 2654435761);
    h2 = Math.imul(h2 ^ c, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507);
  h1 ^= Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507);
  h2 ^= Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (4294967296 * (2097151 & h2) + (h1 >>> 0))
    .toString(36)
    .padStart(11, "0");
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

function read(key) {
  try {
    return JSON.parse(window.localStorage.getItem(key) || "null");
  } catch {
    return null;
  }
}

function write(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage blocked: this visit still counts, the next one won't know.
  }
}

/**
 * The share_id of a link this device sends, remembered so that opening
 * one's own link doesn't count as coming in through a share.
 */
export function sentShareId(link) {
  const id = shareIdOf(link);
  if (!id) return undefined;
  const sent = read(SENT_KEY) || [];
  if (!sent.includes(id)) write(SENT_KEY, [...sent, id].slice(-50));
  return id;
}

/** The share that first brought this device in, as kept. */
export const keptShare = () => read(CAME_KEY);

/**
 * The share this page load came in through, kept if it is the first one;
 * the first share that brought a visitor in stays. Never one of their own.
 * @returns {{ kind: string, id?: string } | null}
 */
export function cameViaShare(location) {
  const kept = keptShare();
  if (kept) return kept;
  const kind = shareKindOf(location.pathname, location.search);
  if (!kind) return null;
  const id = shareIdOf(location.hash);
  if (id && (read(SENT_KEY) || []).includes(id)) return null;
  const came = id ? { kind, id } : { kind };
  write(CAME_KEY, came);
  return came;
}
