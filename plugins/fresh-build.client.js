import { onNuxtReady } from "#imports";
import { isKeptPage, isNewerBuild, isPlainPage } from "~/utils/freshBuild";

// Brings a page from an earlier build up to date. GitHub Pages lets browsers
// reuse HTML for 10 minutes and we cannot change that; Safari also brings
// back tabs and "back" pages as they were, however old.
//
// The page asks which build is live when it starts and whenever someone comes
// back to it. If there is a later one:
// - a page nobody has used yet reloads, once per build;
// - any other page stays as it is, and the next link followed loads its page
//   from the server instead of from the old scripts, unless a chat is open.
// Both only once the server really hands out the new build's HTML: after a
// deploy the CDN can go on serving the old one, and ignores query strings, so
// reloading could bring the same page again.
const TRIED_KEY = "wa:fresh-build";
const CHECK_EVERY_MS = 60_000;
const NAVIGATION_WAIT_MS = 1500;

// What only opens or follows something. Any other click may start work.
const HARMLESS = "a[href], summary, [aria-expanded]";

export default defineNuxtPlugin((nuxtApp) => {
  if (import.meta.dev) return;
  const build = {
    buildId: nuxtApp.$config.app.buildId,
    builtAt: nuxtApp.$config.public.builtAt,
  };
  const router = useRouter();
  const sharedChat = useState("shared_chat_data");

  let latest = null; // the later build, once there is one
  let checkedAt = 0;
  let used = false; // something was done here that a reload could lose
  let reading = false; // someone is scrolling or tapping right now
  let link = null; // the link just clicked

  const on = (types, listener) => {
    for (const type of types) {
      window.addEventListener(type, listener, { capture: true, passive: true });
    }
  };
  on(["input", "change", "drop", "paste", "submit"], () => (used = true));
  on(["wheel", "touchmove", "pointerdown", "keydown"], () => (reading = true));
  on(["click"], ({ target }) => {
    link = target.closest?.("a[href]");
    if (!target.closest?.(HARMLESS)) used = true;
  });

  const hasWork = () => {
    if (
      used ||
      sharedChat.value ||
      // Taken out of the address by linkLogin (utils/subscription.ts).
      window.__waLinkLogin ||
      history.state?.linkLogin ||
      document.querySelector("dialog[open]")
    ) {
      return true;
    }
    try {
      // The chat of this tab (utils/chatSession.ts), and with storage refused
      // no way to tell, nor to remember a reload.
      return sessionStorage.getItem("whatsanalyze_active_chat") !== null;
    } catch {
      return true;
    }
  };

  /** Puts the new page in the browser's cache; false if the server has the old one. */
  const fetchFresh = async (url, signal) => {
    try {
      const response = await fetch(url, { cache: "reload", signal });
      return response.ok && (await response.text()).includes(latest.id);
    } catch {
      return false;
    }
  };

  const mayReload = () =>
    !reading &&
    !hasWork() &&
    isPlainPage(window.location) &&
    sessionStorage.getItem(TRIED_KEY) !== latest.id;

  const check = async () => {
    if (Date.now() - checkedAt < CHECK_EVERY_MS) return;
    checkedAt = Date.now();
    try {
      const response = await fetch(
        `${nuxtApp.$config.app.buildAssetsDir}builds/latest.json`,
        { cache: "no-cache" },
      );
      const live = await response.json();
      if (!isNewerBuild(live, build)) return;
      latest = live;
      // Asked again after the download: it may have been used meanwhile.
      const { pathname } = window.location;
      if (!mayReload() || !(await fetchFresh(pathname))) return;
      if (!mayReload() || window.location.pathname !== pathname) return;
      sessionStorage.setItem(TRIED_KEY, latest.id);
      window.location.reload();
    } catch {
      // Offline, or storage is full: the page stays as it is.
    }
  };

  onNuxtReady(check);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) reading = false;
    else void check();
  });
  // Safari's "back" shows the page as it was left, without loading it.
  window.addEventListener("pageshow", ({ persisted }) => {
    if (!persisted) return;
    reading = false;
    void check();
  });

  let retryAt = 0;
  router.beforeEach(async (to, from) => {
    // Only for a link the visitor followed: a page that moves on by itself
    // may be handing something over.
    const followed = link && new URL(link.href).pathname === to.path;
    link = null;
    if (!latest || !followed || to.path === from.path || hasWork()) return;
    if (isKeptPage(from.path) || isKeptPage(to.path)) return;
    if (Date.now() < retryAt) return;

    const abort = new AbortController();
    const timer = setTimeout(() => abort.abort(), NAVIGATION_WAIT_MS);
    const fresh = await fetchFresh(to.path, abort.signal);
    clearTimeout(timer);
    if (!fresh) {
      // Not there yet: don't hold up every link while the CDN catches up.
      retryAt = Date.now() + CHECK_EVERY_MS;
      return;
    }
    if (hasWork()) return;
    window.location.assign(to.fullPath);
    return false;
  });
});
