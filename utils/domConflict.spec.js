import { domConflictLog, isDomConflict } from "./domConflict";

const CHROME =
  "Failed to execute 'insertBefore' on 'Node': The node before which the new node is to be inserted is not a child of this node.";
const domError = (message = CHROME, name = "NotFoundError") =>
  Object.assign(new Error(message), { name });
const eventOf = ({ name, message }) => ({
  event_id: "1",
  tags: { kept: "yes" },
  contexts: { trace: { op: "pageload" } },
  exception: { values: [{ type: name, value: message }] },
});

// Everything a chat could leak through: each is somewhere in the fake page.
const SECRETS = ["Anna Example", "see you at eight", "abc123share"];
const secret = SECRETS.join(" ");
const element = (localName) => ({
  localName,
  textContent: secret,
  innerHTML: `<b>${secret}</b>`,
  outerHTML: `<b title="${secret}">${secret}</b>`,
  title: secret,
});

/** Jest has no DOM here: a page with only what the log may look at. */
function showPage({
  className = "",
  lang = "en-US",
  hydrated = "true",
  language = "en-US",
  fonts = 0,
  edge = 0,
  body = [],
} = {}) {
  const found = {
    font: Array.from({ length: fonts }, () => element("font")),
    "[_msttexthash]": Array.from({ length: edge }, () => element("p")),
    "html > *, body > *": ["head", "body", "div", ...body].map(element),
  };
  const stub = (name, value) =>
    Object.defineProperty(globalThis, name, { value, configurable: true });
  stub("document", {
    title: secret,
    body: element("body"),
    documentElement: {
      ...element("html"),
      className,
      lang,
      dataset: { hydrated },
    },
    querySelector: (selector) => found[selector][0] ?? null,
    querySelectorAll: (selector) => found[selector],
  });
  stub("navigator", { language });
}

const nuxtApp = {
  $i18n: { locale: { __v_isRef: true, value: "en" } },
  $router: {
    currentRoute: {
      value: {
        path: "/s/abc123share/",
        fullPath: "/s/abc123share/#key",
        params: { id: "abc123share" },
        matched: [{ path: "/s" }, { path: "/s/:id()" }],
      },
    },
  },
};
const page = { $options: { name: "AnalyzerLanding" }, chat: secret };
const title = {
  $options: { __name: "MessengerLabel" },
  $props: { name: secret },
  $el: element("span"),
  $parent: { $options: {}, $parent: page },
};

const report = (error, { noted = true } = {}) => {
  const log = domConflictLog(nuxtApp);
  if (noted) log.note(error, title, "scheduler flush");
  return log.addTo(eventOf(error), error);
};

beforeEach(() => showPage());

describe("which errors are DOM conflicts", () => {
  test.each([
    ["NotFoundError", CHROME],
    ["NotFoundError", "Failed to execute 'removeChild' on 'Node': The node…"],
    ["NotFoundError", "The object can not be found here."],
    [
      "NotFoundError",
      "Node.insertBefore: Child to insert before is not a child of this node",
    ],
    [
      "NotFoundError",
      "Node.removeChild: The node to be removed is not a child of this node",
    ],
    ["TypeError", "Cannot read properties of null (reading 'insertBefore')"],
    ["TypeError", "null is not an object (evaluating 'e.parentNode')"],
    ["TypeError", `can't access property "nextSibling", e is null`],
  ])("%s: %s", (name, message) => {
    expect(isDomConflict({ name, message })).toBe(true);
  });

  test.each([
    ["TypeError", "Cannot read properties of null (reading 'messages')"],
    ["Error", "Failed to fetch"],
    ["NotFoundError", "No objectStore named chats in this database"],
    ["NotFoundError", undefined],
  ])("not %s: %s", (name, message) => {
    expect(isDomConflict({ name, message })).toBe(false);
  });
});

