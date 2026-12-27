const {
  EXAMPLE_CHAT,
  expect,
  stubCallable,
  stubShareStore,
  test,
} = require("./fixtures");

/**
 * The site's newer locales get the AI in their own language: the page asks
 * the cloud for it (`language`, which analyzeChatAi and coachChatAi accept
 * from AI_LANGUAGES), and draws the answer in its script and direction.
 * Every call is stubbed: what the model writes in each language is for the
 * evals (scripts/ai-eval/coach-safety.mjs), not for this suite.
 */

const item = (title, description) => ({ title, description });

/** A free preview as analyzeChatAi would answer it, in each language. */
const PREVIEWS = {
  ja: {
    insights: {
      answer: "",
      summary: "Person Aが旅の計画を立て、Person Bがすぐに返事をするチャット。",
      vibe: "旅好きコンビ",
      people: [
        { name: "Person A", role: "計画係", style: "長めのメッセージを送る" },
      ],
      dynamics: [item("返信が早い", "たいてい数分以内に返事が来る。")],
      topics: [item("週末の予定", "毎週金曜日に話している。")],
      highlights: ["パスポートをなくした日"],
    },
    locked: { people: 1, dynamics: 0, topics: 0, highlights: 0 },
  },
  he: {
    insights: {
      answer: "",
      summary: "Person A מתכננת את הטיולים ו-Person B עונה תוך דקות.",
      vibe: "חברים לדרך",
      people: [
        { name: "Person A", role: "המתכננת", style: "כותבת הודעות ארוכות" },
      ],
      dynamics: [item("תשובות מהירות", "בדרך כלל תוך כמה דקות.")],
      topics: [item("תוכניות לסוף השבוע", "כל יום שישי מחדש.")],
      highlights: ["היום שבו הדרכון נעלם"],
    },
    locked: { people: 1, dynamics: 0, topics: 0, highlights: 0 },
  },
  "zh-hant": {
    insights: {
      answer: "",
      summary: "Person A 負責規劃旅行，Person B 總是很快回覆。",
      vibe: "旅行搭檔",
      people: [{ name: "Person A", role: "規劃者", style: "訊息寫得很長" }],
      dynamics: [item("回覆很快", "通常幾分鐘內就回。")],
      topics: [item("週末計畫", "每個星期五都在聊。")],
      highlights: ["護照不見的那一天"],
    },
    locked: { people: 1, dynamics: 0, topics: 0, highlights: 0 },
  },
};

const getPreview = async (page, locale, button) => {
  const calls = await stubCallable(page, "analyzeChatAi", PREVIEWS[locale]);
  await page.goto(`/${locale}/tools/ai-chat-analyzer/`);
  await page.locator("input.hidden-file-input").setInputFiles(EXAMPLE_CHAT);
  await page.getByRole("button", { name: button }).click();
  const report = page.locator("#ai-report");
  await expect(
    report.getByText(PREVIEWS[locale].insights.topics[0].title, {
      exact: true,
    }),
  ).toBeVisible();
  return { calls, report };
};

const sent = (call) => JSON.parse(call.postData()).data;

