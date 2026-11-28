<template>
  <div class="word-cloud">
    <CloudCanvas
      :words="words"
      :min-font="10"
      :max-font="60"
      :font-family="fontFamily"
      :colors="['#8fd8c8', '#0f6b5a']"
      :rotate-every="5"
      :title="$t('wordCloud')"
    />
  </div>
</template>

<script>
import { withoutEmoji } from "emoji-aware";
import CloudCanvas from "~/components/charts/CloudCanvas.vue";
import { Chat } from "~/utils/transformChatData";
import { chartFontFamily } from "~/utils/chartTheme";

/**
 * The words people use most, sized by how often (CloudCanvas). The more
 * often a word is used, the deeper the teal: the colour repeats what the
 * size already says instead of handing out random hues.
 *
 * No stopword prop: the filtering happens in Chat.getAllWords, shared with
 * the word counter tool.
 */
export default {
  name: "WordCloud",
  components: { CloudCanvas },
  props: {
    chartdata: { type: Object, default: () => new Chat() },
  },
  data() {
    return { words: [], fontFamily: chartFontFamily };
  },
  watch: {
    // deep: regrouping participants (GroupOthers) changes the chat in place
    chartdata: { handler: "load", immediate: true, deep: true },
  },
  methods: {
    async load() {
      const chat = this.chartdata;
      const words = await chat.getAllWords();
      // Another chat arrived meanwhile: its own load() fills the cloud.
      if (chat !== this.chartdata) return;
      this.words = words
        .filter(({ word }) => withoutEmoji(word).length > 0)
        .map(({ word, freq }) => ({ text: word, value: freq }));
    },
  },
};
</script>

<style scoped>
/* A cloud with no height at all draws nothing: it carries its own floor. */
.word-cloud {
  width: 100%;
  min-height: 320px;
}
</style>
