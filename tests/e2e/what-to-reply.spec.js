/**
 * /tools/what-to-reply: paste a message and get a reply. Before the first
 * reply it offers the whole chat instead; a yes opens the upload flow, which
 * hands the chat to the AI page, where the coach opens under a reading.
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
/** The AI page with the preset this page picks. */
const COACH_URL = /\/tools\/ai-chat-analyzer\/?\?ask=better&coach=reply$/;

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
    // The coach's own support resources, as it shows them.
    await expect(page.getByText("Telefonseelsorge")).toBeVisible();
  });

  test("offers the whole chat before a pasted reply, and takes it to the AI page", async ({
    page,
  }) => {
    const calls = await stubCallable(page, "coachChatAi", {});
    await page.goto(PAGE);
    // No upload box until the visitor wants one.
    await expect(page.locator("#dropzone-slot")).toBeHidden();
    await page
      .getByLabel("The message(s) you got")
      .fill("Still on for Saturday?");
    await page.getByRole("button", { name: "Suggest a reply" }).click();
    const upsell = page.getByTestId("paste-upsell");
    await expect(upsell).toContainText("Upload the whole chat instead?");
    await upsell.getByRole("button", { name: "Yes, upload my chat" }).click();
    await expect(upsell).toHaveCount(0);
    // The upload box's own flow, from its first step.
    await expect(page.getByTestId("upload-flow")).toBeVisible();
    await expect(page.locator("#dropzone-slot")).toBeVisible();
    await page
      .locator("input.hidden-file-input")
      .setInputFiles(otherChatFile());
    // The coach opens right here, on reply help, asking only which message
    // to answer: with two people that also says who the reader is.
    const coach = page.locator("#reply-coach .coach");
    await expect(coach).toBeVisible();
    await expect(page).toHaveURL(/\/tools\/what-to-reply\/?$/);
    await expect(page.locator("#paste-reply")).toBeHidden();
    await expect(coach.locator(".chip--on")).toHaveText("Help me reply");
    await expect(coach).toContainText("Which message are you replying to?");
    await expect(coach.locator(".coach__gate")).not.toContainText(
      "Which one is you?",
    );
    expect(calls).toHaveLength(0);
    const actions = (await gaEvents(page))
      .filter((e) => e.name === "reply_paste_upsell")
      .map((e) => e.params.action);
    expect(actions).toEqual(["shown", "yes", "chat_read"]);

    // Coming back with the chat still open offers the way on, rather than
    // bouncing straight to the AI page again.
    await page.goto(PAGE);
    const next = page.getByRole("link", {
      name: "Get help replying with this chat",
    });
    await expect(next).toBeVisible();
    await expect(page).toHaveURL(/\/tools\/what-to-reply\/?$/);
    // The example's own call to upload opens the same flow.
    await page.getByTestId("example-upload").click();
    await expect(page.getByTestId("upload-flow")).toBeVisible();
    await page.getByTestId("upload-flow-close").click();
    await next.click();
    await page.waitForURL(COACH_URL);
    await expect(page.locator("#ai-choose")).toBeVisible();
  });

  test("offers a chat saved on an earlier visit", async ({ page, context }) => {
    // Nothing saved: no offer.
    await page.goto(PAGE);
    await expect(page.locator(".library-offer")).toHaveCount(0);

    await page.goto("/");
    await analyzeChat(page, EXAMPLE_CHAT);
    await expect(page.locator(".library-status")).toContainText(
      "Saved on this device",
    );

    // Another tab, so no chat is open there yet.
    const later = await context.newPage();
    await later.goto(PAGE);
    const offer = later.locator(".library-offer");
    // "chat_example.txt" names nobody, so the saved chat goes by its people.
    await expect(offer).toContainText(
      "Get help replying to John Doe and Jane Doe",
    );
    await expect(offer).toContainText("Saved on this device · no new upload");
    await offer.getByRole("button").click();
    await later.waitForURL(COACH_URL);
    await expect(later.locator("#ai-choose")).toBeVisible();
    await expect(
      later.getByText(/messages • no new upload needed/),
    ).toBeVisible();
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
    await expect(page.locator(".paste-reply__text")).toHaveText(
      "¡Claro! ¿Quedamos a las 8?",
    );
    await expect(page.locator(".paste-reply__why")).toHaveText(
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

    // Under the reply, the whole chat once more: it opens the upload flow,
    // and closing it makes no new reply.
    await page.getByTestId("paste-upload-again").click();
    await expect(page.getByTestId("upload-flow")).toBeVisible();
    await page.getByTestId("upload-flow-close").click();
    expect(calls).toHaveLength(1);

    // Another version: the same input again, and no second question.
    await page.getByRole("button", { name: "Otra versión" }).click();
    await expect.poll(() => calls.length).toBe(2);
    expect(JSON.parse(calls[1].postData()).data).toEqual(sent);
    // Asked once a visit: the next reply comes straight.
    await page.getByRole("button", { name: "Sugerir respuesta" }).click();
    await expect.poll(() => calls.length).toBe(3);
    await expect(page.getByTestId("paste-upsell")).toHaveCount(0);

    const events = await gaEvents(page);
    const named = (name) => events.filter((e) => e.name === name);
    expect(named("reply_paste_start")).toHaveLength(1);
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
    await expect(page.locator(".paste-reply__text")).toHaveText(
      "Certo, ci vediamo sabato!",
    );
    // No explanation came, so none is shown.
    await expect(page.locator(".paste-reply__why")).toHaveCount(0);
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
