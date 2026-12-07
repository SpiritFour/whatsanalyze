<template>
  <div
    class="file-handler"
    :class="{
      'is-dragging': isDragging,
      'has-file': hasChat && !processing && !wrongFile && !isDragging,
    }"
    @dragover.prevent="dragOver"
    @dragleave.prevent="dragLeave"
    @drop.prevent="drop($event)"
  >
    <label for="uploadmytextfile" class="file-handler__drop">
      <input
        id="uploadmytextfile"
        ref="fileInput"
        multiple
        type="file"
        accept=".txt, .zip, .jsonl, .json, .html"
        @change="requestUploadFile"
      />

      <!-- Parsing -->
      <div
        v-if="processing || sampleRequest"
        class="file-handler__state"
        role="status"
      >
        <span class="file-handler__spinner"></span>
        <span v-if="sampleRequest" class="file-handler__title">{{
          $t("preparingAnalysis")
        }}</span>
        <span
          v-else
          class="file-handler__title"
          v-html="$t('fileProcessing')"
        ></span>
      </div>

      <!-- Dragging over the box -->
      <div v-else-if="isDragging" class="file-handler__state">
        <span class="file-handler__bubble">
          <v-icon size="30" color="#21a68d">mdi-tray-arrow-down</v-icon>
        </span>
        <span class="file-handler__title">{{ $t("fileDrop") }}</span>
      </div>

      <!-- Chat parsed: the box shrinks to a confirmation bar -->
      <div v-else-if="hasChat && !wrongFile" class="file-handler__loaded">
        <v-icon color="#21a68d">mdi-check-decagram</v-icon>
        <span class="file-handler__loaded-text">
          <span v-html="$t('fileDone')"></span>
          <span class="file-handler__loaded-hint flex gap-1">
            <span v-html="$t('fileSelect')"></span>
            <span v-html="$t('fileAnother')"></span>
          </span>
        </span>
      </div>

      <!-- Idle, or the last file was not a chat export -->
      <div v-else class="file-handler__state">
        <span class="file-handler__bubble">
          <v-icon size="30" color="#21a68d">mdi-tray-arrow-down</v-icon>
        </span>
        <span class="file-handler__title">
          <slot name="title">{{ $t("toolDropzone.dropTitle") }}</slot>
        </span>
        <span class="file-handler__subtitle">
          <slot name="subtitle">{{ $t("toolDropzone.dropSubtitle") }}</slot>
        </span>
      </div>
    </label>
    <div
      v-if="
        !processing && !sampleRequest && !isDragging && (!hasChat || wrongFile)
      "
      class="file-handler__actions"
    >
      <button
        type="button"
        class="file-handler__button"
        @click="$refs.fileInput?.click()"
      >
        <v-icon size="18">mdi-file-upload-outline</v-icon>
        {{ $t("toolDropzone.selectFile") }}
      </button>
      <button
        v-if="offerSample"
        type="button"
        class="file-handler__sample"
        @click="loadSample"
      >
        <v-icon size="18">mdi-play-circle-outline</v-icon>
        {{ $t("toolDropzone.trySample") }}
      </button>
    </div>
    <p v-if="sampleFailed" class="file-handler__error" role="alert">
      {{ $t("toolDropzone.sampleFailed") }}
    </p>
    <p
      v-if="wrongFile"
      class="file-handler__error"
      v-html="$t(fileErrorKey)"
    ></p>
    <p v-if="notice" class="file-handler__notice" role="status">
      {{ notice }}
    </p>
  </div>
</template>

<script>
import { analyticsChat, analyticsTools } from "~/composables/useAnalytics";
import {
  isZipFile,
  NO_CHAT_CHOSEN,
  TELEGRAM_JSON_REQUIRED,
  META_JSON_REQUIRED,
  parseChatFile,
  parseSharedFiles,
} from "~/composables/useChatTool";
import { useLibrary } from "~/composables/useLibrary";
import { SAMPLE_CHAT_NAME, SAMPLE_CHAT_URL } from "~/utils/ai/sample";
import {
  clearUpload,
  saveSelectedMedia,
  saveUpload,
} from "~/utils/uploadStore";

