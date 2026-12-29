<template>
  <!-- The upload box every page shares (components/ChatUploadBox.vue), with
       the chats saved on this device in it. Wrapped reads the file itself:
       the story's worker, below. `inPlace`: only its upload flow, over
       somebody else's story, open at the export steps with no sample. -->
  <ChatUploadBox
    ref="box"
    input-id="dropzone-file"
    surface="wrapped"
    title="uploadFlow.titles.wrapped"
    cta="uploadFlow.ctas.wrapped"
    sample-label="uploadFlow.sampleWrapped"
    library-source="wrapped"
    :loading="isLoading"
    :error="openFailed || (sampleFailed ? t('upload.sampleFailed') : '')"
    :problem="problem"
    :messenger="messenger.id"
    :offer-sample="!inPlace"
    :flow-only="inPlace"
    :flow-start="inPlace ? 2 : 1"
    :flow-trigger="inPlace ? 'make_yours' : undefined"
    @files="openFiles"
    @sample="openSample('button')"
    @open="openSaved"
    @dismiss="emit('dismiss')"
  >
  </ChatUploadBox>

  <div
    v-if="isLoading"
    class="fixed inset-0 z-[60] flex flex-col items-center justify-center gap-4 bg-black/85 text-center"
    role="status"
  >
    <span class="text-6xl loading-emoji">🎁</span>
    <p class="text-xl font-extrabold text-white">
      {{ $t("upload.wrapping") }}
    </p>
    <p class="text-sm text-gray-300">{{ $t("upload.noServerUpload") }}</p>
  </div>

  <WrappedSubscriptionPaywall
    :open="showPaywall"
    @close="showPaywall = false"
  />
</template>

<script lang="ts" setup>
import { onMounted, ref, shallowRef, watch } from "vue";
import {
  messengerQuery,
  type getSupportedMessenger,
} from "~/utils/messengers/supported";
import { storeToRefs } from "pinia";
import { sendFile, sendMessages } from "~/assets/workers";
import { useStatsStore } from "~/stores/wrapped/stats";
import { useSubscriptionStore } from "~/stores/subscription";
import { useUploadAccessStore } from "~/stores/wrapped/uploadAccessStore";
import { analyticsChat, analyticsWrapped } from "~/composables/useAnalytics";
import {
  isStructuredChatUpload,
  isZipFile,
  NO_CHAT_CHOSEN,
  TELEGRAM_JSON_REQUIRED,
  META_JSON_REQUIRED,
  parseChatFile,
  parseSharedFiles,
  useSharedChat,
  type Messenger,
  type ParsedChat,
} from "~/composables/useChatTool";
import { mightBeMetaArchive } from "~/utils/messengers";
import { chatMessenger } from "~/utils/messengers/supported";
import { listZipEntryNames, readZipChatText } from "~/utils/zipChatText";
import { useLibrary, type OpenedChat } from "~/composables/useLibrary";
import { peopleOf, useWhoAreYou } from "~/composables/useWhoAreYou";
import type { ChatMessage } from "~/composables/useChatTool";
import { getTargetYear } from "~/utils/wrapped/dateUtils";
import { uploadErrorCode } from "~/utils/wrapped/uploadError";
import {
  asZipIfNamedAsText,
  describeFileForAnalytics,
  firstLineShape,
  withRecognizedName,
} from "~/utils/fileKind";
import { wrongFileOf, type WrongFile } from "~/utils/wrongFile";
import { WRAPPED_PAYWALL_ENABLED } from "~/config/wrapped";
import { useWrappedSample } from "~/composables/useWrappedSample";
import type { AiCardKind } from "~/utils/wrapped/aiCards";
import { arrivalRef } from "~/utils/wrapped/pictureTest";
import {
  expectWrappedChat,
  rememberWrappedChat,
} from "~/utils/wrapped/picture";
const localePath = useLocalePath();
const props = defineProps<{
  messenger: ReturnType<typeof getSupportedMessenger>;
  /** Over somebody else's story: the upload flow alone (pages/wrapped/results.vue). */
  inPlace?: boolean;
}>();
const emit = defineEmits<{
  /** The upload flow closed with no chat. */
  dismiss: [];
}>();
const { t } = useI18n();
const WHOLE_ZIP_LIMIT = 200 * 1024 * 1024;
const library = useLibrary();
const whoAreYou = useWhoAreYou();
const sharedChat = useSharedChat();

const statsStore = useStatsStore();
const subscriptionStore = useSubscriptionStore();
const uploadAccessStore = useUploadAccessStore();

