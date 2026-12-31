import JSZip from "jszip";
import { importChatText, importZip, pickChatFile } from "./index";
import { isKakaoTalkExport } from "./kakaotalk";

const lines = (...rows) => rows.join("\n");
const summary = (chat) =>
  chat.messages.map((m) => [
    `${m.date.getFullYear()}-${m.date.getMonth() + 1}-${m.date.getDate()} ${m.date.getHours()}:${String(m.date.getMinutes()).padStart(2, "0")}`,
    m.author,
    m.message,
  ]);

test("recognises KakaoTalk's header, saved line and Mac CSV", () => {
  expect(isKakaoTalkExport("Emma 님과 카카오톡 대화\n")).toBe(true);
  expect(isKakaoTalkExport("Talk_2026.3.16\nDate Saved : x\n")).toBe(true);
  expect(isKakaoTalkExport("Date,User,Message\n")).toBe(true);
  expect(isKakaoTalkExport("14/03/2026, 10:15 - Emma: 카카오톡 대화")).toBe(
    false,
  );
});

test("reads Android's Korean dates and the older time-first lines", async () => {
  const chat = await importChatText(
    lines(
      "Emma 님과 카카오톡 대화",
      "저장한 날짜 : 2026년 3월 16일 오후 11:30",
      "",
      "2026년 3월 14일 오전 12:01, Emma : 안녕",
      "오후 7:12, 2026년 3월 14일, 지훈 : 사진",
      "2026년 3월 14일 오후 7:13, Emma님이 나갔습니다.",
    ),
  );
  expect(chat).toMatchObject({ messenger: "kakaotalk", title: "Emma" });
  expect(summary(chat)).toEqual([
    ["2026-3-14 0:01", "Emma", "안녕"],
    ["2026-3-14 19:12", "지훈", "<image omitted>"],
    ["2026-3-14 19:13", "System", "Emma님이 나갔습니다."],
  ]);
});

test("reads the English phone export", async () => {
  const chat = await importChatText(
    lines(
      "KakaoTalk Chats with Alice",
      "Date Saved : Mar 16, 2026 at 10:00 PM",
      "",
      "Saturday, March 14, 2026",
      "March 14, 2026 at 6:49 AM, Alice : hi",
      "March 14, 2026, 6:50 PM, Bob : 3 photos",
      "a line that starts with March 14, 2026 at 7:00 PM is text",
    ),
  );
  expect(summary(chat)).toEqual([
    ["2026-3-14 6:49", "Alice", "hi"],
    [
      "2026-3-14 18:50",
      "Bob",
      "<image omitted>\na line that starts with March 14, 2026 at 7:00 PM is text",
    ],
  ]);
});

test("reads the Mac CSV with quoted line breaks", async () => {
  const chat = await importChatText(
    'Date,User,Message\r\n2026-03-14 06:49:00,"Alice","hi, ""you""\nthere"\r\n2026-03-14 06:50:00,"Bob","이모티콘"\r\n',
  );
  expect(chat.title).toBe("KakaoTalk chat");
  expect(summary(chat)).toEqual([
    ["2026-3-14 6:49", "Alice", 'hi, "you"\nthere'],
    ["2026-3-14 6:50", "Bob", "<sticker omitted>"],
  ]);
  expect(pickChatFile(["photo.jpg", "Talk.csv"])).toBe("Talk.csv");
});

test("keeps the seconds an export has, and says when it has none", async () => {
  const times = async (text) =>
    (await importChatText(text)).messages.map((m) => [
      m.date.getSeconds(),
      m.hasSeconds,
    ]);
  expect(
    await times(
      'Date,User,Message\n2026-03-14 06:49:07,"Alice","hi"\n2026-03-14 06:50:00,"Bob","hey"\n',
    ),
  ).toEqual([
    [7, true],
    [0, true],
  ]);
  expect(
    await times(
      lines(
        "Emma 님과 카카오톡 대화",
        "저장한 날짜 : 2026. 3. 16. 오후 11:30",
        "",
        "2026. 3. 14. 오후 7:12, Emma : 안녕",
      ),
    ),
  ).toEqual([[0, false]]);
});

test("keeps the media of an export zipped with its files", async () => {
  const zip = new JSZip();
  zip.file(
    "KakaoTalkChats.txt",
    lines(
      "Emma 님과 카카오톡 대화",
      "저장한 날짜 : 2026. 3. 16. 오후 11:30",
      "",
      "2026. 3. 14. 오후 7:12, Emma : 2026-03-14-19-12-00.jpg",
    ),
  );
  zip.file("2026-03-14-19-12-00.jpg", "x");
  const chat = await importZip(
    await JSZip.loadAsync(await zip.generateAsync({ type: "uint8array" })),
  );
  expect(chat.messages[0]).toMatchObject({
    message: "<attached: 2026-03-14-19-12-00.jpg>",
    attachment: { fileName: "2026-03-14-19-12-00.jpg" },
  });
  expect(chat.media.map((file) => file.name)).toEqual([
    "2026-03-14-19-12-00.jpg",
  ]);
});
