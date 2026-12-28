/**
 * The upload flow behind "Analyze your chat now" in the upload box: which app, how to
 * export from it, then the upload with the sample. Also the box's direct
 * file link, "Skip to upload", and the export help after a wrong file.
 */
const JSZip = require("jszip");
const { expect, gaEvents, test } = require("./fixtures");

const CHAT =
  "[1/2/21, 09:00:00] Riley: Found the file.\n[1/2/21, 09:01:00] Morgan: Great.";

const box = (page) => page.locator("#dropzone-slot .chat-upload");
const flow = (page) => page.getByTestId("upload-flow");

/** Opens the flow from the page's upload box and picks an app. */
const openSteps = async (page, app) => {
  await box(page).getByTestId("upload-try-now").click();
  await flow(page)
    .locator(`.upload-flow__app[data-messenger="${app}"]`)
    .click();
};

test.describe("the upload flow", () => {
  test("says so when the file is no chat export", async ({ page }) => {
    await page.goto("/");
    await page.locator("#uploadmytextfile").setInputFiles({
      name: "expected.json",
      mimeType: "application/json",
      buffer: Buffer.from('{"notes": ["Buy milk"]}'),
    });
    await expect(box(page)).toContainText("Wrong file format!");
    await expect(page.locator("#chat")).toHaveCount(0);
    expect(
      (await gaEvents(page)).find((e) => e.name === "file_parsed_error").params,
    ).toMatchObject({ error_code: "no_messages" });
  });

  test("opens a zip that Android hands over without its name's ending @mobile", async ({
    page,
  }) => {
    // Picked from Drive or Files, Android often drops ".zip" and the type.
    const zip = new JSZip();
    zip.file("WhatsApp Chat with Morgan.txt", CHAT);
    await page.goto("/");
    await page.locator("#uploadmytextfile").setInputFiles({
      name: "WhatsApp Chat with Morgan",
      mimeType: "application/octet-stream",
      buffer: await zip.generateAsync({ type: "nodebuffer" }),
    });
    await expect(page.locator("#chat")).toContainText("Found the file.");
    const names = (await gaEvents(page)).map((e) => e.name);
    expect(names).toContain("file_parsed_success");
    expect(names).not.toContain("file_parsed_error");
  });

  test("opens a zip saved under the chat file's .txt name @mobile", async ({
    page,
  }) => {
    // Some Android apps keep the chat file's name for the export they save.
    const zip = new JSZip();
    zip.file("WhatsApp Chat with Morgan.txt", CHAT);
    await page.goto("/");
    await page.locator("#uploadmytextfile").setInputFiles({
      name: "WhatsApp Chat with Morgan.txt",
      mimeType: "text/plain",
      buffer: await zip.generateAsync({ type: "nodebuffer" }),
    });
    await expect(page.locator("#chat")).toContainText("Found the file.");
    const names = (await gaEvents(page)).map((e) => e.name);
    expect(names).toContain("file_parsed_success");
    expect(names).not.toContain("file_parsed_error");
  });

  test("tells analytics a text file's first line's shape, not its words", async ({
    page,
  }) => {
    await page.goto("/");
    await page.locator("#uploadmytextfile").setInputFiles({
      name: "notes.txt",
      mimeType: "text/plain",
      buffer: Buffer.from("Shopping 24.12.: Milk, 2 eggs\nBread"),
    });
    await expect(box(page)).toContainText("Wrong file format!");
    const events = await gaEvents(page);
    const params = events.find((e) => e.name === "file_parsed_error").params;
    expect(params).toMatchObject({
      error_code: "no_messages",
      file_type: "txt|text/plain|text",
      from: "picker",
      reason: "a 99.99.: a, 9 a",
    });
    // Which release sent it, to tell an old open tab from the current code.
    expect(params.build).toBeTruthy();
    expect(JSON.stringify(events)).not.toMatch(/Milk|Shopping|eggs/);
  });

  test("says which kind of file failed, without its name", async ({ page }) => {
    await page.goto("/");
    await page.locator("#uploadmytextfile").setInputFiles({
      name: "IMG-20261224-WA0001",
      mimeType: "application/octet-stream",
      buffer: Buffer.from([0xff, 0xd8, 0xff, 0xe0, 0x00, 0x10, 0x4a, 0x46]),
    });
    await expect(box(page)).toContainText("That's a photo or screenshot");
    const events = await gaEvents(page);
    expect(
      events.find((e) => e.name === "file_parsed_error").params,
    ).toMatchObject({
      error_code: "unsupported_file_type",
      file_type: "none|octet-stream|binary",
      reason: "photo",
    });
    expect(JSON.stringify(events)).not.toContain("IMG-2026");
  });

  test("goes app → steps → upload and reads the picked file @mobile @ios", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(box(page)).toContainText("See your WhatsApp chat stats");
    await box(page).getByTestId("upload-try-now").click();

    // Step 1: always shown, every app.
    await expect(
      flow(page).getByRole("heading", { name: "Where is your chat from?" }),
    ).toBeVisible();
    await expect(flow(page).locator(".upload-flow__app")).toHaveCount(7);

    await flow(page)
      .locator('.upload-flow__app[data-messenger="whatsapp"]')
      .click();

    // Step 2: the WhatsApp guide.
    await expect(
      flow(page).getByRole("heading", { name: "Get your WhatsApp chat file" }),
    ).toBeVisible();
    await expect(flow(page).getByText(/note the folder/)).toBeVisible();
    await flow(page).getByText("Can't find the file?").click();
    await expect(
      flow(page).getByText(/pick the \.txt file inside/),
    ).toBeVisible();
    await flow(page).getByTestId("upload-flow-have-file").click();

    // Step 3: the upload.
    await expect(
      flow(page).getByRole("heading", { name: "Pick your chat file" }),
    ).toBeVisible();
    await expect(flow(page).getByTestId("upload-sample")).toBeVisible();
    const [chooser] = await Promise.all([
      page.waitForEvent("filechooser"),
      flow(page).getByTestId("upload-flow-select").click(),
    ]);
    await chooser.setFiles({
      name: "chat.txt",
      mimeType: "text/plain",
      buffer: Buffer.from(CHAT),
    });
    await expect(flow(page)).toBeHidden();
    await expect(page.locator("#chat")).toContainText("Found the file.");
  });

  test("lists the apps in the same order on a messenger page", async ({
    page,
  }) => {
    await page.goto("/");
    await box(page).getByTestId("upload-try-now").click();
    const home = await flow(page)
      .locator(".upload-flow__app")
      .evaluateAll((apps) => apps.map((a) => a.dataset.messenger));

    await page.goto("/signal-chat-analyzer");
    await box(page).getByTestId("upload-try-now").click();
    const signal = await flow(page)
      .locator(".upload-flow__app")
      .evaluateAll((apps) => apps.map((a) => a.dataset.messenger));
    expect(signal).toEqual(home);
  });

  test("skips to the upload, and the box opens the picker directly", async ({
    page,
  }) => {
    await page.goto("/");
    await box(page).getByTestId("upload-try-now").click();
    await flow(page).getByTestId("upload-flow-skip").click();
    await expect(flow(page).getByTestId("upload-flow-select")).toBeVisible();
    await flow(page).getByTestId("upload-flow-close").click();
    await expect(flow(page)).toBeHidden();

    const [chooser] = await Promise.all([
      page.waitForEvent("filechooser"),
      box(page).getByTestId("upload-direct").click(),
    ]);
    expect(chooser).toBeTruthy();
    await expect(box(page).getByTestId("upload-direct")).toHaveText(
      "Click to upload directly",
    );
  });

  test("the box's icon, title and empty space open the file picker too", async ({
    page,
  }) => {
    await page.goto("/");
    for (const click of [
      () => box(page).locator(".chat-upload__bubble").click(),
      () => box(page).locator(".chat-upload__title").click(),
      () => box(page).click({ position: { x: 12, y: 12 } }),
    ]) {
      const [chooser] = await Promise.all([
        page.waitForEvent("filechooser"),
        click(),
      ]);
      expect(chooser).toBeTruthy();
    }
    await expect(flow(page)).toBeHidden();
  });

  test("offers the sample on the export steps", async ({ page }) => {
    await page.goto("/");
    await openSteps(page, "whatsapp");
    await flow(page).getByTestId("upload-flow-steps-sample").click();
    await expect(flow(page)).toBeHidden();
    await expect(
      page.locator("#results").getByText("Sample chat analysis"),
    ).toBeVisible();
  });

  test("opens the export steps after a file that isn't a chat", async ({
    page,
  }) => {
    await page.goto("/");
    await box(page)
      .locator("input[type=file]")
      .setInputFiles({
        // A broken .zip: what a half-downloaded export from a cloud drive is.
        name: "WhatsApp Chat.zip",
        mimeType: "application/zip",
        buffer: Buffer.from("PK\u0003\u0004 not really a zip"),
      });
    await expect(box(page)).toContainText("This ZIP file can't be opened.");
    await box(page)
      .getByRole("button", { name: /See how to export it/ })
      .click();
    await expect(
      flow(page).getByRole("heading", { name: "Get your WhatsApp chat file" }),
    ).toBeVisible();
  });

  test("shows Telegram's steps, with a link to Telegram Desktop", async ({
    page,
  }) => {
    await page.goto("/");
    await openSteps(page, "telegram");
    await expect(
      flow(page).getByRole("heading", { name: "Get your Telegram chat file" }),
    ).toBeVisible();
    // Telegram exports on a computer only, so there is one list, no tabs.
    await expect(
      flow(page).getByText("On a computer", { exact: true }),
    ).toBeVisible();
    await expect(flow(page).getByRole("tab")).toHaveCount(0);
    const steps = flow(page).getByTestId("export-help-steps").locator("li");
    await expect(steps).toHaveCount(5);
    await expect(steps.nth(1)).toHaveText(
      "Open the chat and choose ⋮ → Export chat history.",
    );
    const link = steps
      .nth(0)
      .getByRole("link", { name: "desktop.telegram.org" });
    await expect(link).toHaveAttribute("href", "https://desktop.telegram.org");
    await expect(link).toHaveAttribute("target", "_blank");
    // The "Can't find it" tips are about WhatsApp's export.
    await expect(flow(page).getByText("Can't find the file?")).toHaveCount(0);
  });

  test("links Instagram's and Messenger's Accounts Center", async ({
    page,
  }) => {
    await page.goto("/");
    await openSteps(page, "instagram");
    await expect(
      flow(page).getByRole("link", { name: "accountscenter.instagram.com" }),
    ).toHaveAttribute("target", "_blank");
    await flow(page).getByRole("button", { name: "Back" }).click();
    await flow(page)
      .locator('.upload-flow__app[data-messenger="facebook-messenger"]')
      .click();
    await expect(
      flow(page).getByRole("link", { name: "accountscenter.facebook.com" }),
    ).toHaveAttribute("href", "https://accountscenter.facebook.com");
  });

  test("shows Signal's steps for iPhone and Android", async ({ page }) => {
    await page.goto("/signal-chat-analyzer");
    await openSteps(page, "signal");
    const steps = flow(page).getByTestId("export-help-steps");
    await flow(page).getByRole("tab", { name: "iPhone" }).click();
    await expect(steps).toContainText("Export Chats");
    await flow(page).getByRole("tab", { name: "Android" }).click();
    await expect(steps).toContainText("Export chat history");
    await expect(steps.locator("li")).toHaveCount(6);
  });

  for (const path of [
    "/how-to-export-your-signal-chat/",
    "/tools/message-counter/",
    "/wrapped",
  ]) {
    test(`is behind "Analyze your chat now" on ${path}`, async ({ page }) => {
      await page.goto(path);
      await page.getByTestId("upload-try-now").first().click();
      await expect(
        flow(page).getByRole("heading", { name: "Where is your chat from?" }),
      ).toBeVisible();
    });
  }

  test("shows the steps in the page's language", async ({ page }) => {
    await page.goto("/de/line-chat-analyzer");
    await openSteps(page, "line");
    await expect(flow(page).getByTestId("export-help-steps")).toContainText(
      "Chatverlauf exportieren",
    );
  });

  test("tells GA4 which way into the box led to the file", async ({ page }) => {
    const file = {
      name: "chat.txt",
      mimeType: "text/plain",
      buffer: Buffer.from(CHAT),
    };
    const flowEvents = async () =>
      (await gaEvents(page))
        .filter((event) => event.name === "upload_flow")
        .map(({ params }) => [
          params.action,
          params.entry ?? "",
          params.method ?? "",
        ]);

    await page.goto("/");
    await page.waitForLoadState("networkidle");
    // The direct button.
    let [chooser] = await Promise.all([
      page.waitForEvent("filechooser"),
      box(page).getByTestId("upload-direct").click(),
    ]);
    await chooser.setFiles(file);
    await expect.poll(flowEvents).toEqual([
      ["picker", "direct", ""],
      ["chosen", "direct", "picker"],
    ]);

    // Through the flow.
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    await box(page).getByTestId("upload-try-now").click();
    await flow(page).getByTestId("upload-flow-skip").click();
    [chooser] = await Promise.all([
      page.waitForEvent("filechooser"),
      flow(page).getByTestId("upload-flow-select").click(),
    ]);
    await chooser.setFiles(file);
    await expect
      .poll(async () => (await flowEvents()).at(-1))
      .toEqual(["chosen", "flow", "picker"]);
    expect((await flowEvents()).map(([action]) => action)).toEqual([
      "open",
      "skip",
      "file",
      "chosen",
    ]);
  });
});
