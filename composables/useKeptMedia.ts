import {
  parseChatFile,
  type ChatAttachment,
  type ChatMessage,
  type ChatSource,
  type Messenger,
} from "~/composables/useChatTool";
import { loadUpload, mediaForSelection } from "~/utils/uploadStore";

/** A chat put back on screen: from the library, or the copy kept for the tab. */
interface RestoredChat {
  messages: ChatMessage[];
  attachments?: ChatAttachment[];
  source?: ChatSource | null;
  messenger?: Messenger;
  chat?: { sources?: { name: string | null; size: number | null }[] };
}

/**
 * A chat restored after a full page load (a reload, the way back from
 * Stripe) has its messages but not its photos and voice messages. The
 * export kept for the tab (FileHandler) has them, if it is this chat's.
 */
export async function withKeptMedia<T extends RestoredChat>(
  restored: T,
): Promise<T> {
  const kept = await loadUpload();
  if (kept?.selection) {
    const attachments = mediaForSelection(
      kept.selection,
      restored.messages,
      restored.source,
    );
    return attachments
      ? {
          ...restored,
          attachments,
          messenger: restored.messenger ?? kept.selection.messenger ?? "signal",
        }
      : restored;
  }
  const file = kept?.file;
  if (!file) return restored;
  const sources = restored.chat?.sources ?? [restored.source];
  const same = sources.some(
    (source) => source?.name === file.name && source?.size === file.size,
  );
  if (!same) return restored;
  try {
    const { attachments } = await parseChatFile(file);
    return { ...restored, attachments };
  } catch (err) {
    console.warn("Could not read the kept export:", err);
    return restored;
  }
}
