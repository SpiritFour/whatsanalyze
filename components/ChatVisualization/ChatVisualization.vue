<template>
  <div class="my-4 mb-16 grow">
    <div
      class="text-[2.8125rem] font-bold leading-[1.1556] md:text-[3.5625rem] md:leading-[1.1228] md:tracking-[-0.0044em]"
    >
      {{ $t("fullChat") }}
    </div>
    <hr class="h-0 border-0 border-t border-solid border-black/[0.12] py-5" />
    <!-- this could be refactored into a component -->
    <div id="payButton" class="flex flex-wrap justify-center">
      <PdfDownload
        :attachments="attachments"
        :chat="chat"
        :ego="ego"
        :source="source"
        :is-valid-subscription="isValidSubscription"
      />
    </div>
    <Chat :attachments="attachments" :chat="chat" @set-ego="setEgo" />
  </div>
</template>

<script>
import PdfDownload from "~/components/ChatVisualization/PdfDownloadPopup";
import Chat from "~/components/ChatVisualization/Chat.vue";

export default {
  name: "ChatVisualization",
  components: { PdfDownload, Chat },
  props: ["chat", "attachments", "source", "results", "isValidSubscription"],
  data() {
    return {
      // The visitor, once they said which one they are; otherwise the most
      // active person (the first may not have written anything at all).
      ego:
        this.chat.messagesPerPerson.find(
          (person) => person.name === this.chat.me,
        )?.name ?? this.chat.messagesPerPerson[0]?.name,
    };
  },
  watch: {
    // Answered after the chat went on screen: the view turns to their side.
    "chat.me"(name) {
      const person = this.chat.messagesPerPerson.find(
        (entry) => entry.name === name,
      );
      if (person) this.ego = person.name;
    },
  },
  methods: {
    setEgo(ego) {
      this.ego = ego;
    },
  },
};
</script>
