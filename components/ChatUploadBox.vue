<template>
  <!-- The one upload box: the home page, every tool and Wrapped show this.
       Each page keeps its own reading of the file (FileHandler,
       ToolDropzone, wrapped/Upload); the box is what the visitor sees and
       does: drop or pick a file, try the sample, find the export steps, or
       open a chat saved on this device. With `flowOnly`, only the upload
       flow, over the page that asked for it (a shared Wrapped). -->
  <div
    :class="
      flowOnly
        ? 'chat-upload--flow-only'
        : [
            'chat-upload',
            {
              'is-dragging': isDragging,
              'is-loading': loading,
              'has-problem': shownProblem,
            },
          ]
    "
    @dragover.prevent="isDragging = true"
    @dragleave.prevent="isDragging = false"
    @drop.prevent="onDrop"
    @click.self="pickFromBox"
  >
    <input
      :id="fileInputId"
      ref="fileInput"
      type="file"
      :multiple="multiple"
      accept=".txt,.zip,.jsonl,.json,.html,.csv"
      class="chat-upload__input hidden-file-input"
      @change="onFileSelected"
    />

    <!-- Reading the file: over the box rather than in its place, so the box
         keeps its size and nothing under it moves. -->
    <div v-if="loading && !flowOnly" class="chat-upload__state" role="status">
      <span class="chat-upload__spinner"></span>
      <h3 class="chat-upload__title">
        <slot name="loading">{{ t("toolDropzone.analyzingTitle") }}</slot>
      </h3>
      <p class="chat-upload__meta mono-label">
        {{ t("toolDropzone.analyzingSubtitle") }}
      </p>
    </div>

    <!-- Waiting for a file: "Analyze your chat now" walks through which app, how to export
         and the upload (components/UploadFlow.vue). A file dropped on the box
         is taken straight away. -->
    <div
      v-if="!flowOnly"
      class="chat-upload__idle"
      :class="{ 'is-busy': loading || shownProblem }"
      @click.self="pickFromBox"
    >
      <!-- The icon and title open the file picker too: a label, so it works
           before the page has loaded and on iOS Safari. -->
      <label
        :for="fileInputId"
        class="chat-upload__pick"
        data-testid="upload-pick-area"
        @click="notePicker('box_icon')"
      >
        <span class="chat-upload__bubble">
          <AppIcon name="mdi-tray-arrow-down" size="30" color="#21a68d" />
        </span>
        <span
          class="chat-upload__title"
          :style="{ '--messenger-brand': helpMessenger.color }"
        >
          <template v-if="isDragging">{{ t("fileDrop") }}</template>
          <template v-else-if="heading">{{ heading }}</template>
          <MessengerLabel v-else :label="title" :name="helpMessenger.name" />
        </span>
      </label>

      <!-- The chat on screen below, when the page shows one (the tools) -->
      <p v-if="current" class="chat-upload__current" role="status">
        <AppIcon name="mdi-check-decagram" size="16" color="#21a68d" />
        <span class="file-name">{{ current.name }}</span>
        <span class="chat-upload__current-meta mono-label">
          {{ current.meta }}
        </span>
      </p>

      <div class="chat-upload__actions">
        <!-- With a chat already on screen, the page's own button is the
             next step; this one is for another chat, so it stays quiet -->
        <button
          type="button"
          class="chat-upload__primary"
          :class="{ 'chat-upload__primary--quiet': current }"
          data-testid="upload-try-now"
          @click="openFlow(1)"
        >
          {{ t(current ? "uploadFlow.ctaAnother" : cta) }}
          <AppIcon name="mdi-arrow-right" size="20" />
        </button>
      </div>

      <!-- The sample, second: what the report looks like before any export -->
      <button
        v-if="offerSample"
        type="button"
        class="chat-upload__sample"
        data-testid="upload-sample"
        @click="sampleFromBox"
      >
        <AppIcon name="mdi-play-circle-outline" size="18" />
        {{ t(sampleLabel) }}
      </button>

      <!-- Straight to the file picker, for those who have the file already.
           A label, so the tap itself opens the picker (iOS Safari). -->
      <label
        :for="fileInputId"
        class="chat-upload__direct"
        data-testid="upload-direct"
        @click="notePicker('direct')"
      >
        <AppIcon name="mdi-tray-arrow-up" size="18" />
        {{ t("uploadFlow.direct") }}
      </label>
    </div>

    <!-- Something else than a chat was picked: what it was, the next step and
       another try, over the box like the reading state, so nothing under
       the box moves -->
    <div
      v-if="shownProblem && !flowOnly"
      class="chat-upload__problem"
      data-testid="upload-problem"
      :data-kind="shownProblem.kind"
    >
      <button
        type="button"
        class="chat-upload__problem-close"
        :aria-label="t('uploadFlow.close')"
        data-testid="upload-problem-close"
        @click="dismissed = true"
      >
        <AppIcon name="mdi-close" size="20" />
      </button>
      <div role="alert">
        <p class="chat-upload__problem-title">
          <AppIcon name="mdi-alert-circle-outline" color="#dd2c00" size="22" />
          {{ problemText.title }}
        </p>
        <p class="chat-upload__problem-text">{{ problemText.next }}</p>
      </div>
      <div class="chat-upload__problem-actions">
        <button
          v-if="needsNewExport"
          type="button"
          class="chat-upload__primary"
          data-testid="export-help-open"
          @click="openHelp"
        >
          {{ t("wrongFile.showSteps") }}
        </button>
        <!-- A label, so the tap itself opens the picker (iOS Safari) -->
        <label
          :for="fileInputId"
          :class="needsNewExport ? 'chat-upload__help' : 'chat-upload__primary'"
          class="chat-upload__retry"
          data-testid="upload-retry"
          @click="notePicker('retry')"
        >
          {{ t("wrongFile.pickAnother") }}
        </label>
        <button
          v-if="!needsNewExport"
          type="button"
          class="chat-upload__help"
          data-testid="export-help-open"
          @click="openHelp"
        >
          {{ t("wrongFile.showSteps") }}
        </button>
      </div>
    </div>

    <!-- What went wrong, with the way to the export steps -->
    <div
      v-if="error && !problem && !loading && !flowOnly"
      class="chat-upload__error"
      role="alert"
    >
      <AppIcon
        name="mdi-alert-circle-outline"
        color="#dd2c00"
        size="18"
        class="mr-1"
      />
      <!-- eslint-disable-next-line vue/no-v-html -- our own translations -->
      <span v-if="errorHtml" v-html="error"></span>
      <span v-else>{{ error }}</span>
      <button
        type="button"
        class="chat-upload__help chat-upload__help--error"
        data-testid="export-help-open"
        @click="openFlow(2)"
      >
        {{ t("toolDropzone.exportHelp.afterError") }}
      </button>
    </div>
    <p
      v-if="shownNotice && !flowOnly"
      class="chat-upload__notice"
      role="status"
    >
      {{ shownNotice }}
    </p>

    <!-- The chats saved on this device, to open without a new upload -->
    <ClientOnly v-if="!flowOnly">
      <LibraryChats
        v-if="savedChats"
        in-box
        :source="librarySource || surface"
        :exclude="excludeChatId"
        @open="emit('open', $event)"
      />
    </ClientOnly>

    <UploadFlow
      v-if="flowStep"
      :messenger="flowMessenger"
      :surface="surface"
      :input-id="fileInputId"
      :offer-sample="offerSample"
      :start-at="flowStep"
      :ask-first="askFirst"
      :trigger="flowOnly && !flowRetry ? flowTrigger : undefined"
      :error="flowOnly && !loading ? flowError : ''"
      @close="closeFlow"
      @files="fromFlow"
      @sample="sampleFromFlow"
    />
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, useId, watch } from "vue";
import { useLibrary, type OpenedChat } from "~/composables/useLibrary";
import { analyticsSite } from "~/composables/useAnalytics";
import MessengerLabel from "~/components/landing/MessengerLabel.vue";
import { getSupportedMessenger } from "~/utils/messengers/supported";
import type { WrongFile } from "~/utils/wrongFile";
import { UPLOAD_QUERY } from "~/utils/questionFirst";

