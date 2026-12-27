/**
 * plugins/sentry.client.js itself, with Nuxt and the SDK mocked. The spec is
 * here because Nuxt loads every file in plugins/ as a plugin.
 */
const mockSdk = {
  init: jest.fn(),
  browserTracingIntegration: jest.fn(),
  showReportDialog: jest.fn(),
};
let mockLoad;
jest.mock("#imports", () => ({ onNuxtReady: jest.fn() }), { virtual: true });
jest.mock("@sentry/nuxt", () => mockSdk);
jest.mock("~/utils/sentry", () => ({
  captureException: jest.fn(),
  setSentryLoader: (load) => (mockLoad = load),
}));

const GOOGLE_APP = "Mozilla/5.0 (iPhone) GSA/451.3 Mobile/15E148 Safari/604.1";
const PAGE = "https://whatsanalyze.com/";
const overflow = (filename) => ({
  event_id: "1",
  request: { url: `${PAGE}?key=secret` },
  exception: {
    values: [
      {
        type: "RangeError",
        value: "Maximum call stack size exceeded.",
        mechanism: { handled: false },
        stacktrace: { frames: [{ filename, lineno: 236 }] },
      },
    ],
  },
});

let options;
beforeAll(async () => {
  const stub = (name, value) =>
    Object.defineProperty(globalThis, name, { value, configurable: true });
  stub("defineNuxtPlugin", (setup) => setup);
  stub("useRuntimeConfig", () => ({ public: { local: false } }));
  stub("navigator", { userAgent: GOOGLE_APP });
  stub("location", new URL(PAGE));
  require("../plugins/sentry.client").default({ hook: jest.fn() });
  await mockLoad();
  options = mockSdk.init.mock.calls[0][0];
});

test("an error is reported, redacted, without a pop-up for the visitor", () => {
  const event = options.beforeSend(overflow(`${PAGE}_nuxt/a.js`), {});
  expect(event.exception.values).toHaveLength(1);
  expect(event.request.url).toBe(`${PAGE}?key=[redacted]`);
  expect(mockSdk.showReportDialog).not.toHaveBeenCalled();
});

test("an injected script's error is not reported", () => {
  expect(options.beforeSend(overflow(PAGE), {})).toBeNull();
});

test("page-load traces are redacted too", () => {
  const event = { request: { url: `${PAGE}?key=secret` } };
  expect(options.beforeSendTransaction(event).request.url).toBe(
    `${PAGE}?key=[redacted]`,
  );
});
