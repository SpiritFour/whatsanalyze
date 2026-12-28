<template>
  <!-- "Add a chat" in the hub (pages/chats.vue): the upload box every page
       shares. The chat is saved on this device and opens as its hub page. -->
  <div class="hub-add">
    <button
      v-if="!open"
      type="button"
      class="hub-add__tile"
      :aria-expanded="shown"
      data-testid="hub-add"
      @click="shown = !shown"
    >
      <span class="hub-add__plus" aria-hidden="true">
        <AppIcon name="mdi-plus" size="24" />
      </span>
      <span class="hub-add__words">
        <strong>{{ t("hub.addTitle") }}</strong>
        <span>{{ t("hub.addText") }}</span>
      </span>
    </button>
    <ChatUploadBox
      v-if="open || shown"
      surface="hub"
      :loading="loading"
      :error="error"
      :error-html="fileFailed"
      :problem="problem"
      :offer-sample="false"
      :saved-chats="false"
      @files="add"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, shallowRef } from "vue";
import { useChatUpdate } from "~/composables/useChatUpdate";
import { useHub } from "~/composables/useHub";
import { useLibrary } from "~/composables/useLibrary";
import { peopleOf, useWhoAreYou } from "~/composables/useWhoAreYou";
import { participantMessages } from "~/utils/utils";
import { wrongFileOf, type WrongFile } from "~/utils/wrongFile";

defineProps<{
  /** The box itself, without the tile that opens it (the empty hub). */
  open?: boolean;
}>();

const { t } = useI18n();
const library = useLibrary();
const { chatLink } = useHub();

const chatUpdate = useChatUpdate();
const whoAreYou = useWhoAreYou();

const shown = ref(false);
const loading = ref(false);
const error = ref("");
/** `error` is about the file: our own text, with a link in it. */
const fileFailed = ref(false);
/** What was picked instead of a chat, where that shows (utils/wrongFile.js). */
const problem = shallowRef<WrongFile | null>(null);

async function add(files: File[]) {
  if (!files.length || loading.value) return;
  loading.value = true;
  error.value = "";
  fileFailed.value = false;
  problem.value = null;
  // Loaded on use: the parser is only needed by someone adding a chat here.
  const {
    META_JSON_REQUIRED,
    NO_CHAT_CHOSEN,
    TELEGRAM_JSON_REQUIRED,
    parseSharedFiles,
  } = await import("~/composables/useChatTool");
  try {
    const upload = await parseSharedFiles(files);
    if (!participantMessages(upload.messages).length) {
      throw new Error("no_messages");
    }
    // A newer export of a saved chat: asked whether to add it to that chat.
    const parsed = await chatUpdate.offer(upload, "hub");
    const id = await library.keep(
      { ...parsed, sourceName: parsed.sourceName ?? files[0].name },
      { source: "hub" },
    );
    if (!id) {
      error.value = t("library.notKept");
      return;
    }
    shown.value = false;
    const who = peopleOf(parsed.messages);
    await navigateTo(chatLink(id));
    // "Which one is you?", over the chat's page, unless it is known.
    if (!whoAreYou.saved(who.people, id)) {
      whoAreYou.askBehind({ ...who, chatId: id, surface: "hub" }, () => {});
    }
  } catch (err) {
    const reason = err instanceof Error ? err.message : "";
    // Closing the "which chat?" dialog is no failure.
    if (reason === NO_CHAT_CHOSEN) return;
    problem.value = await wrongFileOf(err, files);
    fileFailed.value = true;
    error.value = t(
      reason === META_JSON_REQUIRED
        ? "metaJsonRequired"
        : reason === TELEGRAM_JSON_REQUIRED
          ? "telegramJsonRequired"
          : "fileWrong",
    );
  } finally {
    loading.value = false;
  }
}
</script>

<style lang="scss" scoped>
.hub-add {
  display: grid;
  gap: 0.75rem;
}

.hub-add__tile {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  width: 100%;
  padding: 1rem;
  border: 2px dashed rgba(29, 29, 31, 0.3);
  border-radius: $wa-radius-xl;
  color: $wa-ink;
  text-align: start;
  cursor: pointer;

  &:hover,
  &:focus-visible {
    border-color: $wa-accent;
  }
}

.hub-add__plus {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 3rem;
  height: 3rem;
  border-radius: 50%;
  background: $wa-accent-dark;
  color: $wa-surface-white;
}

.hub-add__words {
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  min-width: 0;

  strong {
    font-size: 1.05rem;
  }

  span {
    font-size: 0.88rem;
    line-height: 1.35;
    color: $wa-ink-muted;
  }
}
</style>
