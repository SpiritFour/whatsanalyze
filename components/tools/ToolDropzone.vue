<template>
  <div class="tool-dropzone-wrapper">
    <!-- Technical Security Banner. The AI pages offer a cloud reading, so
         "zero cloud transmission" would be untrue there: they say what the
         cloud gets instead. Inside a ChatHero the hero says it once, above
         the box. -->
    <div v-if="!inChatHero" class="tech-spec-bar">
      <span class="pulse-dot"></span>
      <span class="mono-label">{{ t("toolDropzone.localEngine") }}</span>
      <span class="separator">•</span>
      <span class="mono-label">{{
        t(toolType === "ai" ? "toolDropzone.aiCloud" : "toolDropzone.zeroCloud")
      }}</span>
      <span class="separator">•</span>
      <span class="mono-label">{{
        t(
          toolType === "ai"
            ? "toolDropzone.aiTraining"
            : "toolDropzone.private",
        )
      }}</span>
    </div>

    <!-- The upload box every page shares (components/ChatUploadBox.vue) -->
    <ChatUploadBox
      ref="box"
      class="tool-dropzone"
      :surface="surface"
      :multiple="multiple"
      :loading="loading"
      :title="titleKey"
      :cta="cta || ctaKey"
      :offer-sample="offerSample"
      :current="currentChat"
      :error="errorMessage ?? ''"
      :error-html="fileFailed"
      :problem="problem"
      :messenger="messenger"
      :exclude-chat-id="library.idFor(shownChat?.messages)"
      library-source="picker"
      @files="handleFiles"
      @sample="loadSampleChat"
      @open="openSaved"
      @dismiss="emit('dismiss')"
    >
    </ChatUploadBox>

    <LibraryStatus
      v-if="hasLoadedFile && shownChat"
      :messages="shownChat.messages"
      :source="shownChat.source"
      :source-name="shownChat.sourceName"
      :sample="shownChat.sample"
      :surface="surface"
    />
  </div>
</template>

<script setup lang="ts">
import { computed, inject, ref, shallowRef } from "vue";
import { analyticsTools } from "~/composables/useAnalytics";
import {
  chatPeople,
  findPerson,
  peopleOf,
  useWhoAreYou,
} from "~/composables/useWhoAreYou";
import { useChatUpdate } from "~/composables/useChatUpdate";

const { t } = useI18n();
import {
  clearChatSession,
  loadChatSession,
  saveChatSession,
} from "~/utils/chatSession";
import {
  clearUpload,
  loadUpload,
  mediaForSelection,
  saveSelectedMedia,
  saveUpload,
} from "~/utils/uploadStore";
import {
  NO_CHAT_CHOSEN,
  TELEGRAM_JSON_REQUIRED,
  META_JSON_REQUIRED,
  parseChatFile,
  parseSharedFiles,
  useSharedChat,
  type ParsedChat,
  type ChatMessage,
  type ChatAttachment,
  type ChatSource,
} from "~/composables/useChatTool";
import { wrongFileOf, type WrongFile } from "~/utils/wrongFile";
import { participantMessages } from "~/utils/utils";
import { SAMPLE_CHAT_NAME, SAMPLE_CHAT_URL } from "~/utils/ai/sample";
import { chatMessenger } from "~/utils/messengers/supported";
import { cleanPath } from "~/utils/cleanPath";
import { useLibrary, type OpenedChat } from "~/composables/useLibrary";
import { analyzeInactivity } from "~/utils/inactivity";
import { analyzeMessages } from "~/utils/messageCounter";
import { analyzeWords } from "~/utils/wordCounter";
import { analyzeHeatmap } from "~/utils/chatHeatmap";
interface Props {
  toolType?:
    | "inactivity"
    | "messages"
    | "words"
    | "heatmap"
    | "ai"
    | "court"
    | "export_guide"
    | "pdf"
    | "viewer";
  // Replaces "Drop your WhatsApp chat export here" on a page about
  // another app.
  multiple?: boolean;
  // The app whose export steps the help shows: a SUPPORTED_MESSENGERS id.
  messenger?: string;
  // The box's title as a translation key, for a page that asks its own
  // question of a tool (who texts first, with the inactivity numbers).
  title?: string;
  // The button's text as a translation key, likewise.
  cta?: string;
  // Off where the sample chat has nothing to show (it has no voice notes).
  offerSample?: boolean;
  // "Which one is you?" also offers "I'm not in this chat" (What should I
  // reply? helps with chats the reader isn't in).
  notInChat?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  toolType: "inactivity",
  multiple: false,
  messenger: "whatsapp",
  notInChat: false,
  offerSample: true,
});

