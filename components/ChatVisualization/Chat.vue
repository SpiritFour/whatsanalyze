<template>
  <v-container>
    <div class="text-center my-4">
      <v-menu>
        <template #activator="{ props: activatorProps }">
          <UiButton size="sm" v-bind="activatorProps">
            {{ $t("changeView") }}
          </UiButton>
        </template>
        <v-list>
          <v-list-item
            v-for="(color, name) in chat.personColorMap"
            :key="name"
            @click="changeEgoTo(name)"
          >
            <v-list-item-title :style="'color: ' + color">
              {{ name }}
            </v-list-item-title>
          </v-list-item>
        </v-list>
      </v-menu>
    </div>

    <!-- Chat -->
    <v-container id="chat" class="chat">
      <v-row
        v-for="(data, idx) in chat.chatObject.slice(
          startIdx,
          startIdx + offset,
        )"
        :key="idx"
        class="scroll-stop"
        no-gutters
      >
        <v-sheet
          :class="{
            myMessage: selectedEgo
              ? selectedEgo === data.author
              : !!chat.messagesPerPerson[0] &&
                chat.messagesPerPerson[0].name === data.author,
            system: chat.personColorMap[data.author] === undefined,
          }"
          class="pa-2 ma-2"
          color="rgb(38, 45, 49)"
          elevation="1"
          max-width="70%"
          rounded="lg"
        >
          <div
            :style="'color: ' + chat.personColorMap[data.author]"
            class="text-small font-weight-bold author text-left"
          >
            {{ data.author }}
          </div>

          <div v-if="data.media">
            <v-img contain width="100%" />
          </div>

          <template
            v-for="(file, index) in messageAttachments(data)"
            :key="index"
          >
            <Attachment
              :file-name="file.fileName"
              :attachments="attachments || []"
              :voice="
                isVoiceAttachment(file.fileName, file.label ?? data.message)
              "
            />
            <p
              v-if="voiceTranscripts[file.fileName]"
              class="voice-transcript text-white"
              data-chat-voice-transcript
            >
              {{ voiceTranscripts[file.fileName] }}
            </p>
          </template>
          <div
            v-if="!data.attachment || (data.message || '').includes('\n')"
            class="text-white message"
            v-html="
              parseMessage(
                withoutAttachmentMarker(
                  data.message,
                  data.attachment?.fileName,
                ),
              )
            "
          ></div>

          <div
            class="text-body-small text-right date pt-2"
            style="color: rgb(204, 204, 204)"
          >
            {{ _getDateString(data.date) }}
          </div>
        </v-sheet>
      </v-row>
      <v-row
        v-if="
          chat.chatObject.slice(startIdx + offset, startIdx + 2 * offset)
            .length > 0
        "
        class="my-8"
      >
        <UiButton class="ma-auto" @click="nextMessages">
          Load next {{ offset }} messages
        </UiButton>
      </v-row>
    </v-container>
  </v-container>
</template>

<script>
import { chatFingerprint } from "~/utils/chatFingerprint";
import { transcriptsFor } from "~/utils/transcribe/voiceTranscripts";
import { isVoiceAttachment } from "~/utils/pdf/voiceNote";
import {
  messageAttachments,
  withoutAttachmentMarker,
} from "~/utils/messageAttachments";
import { getDateString } from "~/utils/utils";
import { analyticsChat } from "~/composables/useAnalytics";

