/**
 * The export help in the upload box: for the visitor who doesn't have the
 * chat file yet, the steps open right there, and "Select Chat File" in them
 * goes straight to the file picker.
 */
const { expect, test } = require("./fixtures");

const CHAT =
  "[1/2/21, 09:00:00] Riley: Found the file.\n[1/2/21, 09:01:00] Morgan: Great.";

test.describe("the export help in the upload box", () => {
  test("shows the steps and opens the file picker from them @mobile @ios", async ({
    page,
  }) => {
    await page.goto("/");
    const box = page.locator("#dropzone-slot .file-handler");
    await box
      .getByRole("button", { name: "How do I get my chat file?" })
      .click();

    const help = page.getByTestId("export-help");
    await expect(
      help.getByRole("heading", { name: "Get your WhatsApp chat file" }),
    ).toBeVisible();
    await expect(help.getByText("Export Chat").first()).toBeAttached();
    await expect(help.getByText(/note the folder/)).toBeVisible();

    await help.getByText("Can't find the file?").click();
    await expect(help.getByText(/pick the \.txt file inside/)).toBeVisible();

    const [chooser] = await Promise.all([
      page.waitForEvent("filechooser"),
      help.getByRole("button", { name: "Select Chat File" }).click(),
    ]);
    await expect(help).toBeHidden();
    await chooser.setFiles({
      name: "chat.txt",
      mimeType: "text/plain",
      buffer: Buffer.from(CHAT),
    });
    await expect(page.locator("#chat")).toContainText("Found the file.");
  });

  test("closes without picking a file", async ({ page }) => {
    await page.goto("/");
    await page
      .locator("#dropzone-slot")
      .getByRole("button", { name: "How do I get my chat file?" })
      .click();
    const help = page.getByTestId("export-help");
    await expect(help).toBeVisible();
    await help.getByRole("button", { name: "Close" }).click();
    await expect(help).toBeHidden();
  });

  test("is offered again after a file that isn't a chat", async ({ page }) => {
    await page.goto("/");
    const box = page.locator("#dropzone-slot .file-handler");
    await box.locator("#uploadmytextfile").setInputFiles({
      // A broken .zip: what a half-downloaded export from a cloud drive is.
      name: "WhatsApp Chat.zip",
      mimeType: "application/zip",
      buffer: Buffer.from("PK\u0003\u0004 not really a zip"),
    });
    await expect(box).toContainText("Wrong file format!");
    await box.getByRole("button", { name: /See how to export it/ }).click();
    await expect(
      page
        .getByTestId("export-help")
        .getByRole("heading", { name: "Get your WhatsApp chat file" }),
    ).toBeVisible();
  });

  test("shows the picked messenger's steps", async ({ page }) => {
    await page.goto("/telegram-chat-analyzer");
    await page
      .locator("#dropzone-slot")
      .getByRole("button", { name: "How do I get my chat file?" })
      .click();
    const help = page.getByTestId("export-help");
    await expect(
      help.getByRole("heading", { name: "Get your Telegram chat file" }),
    ).toBeVisible();
    // Telegram exports on a computer only, so there is one list, no tabs.
    await expect(
      help.getByText("On a computer", { exact: true }),
    ).toBeVisible();
    await expect(help.getByRole("tab")).toHaveCount(0);
    const steps = help.getByTestId("export-help-steps").locator("li");
    await expect(steps).toHaveCount(5);
    await expect(steps.nth(1)).toHaveText(
      "Open the chat and choose ⋮ → Export chat history.",
    );
    // The "Can't find it" tips are about WhatsApp's export.
    await expect(help.getByText("Can't find the file?")).toHaveCount(0);
  });

  test("shows Signal's steps for iPhone and Android on the Signal page", async ({
    page,
  }) => {
    await page.goto("/signal-chat-analyzer");
    await page
      .getByRole("button", { name: "How do I get my chat file?" })
      .first()
      .click();
    const help = page.getByTestId("export-help");
    await expect(
      help.getByRole("heading", { name: "Get your Signal chat file" }),
    ).toBeVisible();
    const steps = help.getByTestId("export-help-steps");
    await help.getByRole("tab", { name: "iPhone" }).click();
    await expect(steps).toContainText("Export Chats");
    await help.getByRole("tab", { name: "Android" }).click();
    await expect(steps).toContainText("Export chat history");
    await expect(steps.locator("li")).toHaveCount(6);

    // Select Chat File in the help opens this box's file picker.
    const [chooser] = await Promise.all([
      page.waitForEvent("filechooser"),
      help.getByRole("button", { name: "Select Chat File" }).click(),
    ]);
    expect(chooser).toBeTruthy();
    await expect(help).toBeHidden();
  });

  for (const [path, messenger] of [
    ["/how-to-export-your-signal-chat/", "Signal"],
    ["/how-to-export-your-instagram-chat/", "Instagram"],
    ["/tools/ai-chat-analyzer/?messenger=telegram", "Telegram"],
  ]) {
    test(`keeps the ${messenger} context for export help on ${path}`, async ({
      page,
    }) => {
      await page.goto(path);
      await page
        .locator("#dropzone-slot")
        .getByRole("button", { name: "How do I get my chat file?" })
        .click();
      await expect(
        page
          .getByTestId("export-help")
          .getByRole("heading", { name: `Get your ${messenger} chat file` }),
      ).toBeVisible();
    });
  }

  test("is in the upload box of the tool pages too", async ({ page }) => {
    await page.goto("/tools/message-counter/");
    await page
      .getByRole("button", { name: "How do I get my chat file?" })
      .first()
      .click();
    await expect(
      page
        .getByTestId("export-help")
        .getByRole("heading", { name: "Get your WhatsApp chat file" }),
    ).toBeVisible();
  });

  test("shows the steps in the page's language", async ({ page }) => {
    await page.goto("/de/line-chat-analyzer");
    await page
      .locator("#dropzone-slot")
      .getByRole("button", { name: "Wie bekomme ich meine Chat-Datei?" })
      .click();
    await expect(page.getByTestId("export-help-steps")).toContainText(
      "Chatverlauf exportieren",
    );
  });
});