const inChatHero = inject("chatHero", false);

// `e` and `payload` below name the parameters of a TypeScript call signature.
// They are types, not variables, and only the TypeScript-aware no-unused-vars
// knows the difference — this project still lints with the base rule, which
// reported all three as unused and failed the pre-commit hook.
/* eslint-disable no-unused-vars */
const emit = defineEmits<{
  (
    e: "analyzed",
    payload: {
      analysis: unknown;
      messages: ChatMessage[];
      attachments: ChatAttachment[];
      source?: ChatSource;
      messenger?: ParsedChat["messenger"];
      /** The sample chat, whose AI readings were made in advance. */
      sample?: boolean;
      /** Which person the visitor is, once they said ("Which one is you?"). */
      me?: string | null;
    },
  ): void;
  (e: "reset"): void;
  /** The reader, answered after the chat went on screen. */
  (e: "me", name: string): void;
  /** The upload flow closed by the visitor, with no chat. */
  (e: "dismiss"): void;
}>();
/* eslint-enable no-unused-vars */

const box = ref<{ chooseFile: () => void } | null>(null);
const loading = ref(false);
const hasLoadedFile = ref(false);
const parsedMessageCount = ref(0);
const parseDurationMs = ref(0);
const errorMessage = ref<string | null>(null);
/** The error is about a file, and what it was where that shows (utils/wrongFile.js). */
const fileFailed = ref(false);
const problem = shallowRef<WrongFile | null>(null);
/** The chat on screen, for the saved-chat line under the box. */
const shownChat = shallowRef<{
  messages: ChatMessage[];
  source?: ChatSource;
  sourceName: string;
  sample: boolean;
} | null>(null);

const sharedChat = useSharedChat();
const library = useLibrary();
const whoAreYou = useWhoAreYou();
const chatUpdate = useChatUpdate();

/** The reader as saved with this chat, for a chat that isn't asked again. */
async function savedMe(messages: ParsedChat["messages"]) {
  await library.load();
  return findPerson(
    chatPeople(messages),
    library.chatById(library.idFor(messages))?.me,
  );
}
// This tool, as a saved chat remembers it ("/tools/inactivity/").
const toolPath = cleanPath(useRoute().path);
const surface = `tool_${props.toolType}`;
/** Pages that need the export's media after a reload or checkout. */
const keepsUpload = ["court", "pdf", "viewer"].includes(props.toolType);

/** A saved chat on screen here: remember this tool as the last one used. */
function noteShown(messages: ChatMessage[]) {
  void library.adopt(messages).then((id) => {
    if (id) void library.setLastTool(id, toolPath);
  });
}

/** The chat on screen below, named in the box. */
const currentChat = computed(() =>
  hasLoadedFile.value && shownChat.value
    ? {
        name: shownChat.value.sourceName,
        // a restored chat was not parsed now, so it has no time
        meta: parseDurationMs.value
          ? t("toolDropzone.messagesAnalyzedIn", {
              count: parsedMessageCount.value.toLocaleString(),
              time: parseDurationMs.value,
            })
          : t("toolDropzone.messagesRestored", {
              count: parsedMessageCount.value.toLocaleString(),
            }),
      }
    : null,
);

/** The box's title and button, named after what this tool gives. */
const titleKey = computed(
  () =>
    props.title ||
    (props.toolType === "export_guide"
      ? "uploadFlow.reportTitle"
      : `uploadFlow.titles.${props.toolType}`),
);
const ctaKey = computed(() =>
  ["ai", "pdf", "court", "viewer"].includes(props.toolType)
    ? `uploadFlow.ctas.${props.toolType}`
    : "uploadFlow.tryNow",
);

function clearError() {
  errorMessage.value = null;
  fileFailed.value = false;
  problem.value = null;
}

