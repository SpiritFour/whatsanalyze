<template>
  <div>
    <div v-if="attachment" class="media-style">
      <audio
        v-if="audioSrc"
        controls
        :src="audioSrc"
        preload="metadata"
        :title="attachment.fileName"
      />
      <img
        v-else-if="
          attachment.mimeTypeData.mimeTypeGroup === MimeTypeGroup.image
        "
        :src="attachment.src"
        :title="attachment.fileName"
        :alt="attachment.fileName"
      />
      <video
        v-else-if="
          attachment.mimeTypeData.mimeTypeGroup === MimeTypeGroup.video
        "
        controls
        :title="attachment.fileName"
      >
        <source
          :src="attachment.src"
          :type="attachment.mimeTypeData.mimeType"
        />
      </video>
      <v-row v-else align="center" class="rando-file-container">
        <v-col class="ma-0 pa-0 pr-3" style="position: relative" cols="2">
          <v-row justify="center">
            <v-icon class="ma-0 pa-0" size="30" color="grey" start>
              mdi-file
            </v-icon>
          </v-row>
          <div class="center" style="font-size: xx-small">
            {{ attachment.mimeTypeData.mimeTypeEnding }}
          </div>
        </v-col>
        <v-col class="ma-auto pl-0 pr-2 py-1" align="left" cols="10">
          <div
            class="caption"
            style="
              white-space: nowrap;
              overflow: hidden;
              text-overflow: ellipsis;
            "
          >
            {{ attachment.fileName }}
          </div>
        </v-col>
      </v-row>
    </div>
  </div>
</template>

<script>
import { getAttachment, MimeTypeGroup } from "~/utils/attachments";
export default {
  name: "Attachment",
  props: {
    fileName: { type: String, required: true },
    attachments: { type: Array, required: true },
    voice: { type: Boolean, default: false },
  },
  data() {
    return {
      attachment: undefined,
      MimeTypeGroup,
    };
  },
  computed: {
    source() {
      return [this.fileName, this.attachments];
    },
    audioSrc() {
      const group = this.attachment?.mimeTypeData.mimeTypeGroup;
      return this.voice || group === MimeTypeGroup.audio
        ? this.attachment?.src
        : undefined;
    },
  },
  mounted() {
    this.$watch("source", this.loadAttachment, { immediate: true });
  },
  beforeUnmount() {
    this.clearAttachment();
  },
  methods: {
    clearAttachment() {
      if (this.attachment?.src) URL.revokeObjectURL(this.attachment.src);
      this.attachment = undefined;
    },
    async loadAttachment([fileName, attachments], _oldSource, onCleanup) {
      this.clearAttachment();
      let cancelled = false;
      onCleanup(() => {
        cancelled = true;
      });
      try {
        const attachment = await getAttachment(fileName, attachments);
        if (cancelled) return;
        this.attachment = {
          ...attachment,
          src: attachment.src
            ? URL.createObjectURL(
                new Blob([attachment.src], {
                  type: attachment.mimeTypeData.mimeType,
                }),
              )
            : undefined,
        };
      } catch (error) {
        console.error("Could not read attachment", fileName, error);
      }
    },
  },
};
</script>

<style>
.media-style img,
video,
audio,
a {
  max-width: 100%;
  max-height: 50vh;
}

.center {
  position: absolute;
  top: 0;
  left: -10px;
  bottom: 0;
  right: 0;
}

.rando-file-container {
  margin: 0;
  padding: 2px 0 2px 10px;
  border-radius: 5px;
  background-color: rgba(0, 0, 0, 0.2);
}
</style>
