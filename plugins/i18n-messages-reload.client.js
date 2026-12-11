import { unref } from "vue";

// A page whose translations did not load: reload it, once, from a URL no
// cache has seen.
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
export default defineNuxtPlugin({
  name: "i18n-messages-reload",
  // After the visitor's language has been loaded, or has failed to load, and
  // before the app hydrates, so the reload happens while the prerendered
  // texts are still on screen.
  dependsOn: ["i18n:plugin:route-locale-detect"],
  async setup(nuxtApp) {
    const i18n = nuxtApp.$i18n;
    // `locale` is a ref on what @nuxtjs/i18n provides here, not a string.
    const missing = () =>
      Object.keys(i18n.getLocaleMessage(unref(i18n.locale)) ?? {}).length === 0;

    if (missing()) {
      // While the page reloads, hold the app back, so it neither swaps the
      // texts for keys nor counts a visit the reload will count again.
      if (window.__waReloadStale?.()) await new Promise(() => {});
      return;
    }
    // Another language, loaded when the visitor switches to it.
    nuxtApp.$router.afterEach((to, _from, failure) => {
      if (!failure && missing()) window.__waReloadStale?.(to.fullPath);
    });
  },
});
