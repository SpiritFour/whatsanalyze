// Chats shared into the installed app (manifest.share_target in
// nuxt.config.js). Android posts the shared files to
// /pwa-results/?share-target=1; this worker answers with a redirect to the
// page and holds the files until the page asks for them
// (utils/shareTarget.js). They stay in this worker's memory on the device.
//
// The page asks with "SHARE_READY" and gets the files back on the same
// message channel (event.source), so it does not matter which client id the
// redirected navigation ends up with. If the worker was stopped in between
// and the files are gone, the page gets an empty list and offers the picker.

// The share being handed over, as a promise of its files.
let pendingShare = null;
// Let go of the files if the page never asks for them.
const SHARE_HOLD_MS = 60_000;

self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);

  // Don't care about other-origin URLs
  if (url.origin !== location.origin) return;

  if (
    url.pathname === "/pwa-results/" &&
    url.searchParams.has("share-target") &&
    event.request.method === "POST"
  ) {
    serveShareTarget(event);
  }
});

function serveShareTarget(event) {
  const share = event.request
    .formData()
    .then((data) => data.getAll("file").filter((file) => file instanceof File))
    .catch(() => []);
  pendingShare = share;

  // Redirect so the user can refresh the page without resending data.
  event.respondWith(
    Response.redirect("/pwa-results/?receiving-file-share=1", 303),
  );

  // Keep the worker, and with it the files, alive until the page took them.
  event.waitUntil(
    Promise.race([
      nextMessage("SHARE_TAKEN"),
      new Promise((resolve) => setTimeout(resolve, SHARE_HOLD_MS)),
    ]).then(() => {
      if (pendingShare === share) pendingShare = null;
    }),
  );
}

const nextMessageResolveMap = new Map();

/**
 * Wait on a message with a particular event.data value.
 *
 * @param dataVal The event.data value.
 */
function nextMessage(dataVal) {
  return new Promise((resolve) => {
    if (!nextMessageResolveMap.has(dataVal)) {
      nextMessageResolveMap.set(dataVal, []);
    }
    nextMessageResolveMap.get(dataVal).push(resolve);
  });
}

function resolveMessage(dataVal) {
  const resolvers = nextMessageResolveMap.get(dataVal);
  if (!resolvers) return;
  nextMessageResolveMap.delete(dataVal);
  for (const resolve of resolvers) resolve();
}

self.addEventListener("message", (event) => {
  if (event.data === "SHARE_READY") {
    const share = pendingShare || Promise.resolve([]);
    event.waitUntil(
      share.then((files) => {
        event.source?.postMessage({ type: "SHARED_FILES", file: files });
        if (pendingShare === share) pendingShare = null;
        resolveMessage("SHARE_TAKEN");
      }),
    );
    return;
  }
  resolveMessage(event.data);
});
