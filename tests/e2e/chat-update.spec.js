/**
 * A newer export of a saved chat (docs/saved-chats.md, "Updating a saved
 * chat"): the visitor is asked, the new messages are added to the saved chat,
 * and what was kept with it stays, citations included. The chats are made
 * up: the example chat, and its first part as the older export.
 */
const fs = require("fs");
const {
  EXAMPLE_CHAT,
  analyzeChat,
  expect,
  gaEvents,
  passCoachGate,
  stubCallable,
  test,
} = require("./fixtures");

const LINES = fs.readFileSync(EXAMPLE_CHAT, "utf8").split("\n");
const OLDER_LINES = 300;
const exportFile = (lines) => ({
  name: "WhatsApp Chat with John Doe.txt",
  mimeType: "text/plain",
  buffer: Buffer.from(lines.join("\n")),
});
/** The chat as it was exported first, and again later with more messages. */
const OLDER = exportFile(LINES.slice(0, OLDER_LINES));
const NEWER = exportFile(LINES);
/** As WhatsApp caps a long chat: the newer export without its oldest part. */
const NEWER_CUT = exportFile(LINES.slice(120));

/** Everything saved on this device: the chats, and what is kept with them. */
const saved = (page) =>
  page.evaluate(
    () =>
      new Promise((resolve) => {
        const open = indexedDB.open("whatsanalyze_library");
        open.onsuccess = () => {
          const tx = open.result.transaction(["chats", "artifacts"]);
          const chats = tx.objectStore("chats").getAll();
          const artifacts = tx.objectStore("artifacts").getAll();
          tx.oncomplete = () => {
            open.result.close();
            resolve({
              chats: chats.result.map((chat) => ({
                id: chat.id,
                messages: chat.counts.messages,
                sources: chat.sources.length,
                me: chat.me,
              })),
              artifacts: artifacts.result.map((a) => `${a.chatId} ${a.kind}`),
            });
          };
        };
      }),
  );

const dialog = (page) => page.getByTestId("chat-update");
const status = (page) => page.locator(".library-status");

const PREVIEW = {
  insights: {
    answer: "",
    summary: "Two friends planning trips.",
    vibe: "Travel buddies",
    people: [{ name: "Person A", role: "Planner", style: "Long messages" }],
    dynamics: [{ title: "Quick replies", description: "In detail" }],
    topics: [{ title: "Weekend plans", description: "In detail" }],
    highlights: ["The lost passport"],
  },
  locked: { people: 1, dynamics: 2, topics: 3, highlights: 2 },
};

/** The message the coach's chat view is opened at. */
const focusedMessage = (page) =>
  page
    .locator(".coach__chat .chat-preview")
    .evaluate(
      (host) =>
        host.shadowRoot.querySelector(".cv-msg.cv-focus")?.textContent ?? "",
    );

test("a newer export updates the saved chat, and an earlier citation still opens its message", async ({
  page,
}) => {
  const readings = await stubCallable(page, "analyzeChatAi", PREVIEW);
  await page.goto("/tools/ai-chat-analyzer/");
  const upload = page.locator("input.hidden-file-input");
  await upload.setInputFiles(OLDER);
  await page.getByRole("button", { name: "Get my free AI preview" }).click();
  const coach = page.locator("#ai-report .coach");
  await expect(coach).toBeVisible();
  await passCoachGate(coach);
  await stubCallable(page, "coachChatAi", {
    reply: "You suggested it first [m40].",
    remaining: 2,
    limit: 3,
    free: true,
  });
  await coach.locator(".coach__input").fill("Who suggested it?");
  await coach.getByRole("button", { name: "Send" }).click();
  const chip = coach.locator(".coach__cite");
  await expect(chip).toHaveCount(1);
  const label = await chip.textContent();
  await chip.click();
  await expect(page.locator(".coach__chat")).toBeVisible();
  const cited = await focusedMessage(page);
  expect(cited.length).toBeGreaterThan(0);

  const before = await saved(page);
  expect(before.chats).toHaveLength(1);
  expect(before.chats[0].me).toBe("Jane Doe");
  expect(before.artifacts.length).toBeGreaterThan(0);

  // Later: the chat is exported again, and WhatsApp left its oldest part out.
  await page.reload();
  await upload.setInputFiles(NEWER_CUT);
  await expect(dialog(page)).toContainText("This is your chat with John Doe");
  await expect(dialog(page)).toContainText(/\d+ new messages since \S+ \S+\./);
  await dialog(page)
    .getByRole("button", { name: /^Update / })
    .click();
  await expect(dialog(page)).toBeHidden();
  await expect(status(page)).toContainText("Saved on this device");

  // Still one chat, with the new messages added to all the old ones.
  const whole = await page.evaluate(
    (text) => text.split("\n").filter((l) => / - [^:]+: /.test(l)).length,
    LINES.join("\n"),
  );
  await expect.poll(async () => (await saved(page)).chats[0].sources).toBe(2);
  const after = await saved(page);
  expect(after.chats).toHaveLength(1);
  expect(after.chats[0].id).toBe(before.chats[0].id);
  expect(after.chats[0].me).toBe("Jane Doe");
  expect(after.chats[0].messages).toBeGreaterThan(before.chats[0].messages);
  expect(after.chats[0].messages).toBe(whole);
  expect(after.artifacts).toEqual(before.artifacts);

  // The reading and the conversation are back without running again, and
  // the citation opens the message it did before.
  await expect(coach.getByText("Who suggested it?")).toBeVisible();
  expect(readings.length).toBe(1);
  const again = coach.locator(".coach__cite");
  await expect(again).toHaveText(label);
  await again.click();
  await expect(page.locator(".coach__chat")).toBeVisible();
  expect(await focusedMessage(page)).toBe(cited);

  expect(
    (await gaEvents(page)).filter((e) => e.name === "library_updated"),
  ).toEqual([
    expect.objectContaining({
      params: expect.objectContaining({
        outcome: "updated",
        messages_added: after.chats[0].messages - before.chats[0].messages,
      }),
    }),
  ]);
});

test("the home page asks too, and “Keep as a separate chat” leaves the saved chat alone", async ({
  page,
}) => {
  await page.goto("/");
  await analyzeChat(page, OLDER);
  await expect(status(page)).toContainText("Saved on this device");
  const [first] = (await saved(page)).chats;

  await page.reload();
  await page.locator("#uploadmytextfile").setInputFiles(NEWER);
  await expect(dialog(page)).toBeVisible();
  await page.getByTestId("chat-update-separate").click();
  await expect(status(page)).toContainText("Saved on this device");
  await expect.poll(async () => (await saved(page)).chats.length).toBe(2);
  expect((await saved(page)).chats).toContainEqual(first);

  // The same export once more is the chat just saved: nothing to ask.
  await page.reload();
  await analyzeChat(page, NEWER);
  await expect(dialog(page)).toBeHidden();
  expect((await saved(page)).chats).toHaveLength(2);
});

test("updates from the home page: one chat in “Your chats”", async ({
  page,
}) => {
  await page.goto("/");
  await analyzeChat(page, OLDER);
  await expect(status(page)).toContainText("Saved on this device");

  await page.reload();
  await page.locator("#uploadmytextfile").setInputFiles(NEWER);
  await page.getByTestId("chat-update-yes").click();
  await expect(status(page)).toContainText("Saved on this device");
  await expect.poll(async () => (await saved(page)).chats[0].sources).toBe(2);
  expect((await saved(page)).chats).toHaveLength(1);

  await page.reload();
  await expect(page.locator(".library-chats li")).toHaveCount(1);
});
