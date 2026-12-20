import { shallowRef } from "vue";
import { analyticsChat } from "~/composables/useAnalytics";
import { useLibrary } from "~/composables/useLibrary";
import type { ChatMessage } from "~/composables/useChatTool";
import { participantMessages } from "~/utils/utils";

/** Everyone who wrote with their message count, most messages first. */
export function chatPeopleCounts(
  messages: ChatMessage[] | null | undefined,
): { name: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const message of participantMessages(messages ?? [])) {
    counts.set(message.author, (counts.get(message.author) ?? 0) + 1);
  }
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .map(([name, count]) => ({ name, count }));
}

/** Everyone who wrote, most messages first: the order the dialog lists them. */
export function chatPeople(messages: ChatMessage[] | null | undefined) {
  return chatPeopleCounts(messages).map((person) => person.name);
}

/** What the question needs from a chat: its people, their counts, the total. */
export function peopleOf(messages: ChatMessage[] | null | undefined) {
  const list = chatPeopleCounts(messages);
  return {
    people: list.map((person) => person.name),
    counts: Object.fromEntries(
      list.map((person) => [person.name, person.count]),
    ),
    total: list.reduce((sum, person) => sum + person.count, 0),
  };
}

const plain = (name: string) => name.replace(/‎/g, "").trim();

/** `name` as it is spelled among `people`, or null when it isn't one of them. */
export function findPerson(people: string[], name: string | null | undefined) {
  if (!name) return null;
  return people.find((person) => plain(person) === plain(name)) ?? null;
}

/**
 * The answer "I'm not in this chat", where a page offers it (What should I
 * reply? helps people reply in chats they aren't in). No name is this.
 */
export const NOT_IN_CHAT = "\n";

interface Question {
  people: string[];
  /** Offer "I'm not in this chat" too. */
  outsider?: boolean;
  /** Each person's messages, for the list; the chat's total, read already. */
  counts?: Record<string, number>;
  total?: number;
  resolve: (_name: string | null) => void;
}

// Asked in the browser only, one question for the whole page.
const question = shallowRef<Question | null>(null);
/** Chats asked about in this tab, answered or skipped, by their people. */
const askedAbout = new Set<string>();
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
    counts,
    total,
    outsider = false,
    again = false,
  }: {
    people: string[];
    /** Offer "I'm not in this chat" too (it isn't saved with the chat). */
    outsider?: boolean;
    /** Ask even when the chat has a saved answer: the reader changes it. */
    again?: boolean;
    chatId?: string | null | Promise<string | null>;
    surface: string;
    sample?: boolean;
    counts?: Record<string, number>;
    total?: number;
  }): Promise<string | null> {
    if (!import.meta.client || sample || people.length < 2) return null;
    if (!dialogMounted) return null;

    const knownId = typeof chatId === "string" ? chatId : null;
    const saved = findPerson(people, library.chatById(knownId)?.me);
    if (saved && !again) return saved;

    // One question at a time: a second upload replaces the first's.
    question.value?.resolve(null);
    let mine: Question | null = null;
    const answer = await new Promise<string | null>((resolve) => {
      mine = { people, counts, total, outsider, resolve };
      question.value = mine;
    });
    if (question.value === mine) question.value = null;
    askedAbout.add(people.join("\n"));

    const picked = findPerson(people, answer);
    analyticsChat.meAnswered(!!picked, people.length, surface);
    if (answer === NOT_IN_CHAT && outsider) return NOT_IN_CHAT;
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

  /**
   * The answer saved with a chat already, without asking: a page shows the
   * chat from that side straight away, and asks (behind the results) only
   * when there is none.
   */
  function saved(people: string[], chatId: string | null | undefined) {
    return findPerson(people, library.chatById(chatId)?.me);
  }

  /**
   * Asks only when the answer isn't known, so the page can show the chat
   * first and take the answer when it comes (`onAnswer`, not for a skip).
   */
  function askBehind(
    options: Parameters<typeof ask>[0],
    onAnswer: (_name: string) => void,
  ) {
    void ask(options).then((name) => {
      if (name) onAnswer(name);
    });
  }

  return {
    ask,
    saved,
    askBehind,
    /** This chat was asked about in this tab already, answered or skipped. */
    asked: (people: string[]) => askedAbout.has(people.join("\n")),
    /** The question on screen, for the dialog. */
    question,
    answer: (name: string | null) => question.value?.resolve(name),
  };
}