export default {
  name: "FileHandler",
  props: {
    // Where the upload happened, for analytics: "home", "pwa".
    source: { type: String, default: "home" },
    offerSample: { type: Boolean, default: false },
    sampleActive: { type: Boolean, default: false },
  },
  emits: ["new_messages", "hide_explanation"],
  setup() {
    return { library: useLibrary() };
  },
  data() {
    return {
      isDragging: false,
      wrongFile: false,
      fileErrorKey: "fileWrong",
      processing: false,
      isSuccess: false,
      sampleRequest: null,
      sampleFailed: false,
      // A line about something other than a chat: a restored backup.
      notice: "",
    };
  },
  computed: {
    hasChat() {
      return this.isSuccess || this.sampleActive;
    },
  },
  mounted() {
    // The page is prerendered, so this input is on screen and clickable
    // before Vue hydrates it. A file picked in that window fires its change
    // event into nothing, and the drop zone just sits there — so take
    // whatever is already selected once the handler is live.
    const input =
      (this.$el?.querySelector &&
        this.$el.querySelector("#uploadmytextfile")) ||
      this.$refs.fileInput ||
      document.getElementById("uploadmytextfile");
    if (input && input.files && input.files.length) {
      this.processFileList(input.files);
    }
  },
  beforeUnmount() {
    this.sampleRequest?.abort();
  },
  methods: {
    async loadSample() {
      const request = new AbortController();
      this.sampleRequest = request;
      this.sampleFailed = false;
      analyticsTools.sampleLoaded(this.source);
      try {
        const response = await fetch(SAMPLE_CHAT_URL, {
          signal: request.signal,
        });
        if (!response.ok) throw new Error(`sample_http_${response.status}`);
        const chat = await parseChatFile(await response.text());
        if (!chat.messages.length) throw new Error("sample_empty");
        if (request.signal.aborted || !this.offerSample) return;

        await clearUpload();
        if (request.signal.aborted || !this.offerSample) return;
        this.library.clearActive();
        this.updateMessages({
          ...chat,
          sample: true,
          sourceName: SAMPLE_CHAT_NAME,
        });
      } catch (error) {
        if (request.signal.aborted) return;
        this.sampleFailed = true;
        analyticsTools.error(this.source, error?.message || "sample_failed");
      } finally {
        if (this.sampleRequest === request) this.sampleRequest = null;
      }
    },
    /**
     * Parsing happens in composables/useChatTool, which is also what the
     * /tools pages use — one answer to what a WhatsApp export contains,
     * whichever box the file was dropped into.
     */
    async processFileList(fileList, shared = false) {
      const files = Array.from(fileList || []);
      const wasDragged = this.isDragging;

      this.sampleRequest?.abort();
      this.sampleRequest = null;
      this.sampleFailed = false;
      this.isDragging = false;
      this.processing = true;
      this.isSuccess = false;
      this.wrongFile = false;
      this.fileErrorKey = "fileWrong";
      this.notice = "";

      if (!files.length) return this.showErrorMessage("_undefined_shared_file");

      // A backup of the saved chats is restored by dropping it here too.
      if (files.length === 1 && this.library.isBackupFile(files[0])) {
        return this.restoreBackup(files[0]);
      }

      const multiple = shared || files.length > 1;
      if (!multiple) {
        analyticsChat.uploadStarted(
          isZipFile(files[0]) ? "zip" : "txt",
          wasDragged ? "drop" : "picker",
        );
      }

      try {
        const chatObject = multiple
          ? await parseSharedFiles(files)
          : await parseChatFile(files[0]);
        // Saved on this device by default. Started before the page is handed
        // the chat, so anything there that asks whether it is saved waits for
        // the answer instead of seeing an unsaved chat.
        void this.library.keep(chatObject, {
          source: shared ? "share_target" : this.source,
        });
        // Keep the media available when the tab returns from checkout.
        if (chatObject.messenger && chatObject.messenger !== "whatsapp") {
          await saveSelectedMedia(
            chatObject.messages,
            chatObject.attachments,
            chatObject.source,
            chatObject.messenger,
          );
        } else if (multiple) {
          await clearUpload();
        } else {
          await saveUpload(files[0]);
        }
        this.updateMessages(chatObject);
      } catch (error) {
        // Closing the "which chat?" dialog is no failure.
        if (error?.message === NO_CHAT_CHOSEN) {
          this.processing = false;
          return;
        }
        console.error("Chat parsing failed", error);
        this.showErrorMessage(error?.message);
      }
    },

    updateMessages(chatObject) {
      this.$emit("new_messages", chatObject);
      this.$emit("hide_explanation", true);
      this.processing = false;
      this.isSuccess = !chatObject.sample;
      if (chatObject.sample) return;
      analyticsChat.parsedSuccess(
        chatObject.messages?.length || 0,
        // Participants, counted off the parsed messages. The transformed chat
        // knows this too, but it does not exist yet at this point.
        new Set(chatObject.messages?.map((message) => message.author)).size,
        chatObject.durationMs,
      );
    },

    async restoreBackup(file) {
      try {
        const { added, merged } = await this.library.restoreBackup(file);
        this.notice = this.$t("library.backupRestored", {
          count: added + merged,
        });
      } catch (error) {
        console.warn("Could not restore the backup:", error);
        this.notice = this.$t("library.backupInvalid");
      } finally {
        this.processing = false;
      }
    },

    showErrorMessage(text = undefined) {
      this.wrongFile = true;
      this.fileErrorKey =
        text === META_JSON_REQUIRED
          ? "metaJsonRequired"
          : text === TELEGRAM_JSON_REQUIRED
            ? "telegramJsonRequired"
            : "fileWrong";
      this.processing = false;
      this.isSuccess = false;
      const errorCode = text ? String(text).replace(/\s+/g, "_") : "unknown";
      analyticsChat.parsedError(errorCode);
    },

    dragOver() {
      this.isDragging = true;
    },

    dragLeave() {
      this.isDragging = false;
    },

    drop(e) {
      this.processFileList(e.dataTransfer.files);
    },

    requestUploadFile(e) {
      const files =
        e?.target?.files ||
        this.$refs.fileInput?.files ||
        (this.$el?.querySelector &&
          this.$el.querySelector("#uploadmytextfile")?.files) ||
        document.getElementById("uploadmytextfile")?.files;
      this.processFileList(files || []);
    },
  },
};
</script>

