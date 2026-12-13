<template>
  <div>
    <LandingHero
      :breadcrumbs="[
        { label: 'WhatsAnalyze', to: localePath('/') },
        { label: page?.title || 'Switch from WhatsApp to Signal' },
      ]"
      :title="page?.title || 'Switch from WhatsApp to Signal'"
      :subtitle="page?.description || ''"
    />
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
export default {
  name: "SwitchFromWhatsappToSignal",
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
    const { data: page } = await useAsyncData("content-whatsapp-signal", () =>
      queryCollection("pages").path("/whatsapp-signal").first(),
    );
    return {
      page,
      localePath,
    };
  },
};
</script>