const { result, isLoading, me } = storeToRefs(statsStore);
const { loadSample, sampleFailed } = useWrappedSample();
/** An upload or saved chat that didn't open: said, not just logged. */
const openFailed = ref("");
/** What was picked instead of a chat, where it shows (utils/wrongFile.js). */
const problem = shallowRef<WrongFile | null>(null);
const { isSubscriptionValid } = storeToRefs(subscriptionStore);
const showPaywall = ref(false);

watch(isSubscriptionValid, (isValid) => {
  if (isValid) {
    showPaywall.value = false;
  }
});

async function openFiles(files: File[], method: "picker" | "drop") {
  if (!files[0] || isLoading.value) return;
  // Android often hands over an export without its name's ending or a type:
  // named by its content, it opens as what it is.
  // A zip saved under a text name (".txt") opens as the zip it is.
  const file =
    files.length === 1
      ? await asZipIfNamedAsText(await withRecognizedName(files[0]))
      : files[0];
  // Why it failed, with what kind of file it was (never its name), and for
  // a text file that held no chat, its first line's shape; otherwise what
  // was picked instead of a chat.
  const reportFailure = (code: string, kind?: string) =>
    Promise.all([
      describeFileForAnalytics(files.length === 1 ? file : null),
      code === "no_messages" && files.length === 1
        ? firstLineShape(file)
        : undefined,
    ])
      .catch(() => [undefined, undefined])
      .then(([fileType, shape]) =>
        analyticsChat.parsedError(code, fileType, {
          from: method,
          reason: shape ?? kind,
        }),
      );
  const isFreeUpload = !isSubscriptionValid.value;
  if (
    WRAPPED_PAYWALL_ENABLED &&
    isFreeUpload &&
    !uploadAccessStore.hasFreeUploadToday()
  ) {
    showPaywall.value = true;
    analyticsWrapped.paywallViewed("upload_gate");
    return;
  }

  const fileType = file.name.endsWith(".zip") ? "zip" : "txt";
  analyticsChat.uploadStarted(fileType, method);

  statsStore.$reset();
  openFailed.value = "";
  problem.value = null;
  isLoading.value = true;

  // A new story: the last one's chat is not its picture's.
  expectWrappedChat();
  try {
    // Choose the conversation on the page before sending its messages to the worker.
    const parsed =
      files.length > 1
        ? await parseSharedFiles(files)
        : (await isStructuredChatUpload(file))
          ? await parseChatFile(await readableForLibrary(file))
          : null;
    result.value =
      (parsed ? await sendMessages(parsed.messages) : await sendFile(file)) ??
      undefined;

    const count = result.value?.getWordUsage.totalMessagesCount ?? 0;
    if (count > 0) {
      analyticsChat.parsedSuccess(
        count,
        undefined,
        undefined,
        chatMessenger(parsed),
      );
      // A new Wrapped, counted for the shared link this visit came in on.
      analyticsWrapped.uploaded(arrivalRef());
    } else {
      // Not a chat export: say so, and leave today's free analysis unused.
      result.value = undefined;
      void reportFailure("no_messages");
      problem.value = await wrongFileOf(new Error("no_messages"), files);
      openFailed.value = t("upload.openFailed");
      return;
    }

    // Recorded with the gate off too, so switching it back on counts today.
    if (isFreeUpload) {
      uploadAccessStore.markFreeUploadUsed();
    }

    if (result.value) {
      sharedChat.value = parsed
        ? { ...parsed, sourceName: parsed.sourceName ?? file.name }
        : null;
      const saving = keepUpload(parsed ?? file);
      // "Which one is you?", so the story says "you" to the right person.
      await askMe(
        parsed ? library.idFor(parsed.messages) : null,
        saving,
        parsed?.messages,
      );
    }
    openResults(parsed ? parsed.messenger : "whatsapp");
  } catch (err) {
    // Closing the "which chat?" dialog is no failure.
    if ((err as Error)?.message === NO_CHAT_CHOSEN) return;
    console.error("Failed to process chat upload:", err);
    const wrong = await wrongFileOf(err, files);
    void reportFailure(uploadErrorCode(err), wrong?.kind);
    problem.value = wrong;
    openFailed.value = t(
      (err as Error)?.message === META_JSON_REQUIRED
        ? "metaJsonRequired"
        : (err as Error)?.message === TELEGRAM_JSON_REQUIRED
          ? "telegramJsonRequired"
          : "upload.openFailed",
    );
  } finally {
    isLoading.value = false;
  }
}

function openResults(messenger?: Messenger) {
  void navigateTo(
    localePath({
      path: "/wrapped/results",
      query: messengerQuery(messenger ?? props.messenger.id),
    }),
  );
}