const props = withDefaults(
  defineProps<{
    /** Where the box is, for analytics and the saved chats ("home", "tool_ai", "wrapped"). */
    surface: string;
    /** The file input's id, which the page's tests reach for. */
    inputId?: string;
    multiple?: boolean;
    loading?: boolean;
    /** What the box offers, with {messenger}: the page's report or tool. */
    title?: string;
    /** The same as plain text, in place of `title`. */
    heading?: string;
    /** The flow starts with who the chat is with (utils/questionFirst.js). */
    askFirst?: boolean;
    /** The main button's text. */
    cta?: string;
    /** The chat on screen below the box, named in it (the tools). */
    current?: { name: string; meta: string } | null;
    offerSample?: boolean;
    /** The sample button's text, on a page whose sample is more than a chat. */
    sampleLabel?: string;
    error?: string;
    /** `error` is our own translated HTML (with a link), not plain text. */
    errorHtml?: boolean;
    /**
     * What was picked instead of a chat, when that shows: named over the box
     * with the next step, in place of `error`.
     */
    problem?: WrongFile | null;
    notice?: string;
    /** The app whose export steps the help shows: a SUPPORTED_MESSENGERS id. */
    messenger?: string;
    /** The saved chat already on screen, left out of "Your chats". */
    excludeChatId?: string | null;
    /** How analytics names opening a saved chat here (library_opened). */
    librarySource?: string;
    /**
     * Only the upload flow, open from the start at `flowStart`: no box, no
     * saved chats. Closing it emits `dismiss`.
     */
    flowOnly?: boolean;
    flowStart?: 1 | 2 | 3;
    /** Why the flow opened, for analytics (upload_flow, export_help). */
    flowTrigger?: "make_yours";
    /** Off where the page lists the saved chats itself (the hub). */
    savedChats?: boolean;
  }>(),
  {
    inputId: "",
    multiple: false,
    loading: false,
    title: "uploadFlow.reportTitle",
    heading: "",
    askFirst: false,
    cta: "uploadFlow.tryNow",
    current: null,
    offerSample: true,
    sampleLabel: "uploadFlow.sample",
    error: "",
    errorHtml: false,
    problem: null,
    notice: "",
    messenger: "whatsapp",
    excludeChatId: null,
    librarySource: "",
    flowOnly: false,
    flowStart: 1,
    flowTrigger: undefined,
    savedChats: true,
  },
);

