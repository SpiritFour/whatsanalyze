/**
 * What the tools write back to the hub (pages/chats.vue): a PDF and an
 * answer from a question tool, made of a saved chat, are listed under
 * "Everything so far" with their day and open the tool on that chat again.
 */
const { EXAMPLE_CHAT, expect, stubCallable, test } = require("./fixtures");

const upload = (page) => page.locator("#dropzone-slot input[type=file]");
const everything = (page) => page.getByTestId("hub-everything");

test("a PDF preview and a question tool's answer are in the hub and open again", async ({
  page,
}) => {
  await page.goto("/tools/whatsapp-to-pdf/");
  await upload(page).setInputFiles(EXAMPLE_CHAT);
  const download = page.waitForEvent("download");
  await page.locator("[data-pdf-sample]").click();
  expect((await download).suggestedFilename()).toMatch(/\.pdf$/i);

  // The chat is still open in this tab: the question tool answers on arrival.
  await page.goto("/tools/always-texting-first/");
  await expect(page.locator("#texting-first-results")).toBeVisible();

  // Through the header, as a visitor would: a reload could cut off the write.
  await page.getByTestId("header-your-chats").click();
  await page.waitForURL((url) => url.pathname.includes("/chats"));
  const card = page.getByTestId("hub-chat-card");
  await expect(card).toHaveCount(1);
  await expect(card).toContainText("1 PDF");
  await card.click();

  const pdf = everything(page).locator("[data-kind=pdf]");
  await expect(pdf).toHaveCount(1);
  await expect(pdf).toContainText("Free preview");
  await expect(
    everything(page).locator("[data-kind=texting-first]"),
  ).toContainText("Always texting first?");
  // Each with the day it was made: today, like the upload.
  await expect(everything(page)).not.toContainText("No date kept");

  // The PDF tool again, on this chat, with nothing uploaded.
  await pdf.click();
  await page.waitForURL((url) => url.pathname.includes("/whatsapp-to-pdf"));
  await expect(page.locator("[data-pdf-sample]")).toBeVisible();

  // Made again, it is still one line.
  const again = page.waitForEvent("download");
  await page.locator("[data-pdf-sample]").click();
  await again;
  await page.goBack();
  await expect(everything(page).locator("[data-kind=pdf]")).toHaveCount(1);
});

test("reply help from the whole chat is in the hub, without what it said", async ({
  page,
}) => {
  const calls = await stubCallable(page, "coachChatAi", {
    reply: "Sure, Saturday works!\nWhy: they asked about the weekend.",
    cited: [],
    remaining: 2,
    limit: 3,
    free: true,
  });
  await page.keepWhoAreYou();
  await page.goto("/tools/what-to-reply/");
  await page.getByTestId("reply-mode-chat").click();
  await page.locator("input.hidden-file-input").setInputFiles(EXAMPLE_CHAT);
  await page.getByTestId("who-are-you-skip").click();
  const coach = page.locator("#paste-reply .coach");
  await coach.getByTestId("coach-send").click();
  await expect(coach.locator(".reply-answer__text")).toHaveText(
    "Sure, Saturday works!",
  );

  await page.getByTestId("header-your-chats").click();
  await page.getByTestId("hub-chat-card").click();
  const reply = everything(page).locator("[data-kind=reply]");
  await expect(reply).toContainText("What should I reply?");
  await expect(everything(page)).not.toContainText("Saturday works");

  // Back on the page's whole-chat side, on this chat; nothing is asked again.
  await reply.click();
  await page.waitForURL((url) => url.pathname.includes("/what-to-reply"));
  await expect(page.getByTestId("reply-mode-chat")).toHaveAttribute(
    "aria-selected",
    "true",
  );
  await expect(page.locator("#paste-reply .coach")).toBeVisible();
  expect(calls.length).toBe(1);
});