function triggerFileDialog() {
  clearError();
  box.value?.chooseFile();
}
// For the page: the AI page's "your turn" after the sample's reading, and
// its ?try=sample from a reading someone sent.
defineExpose({
  chooseFile: triggerFileDialog,
  loadSample: () => loadSampleChat(),
});

/**
 * Set as soon as the visitor picks a chat themselves. Restoring the chat from
 * earlier in the visit is asynchronous, and a file dropped right after the
 * page opened must not be replaced by the old chat when the restore lands.
 */
let visitorChose = false;

async function processInput(
  fileOrText: File | File[] | string,
  fileName = "WhatsApp Chat",
  // false when re-reading the export kept for this tab, which is no new upload
  track = true,
  sample = false,
) {
  if (track) visitorChose = true;
  loading.value = true;
  clearError();

  try {
    const upload = Array.isArray(fileOrText)
      ? await parseSharedFiles(fileOrText)
      : await parseChatFile(fileOrText);
    // A newer export of a saved chat: asked whether to add it to that chat,
    // which is then the chat shown and kept.
    const parsed = sample ? upload : await chatUpdate.offer(upload, surface);
    if (keepsUpload) {
      if (parsed.messenger && parsed.messenger !== "whatsapp") {
        await saveSelectedMedia(
          parsed.messages,
          parsed.attachments,
          parsed.source,
          parsed.messenger,
        );
      } else if (fileOrText instanceof File) {
        await saveUpload(fileOrText);
      } else {
        await clearUpload();
      }
    }
    // Signal's export names the chat that was picked from it.
    if (parsed.sourceName) fileName = parsed.sourceName;
    // The chat goes on screen at once, from the reader's side if that is
    // saved; otherwise "Which one is you?" is asked over the results, and
    // the answer written to the chat once its save below is done.
    let keptId: (_id: string | null) => void = () => {};
    const kept = new Promise<string | null>((resolve) => (keptId = resolve));
    const who = peopleOf(parsed.messages);
    const knownId = library.idFor(parsed.messages);
    // A reopened upload (not tracked) isn't asked again.
    const me = sample
      ? null
      : track
        ? whoAreYou.saved(who.people, knownId)
        : await savedMe(parsed.messages);
    showChat(parsed, fileName, {
      sample,
      me,
      // Saved on this device by default, the sample never. Started before
      // the page is handed the chat, so a page asking whether it's saved
      // (the AI page, for its readings) waits for the answer.
      beforeShow: () => {
        if (sample) {
          // It replaces whatever this tab had open.
          library.clearActive();
          return;
        }
        void library
          .keep({ ...parsed, sourceName: fileName }, { source: surface })
          .then((id) => {
            keptId(id);
            if (id) void library.setLastTool(id, toolPath);
          });
      },
    });
    // Kept for the tab, like the home page does: a full page load (the
    // round trip through Stripe Checkout, a reload) used to lose the chat on
    // every /tools page while the analyzer still had it.
    // The sample keeps its name across a reload; a real export's file name
    // (often the other person's) stays out of storage.
    saveChatSession(
      sample ? { ...parsed, sample, sourceName: fileName } : parsed,
    );
    if (track && !sample && !me) {
      whoAreYou.askBehind(
        {
          ...who,
          chatId: knownId ?? kept,
          surface,
          outsider: props.notInChat,
        },
        (name) => emit("me", name),
      );
    }
    if (!track) return;
    analyticsTools.analyzed(
      props.toolType,
      parsedMessageCount.value,
      parseDurationMs.value,
      chatMessenger(parsed),
      sample ? "sample" : "own_upload",
    );
  } catch (err) {
    // Closing the "which chat?" dialog is no failure.
    if (err instanceof Error && err.message === NO_CHAT_CHOSEN) return;
    const msg =
      err instanceof Error
        ? err.message
        : "Failed to parse WhatsApp chat export.";
    const files = [fileOrText].flat().filter((f) => f instanceof File);
    problem.value = await wrongFileOf(err, files);
    fileFailed.value = true;
    errorMessage.value = t(
      msg === META_JSON_REQUIRED
        ? "metaJsonRequired"
        : msg === TELEGRAM_JSON_REQUIRED
          ? "telegramJsonRequired"
          : sample
            ? "toolDropzone.sampleFailed"
            : "fileWrong",
    );
    analyticsTools.error(props.toolType, msg, problem.value?.kind);
  } finally {
    loading.value = false;
  }
}

