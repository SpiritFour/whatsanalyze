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
    // Telegram has no "Can't find it" tips: they are about WhatsApp's export.
    await expect(help.getByText("Can't find the file?")).toHaveCount(0);
  });
});
