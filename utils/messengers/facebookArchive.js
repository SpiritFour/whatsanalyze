import {
  FACEBOOK_HTML,
  FACEBOOK_JSON_REQUIRED,
  FACEBOOK_THREAD_FILE,
  facebookMediaPath,
  facebookTitle,
  parseFacebookShards,
  readFacebookExport,
} from "./facebook";
import { messageAttachments } from "../messageAttachments";

const filePath = (file) => file.webkitRelativePath || file.name;
const folderOf = (path) => path.slice(0, path.lastIndexOf("/") + 1);
const shardNumber = (path) =>
  Number(/message_(\d+)\.json$/i.exec(path)?.[1] ?? 0);

export function facebookExportFiles(names) {
  return names.filter(
    (name) =>
      !name.includes("__MACOSX/") &&
      !/(?:^|\/)your_instagram_activity\//i.test(name) &&
      (FACEBOOK_THREAD_FILE.test(name) ||
        /(?:^|\/)messages\.json$/i.test(name)),
  );
}

function mediaForChat(files, messages, folder) {
  const references = new Set(
    messages.flatMap(messageAttachments).map(({ fileName }) => fileName),
  );
  const exact = new Map();
  const aliases = new Map();
  for (const file of files) {
    const path = filePath(file);
    if (!path.startsWith(folder)) continue;
    const relative = path.slice(folder.length);
    for (const name of [path, relative]) {
      if (references.has(name)) exact.set(name, file);
    }
    let suffix = path;
    while (suffix.includes("/")) {
      suffix = suffix.slice(suffix.indexOf("/") + 1);
      if (references.has(suffix)) {
        aliases.set(suffix, aliases.has(suffix) ? null : file);
      }
    }
  }
  return [...references].flatMap((name) => {
    const file = exact.get(name) ?? aliases.get(name);
    return file ? [{ file, name }] : [];
  });
}

/**
 * Read shards one at a time for the picker and read the selected chat again
 * after the choice. Keep other threads' text and media out of the result.
 */
export async function importFacebookFiles(files, chooseChat, noChatChosen) {
  const byPath = new Map(files.map((file) => [filePath(file), file]));
  const knownLogs = facebookExportFiles([...byPath.keys()]);
  const logs = knownLogs.length
    ? knownLogs
    : [...byPath.keys()].filter(
        (path) =>
          /\.json$/i.test(path) &&
          !/(?:^|\/)your_instagram_activity\//i.test(path),
      );
  const chats = new Map();
  for (const path of logs) {
    const file = byPath.get(path);
    const thread = readFacebookExport(await file.text());
    if (!thread) continue;
    const folder = folderOf(path);
    // Some operating systems discard the folder paths when picking files.
    // Meta's thread_path can still identify numbered parts of the same chat.
    const threadPath = facebookMediaPath(
      thread.thread_path ?? thread.threadPath,
    );
    const id = FACEBOOK_THREAD_FILE.test(path)
      ? folder || threadPath || path
      : path;
    const chat = chats.get(id) ?? {
      id,
      title: facebookTitle(thread),
      isGroup: thread.participants.length > 2,
      messageCount: 0,
      messages: [],
      folder,
      shards: [],
    };
    chat.messageCount += thread.messages.length;
    chat.shards.push({ file, number: shardNumber(path) });
    chats.set(id, chat);
  }
  if (!chats.size) {
    if ([...byPath.keys()].some((path) => FACEBOOK_HTML.test(path))) {
      throw new Error(FACEBOOK_JSON_REQUIRED);
    }
    return null;
  }
  const picked = await chooseChat([...chats.values()]);
  if (!picked) throw new Error(noChatChosen);
  const shards = [];
  for (const { file } of picked.shards.sort((a, b) => b.number - a.number)) {
    const shard = readFacebookExport(await file.text());
    if (shard) shards.push(shard);
  }
  const messages = parseFacebookShards(shards);
  return {
    messenger: "facebook-messenger",
    title: picked.title,
    isGroup: picked.isGroup,
    messages,
    chatFile: picked.shards[0].file,
    shardCount: picked.shards.length,
    selectedMedia: mediaForChat(files, messages, picked.folder),
  };
}
