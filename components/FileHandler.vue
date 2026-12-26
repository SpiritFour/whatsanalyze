<template>
  <!-- The home page's and the installed app's upload: the shared box
       (components/ChatUploadBox.vue), read here into a chat for the page. -->
  <div class="file-handler">
    <ChatUploadBox
      ref="box"
      input-id="uploadmytextfile"
      multiple
      :surface="source"
      library-source="home_list"
      :exclude-chat-id="excludeChatId"
      :loading="processing || !!sampleRequest"
      :offer-sample="offerSample"
      :error="errorText"
      :error-html="wrongFile"
      :messenger="messengerId"
      @files="processFileList"
      @sample="loadSample"
      @open="openSaved"
      @dismiss="$emit('flow_closed')"
    >
      <template #loading>
        <span v-if="sampleRequest">{{ $t("preparingAnalysis") }}</span>
        <!-- eslint-disable-next-line vue/no-v-html -- our own translation -->
        <span v-else v-html="$t('fileProcessing')"></span>
      </template>
    </ChatUploadBox>
  </div>
</template>

<script>
import { analyticsChat, analyticsTools } from "~/composables/useAnalytics";
import { peopleOf, useWhoAreYou } from "~/composables/useWhoAreYou";
import {
  isZipFile,
  NO_CHAT_CHOSEN,
  TELEGRAM_JSON_REQUIRED,
  META_JSON_REQUIRED,
  parseChatFile,
  parseSharedFiles,
} from "~/composables/useChatTool";
import { useLibrary } from "~/composables/useLibrary";
import { participantMessages } from "~/utils/utils";
import { describeFileForAnalytics, withRecognizedName } from "~/utils/fileKind";
import { SAMPLE_CHAT_NAME, SAMPLE_CHAT_URL } from "~/utils/ai/sample";
import {
  chatMessenger,
  SUPPORTED_MESSENGERS,
} from "~/utils/messengers/supported";
import {
  clearUpload,
  saveSelectedMedia,
  saveUpload,
} from "~/utils/uploadStore";

// No files came with a share into the installed app. (Also the analytics
// error code, as it has always been.)
const SHARED_FILE_MISSING = "_undefined_shared_file";

