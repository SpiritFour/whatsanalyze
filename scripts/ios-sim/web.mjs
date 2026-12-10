#!/usr/bin/env node
/**
 * The website in the iOS Simulator's real Safari: serves the site over http,
 * boots (or reuses) a simulator, opens the page, takes screenshots, and runs
 * the checks for what only iOS Safari gets wrong. See docs/ios-validation.md.
 *
 *   pnpm ios:web                         # serve dist/, run every check
 *   pnpm ios:web --checks pdf-print      # one check (comma-separated list)
 *   pnpm ios:web --checks voice          # voice notes with the real model (not in the default run: a 77 MB download)
 *   pnpm ios:web --checks voice --voice-model small   # the same with "More accurate" (249 MB)
 *   pnpm ios:web --checks none --open /wrapped/   # just open a page, screenshot
 *   pnpm ios:web --serve dev             # nuxt dev --no-https instead of dist/
 *   pnpm ios:web --base-url https://…web.app      # a deployed preview
 *
 * Options: --device <name|udid> (or IOS_SIM_DEVICE), --port <n> (4380),
 * --out <dir> (test-results/ios-sim/<time>), --big-chat-messages <n>
 * (40000), --memory-budget-mb <n> (1500).
 *
 * Exit code 1 if any check fails. Every check writes screenshots and a line
 * to report.md in the output folder: look at them, the native sheets are
 * only in the screenshots.
 */
import { execFileSync, spawn } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";
import JSZip from "jszip";
import {
  boot,
  enableRemoteAutomation,
  openSafari,
  pickDevice,
  portInUse,
  screenshot,
  simctl,
  stageFiles,
  sleep,
  startSafaridriver,
  waitForHttp,
  webContentMemory,
} from "./lib.mjs";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const CHECKS = [
  "pdf-print",
  "pdf-download",
  "share",
  "story-taps",
  "big-chat",
  "ai-start",
];
/** Only when asked for: they download a model. */
const EXTRA_CHECKS = ["voice"];

const { values: opts } = parseArgs({
  options: {
    "base-url": { type: "string" },
    serve: { type: "string", default: "dist" },
    port: { type: "string", default: process.env.IOS_SIM_PORT || "4380" },
    device: { type: "string", default: process.env.IOS_SIM_DEVICE },
    checks: { type: "string", default: CHECKS.join(",") },
    open: { type: "string", default: "/" },
    out: { type: "string" },
    "big-chat-messages": { type: "string", default: "40000" },
    "memory-budget-mb": { type: "string", default: "1500" },
    "stage-fixtures": { type: "boolean", default: false },
    "voice-model": { type: "string", default: "base" },
  },
});

const stamp = new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);
const OUT = resolve(opts.out || join(ROOT, "test-results/ios-sim", stamp));
mkdirSync(OUT, { recursive: true });
const log = (...args) => console.log("[ios-sim]", ...args);
const fixture = (name) =>
  readFileSync(join(ROOT, "tests/fixtures", name), "utf8");

// --- the site --------------------------------------------------------------

/** Serves the site unless --base-url points somewhere; returns its URL. */
async function serveSite() {
  if (opts["base-url"]) return opts["base-url"].replace(/\/$/, "");
  const port = Number(opts.port);
  const base = `http://localhost:${port}`;
  if (await portInUse(port)) {
    const page = await fetch(base)
      .then((r) => r.text())
      .catch(() => "");
    if (!/WhatsAnalyze/.test(page)) {
      throw new Error(`Port ${port} is taken by something else; pass --port.`);
    }
    log(`reusing the site already on ${base}`);
    return base;
  }
  let command;
  if (opts.serve === "dev") {
    // Safari in the simulator takes http, not the repo's self-signed https.
    command = `NUXT_ENV_LOCAL=1 npx nuxt dev --no-https --port ${port}`;
  } else {
    if (!existsSync(join(ROOT, "dist/index.html"))) {
      throw new Error(
        "No dist/ yet: run `pnpm build:e2e` first, or --serve dev.",
      );
    }
    command = `npx serve dist --listen ${port} --no-port-switching`;
  }
  log(`serving: ${command}`);
  const child = spawn("sh", ["-c", command], { cwd: ROOT, stdio: "ignore" });
  process.on("exit", () => child.kill());
  await waitForHttp(base, opts.serve === "dev" ? 180_000 : 30_000);
  return base;
}

// --- page helpers ----------------------------------------------------------

/** Polls `fn` until it returns something truthy; returns that. */
async function waitFor(fn, timeoutMs, what) {
  const until = Date.now() + timeoutMs;
  let last;
  while (Date.now() < until) {
    try {
      last = await fn();
      if (last) return last;
    } catch (error) {
      // The page is gone (a crashed tab) rather than slow.
      if (/no such window|session/i.test(error.webdriver || "")) throw error;
    }
    await sleep(500);
  }
  throw new Error(`Timed out after ${timeoutMs / 1000}s waiting for ${what}`);
}