/** Analyze a parsed chat for this tool and hand it to the page. */
function showChat(
  { messages, attachments, durationMs, source, messenger }: ParsedChat,
  fileName: string,
  {
    sample = false,
    me = null,
    beforeShow,
  }: {
    sample?: boolean;
    me?: string | null;
    beforeShow?: () => void;
  } = {},
) {
  if (!messages || messages.length === 0) {
    throw new Error(
      "No messages found. Open a WhatsApp TXT or ZIP, Signal main.jsonl, Telegram Desktop result.json, a Facebook Messenger or Instagram JSON or ZIP, or a LINE or KakaoTalk export.",
    );
  }

  let analysis: unknown;
  if (
    props.toolType === "ai" ||
    props.toolType === "court" ||
    props.toolType === "export_guide" ||
    props.toolType === "pdf" ||
    props.toolType === "viewer"
  ) {
    // These pages analyze on demand: the AI once the visitor has picked
    // where, the court PDF once it is downloaded. The export guide and the
    // PDF page only hand the chat on to the page that does the work, and the
    // viewer shows the chat itself.
    analysis = { messages };
  } else if (props.toolType === "messages") {
    analysis = analyzeMessages(messages, durationMs);
  } else if (props.toolType === "words") {
    analysis = analyzeWords(messages, durationMs);
  } else if (props.toolType === "heatmap") {
    analysis = analyzeHeatmap(messages, durationMs);
  } else {
    analysis = analyzeInactivity(messages, durationMs);
  }

  if (!analysis) {
    throw new Error(
      "Could not compute metrics: Chat contains no participant messages.",
    );
  }
  beforeShow?.();
  hasLoadedFile.value = true;
  // What the report below counts, not the raw line count: WhatsApp's own
  // notices are in `messages` but are nobody's message.
  parsedMessageCount.value = participantMessages(messages).length;
  parseDurationMs.value = durationMs;
  shownChat.value = { messages, source, sourceName: fileName, sample };

  // Cache in shared state for seamless transition to full analysis
  sharedChat.value = {
    messages,
    attachments,
    sourceName: fileName,
    source,
    messenger,
    ...(sample ? { sample } : {}),
  };

  emit("analyzed", {
    analysis,
    messages,
    attachments,
    source,
    messenger,
    ...(sample ? { sample } : {}),
    me,
  });
}

// The page is prerendered, so this input accepts a file before Vue hydrates
// it and that change event reaches no handler. Pick up whatever is already
// selected once there is one.
onMounted(async () => {
  // A file picked before the page hydrated came in through the box already.
  if (visitorChose) return;
  // The chat this visitor already has open, so they don't have to upload it
  // again: handed over in memory by another page in this visit, then the
  // tab's saved chat, then the copy kept for the tab (a chat that isn't
  // saved, or one from before a full page load where storage is refused).
  const restored: {
    messages: ChatMessage[];
    attachments?: unknown[];
    source?: ChatSource | null;
    sourceName?: string | null;
    sample?: boolean;
    messenger?: ParsedChat["messenger"];
    chat?: OpenedChat["chat"];
  } | null = sharedChat.value?.messages?.length
    ? sharedChat.value
    : ((await library.restoreActive()) ?? loadChatSession());
  if (visitorChose) return;

  // A live selected chat passed from a different tool may still have media.
  if (
    keepsUpload &&
    restored?.messenger &&
    restored.messenger !== "whatsapp" &&
    restored === sharedChat.value
  ) {
    await saveSelectedMedia(
      restored.messages,
      restored.attachments as ChatAttachment[],
      restored.source ?? undefined,
      restored.messenger,
    );
    if (visitorChose) return;
  }

  // Restore the conversation's selected media without opening the picker.
  let restoredMedia: ChatAttachment[] | undefined;
  let mediaMessenger: ParsedChat["messenger"];
  if (keepsUpload && (restored !== sharedChat.value || !restored)) {
    const kept = await loadUpload();
    if (visitorChose) return;
    const sources = restored?.chat?.sources ?? [restored?.source];
    if (kept?.selection && restored) {
      restoredMedia = mediaForSelection(
        kept.selection,
        restored.messages,
        restored.source,
      );
      if (restoredMedia) mediaMessenger = kept.selection.messenger ?? "signal";
    }
    const file = kept?.file;
    if (
      file &&
      (!restored ||
        sources.some(
          (source) =>
            !source || (source.name === file.name && source.size === file.size),
        ))
    ) {
      await processInput(file, file.name, false);
      return;
    }
  }

  if (!restored?.messages?.length || visitorChose) return;
  try {
    showChat(
      {
        messages: restored.messages,
        attachments:
          restoredMedia ?? ((restored.attachments ?? []) as ChatAttachment[]),
        durationMs: 0,
        source: restored.source ?? undefined,
        messenger: restored.messenger ?? mediaMessenger,
      },
      restored.sourceName ?? restored.source?.name ?? "WhatsApp Chat",
      {
        sample: !!restored.sample,
        // As saved with the chat, when it is a saved one.
        me:
          restored.chat?.me ??
          library.chatById(library.idFor(restored.messages))?.me ??
          null,
      },
    );
    if (!restored.sample) noteShown(restored.messages);
  } catch (err) {
    console.warn("Could not restore the previous chat:", err);
    clearChatSession();
  }
});

