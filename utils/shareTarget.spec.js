import { readFileSync } from "fs";
import { join } from "path";
import vm from "vm";
import { isReceivingShare, receiveSharedFiles } from "./shareTarget";

/** A page's navigator.serviceWorker, wired to a worker's message handler. */
function fakeContainer({ controller = true, onPost } = {}) {
  const listeners = new Set();
  const container = {
    started: false,
    addEventListener: (type, listener) => listeners.add(listener),
    removeEventListener: (type, listener) => listeners.delete(listener),
    startMessages() {
      container.started = true;
    },
    deliver: (data) => listeners.forEach((listener) => listener({ data })),
    listenerCount: () => listeners.size,
  };
  const worker = { postMessage: (data) => onPost?.(data, container) };
  container.controller = controller ? worker : null;
  container.ready = Promise.resolve({ active: worker });
  return container;
}

/** static/custom-sw.js, run in a sandbox that stands in for the worker. */
function loadWorker() {
  const handlers = {};
  const self = {
    addEventListener: (type, handler) => (handlers[type] = handler),
  };
  const source = readFileSync(
    join(__dirname, "../static/custom-sw.js"),
    "utf8",
  );
  vm.runInNewContext(source, {
    self,
    location: { origin: "https://whatsanalyze.com" },
    URL,
    Response: { redirect: (url, status) => ({ redirect: url, status }) },
    File,
    // The worker's hold on unclaimed files must not keep Jest running.
    setTimeout: (fn, ms) => setTimeout(fn, ms).unref(),
    Promise,
  });

  const pending = [];
  return {
    /** Android posting the share target's form. */
    share(files) {
      const form = { getAll: (name) => (name === "file" ? files : []) };
      const event = {
        request: {
          url: "https://whatsanalyze.com/pwa-results/?share-target=1",
          method: "POST",
          formData: () => Promise.resolve(form),
        },
        respondWith: (response) => (event.response = response),
        waitUntil: (promise) => pending.push(promise),
      };
      handlers.fetch(event);
      return event;
    },
    /** The page's "SHARE_READY", answered on the message's own source. */
    async ask() {
      const replies = [];
      const done = [];
      handlers.message({
        data: "SHARE_READY",
        source: { postMessage: (data) => replies.push(data) },
        waitUntil: (promise) => done.push(promise),
      });
      await Promise.all(done);
      return replies;
    },
  };
}

describe("the share target's service worker", () => {
  const chat = new File(["12/31/24, 9:00 PM - Ana: hi"], "WhatsApp Chat.txt", {
    type: "text/plain",
  });

  test("redirects the shared form to the page", () => {
    const worker = loadWorker();
    const event = worker.share([chat]);
    expect(event.response).toEqual({
      redirect: "/pwa-results/?receiving-file-share=1",
      status: 303,
    });
  });

  test("hands the shared files to the page that asks, once", async () => {
    const worker = loadWorker();
    worker.share([chat]);
    expect(await worker.ask()).toEqual([
      { type: "SHARED_FILES", file: [chat] },
    ]);
    // Asked again (a reload): nothing left, so the page offers the picker.
    expect(await worker.ask()).toEqual([{ type: "SHARED_FILES", file: [] }]);
  });

  test("answers with no files when nothing was shared", async () => {
    expect(await loadWorker().ask()).toEqual([
      { type: "SHARED_FILES", file: [] },
    ]);
  });
});

describe("receiveSharedFiles", () => {
  const chat = new File(["hi"], "chat.txt", { type: "text/plain" });

  test("asks the controlling worker and resolves to its files", async () => {
    const container = fakeContainer({
      onPost: (data, page) => {
        expect(data).toBe("SHARE_READY");
        // The page listens before it asks, so the answer is not missed.
        expect(page.started).toBe(true);
        page.deliver({ type: "SHARED_FILES", file: [chat] });
      },
    });
    await expect(
      receiveSharedFiles({ serviceWorker: container }),
    ).resolves.toEqual([chat]);
    expect(container.listenerCount()).toBe(0);
  });

  test("asks the active worker when the page is not controlled", async () => {
    const container = fakeContainer({
      controller: false,
      onPost: (data, page) =>
        page.deliver({ type: "SHARED_FILES", file: [chat] }),
    });
    await expect(
      receiveSharedFiles({ serviceWorker: container }),
    ).resolves.toEqual([chat]);
  });

  test("ignores the worker's other messages", async () => {
    const container = fakeContainer({
      onPost: (data, page) => {
        page.deliver({ type: "SOMETHING_ELSE", file: [chat] });
        page.deliver("hello");
        page.deliver({ type: "SHARED_FILES", file: [chat] });
      },
    });
    await expect(
      receiveSharedFiles({ serviceWorker: container }),
    ).resolves.toEqual([chat]);
  });

  test("resolves to no files when the worker does not answer", async () => {
    const container = fakeContainer();
    const files = await receiveSharedFiles({
      serviceWorker: container,
      timeoutMs: 10,
    });
    expect(files).toHaveLength(0);
    // Why, for analytics: the visitor sees the same message either way.
    expect(files.reason).toBe("timeout");
    expect(container.listenerCount()).toBe(0);
  });

  test("resolves to no files without service workers", async () => {
    const files = await receiveSharedFiles({ serviceWorker: undefined });
    expect(files).toHaveLength(0);
    expect(files.reason).toBe("no_service_worker");
  });
});

test("isReceivingShare reads the worker's redirect", () => {
  expect(isReceivingShare({ "receiving-file-share": "1" })).toBe(true);
  expect(isReceivingShare({})).toBe(false);
  expect(isReceivingShare(undefined)).toBe(false);
});
