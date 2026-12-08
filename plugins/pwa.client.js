import { registerSW } from "virtual:pwa-register";

// Registers the service worker @vite-pwa/nuxt builds, in place of the
// module's own plugin (pwa.client.registerPlugin is off in nuxt.config.js),
// which reloaded every open page the moment a new deploy's worker took over.
// That page may be halfway through downloading the on-device AI model or
// showing a chat it just analysed. The new worker still takes over at once;
// the page carries on with the scripts it has, and the next page load is the
// new version.
export default defineNuxtPlugin(() => {
  registerSW({
    // After the page's own load event, so the worker's downloads do not
    // compete with the page's.
    immediate: false,
    onNeedReload() {},
  });
});