export default {
  name: "FileHandler",
  props: {
    // Where the upload happened, for analytics: "home", "pwa".
    source: { type: String, default: "home" },
    offerSample: { type: Boolean, default: false },
    // The app picked on the landing page (SUPPORTED_MESSENGERS), for the
    // export help. WhatsApp when not given.
    messenger: { type: Object, default: null },
    // A saved chat to leave out of the box's list.
    excludeChatId: { type: String, default: null },
  },
  // new_messages: an upload, read. open: a saved chat, opened. Both carry
  // `me`, the visitor's answer to "Which one is you?".
  // "me": the reader's answer to "Which one is you?", after the chat is up.
  emits: ["new_messages", "hide_explanation", "open", "me", "flow_closed"],
  setup() {
    return { library: useLibrary(), whoAreYou: useWhoAreYou() };
  },
  data() {
    return {
      wrongFile: false,
      fileErrorKey: "fileWrong",
      processing: false,
      isSuccess: false,
      sampleRequest: null,
      sampleFailed: false,
    };
  },
  computed: {
    messengerId() {
      return (this.messenger || SUPPORTED_MESSENGERS[0]).id;
    },
    errorText() {
      if (this.wrongFile) return this.$t(this.fileErrorKey);
      return this.sampleFailed ? this.$t("toolDropzone.sampleFailed") : "";
    },
  },
  beforeUnmount() {
    this.sampleRequest?.abort();
  },
  methods: {
    /** The upload flow, as "Analyze your chat now" opens it. */
    chooseFile() {
      this.$refs.box?.chooseFile();
    },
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
     * A chat shared into the installed app (pages/pwa-results.vue): the box
     * shows it is busy while the service worker hands the files over, so the
     * visitor never sees an empty upload box in between.
     */
    async receiveShared(filesPromise) {
      this.processing = true;
      this.wrongFile = false;
      const files = await filesPromise.catch(() => []);
      return this.processFileList(files, true);
    },
    /**
     * Parsing happens in composables/useChatTool, which is also what the
     * /tools pages use — one answer to what a WhatsApp export contains,
     * whichever box the file was dropped into.
     */
    // `how`: "picker" or "drop" from the box, or true for files shared to
    // the installed app (pages/pwa-results.vue).
    async processFileList(fileList, how = "picker") {
      const files = Array.from(fileList || []);
      const shared = how === true;
      // Android often hands over an export without its name's ending or a
      // type; named by its content, it counts and saves as what it is.
      if (files.length === 1) files[0] = await withRecognizedName(files[0]);
      this.pickedFile = files.length === 1 ? files[0] : null;

      this.sampleRequest?.abort();
      this.sampleRequest = null;
      this.sampleFailed = false;
      this.processing = true;
      this.isSuccess = false;
      this.wrongFile = false;
      this.fileErrorKey = "fileWrong";

      if (!files.length) return this.showErrorMessage(SHARED_FILE_MISSING);

      const multiple = shared || files.length > 1;
      if (!multiple) {
        analyticsChat.uploadStarted(
          isZipFile(files[0]) ? "zip" : "txt",
          how === "drop" ? "drop" : "picker",
        );
      }

      try {
        const chatObject = multiple
          ? await parseSharedFiles(files)
          : await parseChatFile(files[0]);
        // Not a chat export: say so, instead of an empty analysis.
        if (!participantMessages(chatObject.messages).length) {
          throw new Error("no_messages");
        }
        // Saved on this device by default. Started before the page is handed
        // the chat, so anything there that asks whether it is saved waits for
        // the answer instead of seeing an unsaved chat.
        const saving = this.library.keep(chatObject, {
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
        // The chat goes on screen at once, from the reader's side if that is
        // saved; otherwise "Which one is you?" is asked over the results.
        const who = peopleOf(chatObject.messages);
        const knownId = this.library.idFor(chatObject.messages);
        const me = this.whoAreYou.saved(who.people, knownId);
        this.updateMessages({ ...chatObject, me });
        if (!me) {
          this.whoAreYou.askBehind(
            { ...who, chatId: knownId ?? saving, surface: this.source },
            (name) => this.$emit("me", name),
          );
        }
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
      this.pickedFile = null;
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
        chatMessenger(chatObject),
      );
    },

    /** A saved chat picked in "Your chats", opened already by the box. */
    openSaved(opened) {
      const who = peopleOf(opened.messages);
      const me = this.whoAreYou.saved(who.people, opened.chat.id);
      this.$emit("open", { ...opened, me });
      if (!me) {
        this.whoAreYou.askBehind(
          { ...who, chatId: opened.chat.id, surface: this.source },
          (name) => this.$emit("me", name),
        );
      }
    },

    showErrorMessage(text = undefined) {
      this.wrongFile = true;
      this.fileErrorKey =
        text === SHARED_FILE_MISSING
          ? "shareTargetMissing"
          : text === META_JSON_REQUIRED
            ? "metaJsonRequired"
            : text === TELEGRAM_JSON_REQUIRED
              ? "telegramJsonRequired"
              : "fileWrong";
      this.processing = false;
      this.isSuccess = false;
      const errorCode = text ? String(text).replace(/\s+/g, "_") : "unknown";
      // What kind of file failed (never its name), to tell a format we can't
      // read from a file that is no chat.
      const picked = this.pickedFile;
      this.pickedFile = null;
      describeFileForAnalytics(picked)
        .catch(() => undefined)
        .then((fileType) => analyticsChat.parsedError(errorCode, fileType));
    },
  },
};
</script>

<style lang="scss" scoped>
.file-handler {
  width: 100%;
}
</style>
