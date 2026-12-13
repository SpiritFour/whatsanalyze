<template>
  <section
    id="top"
    class="relative overflow-hidden pb-0"
    :style="messengerStyle"
  >
    <WrappedStylePolygon />
    <div class="card card--flush container w-full h-full">
      <div class="flex flex-col gap-8">
        <div>
          <!-- What people search for ("WhatsApp Wrapped 2026", in Brazil
               "Retrospectiva do WhatsApp 2026") is the heading; the line
               that used to be it says what the story is. -->
          <h1
            class="text-4xl md:text-6xl font-extrabold mb-3 tracking-tight text-green-400"
          >
            <template v-if="isWhatsApp">{{
              t("wrappedSeo.h1", seoYear)
            }}</template>
            <MessengerLabel
              v-else
              label="wrappedPromo.title"
              :name="messenger.name"
              :year="seoYear.year"
            />
          </h1>
          <p
            class="text-2xl md:text-4xl font-extrabold mb-4 tracking-tight text-white"
          >
            {{ heroCopy.headline }}
          </p>
          <p
            v-if="heroDescriptionMobile"
            class="text-lg text-gray-300 mb-6 lg:hidden"
          >
            {{ heroDescriptionMobile }}
          </p>
          <p
            v-if="heroDescriptionDesktop"
            class="hidden lg:block text-lg md:text-xl text-gray-300 mb-6"
          >
            {{ heroDescriptionDesktop }}
          </p>
          <div class="flex flex-wrap gap-3 text-sm text-gray-400">
            <span
              v-for="highlight in heroCopy.highlights"
              :key="highlight"
              class="rounded-full border border-gray-700/80 px-3 py-1"
            >
              {{ highlight }}
            </span>
          </div>
        </div>
        <div class="w-full">
          <WrappedUpload :messenger="messenger" />
          <p class="text-sm text-center text-gray-500">
            {{ $t("home.hero.usedBy") }}
          </p>
        </div>
      </div>
    </div>
  </section>
  <section v-if="pressQuotes.length" class="container card py-8">
    <div class="text-center mb-8">
      <p class="text-sm uppercase tracking-widest text-green-400 font-semibold">
        {{ $t("home.press.eyebrow") }}
      </p>
      <h2 class="text-3xl md:text-4xl font-extrabold mt-2">
        {{ $t("home.press.title") }}
      </h2>
    </div>
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <article
        v-for="mention in pressQuotes"
        :key="mention.source"
        class="rounded-2xl border border-gray-800 p-6 bg-gray-900/40"
      >
        <div class="flex items-center gap-3 mb-4">
          <img
            :alt="mention.source + ' logo'"
            :src="mention.logo"
            class="h-8 w-auto"
            loading="lazy"
          />
          <span class="text-sm uppercase tracking-widest text-gray-400">{{
            mention.source
          }}</span>
        </div>
        <blockquote class="text-lg font-semibold text-white">
          &ldquo;{{ mention.quote }}&rdquo;
        </blockquote>
        <a
          :href="mention.href"
          class="mt-4 inline-flex text-sm text-green-300 hover:text-green-200"
          rel="noopener noreferrer"
          target="_blank"
        >
          {{ $t("home.press.cta") }}
        </a>
      </article>
    </div>
  </section>

  <section class="relative container py-20" :style="messengerStyle">
    <div class="text-center mb-12">
      <h2 class="text-3xl md:text-5xl font-extrabold mb-8">
        <template v-if="isWhatsApp">{{ $t("home.sections.whatIs") }}</template>
        <MessengerLabel
          v-else
          label="messengerLanding.wrappedAbout"
          :name="messenger.name"
        />
      </h2>

      <p class="text-lg md:text-xl text-green-400">
        {{ $t("home.sections.whatIsSubheading") }}
      </p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 text-center">
      <div
        v-for="explanation in explanations"
        :key="explanation.title"
        class="space-y-4"
      >
        <div class="mx-auto w-12 h-12 flex items-center justify-center mb-2">
          <component :is="explanation.icon" class="w-8 h-8" />
        </div>
        <h3 class="text-xl font-semibold">{{ explanation.title }}</h3>
        <p class="text-sm md:text-base leading-relaxed text-gray-500">
          {{ explanation.description }}
        </p>
      </div>
    </div>
  </section>

  <section
    id="guide"
    class="container bg-gradient card scroll-mt-24 my-8"
    :style="messengerStyle"
  >
    <WrappedExportGuide v-if="isWhatsApp" />
    <div v-else class="text-center">
      <h2 class="text-3xl md:text-5xl font-extrabold">
        <MessengerLabel
          label="homeLanding.howToExport"
          :name="messenger.name"
        />
      </h2>
      <MessengerExportSteps :messenger="messenger" />
      <p class="mt-6">
        <NuxtLink
          :to="localePath(messenger.guide)"
          class="underline underline-offset-4"
        >
          <MessengerLabel
            label="messengerLanding.guideLink"
            :name="messenger.name"
          />
          →
        </NuxtLink>
      </p>
    </div>
  </section>

  <section id="features" class="container card">
    <div class="text-center mb-12">
      <h2 class="text-3xl md:text-5xl font-extrabold mb-8">
        {{ $t("home.sections.whatToExpect") }}
      </h2>

      <p class="text-lg md:text-xl text-green-400">
        {{ $t("home.sections.whatToExpectSubheading") }}
      </p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 text-center">
      <div
        v-for="feature in featureList"
        :key="feature.title"
        class="space-y-4"
      >
        <h3 class="text-xl font-semibold">{{ feature.title }}</h3>
        <p class="text-sm md:text-base leading-relaxed text-gray-500">
          {{ feature.description }}
        </p>
      </div>
    </div>
    <!-- The one plain link from this page to the AI analyzer. The story's
         last slide links there too, but only after an upload, so search
         engines never saw it. -->
    <p
      v-if="isWhatsApp"
      class="mx-auto mt-12 max-w-2xl text-center text-base md:text-lg text-gray-400"
    >
      {{ t("wrappedAiTeaser.landingLead") }}
      <NuxtLink
        :to="localePath('/tools/ai-chat-analyzer')"
        class="font-semibold text-green-400 underline underline-offset-4 hover:text-green-300"
        data-testid="wrapped-ai-analyzer-link"
        @click="analyticsTools.ctaClick('wrapped_landing', 'ai')"
      >
        {{ t("wrappedAiTeaser.landingLink") }} →
      </NuxtLink>
    </p>
  </section>

  <section v-if="shareHighlights.length" class="container card">
    <div class="text-center mb-10">
      <p class="text-sm uppercase tracking-widest text-green-400 font-semibold">
        {{ $t("home.share.eyebrow") }}
      </p>
      <h2 class="text-3xl md:text-5xl font-extrabold mt-2">
        {{ $t("home.share.title") }}
      </h2>
      <p class="text-lg text-gray-300 mt-4">
        {{ $t("home.share.description") }}
      </p>
    </div>

    <div class="mx-auto grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-2">
      <article
        v-for="share in shareHighlights"
        :key="share.title"
        class="rounded-2xl border border-gray-800 p-6 bg-gray-900/40"
      >
        <h3 class="text-2xl font-semibold mb-3">{{ share.title }}</h3>
        <p class="text-gray-400 text-sm leading-relaxed">
          {{ share.description }}
        </p>
      </article>
    </div>
  </section>
  <!-- Its Free vs Pro comparison is the daily limit, so it goes with it. -->
  <WrappedSubscriptionAd v-if="WRAPPED_PAYWALL_ENABLED" />

  <section id="privacy" class="container card">
    <div class="text-center mb-12">
      <div class="flex flex-col items-center justify-center">
        <LockClosedIcon class="w-28 h-28 mb-8" />
        <h2 class="text-3xl md:text-5xl font-extrabold mb-8">
          {{ $t("home.sections.privacyFirst") }}
        </h2>
      </div>
      <p class="text-lg md:text-xl text-green-400">
        {{ $t("home.sections.privacyFirstSubheading") }}
      </p>
    </div>
  </section>

  <!-- What Google's "People also ask" raises for "whatsapp wrapped": whether
       it's official, how on iPhone or Android, free, safe. -->
  <section id="faq" class="container card" :style="messengerStyle">
    <h2 class="text-3xl md:text-5xl font-extrabold mb-10 text-center">
      <template v-if="isWhatsApp">{{ t("wrappedFaq.title") }}</template>
      <MessengerLabel
        v-else
        label="messengerLanding.faqTitle"
        :name="messenger.name"
      />
    </h2>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <article
        v-for="item in faqItems"
        :key="item.q"
        class="rounded-2xl border border-gray-800 p-6 bg-gray-900/40"
      >
        <h3 class="text-xl font-semibold mb-3 text-white">{{ item.q }}</h3>
        <p class="text-sm md:text-base leading-relaxed text-gray-400">
          {{ item.a }}
        </p>
      </article>
    </div>
  </section>

  <section id="about" class="container bg-gradient card">
    <WrappedAbout />
  </section>