const emit = defineEmits<{
  /** A chat export picked or dropped. */
  files: [files: File[], method: "picker" | "drop"];
  sample: [];
  /** A saved chat picked in "Your chats", opened already. */
  open: [chat: OpenedChat];
  /** The upload flow closed by the visitor, with no chat. */
  dismiss: [];
}>();

const { t } = useI18n();
const library = useLibrary();
const generatedId = useId();
const fileInputId = computed(() => props.inputId || `upload-${generatedId}`);
const fileInput = ref<HTMLInputElement | null>(null);
const isDragging = ref(false);

/** A line about something other than a chat: a restored backup. */
const backupNotice = ref("");
const shownNotice = computed(() => props.notice || backupNotice.value);

const helpMessenger = computed(() => getSupportedMessenger(props.messenger));

/** The wrong file's message closed by the visitor: the box is back. */
const dismissed = ref(false);
watch(
  () => props.problem,
  () => (dismissed.value = false),
);
const shownProblem = computed(() =>
  props.loading || dismissed.value ? null : props.problem,
);

const META_APPS = ["facebook-messenger", "instagram"];

/** The app the picked file is from, or the one the page is about. */
const problemMessenger = computed(() =>
  getSupportedMessenger(props.problem?.app ?? props.messenger),
);

/** An HTML export: no other file on the device will do, so the steps come first. */
const needsNewExport = computed(() =>
  ["metaHtml", "telegramHtml"].includes(props.problem?.kind ?? ""),
);