/**
 * Records what the page hands to the OS, and lets it through: the share
 * sheet still opens, so the screenshot shows what a visitor gets.
 */
const RECORDER = `
  if (window.__wa) return;
  window.__wa = { errors: [], shared: [], opened: [] };
  addEventListener("error", (e) => __wa.errors.push(String(e.message)));
  __wa.clicks = [];
  document.addEventListener("click", (e) => {
    const target = e.target.closest("button, a") || e.target;
    __wa.clicks.push((target.textContent || target.tagName).trim().slice(0, 40));
  }, true);
  const consoleError = console.error.bind(console);
  console.error = (...args) => {
    __wa.errors.push(args.map((a) => String((a && a.message) || a)).join(" "));
    consoleError(...args);
  };
  addEventListener("unhandledrejection", (e) =>
    __wa.errors.push(String((e.reason && e.reason.message) || e.reason)));
  if (navigator.share) {
    const share = navigator.share.bind(navigator);
    navigator.share = (data) => {
      const call = {
        files: Array.from((data && data.files) || []).map((f) =>
          ({ name: f.name, type: f.type, size: f.size })),
        url: data && data.url,
      };
      __wa.shared.push(call);
      return share(data).then(
        (v) => { call.result = "shared"; return v; },
        (e) => { call.result = e.name; throw e; });
    };
  }
  const open = window.open.bind(window);
  window.open = (...args) => { __wa.opened.push(String(args[0])); return open(...args); };
`;

async function openPage(safari, base, path) {
  await safari.go(base + path);
  // English, whatever the simulator's language: the checks read labels.
  const reload = await safari.run(`
    if (localStorage.getItem("i18n_redirected") === "en") return false;
    localStorage.setItem("i18n_redirected", "en"); return true;`);
  if (reload) await safari.go(base + path);
  await waitFor(
    () =>
      safari.run(`return document.documentElement.dataset.hydrated === "true"`),
    60_000,
    "the page to hydrate",
  );
  await safari.run(RECORDER);
}

/** A file picked into `selector`, the way the native picker would hand it over. */
const upload = (safari, selector, text, name) =>
  safari.run(
    `const [selector, text, name] = arguments;
     const input = document.querySelector(selector);
     if (!input) throw new Error("no file input " + selector);
     const files = new DataTransfer();
     files.items.add(new File([text], name, { type: "text/plain" }));
     input.files = files.files;
     input.dispatchEvent(new Event("change", { bubbles: true }));`,
    selector,
    text,
    name,
  );

/**
 * A tap iOS completes. WebDriver taps where the element is: one still
 * scrolling, or under Safari's floating toolbar at the bottom, gets only
 * touchstart, and no click ever follows. So scroll it to the middle at
 * once and wait until it stands still.
 */
async function tap(safari, selector) {
  let last = "";
  for (let i = 0; i < 20; i++) {
    const where = await safari.run(
      `const el = document.querySelector(arguments[0]);
       el.scrollIntoView({ block: "center", behavior: "instant" });
       const r = el.getBoundingClientRect();
       return Math.round(r.top) + "," + Math.round(r.left);`,
      selector,
    );
    if (where === last) break;
    last = where;
    await sleep(250);
  }
  const before = (await recorded(safari)).clicks.length;
  await safari.click(await safari.css(selector)).catch(() => {});
  const arrived = () =>
    recorded(safari).then((wa) => wa.clicks.length > before);
  if (await waitFor(arrived, 3000, "").catch(() => false)) return;

  // safaridriver's taps don't reach Simulator Safari here, and a WebDriver
  // session blocks real taps too. The share sheet needs a real tap, so this
  // flow is left to the iOS Simulator tool (docs/ios-validation.md).
  const error = new Error(
    `the tap on ${selector} never reached the page: WebDriver can't tap in ` +
      "this simulator. Check it with --checks none --stage-fixtures and the " +
      "iOS Simulator tool",
  );
  error.blocked = true;
  throw error;
}

const recorded = (safari) => safari.run(`return window.__wa`);

/** Every tab's URL; a stray about:blank is the bug #554 fixed. */
async function tabs(safari) {
  const handles = await safari.handles();
  const urls = [];
  for (const handle of handles) {
    await safari.switchTo(handle);
    urls.push(await safari.url());
  }
  await safari.switchTo(handles[0]);
  return urls;
}

const resultsShown = (safari) =>
  safari.run(`const r = document.querySelector("#results");
              return !!r && r.innerText.includes("Chat Timeline");`);

// --- the checks ------------------------------------------------------------

const CHAT = () => fixture("chat_example.txt");

