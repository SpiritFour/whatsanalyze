const fs = require("fs");
const path = require("path");
const {
  analyzeChat,
  expect,
  gaEvents,
  stubShareStore,
  test,
} = require("./fixtures");

/** Three people: Tariq writes most, then Mia, then Jonas. */
const GROUP_CHAT = path.resolve(__dirname, "../fixtures/wrapped_group_ios.txt");

/** `size` people, P1 writing most, day by day as an Android export. */
const crowdChat = (size) => {
  const lines = [];
  for (let day = 0; day < 2 * size; day += 1) {
    const date = new Date(Date.UTC(2021, 0, 1 + day));
    const stamp = `${date.getUTCMonth() + 1}/${date.getUTCDate()}/21`;
    for (let i = 0; i < size && day < 2 * size - i; i += 1) {
      const name =
        i === 1
          ? "Maximiliane Konstantinopolskaya-Featherstonehaugh"
          : `P${i + 1}`;
      lines.push(
        `${stamp}, 10:${10 + i} - ${name}: hi 😂 ${name.toLowerCase()}word`,
      );
    }
  }
  return {
    name: "crowd.txt",
    mimeType: "text/plain",
    buffer: Buffer.from(lines.join("\n")),
  };
};

const HIGHLIGHT_TITLES = [
  "Who talks more?",
  "Night owl vs. early bird",
  "Most used emojis",
  "Words only they use",
];

test.describe("chat highlights", () => {
  test("adds a card per highlight to the results", async ({ page }) => {
    await page.goto("/");
    await analyzeChat(page);

    for (const title of HIGHLIGHT_TITLES) {
      await expect(
        page.getByRole("heading", { name: title, exact: true }),
      ).toBeVisible();
    }

    // The overview is left out here because ChartsTextStats above already
    // carries the same numbers.
    await expect(
      page.getByRole("heading", { name: "The whole story in numbers" }),
    ).toHaveCount(0);
  });

  test("shares a highlight as an image like any other chart", async ({
    page,
  }) => {
    await page.goto("/");
    await analyzeChat(page);

    // Desktop Chrome cannot share files, so the share button downloads.
    const download = page.waitForEvent("download");
    await page
      .locator("#highlight-duel")
      .getByRole("button", { name: "Download Results" })
      .click();
    expect((await download).suggestedFilename()).toContain("highlight-duel");
  });
});

/** A couple that mostly sends hearts, some phones without U+FE0F. */
const HEARTS_CHAT = {
  name: "hearts.txt",
  mimeType: "text/plain",
  buffer: Buffer.from(
    Array.from({ length: 28 }, (_, i) => [
      `1/${i + 1}/24, 09:00 - Mia: good morning ${i % 2 ? "❤️" : "❤"}`,
      `1/${i + 1}/24, 21:00 - Ben: sleep well ${i % 3 ? "❤️❤️" : "😂 ☺️"}`,
    ])
      .flat()
      .join("\n"),
  ),
};

test("the red heart comes first where it is used most, in the image too", async ({
  page,
}) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "share", { value: undefined });
    window.__drawn = "";
    const { fillText } = CanvasRenderingContext2D.prototype;
    CanvasRenderingContext2D.prototype.fillText = function (text, ...rest) {
      window.__drawn += text;
      return fillText.call(this, text, ...rest);
    };
  });
  await page.goto("/");
  await analyzeChat(page, HEARTS_CHAT);

  const card = page.locator("#highlight-emoji");
  await expect(card).toContainText(/Ben\s*❤️\s*36\s*(😂|☺️)\s*10/);
  await expect(card).toContainText(/Mia\s*❤️\s*28/);
  await expect(page.locator("#fun-facts")).toContainText("❤️");

  await page.evaluate(() => (window.__drawn = ""));
  const download = page.waitForEvent("download");
  await card.getByRole("button", { name: "Download Results" }).click();
  await download;
  expect(await page.evaluate(() => window.__drawn)).toContain("❤️");
});

