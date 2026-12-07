import { markRaw, reactive } from "vue";

/**
 * Which chat to open, asked when an export holds more than one. Signal
 * exports every chat on the phone at once (utils/messengers/signal.js);
 * WhatsApp's export is always one chat and never asks.
 *
 * One dialog for the whole site (components/ChatChooser.vue, mounted by
 * SiteHeader), so every upload surface that goes through parseChatFile asks
 * the same way. Module state rather than useState: parseChatFile runs after
 * awaits, outside any component's setup.
 */
export interface ChooserChat {
  id: string;
  title: string;
  isGroup: boolean;
  messageCount?: number;
  messages: { date: Date; author: string | null }[];
}

interface ChooserState {
  /** Set by the dialog when it mounts; without it nobody is there to ask. */
  mounted: boolean;
  chats: ChooserChat[] | null;
  resolve: ((_chat: ChooserChat | null) => void) | null;
}

export const chatChooser = reactive<ChooserState>({
  mounted: false,
  chats: null,
  resolve: null,
});

/**
 * The chat the person picks, or null when they close the dialog. One chat
 * opens without asking. With multiple chats, wait for the dialog if an
 * import arrives before hydration (for example through the share target).
 */
export function chooseChat<T extends ChooserChat>(
  chats: T[],
): Promise<T | null> {
  if (chats.length <= 1) {
    return Promise.resolve(chats[0] ?? null);
  }
  // A second export dropped while the first still asks replaces the question.
  chatChooser.resolve?.(null);
  return new Promise((resolve) => {
    // markRaw: the dialog only lists them, and a deep proxy over every
    // message would cost the time it takes to wrap them.
    chatChooser.chats = chats.map((chat) => markRaw(chat));
    chatChooser.resolve = (picked) => {
      chatChooser.chats = null;
      chatChooser.resolve = null;
      // The caller's own object, never the reactive state's proxy of it: a
      // proxy can't be posted to a worker or stored in IndexedDB.
      resolve(chats.find((chat) => chat.id === picked?.id) ?? null);
    };
  });
}
