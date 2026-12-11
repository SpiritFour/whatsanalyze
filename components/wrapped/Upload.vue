<template>
  <div class="flex items-center justify-center w-full relative">
    <label
      class="flex flex-col items-center justify-center w-full h-64 rounded-lg cursor-pointer hover:bg-gray-900 bg-gray-950 border-2 border-dashed hover:border-solid border-white hover:border-green-500 hover:text-green-600 p-2 text-center"
      :class="{ 'bg-whatsapp': messenger.id === 'whatsapp' }"
      for="dropzone-file"
      @dragover.prevent
      @drop.prevent="handleDrop"
    >
      <div class="flex flex-col items-center justify-center pt-5 pb-6">
        <svg
          aria-hidden="true"
          class="w-8 h-8 mb-4"
          fill="none"
          viewBox="0 0 20 16"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2"
            stroke="currentColor"
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
          />
        </svg>

        <p class="text-gray-100">
          <template v-if="messenger.id === 'whatsapp'">{{
            $t("upload.dragDrop")
          }}</template>
          <MessengerLabel
            v-else
            label="messengerLanding.upload"
            :name="messenger.name"
          />
        </p>
        <p class="text-xs text-gray-400 my-2">
          {{ $t("upload.noServerUpload") }}
        </p>
        <p class="text-xs text-gray-400">
          <bdi dir="ltr">{{ messenger.formats }}</bdi>
        </p>
      </div>
      <input
        id="dropzone-file"
        accept=".txt,.zip,.jsonl,.json,.html,.csv"
        class="hidden"
        type="file"
        @change="handleFile"
      />
    </label>
  </div>

  <!-- No export at hand yet: the whole story, on a made-up chat. -->
  <div class="mt-4 flex flex-col items-center gap-2">
    <button
      type="button"
      class="sample-button"
      :disabled="isLoading"
      data-testid="wrapped-sample"
      @click="openSample"
    >
      ▶ {{ $t("upload.sample") }}
    </button>
    <p v-if="sampleFailed" class="text-sm text-rose-300" role="alert">
      {{ $t("upload.sampleFailed") }}
    </p>
    <p v-if="openFailed" class="text-sm text-rose-300" role="alert">
      {{ openFailed }}
    </p>
  </div>

  <!-- A chat saved on this device: its Wrapped without a new upload -->
  <ClientOnly>
    <LibraryPicker :busy="isLoading" @open="openSaved" />
  </ClientOnly>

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
import { ref, watch } from "vue";
import {
  messengerQuery,
  type getSupportedMessenger,
} from "~/utils/messengers/supported";
import MessengerLabel from "~/components/landing/MessengerLabel.vue";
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
import { useLibrary, type SavedChat } from "~/composables/useLibrary";
import { getTargetYear } from "~/utils/wrapped/dateUtils";
import { uploadErrorCode } from "~/utils/wrapped/uploadError";
import { WRAPPED_PAYWALL_ENABLED } from "~/config/wrapped";
import { SAMPLE_CHAT_URL } from "~/utils/ai/sample";
import { arrivalRef } from "~/utils/wrapped/pictureTest";
import {
  expectWrappedChat,
  rememberWrappedChat,
} from "~/utils/wrapped/picture";
const localePath = useLocalePath();
const props = defineProps<{
  messenger: ReturnType<typeof getSupportedMessenger>;
}>();
const { t } = useI18n();
const WHOLE_ZIP_LIMIT = 200 * 1024 * 1024;
const library = useLibrary();
const sharedChat = useSharedChat();

const statsStore = useStatsStore();
const subscriptionStore = useSubscriptionStore();
const uploadAccessStore = useUploadAccessStore();

const { result, isLoading, isSample } = storeToRefs(statsStore);
const sampleFailed = ref(false);
/** An upload or saved chat that didn't open: said, not just logged. */
const openFailed = ref("");
const { isSubscriptionValid } = storeToRefs(subscriptionStore);
const showPaywall = ref(false);

watch(isSubscriptionValid, (isValid) => {
  if (isValid) {
    showPaywall.value = false;
  }
});

const handleFile = async (e: Event): Promise<void> => {
  const input = e.target as HTMLInputElement;
  try {
    await openFiles(Array.from(input.files ?? []), "picker");
  } finally {
    input.value = "";
  }
};

