<template>
  <v-col class="my-4 mb-16">
    <div class="text-display-medium text-md-display-large font-weight-bold">
      {{ $t("fullChat") }}
    </div>
    <v-divider class="py-5" />
    <!-- this could be refactored into a component -->
    <v-row id="payButton" justify="center">
      <PdfDownload
        :attachments="attachments"
        :chat="chat"
        :ego="ego"
        :source="source"
        :is-valid-subscription="isValidSubscription"
      />
    </v-row>
    <v-row>
      <Chat :attachments="attachments" :chat="chat" @set-ego="setEgo" />
    </v-row>
  </v-col>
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
