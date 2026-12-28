import { unref } from "vue";

// A page whose translations did not load: ask for them again, and if the
// server no longer has them, reload the page, once, from a URL no cache has seen.
//
// The translations' URL changes with every text (config/i18n-messages-hash.js).
// A page from an earlier build (kept by the service worker, by the browser's
// 10-minute cache, or in a tab left open) asks for its own build's file. The
// deploy keeps those for a week (scripts/keep-previous-assets.js); when that
// was not enough, the request comes back 404. @nuxtjs/i18n only logs that, and
// the page goes on to swap every text it drew for its key
// ("homeLanding.heroTitle"). Reloading brings HTML that names the file the
// server has now. The reload and its once-per-30-seconds guard are
// config/stale-asset-reload.js's, shared with the scripts' recovery.
//
// On a weak mobile connection the request can also just fail, and fail again
// after a reload. So a connection that dropped is not answered with a reload,
// which could lose the page altogether, and the page never starts without its
// translations: the prerendered texts stay on screen while this keeps asking.
/* global __I18N_SERVER_ROUTE__, __I18N_LOCALE_HASHES__ */

const MAX_WAIT_MS = 8000;

/** Waits before asking again, but no longer than until the phone is back online. */
const waitToRetry = (attempt) =>
  new Promise((resolve) => {
    const done = () => {
      clearTimeout(timer);
      window.removeEventListener("online", done);
      resolve();
    };
    const timer = setTimeout(done, Math.min(500 * 2 ** attempt, MAX_WAIT_MS));
    window.addEventListener("online", done);
  });

/**
 * Asks for a language's translations. Not through i18n.loadLocaleMessages:
 * until the app has hydrated, that does nothing for a language it has already
 * tried. The two names are the ones @nuxtjs/i18n builds the URL from.
 *
 * @returns {Promise<"loaded" | "gone" | "unreachable">}
 */
async function fetchMessages(i18n, locale) {
  try {
    const response = await fetch(
      `${__I18N_SERVER_ROUTE__}/${__I18N_LOCALE_HASHES__[locale]}/${locale}/messages.json`,
      { cache: "no-cache" },
    );
    if (!response.ok) return "gone";
    // The language's own and its fallback's.
    for (const [code, messages] of Object.entries(await response.json())) {
      i18n.mergeLocaleMessage(code, messages);
    }
    return "loaded";
  } catch {
    return "unreachable";
  }
}

export default defineNuxtPlugin({
  name: "i18n-messages-reload",
  // After the visitor's language has been loaded, or has failed to load, and
  // before the app hydrates, so all of this happens while the prerendered
  // texts are still on screen.
  dependsOn: ["i18n:plugin:route-locale-detect"],
  async setup(nuxtApp) {
    const i18n = nuxtApp.$i18n;
    // `locale` is a ref on what @nuxtjs/i18n provides here, not a string.
    const missing = () =>
      Object.keys(i18n.getLocaleMessage(unref(i18n.locale)) ?? {}).length === 0;

    let triedReload = false;
    for (let attempt = 0; missing(); attempt++) {
      const result = await fetchMessages(i18n, unref(i18n.locale));
      if (result === "gone" && !triedReload) {
        triedReload = true;
        // While the page reloads, hold the app back, so it neither swaps the
        // texts for keys nor counts a visit the reload will count again.
        if (window.__waReloadStale?.()) await new Promise(() => {});
      }
      if (missing()) await waitToRetry(attempt);
    }

    // Another language, loaded when the visitor switches to it.
    nuxtApp.$router.afterEach((to, _from, failure) => {
      if (!failure && missing()) window.__waReloadStale?.(to.fullPath);
    });
  },
});