export default {
  name: "Chat",
  props: ["chat", "attachments"],
  data() {
    return {
      startIdx: 0,
      selectedEgo: "",
      offset: 20,
    };
  },
  computed: {
    voiceTranscripts() {
      const fingerprint = chatFingerprint(this.chat);
      return fingerprint ? transcriptsFor(fingerprint) : {};
    },
  },
  methods: {
    messageAttachments,
    isVoiceAttachment,
    withoutAttachmentMarker,
    escapeHtml(text) {
      return text
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
    },
    parseMessage(message) {
      const validUrl = new RegExp(
        "(https?:\\/\\/)?" + // protocol
          "((?:[a-z\\d]+(?:-[a-z\\d]+)*\\.)+[a-z]{2,}|" + // domain name
          "((\\d{1,3}\\.){3}\\d{1,3}))" + // OR ip (v4) address
          "(\\:\\d+)?(\\/[-a-z\\d%_.~+]*)*" + // port and path
          "(\\?[;&a-z\\d%_.~+=-]*)?" + // query string
          "(\\#[-a-z\\d_]*)?",
        "i",
      );

      // "<media omitted>", "<Medien ausgeschlossen>", ... — WhatsApp's own
      // marker for an attachment that was left out of the export. The whole
      // message is one angle-bracket tag, so it used to be dropped as unknown
      // HTML and left a bubble with nothing but a name and a time in it.
      const omitted = message.trim().match(/^<([^<>]+)>$/);
      if (omitted) {
        return (
          '<span class="omitted">📎 ' + this.escapeHtml(omitted[1]) + "</span>"
        );
      }

      const words = message.split(" ");
      let htmlMessage = "";
      words.forEach((word) => {
        const safeWord = this.escapeHtml(word);
        // No real URL is this long; skip the regex so a pathological word
        // (e.g. a long hash with no spaces) can't stall it on backtracking.
        if (word.length <= 2048 && validUrl.test(word)) {
          // Always an absolute http(s) link: a bare "example.com" used to
          // become a link to a page on whatsanalyze.com, and anything else a
          // message can carry ("javascript:...") must never end up in an href.
          const href = /^https?:\/\//i.test(word)
            ? encodeURI(word)
            : "https://" + encodeURI(word.replace(/^[a-z]+:\/*/i, ""));
          htmlMessage +=
            '<a style="word-break: break-all" rel="noopener noreferrer" target="_blank" href="' +
            href +
            '">' +
            safeWord +
            "</a>" +
            " ";
        } else {
          htmlMessage += safeWord + " ";
        }
      });
      return htmlMessage;
    },
    changeEgoTo(name) {
      this.$emit("setEgo", name);
      this.selectedEgo = name;
      analyticsChat.participantChanged();
    },
    _getDateString(date) {
      return getDateString(date, true, this.$i18n.locale);
    },
    nextMessages() {
      this.startIdx += this.offset;
      const container = this.$el.querySelector("#chat");
      container.scrollTop = 0;
    },
  },
};
</script>

<style scoped>
.voice-transcript {
  margin-top: 0.4rem;
  padding-inline-start: 0.6rem;
  border-inline-start: 2px solid currentColor;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}

.scroll-stop {
  scroll-snap-align: start;
}

.chat {
  scroll-snap-type: y mandatory;
  border-radius: 10px;
  width: 100%;
  height: 90vh;
  background-repeat: initial;
  overflow: scroll;
  overflow-x: hidden;
  background-color: rgb(13, 20, 24);
  background-image: url("/dark-bg.jpg");
}

.myMessage {
  background-color: rgb(14, 97, 98) !important;
  margin-left: auto !important;
}

.message {
  text-align: left;
  word-break: break-word;
}

/*
 * Links live on a dark doodle background, where the browser's default blue is
 * all but unreadable. This is the blue WhatsApp itself uses on dark bubbles.
 */
.message :deep(a) {
  color: #53bdeb;
  text-decoration: underline;
}

.message :deep(.omitted) {
  color: rgb(204, 204, 204);
  font-style: italic;
}

.system {
  background-color: rgb(53, 53, 38) !important;
  max-width: 70% !important;
  margin-left: auto !important;
  margin-right: auto !important;
  text-align: center;
  word-wrap: break-word;
}

.system .message {
  text-align: center;
  color: rgb(250, 217, 100) !important;
}

.system .author,
.system .date {
  display: none;
}
</style>
