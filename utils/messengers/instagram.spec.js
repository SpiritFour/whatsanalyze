import JSZip from "jszip";
import {
  detectMessenger,
  importChatText,
  importFiles,
  importZip,
} from "./index";

const instagramThread = "your_instagram_activity/messages/inbox/weekend_1";
const facebookThread = "your_facebook_activity/messages/inbox/weekend_1";
const voice = "audio/voice.mp4";

function thread(title, content, extra = {}) {
  return {
    title,
    participants: [{ name: "Jo" }, { name: "Renée" }],
    messages: [
      { sender_name: "Jo", timestamp_ms: 1764590400000, content, ...extra },
    ],
  };
}

test("imports Instagram JSON using metadata when available and reads text-only exports", async () => {
  const data = thread("Weekend plans", "CafÃ© tomorrow?");
  const text = JSON.stringify(data);
  expect(detectMessenger(text, `${instagramThread}/message_1.json`)).toBe(
    "instagram",
  );
  const result = await importChatText(
    JSON.stringify({ ...data, thread_path: instagramThread }),
  );
  expect(result).toMatchObject({
    messenger: "instagram",
    messages: [{ author: "Jo", message: "Café tomorrow?" }],
  });
  const standalone = await importChatText(text);
  expect(standalone.messages[0].message).toBe("Café tomorrow?");
});

test("identifies an extracted Instagram log from a local audio reference", async () => {
  const result = await importChatText(
    JSON.stringify(
      thread("Weekend plans", "", {
        audio_files: [{ uri: `${instagramThread}/${voice}` }],
      }),
    ),
  );
  expect(result).toMatchObject({
    messenger: "instagram",
    messages: [{ message: `<attached: voice ${instagramThread}/${voice}>` }],
  });
});

test("selects one chat and its own audio when Instagram and Messenger exports share an archive", async () => {
  const zip = new JSZip();
  for (const [folder, title] of [
    [instagramThread, "Instagram weekend"],
    [facebookThread, "Messenger weekend"],
  ]) {
    zip.file(
      `Export/${folder}/message_1.json`,
      JSON.stringify(
        thread(title, "New message", { audio_files: [{ uri: voice }] }),
      ),
    );
    zip.file(`Export/${folder}/${voice}`, title);
  }
  zip.file(
    `Export/${instagramThread}/message_2.json`,
    JSON.stringify({
      ...thread("Instagram weekend", "Old message"),
      messages: [
        {
          sender_name: "Renée",
          timestamp_ms: 1764590000000,
          content: "Old message",
        },
      ],
    }),
  );

  const instagram = await importZip(zip, {
    chooseChat: async (chats) => {
      expect(chats.map(({ messenger }) => messenger)).toEqual([
        "instagram",
        "facebook-messenger",
      ]);
      return chats[0];
    },
  });
  expect(instagram.messages[0].message).toBe("Old message");
  expect(instagram.selectedMedia).toHaveLength(1);
  expect(instagram.selectedMedia[0].name).toBe(voice);
  expect(await instagram.media[0].async("string")).toBe("Instagram weekend");

  const facebook = await importZip(zip, {
    chooseChat: async (chats) => chats[1],
  });
  expect(facebook.messenger).toBe("facebook-messenger");
  expect(await facebook.media[0].async("string")).toBe("Messenger weekend");
});

test("keeps the platform when importing loose Instagram files with their paths", async () => {
  const file = (name, body) => ({
    name: name.split("/").at(-1),
    webkitRelativePath: name,
    text: async () => body,
  });
  const audio = file(`${instagramThread}/${voice}`, "audio");
  const result = await importFiles([
    file(
      `${instagramThread}/message_1.json`,
      JSON.stringify(
        thread("Weekend plans", "Hello", { audio_files: [{ uri: voice }] }),
      ),
    ),
    audio,
  ]);
  expect(result.messenger).toBe("instagram");
  expect(result.selectedMedia).toEqual([{ file: audio, name: voice }]);
});
