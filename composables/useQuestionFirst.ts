import { computed } from "vue";
import type { ChatMessage } from "~/composables/useChatTool";
import { chatFingerprint } from "~/utils/chatFingerprint";

/** A question picked before the upload, as asked. */
export interface AskedQuestion {
  id: string;
  text: string;
  /** The AI has answered it. */
  answered?: boolean;
}

interface Asked {
  questions: AskedQuestion[];
  /** The chat they are about (chatFingerprint), once it is uploaded. */
  chat: string | null;
  /** That is the sample: their own chat, uploaded next, takes over. */
  sample?: boolean;
  /** The one last put to the AI. */
  asking?: string;
}

const KEY = "whatsanalyze_questions";

/**
 * "Question first" (utils/questionFirst.js): whether this device sees it, and
 * what the visitor asked before uploading. The questions are personal, so
 * they stay in the tab's sessionStorage, which outlives the way through
 * Stripe, and never reach analytics.
 */
export function useQuestionFirst() {
  const on = useState("question_first", () => false);
  const asked = useState<Asked | null>("question_first_asked", () => null);

  function keep(next: Asked | null) {
    asked.value = next;
    try {
      if (next) sessionStorage.setItem(KEY, JSON.stringify(next));
      else sessionStorage.removeItem(KEY);
    } catch {
      // Storage blocked: kept until the page goes.
    }
  }

  /** What an earlier page of this tab kept. */
  function restore() {
    try {
      asked.value = JSON.parse(sessionStorage.getItem(KEY) ?? "null");
    } catch {
      // Unreadable or blocked: start without.
    }
  }

  /** Picked in the upload flow, for the next chat; none for a group chat. */
  const choose = (questions: AskedQuestion[]) =>
    keep(questions.length ? { questions, chat: null } : null);

  /** The chat uploaded next is the one they were asked about. */
  function bind(messages: ChatMessage[], sample = false) {
    if (!on.value || !asked.value) return;
    if (asked.value.chat && !asked.value.sample) return;
    keep({
      questions: asked.value.questions.map(({ id, text }) => ({ id, text })),
      chat: chatFingerprint({ chatObject: messages }),
      sample,
    });
  }

  const all = computed(() => (on.value ? (asked.value?.questions ?? []) : []));

  /** The questions about this chat, or null. */
  const forChat = (messages?: ChatMessage[]) =>
    all.value.length &&
    asked.value?.chat &&
    asked.value.chat === chatFingerprint({ chatObject: messages })
      ? all.value
      : null;

  function ask(id: string) {
    if (asked.value) keep({ ...asked.value, asking: id });
  }

  /** The question about this chat last put to the AI, or null. */
  const asking = (messages?: ChatMessage[]) =>
    forChat(messages)?.find((q) => q.id === asked.value?.asking) ?? null;

  function answered(id: string) {
    if (!asked.value) return;
    keep({
      ...asked.value,
      questions: asked.value.questions.map((q) =>
        q.id === id ? { ...q, answered: true } : q,
      ),
    });
  }

  return { on, all, restore, choose, bind, forChat, ask, asking, answered };
}
