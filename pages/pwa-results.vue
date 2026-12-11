<template>
  <div>
    <LandingHero
      :eyebrow="$t('homeLanding.heroEyebrow')"
      :title="$t('analyzeInSeconds')"
      :subtitle="$t('homeLanding.heroSubtitle')"
      :note="$t('toolsHub.heroNote')"
    >
      <div class="pwa-results__upload">
        <FileHandler
          ref="filehandler"
          source="pwa"
          @new_messages="newMessages"
          @open="newMessages"
          @me="setMe"
        />
        <LibraryStatus
          v-if="messages"
          :messages="messages"
          :source="source"
          surface="pwa"
        />
      </div>
    </LandingHero>
    <ChartsResults
      ref="results"
      :chat="chat"
      :attachments="attachments"
      :source="source"
      :source-name="sourceName"
      :messenger="messenger"
    />
  </div>
</template>

<script>
import { markRaw } from "vue";
import { Chat } from "~/utils/transformChatData";

export default {
  name: "PwaResults",
  setup() {
    useHead({
      meta: [
        {
          name: "robots",
          content: "noindex",
        },
      ],
    });
  },
  data() {
    return {
      chat: undefined,
      // The chat as parsed, for the saved-chat line under the box.
      messages: undefined,
      source: undefined,
      sourceName: undefined,
      messenger: undefined,
      attachments: undefined,
    };
  },
  created() {
    if (import.meta.client) {
      this.setupWorkBox();
    }
  },
  methods: {
    /** The reader, answered after the chat went on screen. */
    setMe(name) {
      if (this.chat) this.chat.me = name;
    },
    Chat,
    newMessages(chatObject) {
      // we only update with default chat object if chatis undefined
      if (!chatObject.default || this.chat === undefined) {
        // Raw: proxying every message of a long chat buys nothing.
        this.messages = markRaw(chatObject.messages);
        this.source = chatObject.source || null;
        this.sourceName = chatObject.sourceName ?? this.source?.name;
        this.messenger = chatObject.messenger;
        this.attachments = chatObject.attachments;
        this.chat = new Chat(chatObject.messages);
        this.chat.messenger = chatObject.messenger;
        this.chat.me = chatObject.me ?? chatObject.chat?.me ?? null;
      }
    },
    setupWorkBox() {
      let _this = this;
      if (window.$workbox !== undefined) {
        window.$workbox.then((workbox) => {
          if (workbox) {
            workbox.addEventListener("message", (m) => {
              // eslint-disable-next-line no-prototype-builtins
              if (_this.$route.query.hasOwnProperty("receiving-file-share")) {
                let files = m.data.file;
                // The handler accepts one ZIP or the export and its loose files.
                _this.$refs.filehandler.processFileList(files, true);
              }
            });
            workbox.messageSW("SHARE_READY");
          }
        });
      }
    },
  },
};
</script>

<style lang="scss" scoped>
.pwa-results__upload {
  max-width: 640px;
  margin: 0 auto;
}
</style>
