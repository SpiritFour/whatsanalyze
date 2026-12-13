// Vite reports a failed import to Nuxt before its caller can catch it.
// An optional import can claim its own error without masking a route failure.
const handled = new WeakSet();
export function ignoreChunkError(error) {
  if (error instanceof Error) handled.add(error);
}

// A script the app loads later (a page, a lazy component) that fails to
// download: a deploy took it away, or a mobile connection dropped it. Reload
// the page, at the route it was heading to, from a URL no cache has seen, so
// it comes back with the scripts the server has now.
//
// This is Nuxt's `emitRouteChunkError: "automatic-immediate"` without the
// part that also reloaded every open page as soon as it noticed a new deploy
// (nuxt.config.js has why). The reload and its once-per-30-seconds guard live
// in config/stale-asset-reload.js, shared with the inline script that covers
// the entry script itself.
export default defineNuxtPlugin((nuxtApp) => {
  const router = useRouter();
  let heading = null;
  router.beforeEach((to) => {
    heading = to;
  });
  router.afterEach(() => {
    heading = null;
  });

  nuxtApp.hook("app:chunkError", ({ error }) => {
    // Nuxt carries on without a stylesheet that failed; so do we, rather than
    // reload a page someone may be in the middle of using.
    if (String(error?.message).includes("Unable to preload CSS")) return;
    const { fullPath } = heading ?? router.currentRoute.value;
    // Keep the destination even if the router finishes before the catch runs.
    setTimeout(() => {
      if (!handled.delete(error)) window.__waReloadStale?.(fullPath);
    }, 0);
  });
});