const problemText = computed(() => {
  const kind = props.problem?.kind;
  if (!kind) return { title: "", next: "" };
  const { id, name } = problemMessenger.value;
  const next = {
    metaHtml: () => t("wrongFile.metaHtmlNext"),
    telegramHtml: () => t("telegramJsonRequired"),
    brokenZip: () => t("wrongFile.brokenZipNext"),
  }[kind as string];
  return {
    title: t(`wrongFile.${kind === "telegramHtml" ? "metaHtml" : kind}`),
    next:
      next?.() ??
      (id === "whatsapp"
        ? t("wrongFile.nextWhatsapp")
        : t("wrongFile.next", { messenger: name })),
  };
});

/** The same as one line, for the flow without a box. */
const flowError = computed(() =>
  props.problem
    ? `${problemText.value.title} ${problemText.value.next}`
    : props.error,
);

/** The app whose steps the flow starts with. */
const flowMessenger = ref(helpMessenger.value.id);

/** The step the upload flow is on when open (0: closed). */
const flowStep = ref<0 | 1 | 2 | 3>(props.flowOnly ? props.flowStart : 0);
/** `flowOnly`: opened again after a file that didn't open. */
const flowRetry = ref(false);

// With no box to show it in, a file that didn't open is said in the flow,
// at the export steps, as the box's own error link does.
watch(
  () => [props.error, props.loading] as const,
  ([error, loading]) => {
    if (!props.flowOnly || !error || loading || flowStep.value) return;
    flowRetry.value = true;
    openHelp();
  },
);

function openFlow(step: 1 | 2, messenger = helpMessenger.value.id) {
  flowMessenger.value = messenger;
  flowStep.value = step;
}

// "Question first" has the flow's step in the address: a reload, or the
// browser's forward button, opens it there again.
const route = useRoute();
watch(
  () => props.askFirst && !!route.query[UPLOAD_QUERY],
  (open) => {
    if (open && !flowStep.value) openFlow(1);
  },
  { immediate: true },
);

/**
 * The export steps after a wrong file, for the app it came from. An export
 * from Meta that doesn't say which of its apps: the visitor picks it.
 */
function openHelp() {
  const { id } = problemMessenger.value;
  const known = props.problem?.kind !== "metaHtml" || META_APPS.includes(id);
  openFlow(known ? 2 : 1, id);
}

function closeFlow() {
  flowStep.value = 0;
  emit("dismiss");
}

function fromFlow(files: File[]) {
  flowStep.value = 0;
  hand(files, "drop", "flow");
}

function sampleFromBox() {
  analyticsSite.uploadFlow("sample", helpMessenger.value.id, props.surface, {
    from: "box",
  });
  emit("sample");
}

function sampleFromFlow() {
  flowStep.value = 0;
  emit("sample");
}

/**
 * How the file in hand got here, for analytics (upload_flow `entry`): the
 * flow, the direct button, the box's icon or title, its empty space, "Pick
 * another file" after a wrong one, or a drop on the box. The flow's own
 * picker is noted by the flow itself.
 */
type Entry = "flow" | "direct" | "box_icon" | "box_space" | "retry" | "drop";
let pickerEntry: Entry = "direct";

/** The file picker opened from the box itself, not the flow. */
function notePicker(entry: Exclude<Entry, "flow" | "drop">) {
  pickerEntry = entry;
  analyticsSite.uploadFlow("picker", helpMessenger.value.id, props.surface, {
    entry,
  });
}

/** A tap on the box's empty space opens the file picker. */
function pickFromBox() {
  if (props.loading) return;
  notePicker("box_space");
  fileInput.value?.click();
}

/** A backup of the saved chats is restored by dropping or picking it here. */
async function restoreBackup(file: File) {
  try {
    const { added, merged } = await library.restoreBackup(file);
    backupNotice.value = t("library.backupRestored", { count: added + merged });
  } catch (err) {
    console.warn("Could not restore the backup:", err);
    backupNotice.value = t("library.backupInvalid");
  }
}

function hand(files: File[], method: "picker" | "drop", entry: Entry) {
  if (!files.length) return;
  backupNotice.value = "";
  if (files.length === 1 && library.isBackupFile(files[0])) {
    void restoreBackup(files[0]);
    return;
  }
  analyticsSite.uploadFlow("chosen", helpMessenger.value.id, props.surface, {
    entry,
    method,
  });
  emit("files", files, method);
}

