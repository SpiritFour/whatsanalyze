import type {
  ChatAttachment,
  ChatMessage,
  ChatSource,
  Messenger,
} from "~/composables/useChatTool";
import { isSignalUpload } from "~/composables/useChatTool";
import { streamKey } from "~/utils/library/identity";
import { messageAttachments } from "~/utils/messageAttachments";

/**
 * The export a visitor dropped on a court evidence page, kept for the tab.
 *
 * sessionStorage only holds the messages, so a reload, and every return from
 * Stripe Checkout, used to lose the media the exhibit index hashes. A
 * WhatsApp file contains one conversation. A Signal export can contain many:
 * cache only the selected conversation's media and original fingerprint.
 *
 * IndexedDB outlives the tab, sessionStorage does not: the file is stored
 * next to a token in sessionStorage, and a tab without that token (a new
 * visit) wipes whatever an earlier one left behind. The chat never leaves
 * the device either way.
 */
const DB_NAME = "whatsanalyze_upload";
const STORE = "files";
const KEY = "export";
const SESSION_KEY = "whatsanalyze_upload_session";

export interface SelectedMedia {
  source: ChatSource;
  stream: string;
  messenger?: Exclude<Messenger, "whatsapp">;
  attachments: ChatAttachment[];
}

type KeptUpload =
  | { file: File; selection?: undefined }
  | {
      file?: undefined;
      selection: SelectedMedia;
    };
interface StoredArchive {
  bytes: ArrayBuffer;
  name: string;
  type: string;
  lastModified: number;
}
type StoredUpload = (KeptUpload | { archive: StoredArchive }) & {
  token: string;
};

const open = (): Promise<IDBDatabase> =>
  new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => request.result.createObjectStore(STORE);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });

const run = async <T>(
  mode: "readonly" | "readwrite",
  // eslint-disable-next-line no-unused-vars -- a parameter of the type, not a binding
  action: (store: IDBObjectStore) => IDBRequest,
): Promise<T> => {
  const db = await open();
  try {
    return await new Promise<T>((resolve, reject) => {
      const request = action(db.transaction(STORE, mode).objectStore(STORE));
      request.onsuccess = () => resolve(request.result as T);
      request.onerror = () => reject(request.error);
    });
  } finally {
    db.close();
  }
};

async function save(kept: KeptUpload): Promise<void> {
  try {
    const token = crypto.randomUUID();
    const put = (upload: StoredUpload) =>
      run("readwrite", (store) => store.put(upload, KEY));
    try {
      await put({ token, ...kept });
    } catch (error) {
      // Some WebKit file pickers cannot persist their File directly.
      const file = kept.file;
      if (!file || (error as DOMException)?.name !== "UnknownError")
        throw error;
      await put({
        token,
        archive: {
          bytes: await file.arrayBuffer(),
          name: file.name,
          type: file.type,
          lastModified: file.lastModified,
        },
      });
    }
    sessionStorage.setItem(SESSION_KEY, token);
  } catch (err) {
    // The chat still works if storage is refused; media may need re-import.
    console.warn("Could not keep the upload for this tab:", err);
  }
}

export const saveUpload = (file: File) => save({ file });

export async function saveSelectedMedia(
  messages: ChatMessage[],
  attachments: ChatAttachment[],
  source: ChatSource | undefined,
  messenger: Exclude<Messenger, "whatsapp">,
): Promise<void> {
  // Never restore media against an unidentified archive.
  if (!source?.sha256) return clearUpload();
  const names = new Set(
    messages.flatMap(messageAttachments).map(({ fileName }) => fileName),
  );
  const media: ChatAttachment[] = [];
  for (const file of attachments) {
    let name = file.name;
    while (!names.has(name) && name.includes("/")) {
      name = name.slice(name.indexOf("/") + 1);
    }
    if (!names.has(name)) continue;
    try {
      const bytes =
        file.decompressedData ?? (await file.zipEntry?.async("uint8array"));
      if (bytes) media.push({ name, decompressedData: bytes });
    } catch {
      // Unreadable files stay missing rather than breaking the import.
    }
  }
  if (!media.length) return clearUpload();
  await save({
    selection: {
      source: { ...source },
      stream: streamKey(messages),
      messenger,
      attachments: media,
    },
  });
}

export function mediaForSelection(
  selection: SelectedMedia,
  messages: ChatMessage[],
  source?: ChatSource | null,
): ChatAttachment[] | undefined {
  if (
    source?.sha256 !== selection.source.sha256 ||
    streamKey(messages) !== selection.stream
  )
    return;
  const names = new Set(
    messages.flatMap(messageAttachments).map(({ fileName }) => fileName),
  );
  return selection.attachments.filter(({ name }) => names.has(name));
}

export async function loadUpload(): Promise<KeptUpload | null> {
  try {
    const stored = await run<StoredUpload | undefined>("readonly", (store) =>
      store.get(KEY),
    );
    if (!stored) return null;
    if (stored.token !== sessionStorage.getItem(SESSION_KEY)) {
      await clearUpload();
      return null;
    }
    if ("archive" in stored) {
      const { bytes, name, type, lastModified } = stored.archive;
      return { file: new File([bytes], name, { type, lastModified }) };
    }
    if (stored.file && (await isSignalUpload(stored.file))) {
      // Remove an all-chat archive left by an older build.
      await clearUpload();
      return null;
    }
    return stored.selection
      ? { selection: stored.selection }
      : { file: stored.file };
  } catch (err) {
    console.warn("Could not read the kept upload:", err);
    return null;
  }
}

export async function clearUpload(): Promise<void> {
  try {
    sessionStorage.removeItem(SESSION_KEY);
    await run("readwrite", (store) => store.delete(KEY));
  } catch (err) {
    console.warn("Could not clear the kept upload:", err);
  }
}
