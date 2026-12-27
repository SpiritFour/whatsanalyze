/**
 * /tools/what-to-reply: paste a message and get a reply. Before the first
 * reply it offers the whole chat instead; a yes switches the card to the
 * whole chat and opens the upload flow, and reply help opens right there.
 * Only synthetic chats here.
 */
const {
  EXAMPLE_CHAT,
  analyzeChat,
  expect,
  gaEvents,
  otherChatFile,
  stubCallable,
  stubCallableFailure,
  test,
} = require("./fixtures");

const PAGE = "/tools/what-to-reply";

/** The row is in the pick list's visible part, not scrolled away. */
const inPickList = (row) =>
  row.evaluate((el) => {
    const list = el
      .closest("[data-testid=coach-pick-list]")
      .getBoundingClientRect();
    const box = el.getBoundingClientRect();
    return box.top >= list.top - 1 && box.bottom <= list.bottom + 1;
  });

/** Selects the text and copies it with the keyboard. */
async function copyByHand(page, text) {
  await text.evaluate((el) => document.getSelection().selectAllChildren(el));
  await page.keyboard.press("ControlOrMeta+c");
}

/** The Copy button's clipboard says no, as a denied permission does. */
const refuseClipboard = (page) =>
  page.evaluate(() => {
    navigator.clipboard.writeText = () => Promise.reject(new Error("denied"));
  });

/** The names of the events about copying a reply, in order. */
const copyEvents = (events, mode) =>
  events
    .map((e) => e.name)
    .filter((name) => name.startsWith(`reply_${mode}_copy`));