test.describe("the AI in the site's newer languages", () => {
  test("a Japanese page asks for Japanese, for the reading and in Ask your chat", async ({
    page,
  }) => {
    const { calls, report } = await getPreview(
      page,
      "ja",
      "無料のAIプレビューを取得",
    );
    expect(calls).toHaveLength(1);
    expect(sent(calls[0]).language).toBe("ja");
    // The reading says which language it is in, the real names back in.
    const summary = report.locator(".report-summary p").first();
    await expect(summary).toHaveAttribute("lang", "ja");
    await expect(summary).toHaveAttribute("dir", "ltr");
    await expect(summary).not.toContainText("Person A");

    const coach = report.locator(".coach");
    const coachCalls = await stubCallable(page, "coachChatAi", {
      reply: "Person Bは毎週金曜日に週末の予定を聞いています。",
      remaining: 2,
      limit: 3,
      free: true,
    });
    await coach
      .locator(".coach__gate")
      .getByRole("button", { name: "Jane Doe" })
      .click();
    await coach.getByLabel("私はこのチャットの一員です").click();
    await coach.locator(".coach__gate").waitFor({ state: "detached" });
    await coach.locator(".coach__input").fill("誰がよく計画を立てる？");
    await coach.getByRole("button", { name: "送信" }).click();
    await expect(coach).toContainText("毎週金曜日に週末の予定");
    expect(coachCalls).toHaveLength(1);
    expect(sent(coachCalls[0]).language).toBe("ja");
  });

  test("a Hebrew reading reads right to left, also shared to an English page", async ({
    page,
    browser,
  }) => {
    const docs = await stubShareStore(page.context());
    const { calls, report } = await getPreview(
      page,
      "he",
      "קבלו את התצוגה המקדימה החינמית של ה-AI שלי",
    );
    expect(sent(calls[0]).language).toBe("he");
    await expect(page.locator("html")).toHaveAttribute("dir", "rtl");

    const summary = report.locator(".report-summary p").first();
    await expect(summary).toHaveAttribute("lang", "he");
    await expect(summary).toHaveAttribute("dir", "rtl");
    const style = await summary.evaluate((el) => {
      const { direction, textAlign } = getComputedStyle(el);
      return { direction, textAlign };
    });
    expect(style).toEqual({ direction: "rtl", textAlign: "start" });
    // The list's bullets sit on the right, where the lines start.
    const highlights = report.locator(".highlights");
    const padding = await highlights.evaluate((el) => {
      const s = getComputedStyle(el);
      return [parseFloat(s.paddingRight), parseFloat(s.paddingLeft)];
    });
    expect(padding[0]).toBeGreaterThan(padding[1]);

    // Shared, then opened on the English site: the page is left to right,
    // the reading in it still right to left.
    await page
      .context()
      .grantPermissions(["clipboard-read", "clipboard-write"]);
    // The link: the card's last button (Send, when offered, comes first).
    await report.locator(".share__actions > button").last().click();
    await expect(report.locator(".share__done")).toBeVisible();
    const link = await page.evaluate(() => navigator.clipboard.readText());
    expect(link).toMatch(/\/he\/s\/?#/);
    const other = await browser.newContext();
    await stubShareStore(other, docs);
    const theirs = await other.newPage();
    await theirs.goto(link.replace("/he/s", "/s"));
    const shared = theirs.locator(".report-summary p").first();
    await expect(shared).toContainText("מתכננת את הטיולים");
    await expect(theirs.locator("html")).not.toHaveAttribute("dir", "rtl");
    await expect(shared).toHaveAttribute("dir", "rtl");
    expect(await shared.evaluate((el) => getComputedStyle(el).direction)).toBe(
      "rtl",
    );
    await other.close();
  });

  test("on a Japanese page the sample shows its Japanese reading, without the cloud", async ({
    page,
  }) => {
    // The sample's readings ship in every site language
    // (utils/ai/languages.js), so the sample never makes a cloud call that
    // would spend the visitor's free preview.
    const fetched = [];
    await page.route("**/sample/ai/*.json", (route) => {
      fetched.push(new URL(route.request().url()).pathname);
      return route.continue();
    });
    const aiCalls = await stubCallable(page, "analyzeChatAi", {});
    await page.clock.install();
    await page.goto("/ja/tools/ai-chat-analyzer/");
    await page.getByTestId("upload-sample").first().click();
    await expect(page.locator("#ai-choose")).toBeVisible();
    await page
      .getByRole("button", {
        name: "どうすればもっとうまくコミュニケーションできるでしょうか？",
      })
      .click();
    await page.getByRole("button", { name: "AIの読み取り結果を見る" }).click();
    await page.clock.fastForward(10_000);
    const summary = page.locator("#ai-report .report-summary p").first();
    await expect(summary).toHaveAttribute("lang", "ja");
    await expect(summary).toContainText("メッセージでつづられた恋の物語");
    await expect(page.locator("#ai-report .report-answer")).toContainText(
      "二人で守るルール",
    );
    expect(aiCalls).toHaveLength(0);
    // One language's readings only, never all of them. proof.json holds what
    // the examples on the page quote, the same for every language.
    expect(fetched.filter((path) => !path.endsWith("/proof.json"))).toEqual([
      "/sample/ai/ja.json",
    ]);
  });

  test("private mode says it reads in English where the device model can't write the language", async ({
    page,
  }) => {
    // On device the reading is in English for these locales
    // (onDeviceLanguage), never sent to the cloud instead: said before
    // anyone downloads the model.
    for (const [path, title, note, shown] of [
      ["/ja/", "プライベートモード", "分析は英語で表示されます", true],
      ["/he/", "מצב פרטי", "הקריאה תהיה באנגלית", true],
      ["/de/", "Privater Modus", "Die Auswertung ist auf Englisch", false],
    ]) {
      await page.goto(`${path}tools/ai-chat-analyzer/`);
      await page.locator("input.hidden-file-input").setInputFiles(EXAMPLE_CHAT);
      const toggle = page.getByRole("button", {
        name: new RegExp(`^${title}`),
      });
      await toggle.click();
      await expect(toggle).toHaveAttribute("aria-expanded", "true");
      const card = page.locator("#ai-private-mode");
      await expect(card.locator(".mode-card__con").first()).toBeVisible();
      if (shown) await expect(card).toContainText(note);
      else await expect(card).not.toContainText(note);
    }
  });

  test("Traditional Chinese is tagged for its own glyphs", async ({ page }) => {
    const { calls, report } = await getPreview(
      page,
      "zh-hant",
      "取得我的免費 AI 預覽",
    );
    expect(sent(calls[0]).language).toBe("zh-hant");
    await expect(report.locator(".report-summary p").first()).toHaveAttribute(
      "lang",
      "zh-Hant",
    );
  });
});
