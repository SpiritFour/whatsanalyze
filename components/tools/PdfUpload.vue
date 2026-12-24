<template>
  <!-- The upload box of a page that hands the chat on to the PDF tool, where
       it is read, transcribed and saved. A chat restored from earlier in this
       visit only offers the button, so coming back to the page does not
       bounce anyone straight on. -->
  <div
    id="dropzone-slot"
    @change.capture="acted = true"
    @drop.capture="acted = true"
    @click.capture="acted = true"
  >
    <ToolDropzone
      tool-type="pdf"
      :title="title"
      :cta="cta"
      :offer-sample="offerSample"
      @analyzed="onAnalyzed"
    />
  </div>
  <div v-if="chatReady" class="pdf-upload__next">
    <LandingButton :to="pdfPath">{{ t("voicePage.cta") }}</LandingButton>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from "vue";
import ToolDropzone from "~/components/tools/ToolDropzone.vue";
import type { ParsedChat } from "~/composables/useChatTool";
import { messengerQuery } from "~/utils/messengers/supported";

withDefaults(
  defineProps<{
    /** The box's title and button, as translation keys. */
    title?: string;
    cta?: string;
    offerSample?: boolean;
  }>(),
  { title: "", cta: "", offerSample: true },
);

const { t } = useI18n();
const localePath = useLocalePath();
const messenger = ref<ParsedChat["messenger"]>();
const pdfPath = computed(() =>
  localePath({
    path: "/tools/whatsapp-to-pdf",
    query: messengerQuery(messenger.value),
  }),
);
const acted = ref(false);
const chatReady = ref(false);

function onAnalyzed(chat: { messenger?: ParsedChat["messenger"] }) {
  messenger.value = chat.messenger;
  chatReady.value = true;
  if (acted.value) void navigateTo(pdfPath.value);
}
</script>

<style scoped>
.pdf-upload__next {
  margin-top: 1.5rem;
  text-align: center;
}
</style>
