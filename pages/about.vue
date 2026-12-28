<template>
  <div>
    <LandingHero
      :breadcrumbs="[
        { label: 'WhatsAnalyze', to: localePath('/') },
        { label: $t('about') },
      ]"
      :title="$t('about')"
    />
    <About />
  </div>
</template>

<script>
export default {
  name: "about.vue",
  setup() {
    const { t } = useI18n();
    // Own title, so / alone ranks for "whatsapp chat analyzer" (#710).
    const title = () => `${t("about")} – WhatsAnalyze`;
    useSeoMeta({
      title,
      description: () => t("seo.aboutDescription"),
      ogTitle: title,
      ogDescription: () => t("seo.aboutDescription"),
    });
    return { localePath: useLocalePath() };
  },
};
</script>

<style scoped></style>
