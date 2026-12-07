<template>
  <div class="media-style">
    <audio
      v-if="src && isAudio"
      controls
      :src="src"
      preload="metadata"
      :title="fileName"
      @error="clearSource"
    />
    <img
      v-else-if="src && mime.mimeTypeGroup === MimeTypeGroup.image"
      :src="src"
      :title="fileName"
      :alt="fileName"
      @error="clearSource"
    />
    <video
      v-else-if="src && mime.mimeTypeGroup === MimeTypeGroup.video"
      controls
      :src="src"
      :title="fileName"
      @error="clearSource"
    />
    <div v-else class="attachment-file text-white">
      <v-icon size="20" aria-hidden="true">mdi-file</v-icon>
      <span>{{ fileName }}</span>
    </div>
  </div>
</template>

<script>
import { toRaw } from "vue";
import {
  getAttachmentBytes,
  getAttachmentMimeType,
  MimeTypeGroup,
} from "~/utils/attachments";

export default {
  name: "Attachment",
  props: {
    fileName: { type: String, required: true },
    attachments: { type: Array, required: true },
    voice: { type: Boolean, default: false },
  },
  data() {
    return { src: undefined, MimeTypeGroup };
  },
  computed: {
    source() {
      return [this.fileName, this.attachments];
    },
    mime() {
      return getAttachmentMimeType(this.fileName);
    },
    isAudio() {
      return this.voice || this.mime.mimeTypeGroup === MimeTypeGroup.audio;
    },
  },
  mounted() {
    this.$watch("source", this.loadSource, { immediate: true });
  },
  beforeUnmount() {
    this.clearSource();
  },
  methods: {
    clearSource() {
      if (this.src) URL.revokeObjectURL(this.src);
      this.src = undefined;
    },
    async loadSource([fileName, attachments], _oldSource, onCleanup) {
      this.clearSource();
      let cancelled = false;
      onCleanup(() => {
        cancelled = true;
      });
      try {
        const bytes = await getAttachmentBytes(fileName, toRaw(attachments));
        if (cancelled || !bytes?.length) return;
        this.src = URL.createObjectURL(
          new Blob([bytes], {
            type:
              this.isAudio && this.mime.mimeType === "video/mp4"
                ? "audio/mp4"
                : this.mime.mimeType,
          }),
        );
      } catch (error) {
        console.error("Could not read attachment", fileName, error);
      }
    },
  },
};
</script>

<style scoped>
.media-style :is(img, video, audio) {
  display: block;
  max-width: 100%;
  max-height: 50vh;
}

.attachment-file {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.25rem 0.4rem;
  border-radius: 5px;
  background-color: rgba(0, 0, 0, 0.2);
  overflow-wrap: anywhere;
}
</style>