async function openSample(from: "button" | "cards", card?: AiCardKind) {
  if (isLoading.value) return;
  openFailed.value = "";
  problem.value = null;
  if (await loadSample(from, card)) openResults();
}

const box = ref<{ chooseFile: () => void } | null>(null);

// For the page: the cards next to the box open the sample too, and the
// button further down opens the upload as the box's own does.
defineExpose({ openSample, openUpload: () => box.value?.chooseFile() });

// ?chat=<id>, from the hub (pages/chats.vue): that saved chat's Wrapped,
// under the same rules as picking it in the box.
const route = useRoute();
onMounted(async () => {
  const id = route.query.chat;
  if (typeof id !== "string") return;
  const opened = await library.open(id, { source: "hub" });
  if (opened) await openSaved(opened);
});

/**
 * Saved on this device by default, like every upload. The story above came
 * from Wrapped's own parser; what is saved is the chat as every other page
 * reads it, so it opens in all of them.
 */
async function keepUpload(upload: File | ParsedChat): Promise<string | null> {
  try {
    const parsed =
      upload instanceof File
        ? await parseChatFile(await readableForLibrary(upload))
        : upload;
    // What the story's picture is drawn from, if the reader wants one: in
    // memory only (utils/wrapped/picture.ts).
    rememberWrappedChat(parsed.messages);
    const id = await library.keep(parsed, { source: "wrapped" });
    // Unwrapped for this year: opening it again is no new free analysis.
    if (id) await library.markWrapped(id, getTargetYear());
    if (id) await library.setLastTool(id, "/wrapped/");
    return id;
  } catch (err) {
    console.warn("Could not keep the Wrapped upload:", err);
    return null;
  }
}

/**
 * Who the reader is among the story's people: saved with the chat, or asked
 * now. The story's own parser names them, so those are the names offered.
 */
async function askMe(
  chatId: string | null,
  saving?: Promise<string | null>,
  messages?: ChatMessage[],
): Promise<void> {
  const people =
    result.value?.getHighlights?.people?.map((person) => person.name) ??
    statsStore.getAuthors;
  // The story is built already: the sheet says how much was read.
  const { counts, total } = peopleOf(messages);
  me.value = await whoAreYou.ask({
    people,
    counts,
    total: total || undefined,
    chatId: chatId ?? saving ?? null,
    surface: "wrapped",
  });
}

/**
 * A zip big with media is saved from its chat text alone: nobody should wait
 * for gigabytes to be fingerprinted behind a story that needs none of it.
 */
async function readableForLibrary(file: File): Promise<File | string> {
  if (!isZipFile(file) || file.size < WHOLE_ZIP_LIMIT) return file;
  const names = await listZipEntryNames(file);
  if (names && mightBeMetaArchive(names)) return file;
  return (await readZipChatText(file)) ?? file;
}

/**
 * A saved chat's Wrapped, opened already by the box. One that was unwrapped
 * for this year already opens without spending the day's free analysis,
 * which counts new chats.
 */
async function openSaved(opened: OpenedChat) {
  const id = opened.chat.id;
  const year = getTargetYear();
  const unwrapped = !!opened.chat.wrappedYears?.includes(year);
  const isFreeUpload = !isSubscriptionValid.value && !unwrapped;
  if (
    WRAPPED_PAYWALL_ENABLED &&
    isFreeUpload &&
    !uploadAccessStore.hasFreeUploadToday()
  ) {
    showPaywall.value = true;
    analyticsWrapped.paywallViewed("upload_gate");
    return;
  }

  statsStore.$reset();
  openFailed.value = "";
  problem.value = null;
  isLoading.value = true;
  try {
    result.value = (await sendMessages(opened.messages)) ?? undefined;
    if (!result.value) throw new Error("saved_chat_empty");
    rememberWrappedChat(opened.messages);
    if (isFreeUpload) uploadAccessStore.markFreeUploadUsed();
    await library.markWrapped(id, year);
    void library.setLastTool(id, "/wrapped/");
    sharedChat.value = library.toShared(opened);
    await askMe(id, undefined, opened.messages);
    openResults(opened.messenger);
  } catch (err) {
    console.error("Failed to open the saved chat:", err);
    openFailed.value = t("upload.openFailed");
  } finally {
    isLoading.value = false;
  }
}
</script>

<style scoped>
.loading-emoji {
  animation: loading-wobble 0.9s ease-in-out infinite alternate;
}

@keyframes loading-wobble {
  from {
    transform: rotate(-12deg) scale(0.95);
  }
  to {
    transform: rotate(12deg) scale(1.1);
  }
}
</style>
