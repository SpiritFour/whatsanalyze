/**
 * Files shared into the installed app (manifest.share_target), as the service
 * worker (static/custom-sw.js) holds them for the page it redirected to.
 *
 * The page used to wait on `window.$workbox`, which the Nuxt 2 PWA module
 * provided and nothing has set since: it never asked for the files, the worker
 * never sent them, and a shared chat landed on an empty upload box.
 *
 * Resolves to the shared files, or to an empty list when none arrive (no
 * worker, the worker lost them, or no answer within `timeoutMs`), so the page
 * can offer the picker instead. An empty list says why in `reason`:
 * "no_service_worker", "no_active_worker", "no_files" or "timeout".
 */
export function receiveSharedFiles({
  serviceWorker = globalThis.navigator?.serviceWorker,
  timeoutMs = 15_000,
} = {}) {
  const none = (reason) => Object.assign([], { reason });
  if (!serviceWorker) return Promise.resolve(none("no_service_worker"));

  return new Promise((resolve) => {
    let timer;
    const finish = (files) => {
      clearTimeout(timer);
      serviceWorker.removeEventListener("message", onMessage);
      resolve(files);
    };
    function onMessage(event) {
      if (event.data?.type !== "SHARED_FILES") return;
      const files = Array.from(event.data.file || []);
      finish(files.length ? files : none("no_files"));
    }

    serviceWorker.addEventListener("message", onMessage);
    // Messages from the worker wait in a queue until the page says it listens.
    serviceWorker.startMessages?.();
    timer = setTimeout(() => finish(none("timeout")), timeoutMs);

    // The worker that answered the share controls this page. Should the page
    // have come up uncontrolled (a hard reload), the active one still has them.
    const worker = serviceWorker.controller;
    if (worker) worker.postMessage("SHARE_READY");
    else
      Promise.resolve(serviceWorker.ready)
        .then((registration) => {
          const active = registration?.active;
          if (active) active.postMessage("SHARE_READY");
          else finish(none("no_active_worker"));
        })
        .catch(() => finish(none("no_active_worker")));
  });
}

/** Did the share target's worker send the visitor here with a chat? */
export const isReceivingShare = (query) =>
  Object.prototype.hasOwnProperty.call(query || {}, "receiving-file-share");