</template>

<script lang="ts" setup>
import { computed, onMounted, ref } from "vue";
import { useI18n } from "#imports";
import {
  ChatBubbleLeftIcon,
  DocumentArrowDownIcon,
  LightBulbIcon,
  LockClosedIcon,
} from "@heroicons/vue/24/solid";
import { getTargetYear } from "~/utils/wrapped/dateUtils";
import { WRAPPED_PAYWALL_ENABLED } from "~/config/wrapped";
import { getSupportedMessenger } from "~/utils/messengers/supported";
import MessengerLabel from "~/components/landing/MessengerLabel.vue";
import MessengerExportSteps from "~/components/landing/MessengerExportSteps.vue";
import { analyticsTools } from "~/composables/useAnalytics";

definePageMeta({
  layout: "wrapped",
});

const { t, tm } = useI18n();
const route = useRoute();
const localePath = useLocalePath();
// Apply query strings after hydration. The static page is generated once,
// with the default messenger.
const mounted = ref(false);
onMounted(() => {
  mounted.value = true;
});
const messenger = computed(() =>
  getSupportedMessenger(mounted.value ? route.query.messenger : undefined),
);
const isWhatsApp = computed(() => messenger.value.id === "whatsapp");
const messengerStyle = computed(() => ({
  "--messenger-text": messenger.value.color,
}));
// This page is the 301 target for /whatsapp-wrapped-year-review, so it is the
// one absorbing the existing search traffic — and /de/wrapped and /fr/wrapped
// were being indexed with an English title over fully localized body copy.
// The year is what people search for ("WhatsApp Wrapped 2026"), and it is
// baked into the prerendered HTML, so the site has to be rebuilt once the
// year flips over in November.
const seoYear = { year: getTargetYear() };
useSeoMeta({
  title: () =>
    isWhatsApp.value
      ? t("wrappedSeo.title", seoYear)
      : `${t("wrappedPromo.title", { ...seoYear, messenger: messenger.value.name })} – WhatsAnalyze`,
  description: () => t("wrappedSeo.description", seoYear),
  ogTitle: () => t("wrappedSeo.title", seoYear),
  ogDescription: () => t("wrappedSeo.description", seoYear),
});