/** A saved chat picked in "Your chats", opened already by the box. */
async function openSaved(opened: OpenedChat) {
  visitorChose = true;
  clearError();
  const who = peopleOf(opened.messages);
  const me = whoAreYou.saved(who.people, opened.chat.id);
  try {
    showChat(
      {
        messages: opened.messages,
        attachments: opened.attachments,
        durationMs: 0,
        source: opened.source ?? undefined,
        messenger: opened.messenger,
      },
      opened.sourceName ?? opened.chat.title ?? "WhatsApp Chat",
      { me },
    );
    saveChatSession(opened);
    void library.setLastTool(opened.chat.id, toolPath);
    if (!me) {
      whoAreYou.askBehind(
        { ...who, chatId: opened.chat.id, surface, outsider: props.notInChat },
        (name) => emit("me", name),
      );
    }
  } catch (err) {
    errorMessage.value = err instanceof Error ? err.message : String(err);
  }
}

async function handleFiles(files: File[], method: "picker" | "drop") {
  const file = files[0];
  if (!file) return;
  const fileType = file.name.endsWith(".zip") ? "zip" : "txt";
  analyticsTools.fileUploaded(props.toolType, fileType, method);
  await processInput(files.length === 1 ? file : files, file.name);
}

async function loadSampleChat() {
  loading.value = true;
  clearError();
  analyticsTools.sampleLoaded(props.toolType);
  try {
    const response = await fetch(SAMPLE_CHAT_URL);
    if (!response.ok) {
      throw new Error(`sample_http_${response.status}`);
    }
    const text = await response.text();
    await processInput(text, SAMPLE_CHAT_NAME, true, true);
  } catch (err) {
    // The browser's own words for a request that failed ("Load failed",
    // "Failed to fetch") tell a visitor nothing; say what happened instead.
    errorMessage.value = t("toolDropzone.sampleFailed");
    analyticsTools.error(
      props.toolType,
      err instanceof Error ? err.message : "sample_failed",
    );
    loading.value = false;
  }
}
</script>

<style scoped lang="scss">
.tool-dropzone-wrapper {
  width: 100%;
  max-width: 640px;
  margin: 0 auto;
}

.tech-spec-bar {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 1rem;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 0.74rem;
  letter-spacing: 0.08em;
  // the section's own text colour, so it reads on the dark hero and on a
  // white section alike
  color: inherit;
  opacity: 0.65;
  text-transform: uppercase;
}

.pulse-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background-color: #21a68d;
  box-shadow: 0 0 8px #21a68d;
  animation: pulse-glow 2s infinite ease-in-out;
}

@keyframes pulse-glow {
  0%,
  100% {
    opacity: 1;
    transform: scale(1);
  }
  50% {
    opacity: 0.4;
    transform: scale(0.85);
  }
}

.separator {
  opacity: 0.55;
}
</style>
