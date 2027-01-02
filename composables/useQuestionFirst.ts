import { computed } from "vue";
import type { ChatMessage } from "~/composables/useChatTool";
import { chatPeople } from "~/composables/useWhoAreYou";
import { useLibrary } from "~/composables/useLibrary";
import { chatFingerprint } from "~/utils/chatFingerprint";
import {
  askNote,
  fitsGroup,
  freeNote,
  freeState,
  freeUsed,
  keepFreeUsed,
  questionText,
  utcDay,
} from "~/utils/questionFirst";

/** A question picked before the upload, as asked. */
export interface AskedQuestion {
  id: string;
  /** As the AI gets it: never with the other person's name. */
  text: string;
  /** The AI has answered it. */
  answered?: boolean;
}

/** One for the reader, by name once that is known. */
export interface ShownQuestion extends AskedQuestion {
  shown: string;
}

interface Asked {
  questions: AskedQuestion[];
  /** The chat they are about (chatFingerprint), once it is uploaded. */
  chat: string | null;
  /** That is the sample: their own chat, uploaded next, takes over. */
  sample?: boolean;
  /** What the other person is called (callName), once known; "" for none. */
  name?: string;
  /** The one last put to the AI. */
  asking?: string;
}

/** How far someone got in the upload flow, to go on from there. */
export interface UploadDraft {
  /** A RELATIONSHIPS id; "" before they said. */
  who: string;
  /** Who "someone else" is, as typed; only ever kept here. */
  other?: string;
  picked: string[];
  own: string;
  /** A SUPPORTED_MESSENGERS id. */
  app: string;
  step: number;
}

const KEY = "whatsanalyze_questions";
const DRAFT_KEY = "whatsanalyze_questions_draft";

/**
 * "Question first" (utils/questionFirst.js): whether this device sees it, and
 * what the visitor asked before uploading. The questions are personal, so
 * they stay in the tab's sessionStorage, which outlives the way through
 * Stripe, and with the saved chat on this device, for coming back another
 * day (forgotten with it). They never reach analytics.
 */
export function useQuestionFirst() {
  const on = useState("question_first", () => false);
  const asked = useState<Asked | null>("question_first_asked", () => null);
  /** In the tab only, until their own chat is uploaded. */
  const draft = useState<UploadDraft | null>(
    "question_first_draft",
    () => null,
  );
  const used = useState("question_first_free", () => ({
    total: 0,
    day: "",
    today: "",
  }));
  const library = useLibrary();
  const { $i18n } = useNuxtApp();
  const t = (key: string, named: Record<string, unknown> = {}) =>
    $i18n.t(key, named);

  function keep(next: Asked | null) {
    asked.value = next;
    try {
      if (next) sessionStorage.setItem(KEY, JSON.stringify(next));
      else sessionStorage.removeItem(KEY);
    } catch {
      // Storage blocked: kept until the page goes.
    }
  }

  function keepDraft(next: UploadDraft | null) {
    draft.value = next;
    try {
      if (next) sessionStorage.setItem(DRAFT_KEY, JSON.stringify(next));
      else sessionStorage.removeItem(DRAFT_KEY);
    } catch {
      // Storage blocked: kept until the page goes.
    }
  }

  /** On to the file, with what was picked before, if anything. */
  function toFile() {
    keepDraft({
      who: "",
      picked: [],
      own: "",
      app: "whatsapp",
      ...draft.value,
      step: 3,
    });
  }

  /** What an earlier page of this tab kept. */
  function restore() {
    try {
      asked.value = JSON.parse(sessionStorage.getItem(KEY) ?? "null");
      draft.value = JSON.parse(sessionStorage.getItem(DRAFT_KEY) ?? "null");
    } catch {
      // Unreadable or blocked: start without.
    }
  }

  /** Picked in the upload flow, for the next chat; may be none. */
  const choose = (questions: AskedQuestion[]) =>
    keep(questions.length ? { questions, chat: null } : null);

  /** The chat uploaded next is the one they were asked about. */
  function bind(messages: ChatMessage[], sample = false) {
    if (!on.value) return;
    if (!sample) keepDraft(null);
    if (!asked.value) return;
    if (asked.value.chat && !asked.value.sample) return;
    // Asked about one person, but it is a group after all.
    const many = !sample && chatPeople(messages).length > 2;
    const questions = asked.value.questions.filter(
      (q) => !many || fitsGroup(q.id),
    );
    if (!questions.length) {
      keep(null);
      return;
    }
    keep({
      questions: questions.map((q) => ({ ...q, answered: false })),
      chat: chatFingerprint({ chatObject: messages }),
      sample,
    });
    if (!sample) void save(messages);
  }

  /** With the saved chat, once its own save is done; not for an unsaved one. */
  async function save(messages: ChatMessage[]) {
    const questions = asked.value?.questions;
    const id = await library.savedIdFor(messages);
    if (id && questions) await library.setQuestions(id, questions);
  }

  const withNames = (questions: AskedQuestion[], name = ""): ShownQuestion[] =>
    questions.map((q) => ({
      ...q,
      shown: questionText(q.id, t, { name }) || q.text,
    }));

  const all = computed(() =>
    on.value ? withNames(asked.value?.questions ?? [], asked.value?.name) : [],
  );

  const isAsked = (messages?: ChatMessage[]) =>
    !!asked.value?.chat &&
    asked.value.chat === chatFingerprint({ chatObject: messages });

  /** The questions about this chat, from this visit or an earlier one, or null. */
  function forChat(messages?: ChatMessage[]): ShownQuestion[] | null {
    if (!on.value || !messages?.length) return null;
    if (isAsked(messages)) return all.value.length ? all.value : null;
    const saved = library.chatById(library.idFor(messages))?.questions;
    return saved?.length ? withNames(saved) : null;
  }

  /** This chat is on screen: its questions are the ones the pages show. */
  function show(messages: ChatMessage[], name: string) {
    if (isAsked(messages)) {
      if (asked.value!.name !== name) keep({ ...asked.value!, name });
      return;
    }
    const questions = library.chatById(library.idFor(messages))?.questions;
    if (!questions?.length) return;
    keep({ questions, chat: chatFingerprint({ chatObject: messages }), name });
  }

  function ask(id: string) {
    if (asked.value) keep({ ...asked.value, asking: id });
  }

  /** The question about this chat last put to the AI, or null. */
  const asking = (messages?: ChatMessage[]) =>
    forChat(messages)?.find((q) => q.id === asked.value?.asking) ?? null;

  function answered(id: string, messages?: ChatMessage[] | null) {
    if (!asked.value) return;
    keep({
      ...asked.value,
      questions: asked.value.questions.map((q) =>
        q.id === id ? { ...q, answered: true } : q,
      ),
    });
    if (messages && !asked.value.sample) void save(messages);
  }

  function readFree() {
    used.value = { ...freeUsed(), today: utcDay() };
  }

  /** A free question was answered; with 0, there is none left today. */
  function countFree(count = 1) {
    if (!on.value) return;
    keepFreeUsed({ total: freeUsed().total + count, day: utcDay() });
    readFree();
  }

  return {
    on,
    all,
    draft,
    keepDraft,
    toFile,
    restore,
    choose,
    bind,
    forChat,
    show,
    ask,
    asking,
    answered,
    readFree,
    countFree,
    /** Whether the next question is "free", free "tomorrow" or needs "pro". */
    free: computed(() => freeState(used.value, used.value.today)),
    freeNote: computed(() => freeNote(used.value, t, used.value.today)),
    /** What a tap that asks costs (askNote). */
    askNote: computed(() => askNote(used.value, t, used.value.today)),
  };
}