function onFileSelected(event: Event) {
  const entry: Entry = flowStep.value ? "flow" : pickerEntry;
  flowStep.value = 0;
  const input = event.target as HTMLInputElement;
  const files = Array.from(input.files ?? []);
  // Picking the same file again must fire `change` again.
  input.value = "";
  hand(files, "picker", entry);
}

function onDrop(event: DragEvent) {
  isDragging.value = false;
  hand(Array.from(event.dataTransfer?.files ?? []), "drop", "drop");
}

// The page is prerendered, so this input takes a file before Vue hydrates
// it, and that change event reaches no handler. Pick up whatever is already
// selected once there is one.
onMounted(() => {
  const files = Array.from(fileInput.value?.files ?? []);
  if (files.length) {
    if (fileInput.value) fileInput.value.value = "";
    hand(files, "picker", pickerEntry);
  }
});

// For the page: the AI page's "your turn" after the sample's reading. It
// starts the flow like "Analyze your chat now" does.
defineExpose({ chooseFile: () => openFlow(1) });
</script>

<style scoped lang="scss">
.chat-upload {
  position: relative;
  width: 100%;
  background: #ffffff;
  color: #1d1d1f;
  border: 2px dashed rgba(29, 29, 31, 0.16);
  border-radius: 20px;
  padding: clamp(0.8rem, 3vw, 2rem) clamp(1rem, 2vw, 1.5rem);
  text-align: center;
  transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.12);

  &:hover {
    border-color: #21a68d;
  }

  &.is-dragging {
    border-color: #21a68d;
    background: #f0fdf4;
    transform: scale(1.01);
  }
}

.chat-upload__input {
  display: none;
}

// Only the flow, which is teleported over the page: nothing of the box shows.
.chat-upload--flow-only {
  display: none;
}

