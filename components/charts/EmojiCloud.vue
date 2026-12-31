<template>
  <div class="emoji-cloud">
    <CloudCanvas
      :words="words"
      :min-font="26"
      :max-font="110"
      :font-family="fontFamily"
      :font-weight="400"
      title="Emojis"
    />
  </div>
</template>

<script>
import CloudCanvas from "~/components/charts/CloudCanvas.vue";
import { Chat } from "~/utils/transformChatData";

/**
 * The emoji people use most, sized by how often (CloudCanvas). Bigger than
 * the word cloud on purpose: most chats use a couple of dozen emoji at
 * most, and small they sat as a huddle in the middle of an empty card.
 */

export default {
  name: "EmojiCloud",
  components: { CloudCanvas },
  props: {
    chartdata: { type: Object, default: () => new Chat() },
  },
  data() {
    return {
      words: [],
      fontFamily:
        '"Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif',
    };
  },
  watch: {
    // deep: regrouping participants (GroupOthers) changes the chat in place
    chartdata: { handler: "load", immediate: true, deep: true },
  },
  methods: {
    async load() {
      const chat = this.chartdata;
      const words = await chat.getEmojiCloudData();
      if (chat !== this.chartdata) return;
      this.words = words.map(({ word, freq }) => ({ text: word, value: freq }));
    },
  },
};
</script>

<style scoped>
.emoji-cloud {
  width: 100%;
  min-height: 260px;
}
</style>