interface HeroCopy {
  date?: string;
  tagline: string;
  headline: string;
  description?: string;
  descriptionMobile?: string;
  descriptionDesktop?: string;
  highlights: string[];
}

interface PressQuote {
  quote: string;
  source: string;
  href: string;
  logo: string;
}

interface FeatureCard {
  title: string;
  description: string;
}

interface SimpleCard {
  title: string;
  description: string;
}

const heroCopy = computed<HeroCopy>(() => {
  const raw = tm("home.hero.english") as HeroCopy;
  if (!raw || !raw.tagline) {
    return {
      tagline: `YOUR CHATS WRAPPED ${getTargetYear()}`,
      headline: "Your WhatsApp year, told like a story",
      highlights: ["100% Private", "No Server Upload", "Free"],
    };
  }
  return {
    ...raw,
    tagline: raw.tagline.replace("{year}", getTargetYear().toString()),
  };
});

const heroDescriptionMobile = computed(() =>
  isWhatsApp.value
    ? (heroCopy.value.descriptionMobile ?? heroCopy.value.description)
    : t("wrappedPromo.text"),
);

const heroDescriptionDesktop = computed(() =>
  isWhatsApp.value
    ? (heroCopy.value.descriptionDesktop ?? heroCopy.value.description)
    : t("wrappedPromo.text"),
);

const pressQuotes = computed<PressQuote[]>(() => {
  const quotes = tm("home.press.quotes") as PressQuote[];
  return Array.isArray(quotes) ? quotes : [];
});

const featureList = computed<FeatureCard[]>(() => {
  const list = tm("home.features") as FeatureCard[];
  return Array.isArray(list) ? list : [];
});

interface FaqItem {
  q: string;
  a: string;
}

const faqItems = computed<FaqItem[]>(() => {
  if (!isWhatsApp.value) {
    return [
      { q: t("privacyFAQTitle"), a: t("privacyFAQContent") },
      {
        q: t("messengerLanding.mediaQuestion"),
        a: t("messengerLanding.mediaAnswer"),
      },
    ];
  }
  const list = tm("wrappedFaq.items") as FaqItem[];
  return Array.isArray(list) ? list : [];
});

// The same questions as structured data, for search engines and AI answers.
useHead(() => ({
  script: faqItems.value.length
    ? [
        {
          type: "application/ld+json",
          key: "wrapped-faq",
          innerHTML: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqItems.value.map((item) => ({
              "@type": "Question",
              name: item.q,
              acceptedAnswer: { "@type": "Answer", text: item.a },
            })),
          }),
        },
      ]
    : [],
}));

const shareHighlights = computed<SimpleCard[]>(() => {
  const list = tm("home.share.cards") as SimpleCard[];
  return Array.isArray(list) ? list : [];
});

const explanations = computed(() => [
  {
    title: t("home.explanations.0.title"),
    description: t("home.explanations.0.description"),
    icon: LightBulbIcon,
  },
  {
    title: t("home.explanations.1.title"),
    description: t("home.explanations.1.description"),
    icon: ChatBubbleLeftIcon,
  },
  {
    title: t("home.explanations.2.title"),
    description: t("home.explanations.2.description"),
    icon: DocumentArrowDownIcon,
  },
]);
</script>
