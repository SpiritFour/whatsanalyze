import { detectMessenger, importChatText } from "./index";
import { isLineExport } from "./line";

const T = "\t";
const lines = (...rows) => rows.join("\n");

test("recognises LINE's export by its header, not WhatsApp's", () => {
  expect(isLineExport("\uFEFF[LINE] Chat history with Emma\r\n")).toBe(true);
  expect(isLineExport("[3/14/26, 10:15:00] Emma: [LINE] hi")).toBe(false);
  expect(detectMessenger("14/03/2026, 10:15 - Emma: hi")).toBe("whatsapp");
});

test("reads Japanese 12-hour times and the chat's name", async () => {
  const chat = await importChatText(
    lines(
      "[LINE] 春香とのトーク履歴",
      "保存日時：2026/03/16 22:10",
      "",
      "2026/03/14(土)",
      `午前0:05${T}春香${T}[写真]`,
      `午後7:42${T}蓮${T}了解`,
      `午後12:00${T}${T}春香がメッセージの送信を取り消しました`,
    ),
  );
  expect(chat).toMatchObject({ messenger: "line", title: "春香" });
  expect(
    chat.messages.map((m) => [m.date.getHours(), m.author, m.message]),
  ).toEqual([
    [0, "春香", "<image omitted>"],
    [19, "蓮", "了解"],
    [12, "春香", "This message was deleted"],
  ]);
});

test("reads day-first dates, and Thai Buddhist-era years", async () => {
  const chat = await importChatText(
    lines(
      "[LINE] ประวัติการแชทกับ Ploy",
      "",
      "วันเสาร์, 04/03/2569",
      `10:15${T}Ploy${T}[สติกเกอร์]`,
      `10:16${T}Arm${T}สวัสดี`,
    ),
  );
  expect(chat.title).toBe("Ploy");
  const [first] = chat.messages;
  expect([
    first.date.getFullYear(),
    first.date.getMonth() + 1,
    first.date.getDate(),
  ]).toEqual([2026, 3, 4]);
  expect(first.message).toBe("<sticker omitted>");
});

test("tells day-first from month-first by a day over 12", async () => {
  const chat = await importChatText(
    lines(
      "[LINE] Chat history with Emma",
      "",
      "Fri, 03/04/2026",
      `10:15${T}Emma${T}one`,
      "Mon, 20/04/2026",
      `10:15${T}Emma${T}two`,
    ),
  );
  expect(chat.messages.map((m) => m.date.getMonth() + 1)).toEqual([4, 4]);
});

test("keeps lines that continue a message without quotes", async () => {
  const chat = await importChatText(
    lines(
      "[LINE] Chat history with Emma",
      "",
      "2026.03.14 Saturday",
      `10:15${T}Emma${T}first`,
      "second",
    ),
  );
  expect(chat.messages[0].message).toBe("first\nsecond");
});

test("refuses an export without messages", async () => {
  await expect(
    importChatText(
      "[LINE] Chat history with Emma\nSaved on: 2026/03/14 10:00\n",
    ),
  ).rejects.toThrow("no_messages");
});
