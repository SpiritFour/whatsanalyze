<template>
  <!-- A message's words with links and search hits, all of it as text nodes:
       nothing a chat contains is ever read as HTML. -->
  <span class="viewer-text" dir="auto"
    ><template v-for="(piece, index) in pieces" :key="index"
      ><a
        v-if="piece.href"
        :href="piece.href"
        target="_blank"
        rel="noopener noreferrer nofollow"
        ><template v-for="(bit, at) in piece.bits" :key="at"
          ><mark v-if="bit.mark">{{ bit.text }}</mark
          ><template v-else>{{ bit.text }}</template></template
        ></a
      ><template v-for="(bit, at) in piece.bits" v-else :key="at"
        ><mark v-if="bit.mark">{{ bit.text }}</mark
        ><template v-else>{{ bit.text }}</template></template
      ></template
    ></span
  >
</template>

<script setup>
import { computed } from "vue";
import { textPieces } from "~/utils/chatViewer/text";

const props = defineProps({
  text: { type: String, required: true },
  /** The folded search, whose hits are marked (utils/chatViewer/text.js). */
  query: { type: String, default: "" },
});
const pieces = computed(() => textPieces(props.text, props.query));
</script>

<style scoped>
.viewer-text {
  /* A block, so each message is aligned to its own language's side. */
  display: block;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}

.viewer-text a {
  color: #a5defa;
  text-decoration: underline;
}

mark {
  border-radius: 3px;
  background: #ffd54a;
  color: #1d1d1f;
}
</style>