<style lang="scss" scoped>
// Same card as components/tools/ToolDropzone.vue — the upload box is the first
// thing every visitor touches, so it looks identical on the homepage, the PWA
// share target and the tool pages.
.file-handler {
  width: 100%;
  position: relative;
  background: $wa-surface-white;
  color: $wa-ink;
  border: 2px dashed $wa-border;
  border-radius: $wa-radius-xl;
  padding: clamp(0.8rem, 3vw, 2rem) clamp(1rem, 2vw, 1.5rem);
  text-align: center;
  transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
  box-shadow: $wa-shadow-lg;

  &:hover,
  &:focus-within {
    border-color: $wa-accent;
  }

  &.is-dragging {
    border-color: $wa-accent;
    background: #f0fdf4;
    transform: scale(1.01);
  }

  &.has-file {
    padding: 1.1rem 1.5rem;
    border-style: solid;
    border-color: #bbf7d0;
    background: #f0fdf4;
  }
}

.file-handler__drop {
  display: block;
  cursor: pointer;
}

input[type="file"] {
  display: none;
}

.file-handler__state {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.file-handler__bubble {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: $wa-accent-soft;
  border: 1px solid rgba(33, 166, 141, 0.25);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1rem;
}

.file-handler__title {
  font-size: clamp(1.15rem, 2.5vw, 1.35rem);
  font-weight: 700;
  letter-spacing: -0.015em;
  line-height: 1.3;
}

.file-handler__subtitle {
  margin-top: 0.5rem;
  font-size: 0.95rem;
  color: $wa-ink-muted;
}

.file-handler__actions {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.65rem;
  margin-top: 1.8rem;
}

.file-handler__button,
.file-handler__sample {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  border-radius: $wa-radius-pill;
  font-size: 0.95rem;
  font-weight: 600;
  cursor: pointer;
}

.file-handler__button {
  padding: 0.8em 1.8em;
  background: $wa-accent;
  color: $wa-surface-white;
  box-shadow: $wa-shadow-accent;
  transition:
    background 0.2s ease,
    transform 0.2s ease;
  &:hover,
  &:focus-visible {
    background: $wa-accent-light;
    transform: translateY(-1px);
  }
}

.file-handler__sample {
  padding: 0.8em 1.6em;
  border: 1px solid $wa-border;
  background: $wa-surface-light;
  color: $wa-ink;
  transition:
    background 0.2s ease,
    border-color 0.2s ease;

  &:hover,
  &:focus-visible {
    background: #e5e5ea;
    border-color: rgba(29, 29, 31, 0.2);
  }
}

.file-handler__loaded {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  text-align: left;
}

.file-handler__loaded-text {
  display: flex;
  flex-direction: column;
  font-size: 0.96rem;
  font-weight: 700;
}

.file-handler__loaded-hint {
  font-size: 0.8rem;
  font-weight: 500;
  color: $wa-ink-muted;

  :deep(strong) {
    font-weight: 600;
  }
}

.file-handler__spinner {
  width: 44px;
  height: 44px;
  margin-bottom: 1rem;
  border: 3px solid $wa-accent-soft;
  border-top-color: $wa-accent;
  border-radius: 50%;
  animation: file-handler-spin 0.8s linear infinite;
}

@keyframes file-handler-spin {
  to {
    transform: rotate(360deg);
  }
}

.file-handler__notice {
  margin: 1rem 0 0;
  font-size: 0.9rem;
  font-weight: 600;
  color: $wa-accent-dark;
}

.file-handler__error {
  margin: 1rem 0 0;
  padding: 0.6rem 0.9rem;
  border-radius: $wa-radius-sm;
  font-size: 0.9rem;
  color: #dd2c00;
  background: rgba(221, 44, 0, 0.08);
  border: 1px solid rgba(221, 44, 0, 0.2);
}
</style>