test("an event says what the page looked like, and keeps what it had", () => {
  const event = report(domError());
  expect(event.tags).toEqual({
    kept: "yes",
    "dom.operation": "insertBefore",
    "dom.translated": "no",
    "dom.hydrated": "yes",
    "dom.component": "MessengerLabel",
    "dom.component_path": "MessengerLabel < AnalyzerLanding",
    "dom.page_locale": "en",
    "dom.html_lang": "en-US",
    "dom.lang_changed": "no",
    "dom.browser_language": "en-US",
    "dom.foreign_language": "no",
  });
  expect(event.contexts).toEqual({
    trace: { op: "pageload" },
    dom: {
      lifecycle: "scheduler flush",
      route: "/s/:id()",
      font_elements: 0,
      edge_marked_elements: 0,
      custom_elements: [],
    },
  });
});

test.each([
  ["google", { className: "dark translated-ltr", fonts: 4 }],
  ["google", { className: "translated-rtl" }],
  ["edge", { edge: 3, fonts: 2 }],
  ["font", { fonts: 2 }],
  ["no", {}],
])("a page translated by %s", (translated, shown) => {
  showPage({ ...shown, lang: "es", language: "es-419" });
  expect(report(domError()).tags).toMatchObject({
    "dom.translated": translated,
    "dom.html_lang": "es",
    "dom.lang_changed": "yes",
    "dom.foreign_language": "yes",
  });
});

test("extensions show by the elements they add", () => {
  showPage({ body: ["grammarly-desktop-integration"] });
  expect(report(domError()).contexts.dom.custom_elements).toEqual([
    "grammarly-desktop-integration",
  ]);
});

test("the facts are those of the moment it broke", () => {
  showPage({ hydrated: "" });
  const error = domError();
  const log = domConflictLog(nuxtApp);
  log.note(error, title, "setup function");
  showPage({ className: "translated-ltr" });
  expect(log.addTo(eventOf(error), error).tags).toMatchObject({
    "dom.hydrated": "no",
    "dom.translated": "no",
  });
});

test("an error Vue did not report is described too", () => {
  expect(report(domError(), { noted: false }).tags).toMatchObject({
    "dom.operation": "insertBefore",
    "dom.component": "unknown",
  });
  // Without the thrown error, the event says enough.
  const event = domConflictLog(nuxtApp).addTo(eventOf(domError()));
  expect(event.tags["dom.operation"]).toBe("insertBefore");
});

test("Safari's operation is read from the stack", () => {
  const error = domError("The object can not be found here.");
  error.stack = "insertBefore@[native code]\ninsert@https://x/_nuxt/a.js:1:2";
  expect(report(error).tags["dom.operation"]).toBe("insertBefore");
});

test("nothing from the page's text, a chat or a share link is included", () => {
  showPage({ fonts: 2, edge: 2, body: ["some-extension"] });
  for (const noted of [true, false]) {
    const sent = JSON.stringify(report(domError(), { noted }));
    expect(sent).toContain("some-extension");
    for (const text of SECRETS) expect(sent).not.toContain(text);
  }
});

test("other errors go out as they were", () => {
  const error = new TypeError("x is not a function");
  const event = eventOf(error);
  expect(domConflictLog(nuxtApp).addTo(event, error)).toBe(event);
  const message = { message: "On-device AI failed" };
  expect(domConflictLog(nuxtApp).addTo(message, undefined)).toBe(message);
});

test("a page it can't read costs the facts, not the report", () => {
  Object.defineProperty(globalThis, "document", {
    configurable: true,
    get() {
      throw new Error("no document");
    },
  });
  const error = domError();
  const event = eventOf(error);
  const log = domConflictLog(nuxtApp);
  expect(() => log.note(error, title, "")).not.toThrow();
  expect(() => log.note(null)).not.toThrow();
  expect(() => log.note("text")).not.toThrow();
  expect(log.addTo(event, error)).toBe(event);
});
