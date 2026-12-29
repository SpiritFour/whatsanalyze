// Vite reports a failed import to Nuxt before its caller can catch it.
// An optional import can claim its own error without masking a route failure.
const handled = new WeakSet();
export function ignoreChunkError(error) {
  if (error instanceof Error) handled.add(error);
}

// A script the app loads later (a page, a lazy component) that fails to
// download: a deploy took it away, or a mobile connection dropped it. When a
// navigation or a render needs it, reload the page, at the route it was
// heading to, from a URL no cache has seen, so it comes back with the scripts
// the server has now. A link prefetching its page's script in the background
// fails silently: navigating there later fails again and reloads then.
//
// This is Nuxt's `emitRouteChunkError: "automatic"` plus lazy components,
// without `automatic-immediate`'s reload of every open page as soon as it
// noticed a new deploy (nuxt.config.js has why). The reload and its
// once-per-30-seconds guard live in config/stale-asset-reload.js, shared with
// the inline script that covers the entry script itself.
export default defineNuxtPlugin((nuxtApp) => {
  const router = useRouter();
  const failed = new WeakSet();

  nuxtApp.hook("app:chunkError", ({ error }) => {
    // Nuxt carries on without a stylesheet that failed; so do we, rather than
    // reload a page someone may be in the middle of using.
    if (String(error?.message).includes("Unable to preload CSS")) return;
    if (error instanceof Error) failed.add(error);
  });

  const reload = (error, path) => {
    if (failed.has(error) && !handled.has(error)) {
      window.__waReloadStale?.(path);
    }
  };
  router.onError((error, to) => reload(error, to.fullPath));
  nuxtApp.hook("vue:error", (error) =>
    reload(error, router.currentRoute.value.fullPath),
  );
});
