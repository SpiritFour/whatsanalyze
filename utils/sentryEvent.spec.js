import { isInjectedScriptError, scrubEvent } from "./sentryEvent";

const HOST = "whatsanalyze.com";
const PAGE = `https://${HOST}/subscribe/`;
const BUNDLE = `https://${HOST}/_nuxt/DQMvVTeJ.js`;
const GOOGLE_APP =
  "Mozilla/5.0 (iPhone; CPU iPhone OS 27_2_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) GSA/451.3.1037362368 Mobile/15E148 Safari/604.1";
const CHROME_IOS = GOOGLE_APP.replace("GSA/451.3.1037362368", "CriOS/159.0");
const SAFARI = GOOGLE_APP.replace("GSA/451.3.1037362368", "Version/27.2");
const CHROME_ANDROID =
  "Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Mobile Safari/537.36";

const frame = (filename, lineno) => ({ filename, lineno, colno: 70 });
const INJECTED = [frame(PAGE, 199), frame(PAGE, 206), frame(PAGE, 236)];
const uncaught = (frames, error = {}) => ({
  exception: {
    values: [
      {
        type: "RangeError",
        value: "Maximum call stack size exceeded.",
        mechanism: { handled: false },
        stacktrace: { frames },
        ...error,
      },
    ],
  },
});
const dropped = (event, userAgent = GOOGLE_APP) =>
  isInjectedScriptError(event, { userAgent, host: HOST });

describe("errors of scripts the browser injects", () => {
  test.each([
    ["the Google app", GOOGLE_APP],
    ["Chrome on iOS", CHROME_IOS],
  ])("are dropped in %s", (_name, userAgent) => {
    expect(dropped(uncaught(INJECTED), userAgent)).toBe(true);
    for (const value of ["Ma", "Na", "ra"]) {
      expect(
        dropped(uncaught(INJECTED, { type: "Error", value }), userAgent),
      ).toBe(true);
    }
  });

  test("are dropped when the frames name the page visited before", () => {
    const frames = [...INJECTED, frame(`https://${HOST}/es/?utm=x`, 236)];
    expect(dropped(uncaught(frames))).toBe(true);
  });

  test.each([
    ["Safari", SAFARI],
    ["Chrome on Android", CHROME_ANDROID],
    ["the Google app on Android", `${CHROME_ANDROID} GSA/15.1`],
  ])("are reported in %s", (_name, userAgent) => {
    expect(dropped(uncaught(INJECTED), userAgent)).toBe(false);
  });
});

describe("in the Google app, still reported", () => {
  test.each([
    ["a stack overflow in our bundles", [frame(BUNDLE, 3), frame(BUNDLE, 3)]],
    ["one with a single frame of ours", [frame(BUNDLE, 200), ...INJECTED]],
    ["our inline script", [frame(PAGE, 48)]],
    ["our service worker", [frame(`https://${HOST}/custom-sw.js`, 200)]],
    ["another site's script", [frame("https://example.com/", 200)]],
    ["native code", [...INJECTED, { filename: "[native code]" }]],
    ["a frame without an address", [frame("undefined", 201)]],
    ["a frame without a line", [{ filename: PAGE }]],
    ["no frames", []],
    ["no stack trace", undefined],
  ])("%s", (_name, frames) => {
    expect(dropped(uncaught(frames))).toBe(false);
  });

  test("errors with a real message", () => {
    const error = { type: "TypeError", value: "x is not a function" };
    expect(dropped(uncaught(INJECTED, error))).toBe(false);
    expect(
      dropped(uncaught(INJECTED, { type: "Error", value: "Not found" })),
    ).toBe(false);
  });

  test("errors our code caught and reported", () => {
    const mechanism = { handled: true };
    expect(dropped(uncaught(INJECTED, { mechanism }))).toBe(false);
  });

  test("an injected error caused by one of ours", () => {
    const event = uncaught(INJECTED);
    event.exception.values.push(
      uncaught([frame(BUNDLE, 3)]).exception.values[0],
    );
    expect(dropped(event)).toBe(false);
  });

  test("messages without an exception", () => {
    expect(dropped({ message: "On-device AI failed" })).toBe(false);
  });
});

test("a login link's values are redacted everywhere in an event", () => {
  const link = `${PAGE}?utm_source=mail&token=sub_fake1&email=fake%40example.test`;
  const scrubbed = scrubEvent({
    request: { url: link, headers: { Referer: `${PAGE}?session_id=cs_fake1` } },
    breadcrumbs: [
      { data: { from: "/subscribe?subscription_id=I-FAKE1", to: "/" } },
      // Not an address: must survive as valid JSON.
      { message: 'input[email="x"]' },
    ],
    contexts: {
      trace: {
        data: {
          "query.token": "sub_fake1",
          "query.email": 'fake"@example.test',
        },
      },
    },
    spans: [{ description: link }],
  });
  expect(JSON.stringify(scrubbed)).not.toMatch(/fake|I-FAKE1/i);
  expect(scrubbed.request.url).toBe(
    `${PAGE}?utm_source=mail&token=[redacted]&email=[redacted]`,
  );
  expect(scrubbed.breadcrumbs[0].data.to).toBe("/");
});

test("share-link keys are redacted everywhere in an event", () => {
  const secret = "aB3-_xYz0123456789aBcDeFgHiJkLmN";
  const scrubbed = scrubEvent({
    request: { url: `${PAGE}?id=7&key=${secret}&iv=${secret}#top` },
    breadcrumbs: [{ data: { to: `/wrapped/s/#${secret}` } }],
    contexts: { trace: { data: { "url.full": `${PAGE}#${secret}` } } },
  });
  expect(JSON.stringify(scrubbed)).not.toContain(secret);
  expect(scrubbed.request.url).toBe(
    `${PAGE}?id=7&key=[redacted]&iv=[redacted]#top`,
  );
  expect(scrubbed.breadcrumbs[0].data.to).toBe("/wrapped/s/#[redacted]");
});
