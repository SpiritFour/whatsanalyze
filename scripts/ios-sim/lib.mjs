/**
 * The iOS Simulator and its Safari, driven from Node with nothing but what
 * Xcode and macOS ship: `xcrun simctl` for the device, and `safaridriver`
 * (W3C WebDriver) for the page. See docs/ios-validation.md.
 */
import { execFile, execFileSync, spawn } from "node:child_process";
import { promisify } from "node:util";
import net from "node:net";
import { copyFileSync, mkdirSync } from "node:fs";
import { basename, join } from "node:path";

const run = promisify(execFile);

export const simctl = async (...args) =>
  (await run("xcrun", ["simctl", ...args], { maxBuffer: 64 << 20 })).stdout;

export const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const versionOf = (runtime) =>
  (runtime.match(/iOS[-.](\d+)[-.](\d+)/) || [0, 0, 0]).slice(1).map(Number);

/**
 * The simulator to use: `wanted` (a name or UDID) if given; else an iPhone
 * that is already booted; else the newest runtime's first iPhone.
 */
export async function pickDevice(wanted) {
  const { devices } = JSON.parse(
    await simctl("list", "devices", "available", "-j"),
  );
  const all = Object.entries(devices)
    .filter(([runtime]) => runtime.includes("iOS"))
    .flatMap(([runtime, list]) =>
      list.map((device) => ({
        ...device,
        runtime,
        version: versionOf(runtime),
      })),
    )
    // Plain iPhone runtimes first: a device-specific one (…-iPhone19-4) is
    // for that one model only.
    .sort(
      (a, b) =>
        b.version[0] - a.version[0] ||
        b.version[1] - a.version[1] ||
        a.runtime.length - b.runtime.length,
    );
  if (wanted) {
    const match = all.find(
      (d) => d.udid === wanted || d.name.toLowerCase() === wanted.toLowerCase(),
    );
    if (!match) throw new Error(`No available simulator called "${wanted}".`);
    return match;
  }
  const iphones = all.filter((d) => /^iPhone \d/.test(d.name));
  return iphones.find((d) => d.state === "Booted") || iphones[0];
}

/**
 * Runs `step`, and once more if it throws: the macOS runner's simulator and
 * safaridriver sometimes don't come up, and a second try does. Failing twice
 * is still the runner's fault, not the code's, and the error says so.
 */
export async function retryOnce(what, step, beforeRetry = () => {}) {
  try {
    return await step();
  } catch (error) {
    console.warn(`[ios-sim] ${what} failed, retrying once: ${error.message}`);
    await beforeRetry();
    await sleep(5000);
    try {
      return await step();
    } catch (again) {
      if (process.env.GITHUB_ACTIONS)
        console.log(
          `::error title=iOS runner infrastructure::${what} failed twice. Not the code: rerun the job.`,
        );
      again.message = `infrastructure: ${what} failed twice: ${again.message}`;
      throw again;
    }
  }
}

/** Boots the device unless it is up, and waits until it has finished. */
export async function boot(device) {
  if (device.state !== "Booted") {
    await simctl("boot", device.udid).catch((error) => {
      if (!/current state: Booted/.test(error.stderr)) throw error;
    });
  }
  await simctl("bootstatus", device.udid, "-b");
}

/**
 * Settings > Safari > Advanced > Remote Automation, without the tapping.
 * safaridriver can't attach to a Safari that hasn't got it, and Safari reads
 * it at launch, so Safari is restarted when it was off.
 */
export async function enableRemoteAutomation(udid) {
  const read = await simctl(
    "spawn",
    udid,
    "defaults",
    "read",
    "com.apple.WebInspector",
    "RemoteAutomationEnabled",
  ).catch(() => "0");
  if (read.trim() === "1") return;
  for (const key of ["RemoteAutomationEnabled", "RemoteInspectorEnabled"]) {
    await simctl(
      "spawn",
      udid,
      "defaults",
      "write",
      "com.apple.WebInspector",
      key,
      "-bool",
      "YES",
    );
  }
  await simctl("terminate", udid, "com.apple.mobilesafari").catch(() => {});
}

/**
 * Puts files in Files > On My iPhone, so the real file picker (Safari's
 * "Choose File", the app's importer) can pick them. Returns the folder.
 */
export async function stageFiles(udid, files) {
  const groups = await simctl(
    "get_app_container",
    udid,
    "com.apple.DocumentsApp",
    "groups",
  );
  const line = groups
    .split("\n")
    .find((l) => l.startsWith("group.com.apple.FileProvider.LocalStorage"));
  if (!line)
    throw new Error(
      "Files has no local storage on this simulator yet: open Files once.",
    );
  const folder = join(line.split("\t")[1].trim(), "File Provider Storage");
  mkdirSync(folder, { recursive: true });
  for (const file of files) copyFileSync(file, join(folder, basename(file)));
  return folder;
}

/** The whole screen, native sheets included (WebDriver sees only the page). */
export const screenshot = (udid, file) =>
  simctl("io", udid, "screenshot", "--type=png", file);

/**
 * Memory of the device's web content processes, in MB: the largest one (the
 * tab) and all of them together. Simulator processes are ordinary Mac
 * processes, children of the device's launchd_sim. This is resident memory
 * on the Mac, not iOS's jetsam footprint, so treat the budget as a guide.
 */
