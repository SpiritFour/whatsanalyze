import { shallowRef } from "vue";
import { analyticsLibrary } from "~/composables/useAnalytics";
import { useLibrary, type SavedChat } from "~/composables/useLibrary";
import type { ChatMessage, ChatSource } from "~/composables/useChatTool";

/** What the dialog shows: the saved chat, and what the export would add. */
interface Question {
  chat: SavedChat;
  added: number;
  /** When the last saved message was written. */
  since: number;
  /** People the export names differently: [its name, the saved name]. */
  renamed: [string, string][];
  resolve: (_update: boolean) => void;
}

// Asked in the browser only, one question for the whole page.
const question = shallowRef<Question | null>(null);
/** The dialog is on the page (SiteHeader mounts it); without it, never ask. */
let dialogMounted = false;
export const setChatUpdateMounted = (mounted: boolean) => {
  dialogMounted = mounted;
  if (!mounted) question.value?.resolve(false);
};

/**
 * "This is your chat with …": a newer export of a saved chat is added to it
 * instead of becoming a second chat (docs/saved-chats.md, "Updating a saved
 * chat"). Asked after the export is read and before its results show, since
 * the answer decides which messages those are.
 */
export function useChatUpdate() {
  const library = useLibrary();

  /**
   * The chat to show and keep for this upload: the saved chat with the new
   * messages added when the visitor says so, otherwise the upload as it is
   * (which is then saved as a chat of its own, as before).
   */
  async function offer<
    T extends {
      messages: ChatMessage[];
      source?: ChatSource | null;
      sample?: boolean;
    },
  >(upload: T, surface: string): Promise<T> {
    if (!import.meta.client || upload.sample || !upload.messages?.length) {
      return upload;
    }
    try {
      await library.load();
      // Nothing saved: nothing to update, and no library code to load.
      if (!library.chats.value.length) return upload;
      const lib = await import("~/utils/library");
      const found = await lib.findUpdate(
        library.chats.value,
        upload.messages,
        upload.source ?? null,
      );
      if (!found) return upload;

      // This export was added to the chat before (a reload re-reads it).
      if (found.merged) {
        const saved = await lib.readChat(found.chat.id);
        return saved ? { ...upload, messages: saved.messages } : upload;
      }
      if (!dialogMounted) return upload;

      // One question at a time: a second upload replaces the first's.
      question.value?.resolve(false);
      let mine: Question | null = null;
      const update = await new Promise<boolean>((resolve) => {
        mine = {
          chat: found.chat,
          added: found.added,
          since: found.since,
          renamed: Object.entries<string>(found.renamed).filter(
            ([name]) => !found.chat.aliases?.[name],
          ),
          resolve,
        };
        question.value = mine;
      });
      if (question.value === mine) question.value = null;
      if (!update) {
        analyticsLibrary.updated(surface, "separate", 0);
        return upload;
      }

      const done = await lib.updateSavedChat(found.chat.id, upload, {
        now: Date.now(),
      });
      if (!done) return upload;
      await library.refresh();
      analyticsLibrary.updated(surface, "updated", done.added);
      return { ...upload, messages: done.messages };
    } catch (error) {
      // Saved as a chat of its own, as before: nothing saved was touched.
      console.warn("Could not update the saved chat:", error);
      return upload;
    }
  }

  return {
    offer,
    /** The question on screen, for the dialog. */
    question,
    answer: (update: boolean) => question.value?.resolve(update),
  };
}