test.describe("who talks the most in a group", () => {
  test("lists everyone, on the page and in the image @mobile", async ({
    page,
  }, testInfo) => {
    // A download is something a test can open; a share sheet isn't.
    await page.addInitScript(() => {
      Object.defineProperty(navigator, "share", { value: undefined });
      // The text html2canvas draws, one word or letter at a time.
      window.__drawn = "";
      const { fillText } = CanvasRenderingContext2D.prototype;
      CanvasRenderingContext2D.prototype.fillText = function (text, ...rest) {
        window.__drawn += text;
        return fillText.call(this, text, ...rest);
      };
    });
    await page.goto("/");
    await analyzeChat(page, GROUP_CHAT);

    await expect(
      page.getByRole("heading", { name: "Who talks the most?", exact: true }),
    ).toBeVisible();
    await expect(page.getByText("The duel", { exact: true })).toHaveCount(0);
    const card = page.locator("#highlight-duel");
    await expect(card.getByRole("listitem")).toHaveText([
      /1\s*Tariq\s*37% · 261/,
      /2\s*Mia\s*34% · 243/,
      /3\s*Jonas\s*29% · 209/,
    ]);

    await page.evaluate(() => (window.__drawn = ""));
    const download = page.waitForEvent("download");
    await card.getByRole("button", { name: "Download Results" }).click();
    const image = await download;
    expect(image.suggestedFilename()).toContain("highlight-duel");
    const file = testInfo.outputPath("group.png");
    await image.saveAs(file);
    expect(fs.statSync(file).size).toBeGreaterThan(10_000);
    const drawn = (await page.evaluate(() => window.__drawn)).replace(
      /\s/g,
      "",
    );
    for (const text of ["Whotalksthemost?", "Tariq", "Mia", "Jonas", "209"])
      expect(drawn).toContain(text);

    // The same names as before in the statistics.
    await expect
      .poll(async () =>
        (await gaEvents(page)).some(({ params }) =>
          Object.values(params || {}).includes("highlight-duel"),
        ),
      )
      .toBe(true);
  });

  test("sums up the rest of a big group, on a share link too @mobile", async ({
    page,
    otherPerson,
  }) => {
    const docs = await stubShareStore(page.context());
    await stubShareStore(otherPerson.context(), docs);
    await page.addInitScript(() =>
      Object.defineProperty(navigator, "share", { value: undefined }),
    );
    await page.goto("/");
    await analyzeChat(page, crowdChat(50));

    const check = async (reader) => {
      const card = reader.locator("#highlight-duel");
      const rows = card.getByRole("listitem");
      await expect(rows).toHaveCount(9);
      await expect(rows.first()).toContainText("P1");
      await expect(rows.last()).toContainText("Others (42)");
      // The bars compare people: the top one is full, a sum has none.
      const bars = card.locator("li [style*='width']");
      await expect(bars).toHaveCount(8);
      expect(
        await bars.evaluateAll((all) =>
          [all[0], all[7]].map((bar) =>
            Math.round(parseFloat(bar.style.width)),
          ),
        ),
      ).toEqual([100, 93]);
      await expect(rows.last().locator("[style*='width']")).toHaveCount(0);
      // The long name wraps instead of pushing the card wider.
      expect(
        await card.evaluate((el) => el.scrollWidth - el.clientWidth),
      ).toBeLessThanOrEqual(0);
    };
    await check(page);

    await page.getByRole("button", { name: "Create link and copy" }).click();
    const link = page.getByText(/\/s\/?#\S+$/);
    await expect(link).toBeVisible();
    await otherPerson.goto((await link.textContent()).trim());
    await check(otherPerson);
  });
});

test.describe("a big group's ranking", () => {
  test("shows all 50 on a tap, and Others in the image @mobile", async ({
    page,
  }) => {
    await page.addInitScript(() => {
      Object.defineProperty(navigator, "share", { value: undefined });
      window.__drawn = "";
      const { fillText } = CanvasRenderingContext2D.prototype;
      CanvasRenderingContext2D.prototype.fillText = function (text, ...rest) {
        window.__drawn += text;
        return fillText.call(this, text, ...rest);
      };
    });
    await page.goto("/");
    await analyzeChat(page, crowdChat(50));

    const card = page
      .locator("section", { has: page.locator("#highlight-duel") })
      .last();
    await expect(card.getByRole("listitem")).toHaveCount(9);
    await expect(card.getByText("Others (42)")).toBeVisible();
    await card.getByRole("button", { name: "Show all (50)" }).click();
    // Others are listed one by one now, so their sum is gone.
    await expect(card.getByText("Others (42)")).toBeHidden();
    await expect(card.getByRole("listitem")).toHaveCount(50);
    await expect(card.getByRole("listitem").last()).toContainText(/50\s*P50/);
    await expect(card.getByRole("button", { name: /Show all/ })).toHaveCount(0);

    await page.evaluate(() => (window.__drawn = ""));
    const download = page.waitForEvent("download");
    await card.getByRole("button", { name: "Download Results" }).click();
    expect((await download).suggestedFilename()).toContain("highlight-duel");
    const drawn = (await page.evaluate(() => window.__drawn)).replace(
      /\s/g,
      "",
    );
    expect(drawn).toContain("Others(42)");
    expect(drawn).not.toContain("P9");
  });
});

test("the fun facts keep a very long name inside the card @mobile", async ({
  page,
}) => {
  await page.goto("/");
  await analyzeChat(page, crowdChat(3));
  const facts = page.locator("#fun-facts");
  await expect(facts.getByRole("heading").nth(1)).toHaveText(
    "Maximiliane Konstantinopolskaya-Featherstonehaugh",
  );
  // Nothing sticks out, and no name is cut off.
  expect(
    await facts.evaluate((el) => {
      const right = el.getBoundingClientRect().right;
      return [...el.querySelectorAll("article, article *")].filter(
        (child) =>
          child.getBoundingClientRect().right > right + 1 ||
          (child.scrollWidth > child.clientWidth + 1 &&
            getComputedStyle(child).display !== "inline"),
      ).length;
    }),
  ).toBe(0);
});

test.describe("the emoji, word and clock cards of a group", () => {
  const CARDS = ["clock", "emoji", "words"];
  /** The names a card shows: P1, P3 and so on. */
  const namesOn = async (card) =>
    new Set((await card.innerText()).match(/\bP\d+\b/g));

  test("show all 50 on a tap, and count the rest elsewhere @mobile", async ({
    page,
    otherPerson,
  }) => {
    const docs = await stubShareStore(page.context());
    await stubShareStore(otherPerson.context(), docs);
    await page.addInitScript(() => {
      Object.defineProperty(navigator, "share", { value: undefined });
      window.__drawn = "";
      const { fillText } = CanvasRenderingContext2D.prototype;
      CanvasRenderingContext2D.prototype.fillText = function (text, ...rest) {
        window.__drawn += text;
        return fillText.call(this, text, ...rest);
      };
    });
    await page.goto("/");
    await analyzeChat(page, crowdChat(50));

    for (const id of CARDS) {
      const card = page
        .locator("section", {
          has: page.locator(`#highlight-${id}`),
        })
        .last();
      await expect(card.getByText("+42 more")).toBeHidden();
      // P2 goes by a long name.
      expect((await namesOn(card)).size).toBe(7);
      await card.getByRole("button", { name: "Show all (50)" }).click();
      await expect.poll(async () => (await namesOn(card)).size).toBe(49);
      await expect(card.getByRole("button", { name: /Show all/ })).toHaveCount(
        0,
      );
      expect(
        await card.evaluate((el) => el.scrollWidth - el.clientWidth),
      ).toBeLessThanOrEqual(0);

      // The image has eight and says how many more, also when all are open.
      await page.evaluate(() => (window.__drawn = ""));
      const download = page.waitForEvent("download");
      await card.getByRole("button", { name: "Download Results" }).click();
      expect((await download).suggestedFilename()).toContain(`highlight-${id}`);
      const drawn = (await page.evaluate(() => window.__drawn)).replace(
        /\s/g,
        "",
      );
      expect(drawn).toContain("P8");
      expect(drawn).not.toContain("P9");
      expect(drawn).toContain("+42more");
      expect(drawn).not.toContain("Showall");
    }

    await page.getByRole("button", { name: "Create link and copy" }).click();
    const link = page.getByText(/\/s\/?#\S+$/);
    await expect(link).toBeVisible();
    await otherPerson.goto((await link.textContent()).trim());
    for (const id of CARDS) {
      const card = otherPerson.locator(`#highlight-${id}`);
      await expect(card.getByText("+42 more")).toBeVisible();
      expect((await namesOn(card)).size).toBe(7);
    }
    await expect(
      otherPerson.getByRole("button", { name: /Show all/ }),
    ).toHaveCount(0);
  });

  test("count the rest in the PDF's cards, where nothing opens", async ({
    page,
  }) => {
    await page.goto("/");
    await analyzeChat(page, crowdChat(50));
    // Near the download section the PDF's cards are drawn, off screen.
    await page.locator("#payButton").scrollIntoViewIfNeeded();
    const cards = page.locator("[data-pdf-split]");
    await expect(cards.getByText("+42 more")).toHaveCount(CARDS.length);
    for (const line of await cards.getByText("+42 more").all())
      await expect(line).toBeVisible();
    await expect(cards.getByText(/^Show all/)).toHaveCount(0);
  });

  test("show a group of eight without a button", async ({ page }) => {
    await page.goto("/");
    await analyzeChat(page, crowdChat(8));
    for (const id of CARDS)
      expect((await namesOn(page.locator(`#highlight-${id}`))).size).toBe(7);
    await expect(page.getByRole("button", { name: /Show all/ })).toHaveCount(0);
    await expect(page.getByText(/^\+\d+ more$/)).toHaveCount(0);
  });
});

test.describe("share link", () => {
  test("offers one button and no options", async ({ page }) => {
    await page.goto("/");
    await analyzeChat(page);

    // A link carries the whole analysis, so there is nothing to choose.
    await expect(
      page.getByRole("button", { name: "Create link and copy" }),
    ).toBeVisible();
    await expect(page.getByText("Full names")).toHaveCount(0);
    await expect(
      page.getByText("Show percentages only, no totals"),
    ).toHaveCount(0);
  });

  test("does not offer to pass someone else's chat on", async ({ page }) => {
    await page.goto("/s");
    await expect(
      page.getByRole("button", { name: /Create link and/ }),
    ).toHaveCount(0);
  });

  test("tells the visitor when a share link carries no key", async ({
    page,
  }) => {
    // No fragment means nothing to decrypt, which has to read as a dead link
    // rather than an empty page.
    await page.goto("/s");

    await expect(
      page.getByText("These results are not available"),
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: "Analyze my chat" }),
    ).toBeVisible();
  });

  test("keeps the decryption key out of everything but the fragment", async ({
    page,
  }) => {
    // A token that would be unmistakable if it showed up anywhere it should
    // not. The whole secret is in the fragment now, so look for the fragment.
    const TOKEN = "Zz9" + "A".repeat(77);
    const sent = [];
    page.on("request", (request) => {
      const referer = request.headers().referer || "";
      if ((request.url() + referer).includes(TOKEN)) sent.push(request.url());
    });

    await page.goto(`/s#${TOKEN}`);
    await expect(
      page.getByText("These results are not available"),
    ).toBeVisible();

    expect(sent).toEqual([]);
  });
});
