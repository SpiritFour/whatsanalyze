/** When a page from an earlier build may give way (plugins/fresh-build.client.js). */

// Pages that show a chat, a shared result or a payment without anyone having
// touched them: opened by a link, by Android's share sheet or by Stripe.
const KEPT_PAGES =
  /\/(results|pwa-results|s|chats|subscribe|subscription)(\/|$)/;

export const isKeptPage = (path) => KEPT_PAGES.test(path);

/** An address that carries something: a chat's id, a payment, a shared file. */
export const isPlainPage = ({ pathname, search, hash }) =>
  !search && !hash && !isKeptPage(pathname);

/**
 * Whether the server's build is a later one than the page's. Not just another
 * one: for some minutes after a deploy, a CDN edge can still name the build
 * before it.
 */
export const isNewerBuild = (latest, { buildId, builtAt }) =>
  Boolean(latest?.id) && latest.id !== buildId && latest.timestamp > builtAt;