export function webContentMemory(udid) {
  const rows = execFileSync("ps", ["-axo", "pid=,ppid=,rss=,command="], {
    encoding: "utf8",
    maxBuffer: 16 << 20,
  })
    .split("\n")
    .map((line) => line.trim().match(/^(\d+)\s+(\d+)\s+(\d+)\s+(.*)$/))
    .filter(Boolean)
    .map(([, pid, ppid, rss, command]) => ({ pid, ppid, rss: +rss, command }));
  const launchd = rows.find(
    (row) => /launchd_sim/.test(row.command) && row.command.includes(udid),
  );
  if (!launchd) return { maxMb: 0, totalMb: 0 };
  const web = rows.filter(
    (row) => row.ppid === launchd.pid && /WebKit\.WebContent/.test(row.command),
  );
  const mb = (kb) => Math.round(kb / 1024);
  return {
    maxMb: mb(Math.max(0, ...web.map((row) => row.rss))),
    totalMb: mb(web.reduce((sum, row) => sum + row.rss, 0)),
  };
}

export const portInUse = (port) =>
  new Promise((resolve) => {
    const socket = net.connect({ port, host: "127.0.0.1" });
    socket.once("connect", () => (socket.destroy(), resolve(true)));
    socket.once("error", () => resolve(false));
  });

/** Waits for `url` to answer; throws after `timeoutMs`. */
export async function waitForHttp(url, timeoutMs = 60_000) {
  const until = Date.now() + timeoutMs;
  while (Date.now() < until) {
    try {
      const response = await fetch(url);
      if (response.ok) return;
    } catch {
      // not listening yet
    }
    await sleep(500);
  }
  throw new Error(`${url} did not answer within ${timeoutMs / 1000}s`);
}

/**
 * A safaridriver on a free port; `stop()` ends it. Its first start on a fresh
 * machine (a CI runner) can take a while, so it gets a minute, and what it
 * printed goes into the error when it doesn't come up.
 */
export async function startSafaridriver(port = 4450, timeoutMs = 60_000) {
  while (await portInUse(port)) port++;
  // --diagnose writes WebDriver logs to ~/Library/Logs/com.apple.WebDriver.
  const child = spawn("safaridriver", ["-p", String(port), "--diagnose"], {
    stdio: ["ignore", "pipe", "pipe"],
  });
  let output = "";
  let exited = null;
  child.stdout.on("data", (d) => (output += d));
  child.stderr.on("data", (d) => (output += d));
  child.on("exit", (code, signal) => (exited = signal || `code ${code}`));
  child.on("error", (err) => (exited = err.message));
  // Depending on the macOS version it listens on IPv4 or only on IPv6.
  const bases = [`http://127.0.0.1:${port}`, `http://[::1]:${port}`];
  const until = Date.now() + timeoutMs;
  while (Date.now() < until && exited === null) {
    for (const base of bases) {
      try {
        await fetch(`${base}/status`);
        return { base, stop: () => child.kill() };
      } catch {
        // not up on this address (yet)
      }
    }
    await sleep(250);
  }
  child.kill();
  throw new Error(
    `safaridriver did not start${exited ? ` (exited: ${exited})` : ` within ${timeoutMs / 1000}s`}` +
      (output.trim() ? `:\n${output.trim()}` : ""),
  );
}

/** A WebDriver session in the simulator's Safari, with the calls we use. */
export async function openSafari(driverBase, udid) {
  const call = async (method, path, body) => {
    const response = await fetch(`${driverBase}${path}`, {
      method,
      headers: { "content-type": "application/json" },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
    const json = await response.json().catch(() => ({}));
    if (!response.ok) {
      const error = new Error(
        `WebDriver ${method} ${path}: ${json.value?.error} ${json.value?.message}`,
      );
      error.webdriver = json.value?.error;
      throw error;
    }
    return json.value;
  };

  // A cold simulator takes a minute or two to hand Safari over.
  let created;
  for (let attempt = 1; ; attempt++) {
    try {
      created = await call("POST", "/session", {
        capabilities: {
          alwaysMatch: {
            browserName: "Safari",
            platformName: "iOS",
            "safari:useSimulator": true,
            "safari:deviceUDID": udid,
          },
        },
      });
      break;
    } catch (error) {
      if (attempt >= 3) {
        error.message +=
          "\nSafari in this simulator doesn't accept WebDriver. iOS 27" +
          " simulators have no Remote Automation switch; pass --device with" +
          " an iOS 26 simulator (docs/ios-validation.md).";
        throw error;
      }
      await simctl("terminate", udid, "com.apple.mobilesafari").catch(() => {});
      await sleep(2000);
    }
  }
  const s = `/session/${created.sessionId}`;
  const element = (using, value) =>
    call("POST", `${s}/element`, { using, value }).then(
      (v) => Object.values(v)[0],
    );

  return {
    sessionPath: s,
    capabilities: created.capabilities,
    go: (url) => call("POST", `${s}/url`, { url }),
    url: () => call("GET", `${s}/url`),
    run: (script, ...args) =>
      call("POST", `${s}/execute/sync`, { script, args }),
    /** `script` ends by calling its last argument with the result. */
    runAsync: (script, ...args) =>
      call("POST", `${s}/execute/async`, { script, args }),
    handles: () => call("GET", `${s}/window/handles`),
    switchTo: (handle) => call("POST", `${s}/window`, { handle }),
    css: (selector) => element("css selector", selector),
    xpath: (path) => element("xpath", path),
    /** A real tap as far as the page is concerned: it counts as a gesture. */
    click: (id) => call("POST", `${s}/element/${id}/click`, {}),
    timeouts: (ms) => call("POST", `${s}/timeouts`, { script: ms }),
    close: () => call("DELETE", s).catch(() => {}),
  };
}
