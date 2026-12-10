import { shallowRef } from "vue";
import { analyticsChat } from "~/composables/useAnalytics";
import { useLibrary } from "~/composables/useLibrary";
import type { ChatMessage } from "~/composables/useChatTool";
import { participantMessages } from "~/utils/utils";

/** Everyone who wrote, most messages first: the order the dialog lists them. */
export function chatPeople(messages: ChatMessage[] | null | undefined) {
  const counts = new Map<string, number>();
  for (const message of participantMessages(messages ?? [])) {
    counts.set(message.author, (counts.get(message.author) ?? 0) + 1);
  }
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .map(([name]) => name);
}

const plain = (name: string) => name.replace(/‎/g, "").trim();

/** `name` as it is spelled among `people`, or null when it isn't one of them. */
export function findPerson(people: string[], name: string | null | undefined) {
  if (!name) return null;
  return people.find((person) => plain(person) === plain(name)) ?? null;
}

interface Question {
  people: string[];
  resolve: (_name: string | null) => void;
}

// Asked in the browser only, one question for the whole page.
const question = shallowRef<Question | null>(null);
/** The dialog is on the page (SiteHeader mounts it); without it, never ask. */
let dialogMounted = false;
export const setWhoAreYouMounted = (mounted: boolean) => {
  dialogMounted = mounted;
  if (!mounted) question.value?.resolve(null);
};

/**
 * "Which one is you?", asked once per chat right after it is uploaded or
 * picked from the saved chats, in every upload box (ChatUploadBox mounts
 * the dialog). The answer is kept with the saved chat, where the chat view,
 * the PDF, the AI and Wrapped all read "me", so a chat is never asked twice.
 */
export function useWhoAreYou() {
  const library = useLibrary();

  /**
   * The reader's name in the chat: the saved answer when there is one,
   * otherwise asked. Null for a one-person chat, the sample, or a skip.
   *
   * `chatId` is the saved chat, or the save still under way for a new
   * upload: the answer is written to it once it exists.
   */
  async function ask({
    people,
    chatId,
    surface,
    sample = false,
  }: {
    people: string[];
    chatId?: string | null | Promise<string | null>;
    surface: string;
    sample?: boolean;
  }): Promise<string | null> {
    if (!import.meta.client || sample || people.length < 2) return null;
    if (!dialogMounted) return null;

    const knownId = typeof chatId === "string" ? chatId : null;
    const saved = findPerson(people, library.chatById(knownId)?.me);
    if (saved) return saved;

    // One question at a time: a second upload replaces the first's.
    question.value?.resolve(null);
    let mine: Question | null = null;
    const answer = await new Promise<string | null>((resolve) => {
      mine = { people, resolve };
      question.value = mine;
    });
    if (question.value === mine) question.value = null;

    const picked = findPerson(people, answer);
    analyticsChat.meAnswered(!!picked, people.length, surface);
    if (picked) {
      void Promise.resolve(chatId ?? null).then((id) => {
        if (!id) return;
        const spelled = findPerson(
          library.chatById(id)?.participants ?? [],
          picked,
        );
        if (spelled) void library.setMe(id, spelled);
      });
    }
    return picked;
  }

  return {
    ask,
    /** The question on screen, for the dialog. */
    question,
    answer: (name: string | null) => question.value?.resolve(name),
  };
}
