<template>
  <AnalyzerLanding
    :landing-title="title"
    :landing-description="summary || description"
  >
    <template v-if="hasArticle" #article>
      <Content :page="article" />
    </template>
  </AnalyzerLanding>
</template>

<script setup>
import AnalyzerLanding from "~/components/landing/AnalyzerLanding.vue";
import { useMessengerContent } from "~/composables/useMessengerContent";
import { useBreadcrumbSchema } from "~/composables/useToolPage";
import { getSupportedMessenger } from "~/utils/messengers/supported";

const { t, localeProperties } = useI18n();
const localePath = useLocalePath();
const { baseUrl } = useRuntimeConfig().public;
const { messenger, fallbackTitle, seoKey, checked } = defineProps({
  messenger: { type: String, required: true },
  fallbackTitle: { type: String, required: true },
  seoKey: { type: String, default: "" },
  checked: { type: String, default: "" },
});
const app = getSupportedMessenger(messenger);
const hasArticle = app.id === "signal" || app.guide === app.analyzer;
const url = computed(() => new URL(localePath(app.analyzer), baseUrl).href);
const { data: content } = await useMessengerContent(
  hasArticle ? app.analyzer : app.guide,
);
const article = computed(() => (hasArticle ? content.value : null));

const title = computed(
  () =>
    (hasArticle ? content.value?.title : content.value?.analyzerTitle) ||
    fallbackTitle,
);
const summary = computed(() =>
  hasArticle ? content.value?.description : content.value?.analyzerDescription,
);
const description = computed(() =>
  seoKey ? t("seo." + seoKey + "Description") : (summary.value ?? ""),
);
const seoTitle = computed(() =>
  seoKey ? t(`seo.${seoKey}Title`) : title.value,
);
useSeoMeta({
  title: seoTitle,
  description,
  ogTitle: seoTitle,
  ogDescription: description,
  ogSiteName: "WhatsAnalyze",
  ogUrl: () => url.value,
});
useBreadcrumbSchema(
  computed(() => [
    { name: "WhatsAnalyze", url: new URL(localePath("/"), baseUrl).href },
    { name: title.value, url: url.value },
  ]),
);
useHead(() => ({
  script: article.value
    ? [
        {
          type: "application/ld+json",
          innerHTML: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: title.value,
            description: description.value,
            inLanguage: localeProperties.value.language,
            ...(checked ? { dateModified: checked } : {}),
            mainEntityOfPage: url.value,
            author: { "@type": "Organization", name: "WhatsAnalyze" },
          }),
        },
      ]
    : [],
}));
</script>
