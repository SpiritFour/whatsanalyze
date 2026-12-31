<template>
  <p v-if="system" class="viewer-notice">
    <ChatViewerText :text="body" :query="query" />
  </p>
  <article
    v-else
    class="viewer-bubble"
    :class="{ 'is-mine': mine, 'is-current': current }"
    :aria-current="current ? 'true' : undefined"
  >
    <h3
      v-if="named"
      class="viewer-bubble__author"
      :style="mine ? undefined : { color }"
      dir="auto"
    >
      {{ message.author }}
    </h3>

    <template v-for="file in files" :key="file.fileName">
      <!-- Loaded once the row has stayed a moment: flying past a thousand
           photos unpacks none of them. -->
      <Attachment
        v-if="settled"
        :file-name="file.fileName"
        :attachments="attachments"
        :voice="isVoiceAttachment(file.fileName, file.label ?? message.message)"
      />
      <div v-else class="viewer-bubble__waiting">{{ file.fileName }}</div>
      <p v-if="transcripts[file.fileName]" class="viewer-bubble__transcript">
        <ChatViewerText :text="transcripts[file.fileName]" :query="query" />
      </p>
    </template>

    <p v-if="omitted" class="viewer-bubble__omitted">📎 {{ omitted }}</p>
    <p v-else-if="body" class="viewer-bubble__text">
      <ChatViewerText :text="body" :query="query" />
    </p>
    <time class="viewer-bubble__time" :datetime="message.date.toISOString()">{{
      time
    }}</time>
  </article>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import Attachment from "~/components/Attachment.vue";
import ChatViewerText from "~/components/chat-viewer/ChatViewerText.vue";
import { isSystem, messageBody } from "~/utils/chatViewer";
import { messageAttachments } from "~/utils/messageAttachments";
import { isVoiceAttachment } from "~/utils/pdf/voiceNote";

const props = defineProps({
  message: { type: Object, required: true },
  attachments: { type: Array, default: () => [] },
  transcripts: { type: Object, default: () => ({}) },
  /** The sender's name on top: only when the sender changes. */
  named: { type: Boolean, default: true },
  mine: { type: Boolean, default: false },
  /** The search hit the reader is at. */
  current: { type: Boolean, default: false },
  color: { type: String, default: "" },
  time: { type: String, default: "" },
  query: { type: String, default: "" },
});

const system = computed(() => isSystem(props.message));
const files = computed(() => messageAttachments(props.message));
const body = computed(() => messageBody(props.message));
/** "<Media omitted>": the export's own words for a file it left out. */
const omitted = computed(
  () => !files.value.length && body.value.match(/^<([^<>]+)>$/)?.[1],
);

const settled = ref(false);
let timer;
onMounted(() => {
  if (files.value.length) timer = setTimeout(() => (settled.value = true), 150);
});
onBeforeUnmount(() => clearTimeout(timer));
</script>

<style scoped>
.viewer-notice {
  margin: 0 auto;
  width: fit-content;
  max-width: min(85%, 34rem);
  padding: 0.4rem 0.75rem;
  border-radius: 8px;
  background: #353526;
  color: #fad964;
  font-size: 0.8rem;
  line-height: 1.4;
  text-align: center;
}

.viewer-bubble {
  width: fit-content;
  min-width: 5rem;
  max-width: min(82%, 36rem);
  padding: 0.4rem 0.6rem 0.3rem;
  border-radius: 10px;
  background: #262d31;
  color: #fff;
  text-align: start;
}

.viewer-bubble.is-mine {
  margin-inline-start: auto;
  background: #0b5253;
}

.viewer-bubble.is-current {
  outline: 2px solid #ffd54a;
  outline-offset: 1px;
}

.viewer-bubble__author {
  margin: 0 0 0.15rem;
  font-size: 0.8rem;
  font-weight: 700;
  line-height: 1.3;
  overflow-wrap: anywhere;
}

.viewer-bubble__text,
.viewer-bubble__omitted {
  margin: 0;
  font-size: 0.95rem;
  line-height: 1.4;
}

.viewer-bubble__omitted {
  color: #d6d9db;
  font-style: italic;
}

.viewer-bubble__transcript {
  margin: 0.4rem 0 0.2rem;
  padding-inline-start: 0.6rem;
  border-inline-start: 2px solid currentColor;
  font-size: 0.95rem;
}

.viewer-bubble__waiting {
  padding: 0.25rem 0.4rem;
  overflow-wrap: anywhere;
}

.viewer-bubble__time {
  display: block;
  color: #d6d9db;
  font-size: 0.7rem;
  line-height: 1.4;
  text-align: end;
}
</style>
