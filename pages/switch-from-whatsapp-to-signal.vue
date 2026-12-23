<template>
  <div>
    <ChatHero
      :breadcrumbs="[
        { label: 'WhatsAnalyze', to: localePath('/') },
        { label: page?.title || 'Switch from WhatsApp to Signal' },
      ]"
      :title="page?.title || 'Switch from WhatsApp to Signal'"
      :subtitle="page?.description || ''"
    >
      <!-- Signal can't import a WhatsApp chat, so keeping it as a PDF is the
           part of the move that happens here. -->
      <PdfUpload
        title="uploadFlow.titles.beforeSwitch"
        cta="uploadFlow.ctas.beforeSwitch"
      />
      <template #side>
        <SignalSwitch />
      </template>
    </ChatHero>
    <Content :page="page" />
    <div class="mx-auto w-full max-w-[1000px] p-4">
      <Cta
        to="/"
        class="pb-[60px] pt-0"
        title="backupWhatsApp"
        button-txt="exportAsPDF"
        text="ctaBullets"
      />
    </div>
  </div>
</template>

<script>
import ChatHero from "~/components/landing/ChatHero.vue";
import PdfUpload from "~/components/tools/PdfUpload.vue";
import SignalSwitch from "~/components/landing/SignalSwitch.vue";
import { useMessengerContent } from "~/composables/useMessengerContent";

export default {
  name: "SwitchFromWhatsappToSignal",
  components: { ChatHero, PdfUpload, SignalSwitch },
  async setup() {
    const { t } = useI18n();

    useSeoMeta({
      title: () => t("seo.signalTitle"),
      description: () => t("seo.signalDescription"),
      ogTitle: () => t("seo.signalTitle"),
      ogSiteName: () => t("seo.signalTitle"),
      ogDescription: () => t("seo.signalDescription"),
      ogUrl: "https://whatsanalyze.com/switch-from-whatsapp-to-signal",
    });

    const localePath = useLocalePath();
    const { data: page } = await useMessengerContent("/whatsapp-signal");
    return {
      page,
      localePath,
    };
  },
};
</script>

<style scoped>
/* The box's title is a sentence here: no last word on a line of its own. */
:deep(.chat-upload__title) {
  text-wrap: balance;
}
</style>