const handleDrop = (e: DragEvent) =>
  openFiles(Array.from(e.dataTransfer?.files ?? []), "drop");

async function openFiles(files: File[], method: "picker" | "drop") {
  const file = files[0];
  if (!file || isLoading.value) return;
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
      analyticsChat.parsedError("no_messages");
    }

    // Recorded with the gate off too, so switching it back on counts today.
    if (isFreeUpload) {
      uploadAccessStore.markFreeUploadUsed();
    }

    if (result.value) {
      sharedChat.value = parsed
        ? { ...parsed, sourceName: parsed.sourceName ?? file.name }
        : null;
      void keepUpload(parsed ?? file);
    }
    openResults(parsed ? parsed.messenger : "whatsapp");
  } catch (err) {
    // Closing the "which chat?" dialog is no failure.
    if ((err as Error)?.message === NO_CHAT_CHOSEN) return;
    console.error("Failed to process chat upload:", err);
    analyticsChat.parsedError(uploadErrorCode(err));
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

/**
 * The sample chat's story (Emma and Leo, made up from start to finish). It
 * is nobody's upload: it is not saved on the device, and it does not spend
 * the day's free analysis.
 */
async function openSample() {
  sampleFailed.value = false;
  openFailed.value = "";
  statsStore.$reset();
  isLoading.value = true;
  analyticsWrapped.sampleOpened();
  rememberWrappedChat(null);
  try {
    const response = await fetch(SAMPLE_CHAT_URL);
    if (!response.ok) throw new Error(`sample_http_${response.status}`);
    const file = new File([await response.text()], "sample-chat.txt", {
      type: "text/plain",
    });
    result.value = (await sendFile(file)) ?? undefined;
    if (!result.value) throw new Error("sample_empty");
    isSample.value = true;
    openResults();
  } catch (err) {
    console.error("Failed to open the sample story:", err);
    sampleFailed.value = true;
  } finally {
    isLoading.value = false;
  }
}

/**
 * Saved on this device by default, like every upload. The story above came
 * from Wrapped's own parser; what is saved is the chat as every other page
 * reads it, so it opens in all of them.
 */
async function keepUpload(upload: File | ParsedChat) {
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
  } catch (err) {
    console.warn("Could not keep the Wrapped upload:", err);
  }
}

/**
 * A zip big with media is saved from its chat text alone: the library's
 * reader loads an archive whole, which a phone cannot do for gigabytes.
 */
async function readableForLibrary(file: File): Promise<File | string> {
  if (!isZipFile(file) || file.size < WHOLE_ZIP_LIMIT) return file;
  const names = await listZipEntryNames(file);
  if (names && mightBeMetaArchive(names)) return file;
  return (await readZipChatText(file)) ?? file;
}

/**
 * A saved chat's Wrapped. One that was unwrapped for this year already
 * opens without spending the day's free analysis, which counts new chats.
 */
async function openSaved(id: string) {
  const chat: SavedChat | null = library.chatById(id);
  const year = getTargetYear();
  const unwrapped = !!chat?.wrappedYears?.includes(year);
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
  isLoading.value = true;
  try {
    const opened = await library.open(id, { source: "wrapped" });
    if (!opened) throw new Error("saved_chat_unreadable");
    result.value = (await sendMessages(opened.messages)) ?? undefined;
    if (!result.value) throw new Error("saved_chat_empty");
    rememberWrappedChat(opened.messages);
    if (isFreeUpload) uploadAccessStore.markFreeUploadUsed();
    await library.markWrapped(id, year);
    void library.setLastTool(id, "/wrapped/");
    sharedChat.value = library.toShared(opened);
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
.sample-button {
  padding: 0.6rem 1.2rem;
  border-radius: 9999px;
  border: 1px solid rgba(214, 255, 63, 0.6);
  background: rgba(214, 255, 63, 0.08);
  color: #d6ff3f;
  font-size: 0.95rem;
  font-weight: 700;
  cursor: pointer;
  transition: background-color 0.15s ease;
}

.sample-button:hover {
  background: rgba(214, 255, 63, 0.18);
}

.sample-button:disabled {
  opacity: 0.6;
  cursor: default;
}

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