.chat-upload__idle,
.chat-upload__state {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.chat-upload__idle.is-busy {
  visibility: hidden;
}

.chat-upload__state {
  position: absolute;
  inset: 0;
  z-index: 1;
  justify-content: center;
  padding: inherit;
  border-radius: inherit;
  background: inherit;
}

// In the same place as the idle box, which keeps its room: only a message
// longer than that makes the box grow.
.chat-upload.has-problem {
  display: grid;
  grid-template-columns: minmax(0, 1fr);

  > .chat-upload__idle,
  > .chat-upload__problem {
    grid-area: 1 / 1;
  }
}

.chat-upload__problem {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.chat-upload__problem-close {
  position: absolute;
  top: -0.3rem;
  inset-inline-end: -0.3rem;
  display: inline-flex;
  padding: 0.5rem;
  border-radius: 50%;
  color: #5f6b68;

  &:hover,
  &:focus-visible {
    background: rgba(29, 29, 31, 0.06);
  }
}

.chat-upload__problem-title {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.25rem;
  margin: 0;
  padding-inline: 1.5rem;
  font-size: clamp(1.05rem, 2.5vw, 1.2rem);
  font-weight: 700;
  line-height: 1.25;
  text-wrap: balance;
}

.chat-upload__problem-text {
  max-width: 30rem;
  margin: 0.3rem auto 0;
  color: #4b5563;
  font-size: 0.9rem;
  line-height: 1.4;
  text-wrap: balance;
}

.chat-upload__problem-actions {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 0.6rem;

  .chat-upload__primary {
    padding-block: 0.75em;
  }

  .chat-upload__help {
    margin-top: 0.4rem;
  }
}

.chat-upload__retry {
  cursor: pointer;
}

.chat-upload__pick {
  display: flex;
  flex-direction: column;
  align-items: center;
  cursor: pointer;

  &:hover .chat-upload__bubble {
    background: rgba(33, 166, 141, 0.18);
  }
}

.chat-upload__bubble {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: rgba(33, 166, 141, 0.12);
  border: 1px solid rgba(33, 166, 141, 0.25);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1rem;
}

.chat-upload__title {
  display: block;
  margin: 0;
  color: #1d1d1f;
  font-size: clamp(1.15rem, 2.5vw, 1.35rem);
  font-weight: 700;
  letter-spacing: -0.015em;
  line-height: 1.3;
  // The messenger's name in its colour, darkened to read on white.
  --messenger-text: color-mix(in srgb, var(--messenger-brand) 48%, #13232b);
}

.chat-upload__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.65rem;
  justify-content: center;
  margin-top: 1.4rem;
}

.chat-upload__primary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  min-width: min(100%, 15rem);
  background: #21a68d;
  color: #ffffff;
  font-size: 1.05rem;
  font-weight: 700;
  padding: 0.9em 2.2em;
  border-radius: 999px;
  cursor: pointer;
  box-shadow: 0 8px 24px rgba(33, 166, 141, 0.35);
  transition: all 0.2s ease;

  // Phones: room for the longer translations on one line
  @media (max-width: 599px) {
    font-size: 1rem;
    padding: 0.9em 1.3em;
  }

  &:hover,
  &:focus-visible {
    background: #2ab89c;
    transform: translateY(-1px);
  }

  &--quiet {
    background: #ffffff;
    color: #157a67;
    border: 1.5px solid #21a68d;
    box-shadow: none;

    &:hover,
    &:focus-visible {
      background: #f0faf7;
    }
  }
}

.chat-upload__direct {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  margin-top: 0.9rem;
  padding: 7px 12px;
  border-radius: 8px;
  font-size: 0.85rem;
  color: #5f6b68;
  cursor: pointer;

  &:hover,
  &:focus-visible {
    color: #157a67;
    background: rgba(33, 166, 141, 0.06);
  }
}

.chat-upload__sample {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  margin-top: 1rem;
  min-width: min(100%, 15rem);
  padding: 0.7em 1.6em;
  border: 1.5px solid #21a68d;
  border-radius: 999px;
  background: #ffffff;
  font-size: 0.95rem;
  font-weight: 600;
  color: #157a67;
  cursor: pointer;
  transition: background 0.15s ease;

  // Phones: room for the longer translations on one line
  @media (max-width: 599px) {
    font-size: 0.9rem;
    padding: 0.7em 1.1em;
  }

  &:hover,
  &:focus-visible {
    background: rgba(33, 166, 141, 0.08);
  }
}

.chat-upload__help {
  display: inline-flex;
  align-items: center;
  margin-top: 14px;
  padding: 4px 8px;
  border-radius: 8px;
  font-size: 0.9rem;
  font-weight: 600;
  color: #157a67;
  text-decoration: underline;
  text-underline-offset: 3px;

  &:hover,
  &:focus-visible {
    background: rgba(33, 166, 141, 0.1);
  }

  &--error {
    margin: 0 0 0 8px;
    padding: 0 4px;
  }
}

.chat-upload__spinner {
  width: 44px;
  height: 44px;
  border: 3px solid rgba(33, 166, 141, 0.2);
  border-top-color: #21a68d;
  border-radius: 50%;
  animation: chat-upload-spin 0.8s linear infinite;
  margin-bottom: 1rem;
}

@keyframes chat-upload-spin {
  to {
    transform: rotate(360deg);
  }
}

.chat-upload__meta {
  color: rgba(29, 29, 31, 0.6);
  font-size: 0.78rem;
}

.chat-upload__current {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 0.35rem;
  margin: 0.35rem 0 0.9rem;
  font-size: 0.85rem;
  color: #1d1d1f;

  .file-name {
    font-weight: 600;
    overflow-wrap: anywhere;
  }
}

.chat-upload__current-meta {
  color: #0f766e;
  font-size: 0.74rem;
}

.chat-upload__notice {
  margin-top: 14px;
  font-size: 0.85rem;
  font-weight: 600;
  color: #0f766e;
}

.chat-upload__error {
  margin-top: 14px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  font-size: 0.85rem;
  color: #dd2c00;
  background: rgba(221, 44, 0, 0.08);
  border: 1px solid rgba(221, 44, 0, 0.2);
  border-radius: 10px;
  padding: 8px 14px;

  :deep(a) {
    color: inherit;
    text-decoration: underline;
  }
}
</style>
