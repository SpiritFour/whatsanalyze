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
      <PdfUpload />
      <template #side>
        <img
          :src="pdfExampleImage"
          :alt="$t('pdfPage.exampleAlt')"
          width="2430"
          height="1132"
          class="signal-page__example"
        />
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
import pdfExampleImage from "~/assets/img/whatsapp-to-pdf-example.webp";
import { useMessengerContent } from "~/composables/useMessengerContent";

export default {
  name: "SwitchFromWhatsappToSignal",
  components: { ChatHero, PdfUpload },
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
      pdfExampleImage,
      localePath,
    };
  },
};
</script>

<style lang="scss" scoped>
.signal-page__example {
  display: block;
  width: 100%;
  max-width: 560px;
  height: auto;
  margin: 0 auto;
  border-radius: $wa-radius-lg;
  box-shadow: 0 24px 50px rgba(0, 0, 0, 0.45);
}
</style>