const checks = {
  /** #554: the first tap makes the PDF, the second opens the share sheet. */
  async "pdf-print"({ safari, base, shot }) {
    await openPage(safari, base, "/tools/whatsapp-to-pdf/");
    await upload(
      safari,
      'input[type="file"]',
      CHAT(),
      "WhatsApp Chat with Jane Doe.txt",
    );
    await waitFor(
      () => safari.run(`return !!document.querySelector("[data-pdf-print]")`),
      90_000,
      "the Print button",
    );
    await shot("loaded");
    await tap(safari, "[data-pdf-print]");
    const started = Date.now();
    await waitFor(
      () =>
        safari.run(
          `return /Open PDF to print/.test(document.querySelector("[data-pdf-print]").textContent)`,
        ),
      240_000,
      '"Open PDF to print"',
    );
    const madeIn = ((Date.now() - started) / 1000).toFixed(1);
    await shot("ready");
    const before = await tabs(safari);
    const early = (await recorded(safari)).opened;

    await tap(safari, "[data-pdf-print]");
    const call = await waitFor(
      async () => {
        const wa = await recorded(safari);
        return wa.shared[0] || (wa.opened[0] && { opened: wa.opened[0] });
      },
      15_000,
      "the share sheet or a PDF tab",
    ).catch(() => null);
    await sleep(2500);
    await shot("second-tap");
    const after = await tabs(safari);

    const problems = [];
    if (before.length !== 1 || early.length) {
      problems.push(
        `a tab opened before the PDF was ready: ${before.join(", ")}`,
      );
    }
    if (after.some((url) => url === "about:blank")) {
      problems.push(
        `about:blank tab after the second tap: ${after.join(", ")}`,
      );
    }
    if (!call) problems.push("the second tap did nothing");
    else if (call.opened) {
      problems.push(
        `opened ${call.opened} in a tab instead of the share sheet`,
      );
    } else if (call.files[0]?.type !== "application/pdf") {
      problems.push(`shared ${JSON.stringify(call.files)} instead of a PDF`);
    }
    return {
      ok: problems.length === 0,
      notes: [
        `PDF made in ${madeIn}s`,
        call?.files
          ? `shared ${call.files.map((f) => `${f.name} (${f.type}, ${Math.round(f.size / 1024)} kB)`).join(", ")}`
          : "",
        ...problems,
      ],
    };
  },

  /**
   * The free preview's Download button, the one every visitor has. On an
   * iPhone a downloaded PDF isn't saved: Safari shows it in place of the
   * page. So the first tap makes the PDF and the button turns into "Save
   * PDF"; the second hands it to the share sheet, whose "Save to Files" only
   * a real tap can reach (#570). A build from before #570 downloads on the
   * first tap; that is reported as the failure it is on a phone.
   */
  async "pdf-download"({ safari, base, shot }) {
    const button = "[data-pdf-sample]";
    await openPage(safari, base, "/tools/whatsapp-to-pdf/");
    await upload(
      safari,
      'input[type="file"]',
      CHAT(),
      "WhatsApp Chat with Jane Doe.txt",
    );
    await waitFor(
      () => safari.run(`return !!document.querySelector(arguments[0])`, button),
      90_000,
      "the free preview's Download button",
    );
    await shot("loaded");
    const page = await safari.url();
    await tap(safari, button);

    // Made: the button says "Save PDF", or (before #570) Safari has left the
    // page for the PDF, or the button is idle again after being busy.
    const started = Date.now();
    let sawBusy = false;
    const made = await waitFor(
      async () => {
        const url = await safari.url();
        if (url !== page) return { left: url };
        const state = await safari.run(
          `const b = document.querySelector(arguments[0]);
           return {
             busy: !b || b.disabled || b.getAttribute("aria-busy") === "true",
             ready: !!document.querySelector("[data-pdf-save-hint]"),
             label: b ? b.textContent.trim() : "",
           };`,
          button,
        );
        if (state.busy) sawBusy = true;
        else if (state.ready || sawBusy) return state;
        return null;
      },
      240_000,
      "the PDF to be made",
    );
    const madeIn = ((Date.now() - started) / 1000).toFixed(1);
    await shot("made");

    if (made.left) {
      return {
        ok: false,
        notes: [
          `the PDF replaced the page (${made.left}) and was not saved: ` +
            "Safari on an iPhone shows a downloaded PDF instead of saving it (#570)",
        ],
      };
    }
    if (!made.ready) {
      return {
        ok: false,
        notes: [
          `PDF made in ${madeIn}s, but the button offers no "Save PDF" step ` +
            `(it says "${made.label}"): a one-tap download, which Safari on ` +
            "an iPhone does not save (#570)",
        ],
      };
    }

    const notes = [`PDF made in ${madeIn}s; the button says "${made.label}"`];
    try {
      await tap(safari, button);
    } catch (error) {
      if (!error.blocked) throw error;
      return { ok: false, blocked: true, notes: [...notes, error.message] };
    }
    const call = await waitFor(
      async () => {
        const wa = await recorded(safari);
        return wa.shared[0] || (wa.opened[0] && { opened: wa.opened[0] });
      },
      15_000,
      "the share sheet or a PDF tab",
    ).catch(() => null);
    await sleep(2500);
    await shot("second-tap");

    if (!call)
      return { ok: false, notes: [...notes, "the second tap did nothing"] };
    if (call.opened) {
      return {
        ok: false,
        notes: [
          ...notes,
          `opened ${call.opened} in a tab, not the share sheet`,
        ],
      };
    }
    if (call.files[0]?.type !== "application/pdf") {
      return {
        ok: false,
        notes: [...notes, `shared ${JSON.stringify(call.files)}, not a PDF`],
      };
    }
    // The page did its part. Saving is the share sheet's "Save to Files",
    // which only a real tap reaches.
    return {
      ok: false,
      blocked: true,
      notes: [
        ...notes,
        `shared ${call.files.map((f) => `${f.name} (${Math.round(f.size / 1024)} kB)`).join(", ")}`,
        '"Save to Files" on the share sheet needs a real tap; check that the PDF lands in Files > Downloads',
      ],
    };
  },

  /** A results card's share button opens the share sheet with an image. */
  async share({ safari, base, shot }) {
    await openPage(safari, base, "/");
    await upload(
      safari,
      "#uploadmytextfile",
      CHAT(),
      "WhatsApp Chat with Jane Doe.txt",
    );
    await waitFor(() => resultsShown(safari), 120_000, "the analysis");
    await waitFor(
      () =>
        safari.run(
          `return !!document.querySelector('#results button[aria-label="Share"]')`,
        ),
      30_000,
      "a Share button",
    );
    await shot("results");
    await tap(safari, '#results button[aria-label="Share"]');
    const call = await waitFor(
      async () => (await recorded(safari)).shared[0],
      30_000,
      "the share sheet",
    ).catch(() => null);
    await sleep(2500);
    await shot("share-sheet");
    const image = call?.files.find((f) => /^image\//.test(f.type));
    const { errors } = await recorded(safari);
    return {
      ok: !!image,
      notes: [
        call
          ? `shared ${JSON.stringify(call.files)}`
          : "navigator.share was never called",
        ...errors.map((e) => `page error: ${e}`),
      ],
    };
  },

  /** A big export: the analysis appears and the tab stays within budget. */
  /**
   * #635: fast taps through the Wrapped story zoomed Safari in, and a guard
   * against that cut pans short. Real touches through WebDriver: six quick
   * taps move six slides without zooming; a pinch zooms in and a double tap
   * zooms back out. tests/e2e/wrapped-touch.spec.js covers the rest in
   * Chromium.
   */
  async "story-taps"({ safari, base, shot }) {
    await openPage(safari, base, "/wrapped/");
    // Opening the sample isn't what this checks, so a scripted click does it
    // (again if the first visit reloads the page). The touches below are the
    // check.
    await waitFor(
      () =>
        safari.run(`
          // The progress bars, not the cover: the story may have played
          // on past the cover by the time this looks.
          if (document.querySelector(".story-progress__fill")) return true;
          document.querySelector('[data-testid="wrapped-sample"]')?.click();
          return null;`),
      30_000,
      "the sample story",
    );
    await sleep(1000);
    await safari.run(`
      window.__touches = 0;
      document.addEventListener("touchstart", () => window.__touches++, true);`);
    const area = await safari.run(`
      const r = document.querySelector(".story-progress + div").getBoundingClientRect();
      return { x: Math.round(r.left), y: Math.round(r.top), w: Math.round(r.width), h: Math.round(r.height) };`);
    // The right edge and the upper part of the story: a guess slide has
    // answer buttons across the middle, and a tap on a button doesn't step.
    const right = {
      x: area.x + Math.round(area.w * 0.93),
      y: area.y + Math.round(area.h * 0.2),
    };
    const middle = { x: area.x + Math.round(area.w / 2), y: right.y };
    const state = () =>
      safari.run(`return {
        filled: [...document.querySelectorAll(".story-progress__fill")]
          .filter((f) => f.style.transform === "scaleX(1)").length,
        zoom: window.visualViewport ? visualViewport.scale : 1,
        touches: window.__touches,
      }`);
    const finger = (id, steps) => ({
      type: "pointer",
      id,
      parameters: { pointerType: "touch" },
      actions: steps,
    });
    const tapAt = (p) => [
      { type: "pointerMove", duration: 0, x: p.x, y: p.y, origin: "viewport" },
      { type: "pointerDown", button: 0 },
      { type: "pause", duration: 40 },
      { type: "pointerUp", button: 0 },
    ];

    const problems = [];
    const before = await state();
    const sixTaps = [];
    for (let i = 0; i < 6; i++) {
      sixTaps.push(...tapAt(right), { type: "pause", duration: 80 });
    }
    await safari.actions([finger("one", sixTaps)]);
    await sleep(1000);
    const afterTaps = await state();
    await shot("six-taps");
    if (!afterTaps.touches) {
      const error = new Error(
        "WebDriver's touch actions never reached the page (no touchstart): " +
          "walk the story with the iOS Simulator tool instead",
      );
      error.blocked = true;
      throw error;
    }
    // The story plays on by itself (a slide every ~6 s), so one more slide
    // may pass in these two seconds. Fewer than six is taps lost to zoom.
    const moved = afterTaps.filled - before.filled;
    if (moved < 6 || moved > 7) {
      problems.push(
        `six fast taps moved ${afterTaps.filled - before.filled} slides`,
      );
    }
    if (afterTaps.zoom > 1.01)
      problems.push(`six fast taps zoomed to ${afterTaps.zoom}`);

    // Two fingers apart: Safari zooms in, then a double tap zooms back out.
    const spread = (dir) => [
      {
        type: "pointerMove",
        duration: 0,
        x: middle.x + dir * 20,
        y: middle.y,
        origin: "viewport",
      },
      { type: "pointerDown", button: 0 },
      {
        type: "pointerMove",
        duration: 400,
        x: middle.x + dir * 120,
        y: middle.y,
        origin: "viewport",
      },
      { type: "pointerUp", button: 0 },
    ];
    await safari.actions([finger("one", spread(-1)), finger("two", spread(1))]);
    await sleep(800);
    const pinched = await state();
    await shot("pinched");
    let zoomNote = `pinch zoomed to ${pinched.zoom.toFixed(2)}`;
    if (pinched.zoom > 1.01) {
      await safari.actions([
        finger("one", [
          ...tapAt(middle),
          { type: "pause", duration: 120 },
          ...tapAt(middle),
        ]),
      ]);
      await sleep(1000);
      const back = await state();
      await shot("double-tap-zoomed");
      zoomNote += `, a double tap then to ${back.zoom.toFixed(2)}`;
      if (back.zoom > 1.01)
        problems.push(`a double tap while zoomed in left it at ${back.zoom}`);
    } else {
      zoomNote +=
        " (WebDriver's pinch did not zoom; zooming back out not checked)";
    }
    return {
      ok: problems.length === 0,
      notes: [
        `six taps moved ${afterTaps.filled - before.filled} slides`,
        zoomNote,
        ...problems,
      ],
    };
  },

  async "big-chat"({ safari, base, shot, device }) {
    const count = Number(opts["big-chat-messages"]);
    const budget = Number(opts["memory-budget-mb"]);
    await openPage(safari, base, "/");
    let peak = { maxMb: 0, totalMb: 0 };
    const sampler = setInterval(() => {
      const now = webContentMemory(device.udid);
      if (now.maxMb > peak.maxMb) peak = now;
    }, 1000);
    const started = Date.now();
    let error;
    try {
      await upload(
        safari,
        "#uploadmytextfile",
        bigChat(count),
        "WhatsApp Chat with Big Group.txt",
      );
      await waitFor(() => resultsShown(safari), 600_000, "the analysis");
    } catch (e) {
      error = e;
    } finally {
      clearInterval(sampler);
    }
    const seconds = ((Date.now() - started) / 1000).toFixed(1);
    await shot("results");
    const notes = [
      `${count} messages: analysis ${error ? "did not appear" : `shown after ${seconds}s`}`,
      `peak web content memory ${peak.maxMb} MB (all web processes ${peak.totalMb} MB), budget ${budget} MB`,
    ];
    if (error) notes.push(String(error.message));
    return {
      ok: !error && peak.maxMb <= budget,
      notes,
      metrics: { seconds: +seconds, ...peak },
    };
  },

  /**
   * The on-device AI gets going, or says why it can't. The download (0.7 GB)
   * is stopped as soon as it starts.
   */
  async "ai-start"({ safari, base, shot }) {
    await openPage(safari, base, "/tools/ai-chat-analyzer/");
    await upload(
      safari,
      "input.hidden-file-input",
      CHAT(),
      "WhatsApp Chat with Jane Doe.txt",
    );
    await waitFor(
      () =>
        safari.run(`return !!document.querySelector("#ai-choose .mode-card")`),
      60_000,
      "the AI choices",
    );
    const gpu = await safari.runAsync(`
      const done = arguments[arguments.length - 1];
      if (!navigator.gpu) return done("no navigator.gpu");
      navigator.gpu.requestAdapter().then(
        (a) => done(a ? "adapter: " + JSON.stringify({
          vendor: a.info && a.info.vendor, f16: a.features.has("shader-f16"),
          maxBufferSize: a.limits.maxBufferSize }) : "no adapter"),
        (e) => done("requestAdapter failed: " + e.message));`);
    // The on-device card is the last one; its own button starts it. Its
    // label differs between phone and computer, so it isn't matched by text.
    // It sits behind the private-mode line under the cloud card: open that.
    const LOCAL = "#ai-choose .mode-card:last-of-type";
    await sleep(1500); // the cards re-render once the device check is in
    await safari.run(`
      const toggle = document.querySelector(".private-mode__toggle");
      if (toggle && toggle.getAttribute("aria-expanded") !== "true") toggle.click();`);
    await sleep(500);
    const card = await safari.run(
      `const card = document.querySelector(arguments[0]);
       const button = card && card.querySelector(".mode-card__btn");
       const note = card && card.querySelector(".mode-card__note");
       if (button) button.scrollIntoView({ block: "center", behavior: "instant" });
       return { text: card ? card.innerText : "",
                button: button ? button.innerText.trim() : null,
                disabled: !!(button && button.disabled),
                note: note ? note.innerText.trim() : null };`,
      LOCAL,
    );
    await shot("choices");
    const noGpu = !/^adapter/.test(gpu);
    if (!card.button || card.disabled) {
      // Fine only where there is no GPU to use, and the card says why.
      return {
        ok: noGpu && !!card.note,
        notes: [
          gpu,
          `on-device button ${card.button ? `"${card.button}" disabled` : "missing"}`,
          `card note: ${card.note || "(none)"}`,
        ],
      };
    }
    await sleep(500);
    await safari.click(await safari.css(`${LOCAL} .mode-card__btn`));
    const state = await waitFor(
      () =>
        safari.run(`
        const running = localStorage.getItem("whatsanalyze_ai_running");
        const text = document.body.innerText;
        if (running) return "loading: " + running;
        if (/ran out of memory|isn't available|can't run|failed/i.test(text)) return "error shown";
        return "";`),
      45_000,
      "the on-device AI to start",
    ).catch((e) => `nothing happened (${e.message})`);
    await sleep(2000);
    await shot("started");
    const errors = (await recorded(safari)).errors;
    // Stop the model download.
    await safari.go("about:blank");
    // Without a GPU adapter, the honest outcome is an error that says so.
    const ok = noGpu ? state === "error shown" : state.startsWith("loading");
    return {
      ok: ok && errors.length === 0,
      notes: [
        gpu,
        `tapped "${card.button}": ${state}`,
        ...errors.map((e) => `page error: ${e}`),
      ],
    };
  },

  /**
   * Voice messages as text with the real model, as a Pro user would: the
   * card offers the download for this device (the CPU's without WebGPU, as
   * in the simulator), the transcription runs in Safari, and the text is
   * shown under each voice message. The voice messages are made up and
   * spoken by macOS for each run (voiceExport). Pro is set the way the
   * subscription store keeps it, so no backend is asked.
   */
  async voice({ safari, base, shot }) {
    const { zip, notes } = await voiceExport();
    await openPage(safari, base, "/tools/whatsapp-to-pdf/");
    await safari.run(
      `localStorage.setItem("subscription", JSON.stringify({
         subscription: { email: "ios-sim@example.com", subscriptionId: "sub_ios_sim",
                         expiresAt: "2099-01-01T00:00:00.000Z" },
         isVerified: true }));
       // --voice-model small: "More accurate", as if picked on the card
       localStorage.setItem("whatsanalyze_voice_model_choice", arguments[0]);`,
      opts["voice-model"],
    );
    await openPage(safari, base, "/tools/whatsapp-to-pdf/");
    await safari.run(
      `const [selector, base64, name] = arguments;
       const input = document.querySelector(selector);
       const bytes = Uint8Array.from(atob(base64), (c) => c.charCodeAt(0));
       const files = new DataTransfer();
       files.items.add(new File([bytes], name, { type: "application/zip" }));
       input.files = files.files;
       input.dispatchEvent(new Event("change", { bubbles: true }));`,
      "#dropzone-slot input[type=file]",
      zip.toString("base64"),
      "WhatsApp Chat - Voice.zip",
    );
    await waitFor(
      () => safari.run(`return !!document.querySelector("[data-voice-start]")`),
      90_000,
      "the voice card's start button",
    );
    const gpu = await safari.runAsync(`
      const done = arguments[arguments.length - 1];
      if (!navigator.gpu) return done("no navigator.gpu");
      navigator.gpu.requestAdapter().then(
        (a) => done(a ? "adapter: " + (a.info && a.info.vendor) : "no adapter"),
        (e) => done("requestAdapter failed: " + e.message));`);
    await sleep(1000); // the card's sizes, once WebGPU has been asked
    const card = await safari.run(`
      const card = document.querySelector("[data-voice-transcripts]");
      return { text: card.innerText,
               models: Array.from(card.querySelectorAll('select[name="voice-model"] option'),
                                  (o) => o.textContent.trim()) };`);
    // The card is at the bottom of a long page, and a script's scrolling
    // does not show in the simulator's screenshots: this one is the chat,
    // "done" its transcripts under the voice messages.
    await shot("loaded");

    // A plain click: starting needs no gesture, unlike the share sheet.
    await safari.run(`document.querySelector("[data-voice-start]").click()`);
    const started = Date.now();
    await waitFor(
      () =>
        safari.run(`return !!document.querySelector("[data-voice-progress]")`),
      10_000,
      "the transcription to start",
    );
    let lastShot = 0;
    const outcome = await waitFor(
      async () => {
        if (Date.now() - lastShot > 60_000) {
          lastShot = Date.now();
          await shot(`progress-${Math.round((lastShot - started) / 1000)}s`);
        }
        return safari.run(`
          const card = document.querySelector("[data-voice-transcripts]");
          if (card.querySelector("[data-voice-progress]")) return "";
          return card.innerText;`);
      },
      15 * 60_000,
      "the transcription",
    );
    const seconds = ((Date.now() - started) / 1000).toFixed(0);
    const result = await safari.run(`
      const events = (window.dataLayer || []).map((c) => Array.from(c))
        .filter(([command, name]) => command === "event" && /^voice_transcribe_/.test(name))
        .map(([, name, p]) => name + " " + JSON.stringify({ model: p.voice_model,
          device: p.voice_device, transcribed: p.transcribed, failed: p.failed,
          reason: p.reason }));
      // The tool's preview is drawn in a shadow root.
      const roots = [document, ...Array.from(document.querySelectorAll("*"),
        (el) => el.shadowRoot).filter(Boolean)];
      const found = roots.flatMap((root) =>
        Array.from(root.querySelectorAll(".cv-voice-transcript")));
      const transcripts = found.map((t) => t.textContent.trim());
      found[0]?.scrollIntoView({ block: "center", behavior: "instant" });
      return { events, transcripts };`);
    await sleep(500);
    await shot("done");

    const noGpu = !/^adapter/.test(gpu);
    const finished = result.events.find((e) =>
      e.startsWith("voice_transcribe_finished"),
    );
    const problems = [];
    if (noGpu && !card.models[0]?.includes("(77 MB)")) {
      problems.push(
        `without WebGPU the card offers ${card.models.join(" / ")}, not the CPU's 77 MB`,
      );
    }
    if (!finished) problems.push(`no voice_transcribe_finished: ${outcome}`);
    else if (noGpu && !finished.includes('"device":"wasm"')) {
      problems.push(`ran on ${finished}, not the CPU`);
    } else if (!finished.includes(`"model":"${opts["voice-model"]}"`)) {
      problems.push(`ran ${finished}, not ${opts["voice-model"]}`);
    }
    if (result.transcripts.length !== notes.length) {
      problems.push(
        `${result.transcripts.length} of ${notes.length} transcribed`,
      );
    }
    return {
      ok: problems.length === 0,
      notes: [
        gpu,
        `models offered: ${card.models.join(" / ")}`,
        `${notes.length} voice messages (${notes.map((n) => n.seconds).join(" s, ")} s) in ${seconds}s, from the tap (the model's download included, unless cached)`,
        ...result.events,
        ...result.transcripts.map(
          (t, i) => `said: "${notes[i].text}" → wrote: "${t}"`,
        ),
        ...problems,
      ],
    };
  },
};

/**
 * A made-up WhatsApp export with two voice messages, spoken by macOS (`say`)
 * and encoded as AAC (`afconvert`), the way an iPhone records them: nothing
 * of a real person's, and nothing to keep in the repo.
 */
async function voiceExport() {
  const notes = [
    {
      voice: "Anna",
      file: "00000008-AUDIO-2026-11-28-15-20-54.m4a",
      text: "Hallo Tom, ich bin gleich beim Bäcker. Brauchst du noch etwas für morgen früh?",
    },
    {
      voice: "Thomas",
      file: "00000009-AUDIO-2026-11-28-15-21-30.m4a",
      text: "Salut, la réunion de jeudi est déplacée à vendredi matin, à neuf heures.",
    },
  ];
  const zip = new JSZip();
  zip.file(
    "_chat.txt",
    [
      "[28.11.26, 15:18:02] Tom Weber: Hast du kurz Zeit?",
      ...notes.map(
        (note, i) =>
          `[28.11.26, 15:2${i}:30] ${i ? "Tom Weber" : "Mara Brandl"}: ‎<Anhang: ${note.file}>`,
      ),
    ].join("\n"),
  );
  for (const note of notes) {
    const aiff = join(OUT, note.file.replace(/\.m4a$/, ".aiff"));
    const m4a = join(OUT, note.file);
    execFileSync("say", ["-v", note.voice, "-o", aiff, note.text]);
    execFileSync("afconvert", ["-f", "m4af", "-d", "aac", aiff, m4a]);
    note.seconds = Number(
      /estimated duration: ([\d.]+)/.exec(
        execFileSync("afinfo", [m4a], { encoding: "utf8" }),
      )?.[1] ?? 0,
    ).toFixed(1);
    zip.file(note.file, readFileSync(m4a));
  }
  return { zip: await zip.generateAsync({ type: "nodebuffer" }), notes };
}

/** A made-up group export with `count` messages, the same every run. */
function bigChat(count) {
  const names = ["Alex", "Sam", "Jordan", "Robin", "Kim", "Charlie"];
  const words =
    "ok yes no maybe tonight tomorrow pizza train late sorry haha love it see you soon where are we going what time call me later sounds good 😂 ❤️ 👍 🎉".split(
      " ",
    );
  let seed = 42;
  const random = (n) => (seed = (seed * 1103515245 + 12345) % 2 ** 31) % n;
  const lines = [];
  let time = Date.UTC(2023, 0, 1, 8, 0);
  for (let i = 0; i < count; i++) {
    time += (1 + random(90)) * 60_000;
    const d = new Date(time);
    const text = Array.from(
      { length: 2 + random(12) },
      () => words[random(words.length)],
    ).join(" ");
    lines.push(
      `${d.getUTCMonth() + 1}/${d.getUTCDate()}/${String(d.getUTCFullYear()).slice(2)}, ` +
        `${String(d.getUTCHours()).padStart(2, "0")}:${String(d.getUTCMinutes()).padStart(2, "0")} - ` +
        `${names[random(names.length)]}: ${text}`,
    );
  }
  return lines.join("\n");
}

// --- main ------------------------------------------------------------------

const base = await serveSite();
const device = await pickDevice(opts.device);
log(
  `device: ${device.name} (${device.runtime.split(".").pop()}) ${device.udid}`,
);
await boot(device);
await enableRemoteAutomation(device.udid);

if (opts["stage-fixtures"]) {
  const folder = await stageFiles(device.udid, [
    join(ROOT, "tests/fixtures/chat_example.txt"),
    join(ROOT, "tests/fixtures/wrapped_group_ios.txt"),
  ]);
  log(`fixtures in Files > On My iPhone (${folder})`);
}
await simctl("openurl", device.udid, base + opts.open);
await sleep(4000);
await screenshot(device.udid, join(OUT, "00-opened.png"));
log(`opened ${base + opts.open} → ${join(OUT, "00-opened.png")}`);

const wanted =
  opts.checks === "none" ? [] : opts.checks.split(",").map((c) => c.trim());
const unknown = wanted.filter((c) => !checks[c]);
if (unknown.length)
  throw new Error(
    `Unknown check(s): ${unknown.join(", ")}. Known: ${[...CHECKS, ...EXTRA_CHECKS].join(", ")}`,
  );

const results = [];
if (wanted.length) {
  const driver = await startSafaridriver();
  try {
    for (const [index, name] of wanted.entries()) {
      log(`check ${name}…`);
      const shots = [];
      const shot = async (label) => {
        const file = join(
          OUT,
          `${String(index + 1).padStart(2, "0")}-${name}-${label}.png`,
        );
        await screenshot(device.udid, file);
        shots.push(file);
      };
      let safari;
      let result;
      try {
        // A fresh Safari each time, so the automation tab is the one in
        // front: a background tab is throttled, and the screenshots would
        // show some other tab.
        await simctl("terminate", device.udid, "com.apple.mobilesafari").catch(
          () => {},
        );
        safari = await openSafari(driver.base, device.udid);
        await safari.timeouts(120_000);
        result = await checks[name]({ safari, base, shot, device });
      } catch (error) {
        await shot("failure").catch(() => {});
        // What the page saw: the taps that reached it, and its errors.
        const wa = await safari
          ?.run(`return window.__wa || null`)
          .catch(() => null);
        result = {
          ok: false,
          blocked: !!error.blocked,
          notes: [
            String(error.message),
            wa && `clicks the page got: ${JSON.stringify(wa.clicks)}`,
            ...(wa?.errors || []).map((e) => `page error: ${e}`),
          ],
        };
      } finally {
        await safari?.close();
        // A share sheet or download prompt left open would sit over the next check.
        await simctl("terminate", device.udid, "com.apple.mobilesafari").catch(
          () => {},
        );
      }
      result.notes = result.notes.filter(Boolean);
      results.push({ name, ...result, screenshots: shots });
      log(
        `${result.ok ? "PASS" : result.blocked ? "BLOCKED" : "FAIL"} ${name}: ${result.notes.join("; ")}`,
      );
    }
  } finally {
    driver.stop();
  }
}

const report = [
  `# iOS Simulator checks`,
  ``,
  `- Site: ${base}`,
  `- Device: ${device.name}, ${device.runtime.split(".").pop()} (${device.udid})`,
  `- When: ${new Date().toISOString()}`,
  ``,
  ...results.flatMap((r) => [
    `## ${r.ok ? "✅" : r.blocked ? "⚠️ blocked:" : "❌"} ${r.name}`,
    ...r.notes.map((n) => `- ${n}`),
    ...r.screenshots.map((s) => `- screenshot: ${s.replace(OUT + "/", "")}`),
    ``,
  ]),
].join("\n");
writeFileSync(join(OUT, "report.md"), report);
writeFileSync(
  join(OUT, "report.json"),
  JSON.stringify({ base, device, results }, null, 2),
);
log(`report: ${join(OUT, "report.md")}`);
process.exit(results.every((r) => r.ok) ? 0 : 1);
