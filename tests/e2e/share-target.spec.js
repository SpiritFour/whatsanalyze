/**
 * A chat shared into the installed app from Android's share sheet (WhatsApp:
 * Export chat -> WhatsAnalyze). Android posts the files as the manifest's
 * share_target says; the service worker answers with a redirect and hands the
 * files to the page (static/custom-sw.js, utils/shareTarget.js).
 *
 * The share sheet itself can't run here: these tests post the same form the
 * way Chrome does, through the real worker of the built site.
 */
const fs = require("fs");
const {
  EXAMPLE_CHAT,
  expect,
  gaEvents,
  test,
  zipExport,
} = require("./fixtures");

test.use({ serviceWorkers: "allow" });

// The installed app's page has no #results wrapper, unlike the home page
// fixtures.expectAnalysis is written for.
const expectAnalysis = (page) =>
  expect(
    page.getByRole("heading", { name: "Chat Timeline", exact: true }),
  ).toBeVisible();

const waitForWorker = (page) =>
  page.waitForFunction(
    () => navigator.serviceWorker.controller !== null,
    null,
    {
      timeout: 30_000,
    },
  );

/**
 * Post files to the share target from the open page, as Android does: a
 * multipart POST navigation with the files under the manifest's "file".
 */
const shareFiles = (page, files) =>
  page.evaluate(
    (files) => {
      const form = document.createElement("form");
      form.method = "POST";
      form.enctype = "multipart/form-data";
      form.action = "/pwa-results/?share-target=1";
      const input = document.createElement("input");
      input.type = "file";
      input.name = "file";
      input.multiple = true;
      const transfer = new DataTransfer();
      for (const { name, type, bytes } of files) {
        transfer.items.add(new File([new Uint8Array(bytes)], name, { type }));
      }
      input.files = transfer.files;
      const title = document.createElement("input");
      title.name = "name";
      title.value = "WhatsApp Chat with Jane Doe";
      form.append(input, title);
      document.body.append(form);
      form.submit();
    },
    files.map(({ name, type, buffer }) => ({
      name,
      type,
      bytes: Array.from(buffer),
    })),
  );

const chatTxt = () => ({
  name: "WhatsApp Chat with Jane Doe.txt",
  type: "text/plain",
  buffer: fs.readFileSync(EXAMPLE_CHAT),
});

test.describe("sharing a chat into the installed app", () => {
  test("opens the analysis of a shared export, without picking it again", async ({
    page,
  }) => {
    await page.goto("/");
    await waitForWorker(page);

    await shareFiles(page, [chatTxt()]);
    await page.waitForURL(/\/pwa-results\//);
    await expectAnalysis(page);
    // A reload must not ask the worker again for files it handed over.
    await expect(page).not.toHaveURL(/receiving-file-share/);

    const events = await gaEvents(page);
    expect(events.map(({ name }) => name)).toContain("file_parsed_success");
  });

  test("opens a shared ZIP export", async ({ page }) => {
    await page.goto("/pwa-results/");
    await waitForWorker(page);

    const zip = await zipExport("android");
    await shareFiles(page, [
      { name: zip.name, type: zip.mimeType, buffer: zip.buffer },
    ]);
    await expectAnalysis(page);
  });

  test("opens a chat shared with its media, its file without the .txt", async ({
    page,
  }) => {
    await page.goto("/pwa-results/");
    await waitForWorker(page);

    // "Export chat" with media shares loose files; Android may drop the
    // chat file's ending and type.
    await shareFiles(page, [
      { ...chatTxt(), name: "WhatsApp Chat with Jane Doe", type: "" },
      {
        name: "IMG-20210101-WA0001.jpg",
        type: "image/jpeg",
        buffer: Buffer.from([0xff, 0xd8, 0xff, 0xe0, 0x00, 0x10, 0x4a, 0x46]),
      },
    ]);
    await expectAnalysis(page);
  });

  test("offers the picker when the shared chat never arrives", async ({
    page,
  }) => {
    await page.goto("/");
    await waitForWorker(page);

    // The worker's redirect target, with nothing shared (a stopped worker).
    await page.goto("/pwa-results/?receiving-file-share=1");
    await expect(
      page.getByText("The shared chat didn't arrive."),
    ).toBeVisible();
    // The picker is still there to open the export by hand.
    await page.locator("#uploadmytextfile").setInputFiles(EXAMPLE_CHAT);
    await expectAnalysis(page);
  });
});

test("links the manifest that makes the app installable", async ({
  page,
  request,
}) => {
  await page.goto("/");
  const href = await page.locator('link[rel="manifest"]').getAttribute("href");
  expect(href).toBe("/manifest.webmanifest");

  const manifest = await (await request.get(href)).json();
  expect(manifest).toMatchObject({
    id: "/",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#f5f5f7",
  });
  expect(manifest.share_target).toMatchObject({
    action: "/pwa-results/?share-target=1",
    method: "POST",
    enctype: "multipart/form-data",
  });
  expect(manifest.share_target.params.files[0].name).toBe("file");
  // Check what the server actually returns, not just the declared sizes.
  const checkPng = async (src, size) => {
    const response = await request.get(src);
    expect(response.ok()).toBe(true);
    expect(response.headers()["content-type"]).toContain("image/png");
    const dimensions = await page.evaluate(async (src) => {
      const image = new Image();
      image.src = src;
      await image.decode();
      return [image.naturalWidth, image.naturalHeight];
    }, src);
    expect(dimensions, src).toEqual([size, size]);
  };

  const apple = page.locator('link[rel="apple-touch-icon"]');
  await expect(apple).toHaveAttribute("sizes", "180x180");
  await checkPng(await apple.getAttribute("href"), 180);
  for (const size of [192, 512]) {
    const icons = manifest.icons.filter(
      (icon) => icon.sizes === `${size}x${size}` && icon.type === "image/png",
    );
    const regular = icons.find((icon) => icon.purpose === "any");
    const maskable = icons.find((icon) => icon.purpose === "maskable");
    expect(regular).toBeDefined();
    expect(maskable).toBeDefined();
    expect(maskable.src).not.toBe(regular.src);
    await checkPng(regular.src, size);
    await checkPng(maskable.src, size);
  }
});