test.describe("what to reply", () => {
  test("renders in English and German @mobile", async ({ page }) => {
    await page.goto(PAGE);
    await expect(page.locator("h1")).toHaveText("What should I reply?");
    // Whole, brand included: a "|" in a message is vue-i18n's plural
    // separator, and it cut the brand off the title silently.
    await expect(page).toHaveTitle(
      "What Should I Reply? Paste the Message, Get a Reply – WhatsAnalyze",
    );
    // Nothing wider than the phone: no sideways scrolling.
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
    ).toBe(true);

    await page.goto(`/de${PAGE}`);
    await expect(page.locator("h1")).toHaveText("Was soll ich antworten?");
    await expect(page).toHaveTitle(
      "Was soll ich antworten? Nachricht einfügen, Antwort bekommen – WhatsAnalyze",
    );
    // The coach's own support resources, as it shows them, in the FAQ.
    await page.getByText("Was, wenn es um etwas Ernstes geht?").click();
    await expect(page.getByText(/Telefonseelsorge/)).toBeVisible();
  });

  test("offers the whole chat before a pasted reply, and replies with it", async ({
    page,
    context,
  }) => {
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    const answer = {
      reply: "Sure, Saturday works!\nWhy: Alice asked about the weekend.",
      cited: [],
      remaining: 2,
      limit: 3,
      free: true,
    };
    const calls = await stubCallable(page, "coachChatAi", answer);
    await page.keepWhoAreYou();
    await page.goto(PAGE);
    // Paste first; no upload box until the visitor wants one.
    await expect(page.getByTestId("reply-mode-paste")).toHaveAttribute(
      "aria-selected",
      "true",
    );
    await expect(page.locator("#dropzone-slot")).toBeHidden();
    await page
      .getByLabel("The message(s) you got")
      .fill("Still on for Saturday?");
    await page.getByRole("button", { name: "Suggest a reply" }).click();
    const upsell = page.getByTestId("paste-upsell");
    await expect(upsell).toContainText("Upload the whole chat instead?");
    await upsell.getByRole("button", { name: "Yes, upload my chat" }).click();
    await expect(upsell).toHaveCount(0);
    // The same card, switched to the whole chat, its upload flow open.
    await expect(page.getByTestId("reply-mode-chat")).toHaveAttribute(
      "aria-selected",
      "true",
    );
    await expect(page.getByTestId("upload-flow")).toBeVisible();
    await page
      .locator("input.hidden-file-input")
      .setInputFiles(otherChatFile());

    // The step after the upload: who the reader is, or not in the chat.
    const who = page.getByTestId("who-are-you");
    await expect(who).toContainText("Which one is you?");
    await expect(who.getByTestId("who-are-you-outsider")).toHaveText(
      "I'm not in this chat",
    );
    // Skipped here: with two people the messages picked say it.
    await who.getByTestId("who-are-you-skip").click();

    // Reply help right here, without the coach's title, kinds or gate.
    const card = page.locator("#paste-reply");
    const coach = card.locator(".coach");
    await expect(coach).toBeVisible();
    await expect(page).toHaveURL(/\/tools\/what-to-reply\/?$/);
    await expect(card).toContainText("40 messages");
    await expect(coach.locator(".coach__kinds, .coach__gate")).toHaveCount(0);
    await expect(coach).toContainText("Which messages are you replying to?");
    const send = coach.getByTestId("coach-send");
    const youAre = coach.getByTestId("coach-you-are");

    // The paste isn't in this chat: the newest message is picked, Alice's,
    // so the reader is Bob, guessed, and can say otherwise.
    const rows = coach.locator(".coach__reply-to");
    const fromAlice = rows.filter({ hasText: "Alice Smith" });
    await expect(coach.locator("[aria-pressed=true]")).toHaveCount(1);
    await expect(fromAlice.last()).toHaveAttribute("aria-pressed", "true");
    expect(await inPickList(fromAlice.last())).toBe(true);
    await expect(youAre).toContainText("You are Bob Jones");
    await expect(send).toBeEnabled();
    // One more of hers.
    await fromAlice.nth(-2).click();
    // His own messages are context, not something to pick.
    await expect(
      rows.filter({ hasText: "Bob Jones · you" }).first(),
    ).toBeDisabled();
    await send.click();
    await expect(coach.locator(".reply-answer__text")).toHaveText(
      "Sure, Saturday works!",
    );
    await expect(coach.locator(".reply-answer__why")).toHaveText(
      "Why: Alice asked about the weekend.",
    );
    await coach.getByRole("button", { name: "Copy" }).click();
    // Copied by hand as well: still one copy of this reply.
    await expect(coach.getByRole("button", { name: "Copied" })).toBeVisible();
    await copyByHand(page, coach.locator(".reply-answer__text"));
    // The whole chat is in use: no offer to upload it under the reply.
    await expect(page.getByTestId("paste-upload-again")).toBeHidden();
    const sent = JSON.parse(calls[0].postData()).data;
    expect(sent.kind).toBe("reply");
    expect(sent.replyTo.split("\n")).toHaveLength(2);
    expect(sent.replyTo).not.toContain("Alice");
    expect(sent.me).toMatch(/^Person [AB]$/);
    expect(sent.replyTo).not.toContain(`${sent.me}:`);
    expect(sent.outsider ?? null).toBeNull();

    // Not in the chat: asked for as that, in no one's voice.
    await coach.getByTestId("coach-change-me").click();
    await who.getByTestId("who-are-you-outsider").click();
    await expect(youAre).toContainText("I'm not in this chat");
    // A draft, now: the link opens its box.
    await coach.getByRole("button", { name: "I already have a draft" }).click();
    await coach.getByLabel("Your draft (optional)").fill("see you there");
    answer.reply = "They can do Saturday.";
    await coach.getByTestId("reply-again").click();
    await expect.poll(() => calls.length).toBe(2);
    const outside = JSON.parse(calls[1].postData()).data;
    expect(outside.history.at(-1).content).toBe("see you there");
    expect(outside.outsider).toBe(true);
    expect(outside.me ?? null).toBeNull();

    const actions = (await gaEvents(page))
      .filter((e) => e.name === "reply_paste_upsell")
      .map((e) => e.params.action);
    expect(actions).toEqual(["shown", "yes", "chat_read"]);
    // Measured apart from the pasted replies: shown per answer, and the copy.
    await expect
      .poll(async () =>
        (await gaEvents(page))
          .filter((e) => e.name === "reply_chat_shown")
          .map((e) => e.params.outcome),
      )
      .toEqual(["answer", "answer"]);
    expect(
      (await gaEvents(page)).filter((e) => e.name === "reply_chat_copy"),
    ).toHaveLength(1);
    expect(
      (await gaEvents(page)).filter((e) => e.name === "reply_chat_copy_manual"),
    ).toHaveLength(0);

    // The second reply: the button is refused, then copied by hand.
    await refuseClipboard(page);
    await coach.getByRole("button", { name: "Copy" }).click();
    await expect
      .poll(async () => copyEvents(await gaEvents(page), "chat"))
      .toEqual(["reply_chat_copy", "reply_chat_copy_failed"]);
    await page.keyboard.press("ControlOrMeta+c");
    await expect
      .poll(async () => copyEvents(await gaEvents(page), "chat"))
      .toEqual([
        "reply_chat_copy",
        "reply_chat_copy_failed",
        "reply_chat_copy_manual",
      ]);

    // Coming back with the chat still open: paste first, the chat a line
    // in the card, and who the reader is remembered with it.
    await page.goto(PAGE);
    await expect(page.getByTestId("reply-mode-paste")).toHaveAttribute(
      "aria-selected",
      "true",
    );
    const useChat = page.getByTestId("reply-use-chat");
    await expect(useChat).toContainText("other_chat");
    // A few examples, stacked: only the front one is read out.
    const cards = page.getByTestId("example-card");
    await expect(cards).toHaveCount(4);
    await expect(
      page.locator("[data-testid=example-card]:not([aria-hidden=true])"),
    ).toHaveCount(1);
    // The example's button goes back up to the paste box (below it on a
    // phone; beside it on a wide screen, where it has none).
    if (test.info().project.name === "desktop") {
      await expect(page.getByTestId("example-start")).toBeHidden();
    } else {
      await page.getByTestId("example-start").click();
      await expect(page.getByLabel("The message(s) you got")).toBeFocused();
    }
    await useChat.click();
    await expect(page.getByTestId("coach-you-are")).toContainText(
      "You are Bob Jones",
    );
    // Another chat: the upload steps again.
    await page.getByTestId("reply-change-chat").click();
    await expect(page.getByTestId("upload-flow")).toBeVisible();
  });

  test("picks the pasted message in the whole chat", async ({ page }) => {
    await page.keepWhoAreYou();
    await page.goto(PAGE);
    await page
      .getByLabel("The message(s) you got")
      .fill("  are you coming to the PARTY on friday ");
    await page.getByRole("button", { name: "Suggest a reply" }).click();
    await page.getByTestId("paste-upsell-yes").click();
    const lines = [
      "1/2/21, 09:00 - Messages and calls are end-to-end encrypted.",
    ];
    const said = [
      ["Alice Smith", "Are you coming to the party on Friday?"],
      ...Array.from({ length: 30 }, (_, i) => [
        i % 2 ? "Alice Smith" : "Bob Jones",
        `small talk ${i}`,
      ]),
      ["Alice Smith", "Can you bring the speaker?"],
    ];
    said.forEach(([who, text], i) =>
      lines.push(`1/${3 + (i % 20)}/21, 10:15 - ${who}: ${text}`),
    );
    await page.locator("input.hidden-file-input").setInputFiles({
      name: "party.txt",
      mimeType: "text/plain",
      buffer: Buffer.from(lines.join("\n"), "utf-8"),
    });
    // Asked who the reader is, and said: Bob.
    const who = page.getByTestId("who-are-you");
    await expect(who).toContainText("So the reply is written as you.");
    await who.getByRole("button", { name: /Bob Jones/ }).click();

    // The pasted one, not the newest, picked and scrolled to.
    const coach = page.locator("#paste-reply .coach");
    const pickedRow = coach.locator(".coach__reply-to[aria-pressed=true]");
    await expect(pickedRow).toHaveCount(1);
    await expect(pickedRow).toContainText(
      "Are you coming to the party on Friday?",
    );
    expect(await inPickList(pickedRow)).toBe(true);
    await expect(coach.getByTestId("coach-send")).toBeEnabled();
  });

  test("in a group, leaves the pick to the reader", async ({ page }) => {
    await page.keepWhoAreYou();
    await page.goto(PAGE);
    await page.getByTestId("reply-mode-chat").click();
    const lines = [
      "1/2/21, 09:00 - Messages and calls are end-to-end encrypted.",
    ];
    const said = [
      ["Lena Berg", "can everyone send it by friday?"],
      ["Bob Jones", "on it"],
      ["Jonas Kern", "sent 👍"],
    ];
    said.forEach(([who, text], i) =>
      lines.push(`1/${3 + i}/21, 10:15 - ${who}: ${text}`),
    );
    await page.locator("input.hidden-file-input").setInputFiles({
      name: "group.txt",
      mimeType: "text/plain",
      buffer: Buffer.from(lines.join("\n"), "utf-8"),
    });
    await page
      .getByTestId("who-are-you")
      .getByRole("button", { name: /Bob Jones/ })
      .click();

    // No guess: the newest message in view, nothing picked, a hint.
    const coach = page.locator("#paste-reply .coach");
    const rows = coach.locator(".coach__reply-to");
    const send = coach.getByTestId("coach-send");
    const hint = coach.getByTestId("coach-pick-hint");
    await expect(hint).toHaveText("Tap the message you're replying to.");
    await expect(coach.locator("[aria-pressed=true]")).toHaveCount(0);
    await expect(send).toBeDisabled();
    expect(await inPickList(rows.filter({ hasText: "sent 👍" }))).toBe(true);
    // The reader's tap: ready to send.
    await rows.filter({ hasText: "can everyone send it" }).click();
    await expect(send).toBeEnabled();
    await expect(hint).toBeHidden();
  });

  test("offers a chat saved on an earlier visit", async ({ page, context }) => {
    await page.goto("/");
    await analyzeChat(page, EXAMPLE_CHAT);
    await expect(page.locator(".library-status")).toContainText(
      "Saved on this device",
    );

    // Another tab, so no chat is open there yet: the box finds the saved one.
    const later = await context.newPage();
    await later.goto(PAGE);
    const useChat = later.getByTestId("reply-use-chat");
    await expect(useChat).toContainText("John Doe");
    await useChat.click();
    await expect(later.locator("#paste-reply .coach")).toContainText(
      "Which messages are you replying to?",
    );
  });

  test("replies to a pasted message without an export, in Spanish", async ({
    page,
    context,
  }) => {
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    const calls = await stubCallable(page, "coachChatAi", {
      reply: "¡Claro! ¿Quedamos a las 8?\nPor qué: dice que sí con ganas.",
      remaining: 2,
      limit: 3,
      free: true,
    });
    await page.goto(`/es${PAGE}`);
    await expect(page).toHaveTitle(/Pega el mensaje/);
    await page
      .getByLabel("El mensaje (o mensajes) que recibiste")
      .fill("¿Sigue en pie lo del sábado? Llámame al +34 612 345 678");
    await page.getByRole("button", { name: "Ya tengo un borrador" }).click();
    await page.getByLabel("Tu borrador (opcional)").fill("vale, a las 8");
    await page.getByRole("button", { name: "Sugerir respuesta" }).click();
    // No to the whole chat: the reply, as asked.
    await page.getByRole("button", { name: "No, solo este mensaje" }).click();
    await expect(page.getByTestId("paste-upsell")).toHaveCount(0);

    // The reply to send on its own, its explanation apart.
    await expect(page.locator(".reply-answer__text")).toHaveText(
      "¡Claro! ¿Quedamos a las 8?",
    );
    await expect(page.locator(".reply-answer__why")).toHaveText(
      "Por qué: dice que sí con ganas.",
    );
    await page.getByRole("button", { name: "Copiar" }).click();
    await expect(page.getByRole("button", { name: "Copiado ✓" })).toBeVisible();
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
      "¡Claro! ¿Quedamos a las 8?",
    );

    // A paste turn, anonymized like a chat, in the page's language.
    const sent = JSON.parse(calls[0].postData()).data;
    expect(sent).toMatchObject({
      kind: "paste",
      language: "es",
    });
    expect(sent.digest.transcript).toBe(
      "Person A: ¿Sigue en pie lo del sábado? Llámame al [phone]",
    );
    expect(sent.history).toEqual([{ role: "user", content: "vale, a las 8" }]);

    // Under the reply, the whole chat once more, in other words than the
    // question just answered: no bullets.
    const again = page.locator(".paste-reply__again");
    await expect(again).toContainText("Esta respuesta solo conocía un mensaje");
    await expect(again.locator("li")).toHaveCount(0);
    // It opens the upload flow,
    // and closing it makes no new reply.
    await page.getByTestId("paste-upload-again").click();
    await expect(page.getByTestId("upload-flow")).toBeVisible();
    await page.getByTestId("upload-flow-close").click();
    expect(calls).toHaveLength(1);

    // Who it's from: optional, nothing picked, and the next reply gets it.
    const forRow = page.getByTestId("reply-for");
    await expect(forRow).toContainText("¿De quién es?");
    await expect(forRow.locator("[aria-pressed=true]")).toHaveCount(0);
    expect(sent.for ?? null).toBeNull();
    await forRow.getByRole("button", { name: "Trabajo" }).click();
    await expect(
      forRow.getByRole("button", { name: "Trabajo" }),
    ).toHaveAttribute("aria-pressed", "true");

    // Another version: the same input again, with who it's from, and no
    // second question.
    await page.getByRole("button", { name: "Otra versión" }).click();
    await expect.poll(() => calls.length).toBe(2);
    // The reply so far goes along, so this one differs.
    expect(JSON.parse(calls[1].postData()).data).toEqual({
      ...sent,
      for: "work",
      previous: ["¡Claro! ¿Quedamos a las 8?"],
    });
    // Asked once a visit: the next reply comes straight.
    await page.getByRole("button", { name: "Sugerir respuesta" }).click();
    await expect.poll(() => calls.length).toBe(3);
    await expect(page.getByTestId("paste-upsell")).toHaveCount(0);

    const events = await gaEvents(page);
    const named = (name) => events.filter((e) => e.name === name);
    expect(named("reply_paste_start")).toHaveLength(1);
    expect(named("reply_for").map((e) => e.params)).toEqual([
      expect.objectContaining({ for: "work", mode: "paste" }),
    ]);
    expect(named("reply_paste_upsell").map((e) => e.params)).toEqual([
      expect.objectContaining({ action: "shown", has_draft: true }),
      expect.objectContaining({ action: "no", has_draft: true }),
      expect.objectContaining({ action: "again", has_draft: true }),
      expect.objectContaining({ action: "upload_closed", has_draft: true }),
    ]);
    expect(named("reply_paste_shown")[0].params).toMatchObject({
      outcome: "answer",
      has_draft: true,
    });
    expect(named("reply_paste_copy")[0].params).toMatchObject({
      has_draft: true,
    });
    expect(JSON.stringify(events)).not.toContain("sábado");
  });

  test("counts a pasted reply's copy once, by button or by hand", async ({
    page,
    context,
  }) => {
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    const answer = { reply: "Sure, at 8!", remaining: 2, limit: 3, free: true };
    await stubCallable(page, "coachChatAi", answer);
    await page.goto(PAGE);
    await page.getByLabel("The message(s) you got").fill("Saturday?");
    await page.getByRole("button", { name: "Suggest a reply" }).click();
    await page.getByTestId("paste-upsell-no").click();
    const reply = page.locator(".reply-answer__text");
    await expect(reply).toHaveText("Sure, at 8!");
    const copies = async () => copyEvents(await gaEvents(page), "paste");

    // Something else on the page copied: not the reply.
    await copyByHand(page, page.locator("h1"));
    expect(await copies()).toEqual([]);

    // Refused: the reply is selected, so the copy shortcut takes it.
    const writeText = await page.evaluateHandle(() =>
      navigator.clipboard.writeText.bind(navigator.clipboard),
    );
    await refuseClipboard(page);
    const button = page.getByRole("button", { name: "Copy", exact: true });
    await button.click();
    await expect.poll(copies).toEqual(["reply_paste_copy_failed"]);
    await page.keyboard.press("ControlOrMeta+c");
    const once = ["reply_paste_copy_failed", "reply_paste_copy_manual"];
    await expect.poll(copies).toEqual(once);
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
      "Sure, at 8!",
    );

    // By hand again, then the button, working now: still that one copy.
    await copyByHand(page, reply);
    await writeText.evaluate((write) => {
      navigator.clipboard.writeText = write;
    });
    await button.click();
    await expect(page.getByRole("button", { name: "Copied ✓" })).toBeVisible();
    expect(await copies()).toEqual(once);

    // Another version is a new reply. The button, then by hand: one copy.
    answer.reply = "Yes, see you!";
    await page.getByTestId("reply-again").click();
    await expect(reply).toHaveText("Yes, see you!");
    await button.click();
    await expect(page.getByRole("button", { name: "Copied ✓" })).toBeVisible();
    await copyByHand(page, reply);
    expect(await copies()).toEqual([...once, "reply_paste_copy"]);
    // Never the text.
    expect(JSON.stringify(await gaEvents(page))).not.toMatch(
      /Saturday|at 8|see you/,
    );
  });

  test("replies to pasted WhatsApp lines without their names, in Italian", async ({
    page,
  }) => {
    const calls = await stubCallable(page, "coachChatAi", {
      reply: "Certo, ci vediamo sabato!",
      remaining: 2,
      limit: 3,
      free: true,
    });
    await page.goto(`/it${PAGE}`);
    await page
      .getByLabel("Il messaggio (o i messaggi) che hai ricevuto")
      .fill(
        [
          "[17/12/26, 09:14:02] Anna Müller: Ciao! Ci vediamo sabato?",
          "[17/12/26, 09:15:10] Anna Müller: Porta anche Lisa",
        ].join("\n"),
      );
    await page.getByRole("button", { name: "Suggerisci una risposta" }).click();
    // Escape closes the question like "no": the reply comes.
    await expect(page.getByTestId("paste-upsell")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.locator(".reply-answer__text")).toHaveText(
      "Certo, ci vediamo sabato!",
    );
    // No explanation came, so none is shown.
    await expect(page.locator(".reply-answer__why")).toHaveCount(0);
    const sent = JSON.parse(calls[0].postData()).data;
    expect(sent.language).toBe("it");
    expect(sent.kind).toBe("paste");
    expect(sent.digest.transcript).toBe(
      "Person A: Ciao! Ci vediamo sabato?\nPerson A: Porta anche Lisa",
    );
    expect(JSON.stringify(sent)).not.toContain("Anna");
    // No draft: nothing made up in its place.
    expect(sent.history).toEqual([{ role: "user", content: "" }]);
  });

  test("hands over to support, and offers Pro when the free replies are used", async ({
    page,
  }) => {
    const calls = await stubCallable(page, "coachChatAi", {});
    await page.goto(PAGE);
    const message = page.getByLabel("The message(s) you got");
    await message.fill("I want to die");
    await page.getByRole("button", { name: "Suggest a reply" }).click();
    // Support first, with no question about the whole chat.
    await expect(page.locator(".paste-reply__support")).toBeVisible();
    await expect(page.getByTestId("paste-upsell")).toHaveCount(0);
    expect(calls).toHaveLength(0);

    await page.unroute("**/coachChatAi");
    await stubCallableFailure(page, "coachChatAi", "coach_free_used", {
      status: 429,
      code: "RESOURCE_EXHAUSTED",
    });
    await message.fill("Still on for Saturday?");
    await page.getByRole("button", { name: "Suggest a reply" }).click();
    // Yes, then the upload flow closed with no chat: the reply after all.
    await page.getByRole("button", { name: "Yes, upload my chat" }).click();
    await page.getByTestId("upload-flow-close").click();
    await expect(page.locator(".paste-reply__error")).toContainText(
      "used today's free replies",
    );
    await expect(
      page.getByRole("link", { name: "More replies with Pro" }),
    ).toBeVisible();
    const actions = (await gaEvents(page))
      .filter((e) => e.name === "reply_paste_upsell")
      .map((e) => e.params.action);
    expect(actions).toEqual(["shown", "yes", "upload_closed"]);
  });
});
