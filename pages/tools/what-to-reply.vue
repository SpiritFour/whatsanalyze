<template>
  <div class="landing-page">
    <ChatHero
      privacy="cloud"
      :breadcrumbs="breadcrumbs"
      :title="t('situationWhatToReply.heroTitle')"
      :subtitle="t('situationWhatToReply.heroSubtitle')"
    >
      <!-- No export needed for one message. Before the first reply the paste
           box offers the whole chat instead; a yes opens this upload box's
           flow, shown from then on so reading the chat shows. The coach lives
           under an AI reading on the AI page, so the visitor goes on as soon
           as the chat is read. A chat restored from earlier in this visit
           only offers the button, so coming back doesn't bounce anyone on. -->
      <PasteReply v-show="!coachChat" ref="paste" @upload="openUpload" />
      <div
        v-show="uploading && !coachChat"
        id="dropzone-slot"
        class="hero-upload"
      >
        <ToolDropzone
          ref="dropzone"
          tool-type="ai"
          title="uploadFlow.titles.whatToReply"
          :ask-me="false"
          @analyzed="onAnalyzed"
          @dismiss="paste?.uploadClosed()"
        />
      </div>
      <!-- The chat uploaded here: reply help on it right away, which asks
           which message to answer (and, in a group, who the reader is). -->
      <div v-if="coachChat" id="reply-coach" class="hero-coach">
        <AiCoach
          :chat="coachChat"
          mode="cloud"
          :language="aiLanguage"
          :local-model="null"
          :me="me"
          summary=""
          :free="!subscribed"
          initial-kind="reply"
          @update:me="me = $event"
        />
      </div>
      <div v-else-if="chatReady" class="hero-next">
        <LandingButton :to="coachPath" @click="trackContinue">
          {{ t("situationWhatToReply.continueButton") }}
        </LandingButton>
      </div>
      <!-- A chat saved on an earlier visit: one tap to the AI page, which
           shows the chat's last reading and its coach conversation, if it
           had one. -->
      <ClientOnly v-else>
        <LibraryOffer
          class="hero-next"
          to="/tools/ai-chat-analyzer"
          :query="COACH_QUERY"
          :label="offerLabel"
          :source="SOURCE"
        />
      </ClientOnly>
      <!-- What the help looks like, next to the box as the PDF page shows
           its pages. -->
      <template #side>
        <ReplyExample @upload="uploadFromExample" />
      </template>
    </ChatHero>

    <LandingSection
      theme="dark"
      :eyebrow="t('situationWhatToReply.showEyebrow')"
      :title="t('situationWhatToReply.showTitle')"
      :text="t('situationWhatToReply.showText')"
    >
      <LandingCards :items="showCards" />
    </LandingSection>

    <!-- The honest path to the coach: it needs a reading first, and the free
         cloud preview doesn't come with it (pages/tools/ai-chat-analyzer.vue). -->
    <LandingSection
      theme="light"
      :eyebrow="t('situationWhatToReply.stepsEyebrow')"
      :title="t('situationWhatToReply.stepsTitle')"
    >
      <LandingSteps :steps="steps" />
      <h3 class="plans-title">{{ t("situationWhatToReply.plansTitle") }}</h3>
      <LandingCards class="plans" :items="plans" />
      <p class="landing-page__guide-link">
        <NuxtLink :to="localePath('how-to-export-your-whatsapp-chat')">
          {{ t("toolsAi.guideLink") }} →
        </NuxtLink>
      </p>
    </LandingSection>

    <LandingSection
      theme="white"
      :eyebrow="t('situationWhatToReply.ownWordsEyebrow')"
      :title="t('situationWhatToReply.ownWordsTitle')"
      :text="t('situationWhatToReply.ownWordsText')"
    />

    <LandingSection
      theme="light"
      :eyebrow="t('situationWhatToReply.limitsEyebrow')"
      :title="t('situationWhatToReply.limitsTitle')"
    >
      <LandingCards :items="limits" />
    </LandingSection>

    <LandingSection
      theme="dark"
      :eyebrow="t('situationWhatToReply.privacyEyebrow')"
      :title="t('situationWhatToReply.privacyTitle')"
      :text="t('situationWhatToReply.privacyText')"
    >
      <LandingCards :items="privacy" />
    </LandingSection>

    <!-- The coach hands over to these instead of coaching (utils/ai/coach.js):
         the same words and helplines, so the page promises what it shows. -->
    <LandingSection
      theme="white"
      :eyebrow="t('situationWhatToReply.supportEyebrow')"
      :title="t('situationWhatToReply.supportTitle')"
      :text="t('situationWhatToReply.supportText')"
    >
      <div class="support">
        <AppIcon
          name="mdi-shield-alert-outline"
          size="24"
          class="support__icon"
        />
        <div>
          <strong>{{ t("toolsHub.supportTitle") }}</strong>
          <p>{{ t("toolsHub.supportText") }}</p>
        </div>
      </div>
      <p class="support__device">
        {{
          t("situationWhatToReply.supportDevice", {
            dontKeep: t("library.dontKeep"),
            saved: t("library.saved"),
          })
        }}
      </p>
    </LandingSection>

    <LandingSection theme="light" :title="t('situationWhatToReply.faqTitle')">
      <LandingFaq :items="faq" />
    </LandingSection>

    <LandingCta
      :title="t('situationWhatToReply.ctaTitle')"
      :cta-text="t('situationWhatToReply.ctaButton')"
      cta-to="#paste-reply"
      :disclaimer="t('situationWhatToReply.disclaimer')"
      @click="onCtaClick"
    />
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, ref } from "vue";
import ChatHero from "~/components/landing/ChatHero.vue";
import { defineAsyncComponent, shallowRef } from "vue";
import ToolDropzone from "~/components/tools/ToolDropzone.vue";
import type { ChatMessage } from "~/composables/useChatTool";
import { useSubscriptionStore } from "~/stores/subscription";
import { AI_LANGUAGES, type AiLanguage } from "~/functions/src/ai/insights";

// Loads with the first chat: most visitors only paste.
const AiCoach = defineAsyncComponent(
  () => import("~/components/ai/AiCoach.vue"),
);
import PasteReply from "~/components/situations/what-to-reply/PasteReply.vue";
import ReplyExample from "~/components/situations/what-to-reply/ReplyExample.vue";
import { analyticsTools } from "~/composables/useAnalytics";
import { useLibrary } from "~/composables/useLibrary";
import { SUBSCRIPTION_PRICE, formatPrice } from "~/utils/pricing";

/** This page in analytics: the saved-chat offer and the CTA clicks. */
const SOURCE = "landing_what_to_reply";
/**
 * The AI page with "How could we communicate better?" picked, the preset
 * closest to finding a reply. The coach opens under that reading, already
 * set to reply help, and the page goes straight to it (coach=reply).
 */
const COACH_QUERY = { ask: "better", coach: "reply" };

const { t, locale } = useI18n();
const localePath = useLocalePath();
const breadcrumbs = useToolBreadcrumbs("situationWhatToReply.navLabel");

useSeoMeta({
  title: () => t("situationWhatToReply.seoTitle"),
  description: () => t("situationWhatToReply.seoDescription"),
  ogTitle: () => t("situationWhatToReply.ogTitle"),
  ogDescription: () => t("situationWhatToReply.ogDescription"),
  ogType: "website",
  ogUrl: () => `https://whatsanalyze.com${localePath("/tools/what-to-reply")}`,
});

const price = computed(() => formatPrice(SUBSCRIPTION_PRICE, locale.value));

const coachPath = computed(() =>
  localePath({ path: "/tools/ai-chat-analyzer", query: COACH_QUERY }),
);
const paste = ref<InstanceType<typeof PasteReply> | null>(null);
const dropzone = ref<{ chooseFile: () => void } | null>(null);
/** Yes to the whole chat: the upload box shows, its flow open. */
const uploading = ref(false);
const chatReady = ref(false);

async function openUpload() {
  uploading.value = true;
  await nextTick();
  dropzone.value?.chooseFile();
}

/** A chat uploaded on this page, for the coach under the box. */
const coachChat = shallowRef<ChatMessage[] | null>(null);
const me = ref<string | null>(null);
const subscriptionStore = useSubscriptionStore();
const subscribed = computed(
  () => !!(subscriptionStore.getEmail && subscriptionStore.getSubscriptionId),
);
const aiLanguage = computed<AiLanguage>(() =>
  locale.value in AI_LANGUAGES ? (locale.value as AiLanguage) : "en",
);

// A chat restored from earlier in this visit offers the AI page; one
// uploaded here gets the coach right here.
async function onAnalyzed(payload: {
  messages: ChatMessage[];
  me?: string | null;
}) {
  chatReady.value = true;
  if (!uploading.value) return;
  paste.value?.chatRead();
  me.value = payload.me ?? null;
  coachChat.value = payload.messages;
  await nextTick();
  document
    .getElementById("reply-coach")
    ?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function uploadFromExample() {
  analyticsTools.ctaClick(SOURCE, "hero_dropzone");
  openUpload();
}

const trackContinue = () => analyticsTools.ctaClick(SOURCE, "ai");

function onCtaClick() {
  document
    .getElementById("paste-reply")
    ?.scrollIntoView({ behavior: "smooth", block: "center" });
  analyticsTools.ctaClick(SOURCE, "other");
}

// LibraryOffer offers the chat opened last; name it the way that chat is.
const library = useLibrary();
const offerLabel = computed(() =>
  library.lastOpened.value?.isGroup
    ? "situationWhatToReply.offerGroup"
    : "situationWhatToReply.offerChat",
);

const cards = (prefix: string, icons: string[], params = {}) =>
  icons.map((icon, i) => ({
    icon,
    title: t(`situationWhatToReply.${prefix}${i + 1}Title`, params),
    text: t(`situationWhatToReply.${prefix}${i + 1}Text`, params),
  }));

const showCards = computed(() =>
  cards("show", [
    "mdi-format-quote-open",
    "mdi-reply-all-outline",
    "mdi-information-outline",
    "mdi-chat-processing-outline",
  ]),
);

const steps = computed(() =>
  [1, 2, 3].map((i) => ({
    title: t(`situationWhatToReply.step${i}Title`),
    // The coach's own button labels, so the steps match the screen.
    text: t(`situationWhatToReply.step${i}Text`, {
      reply: t("toolsAi.coach_reply"),
      ask: t("toolsAi.coach_ask"),
    }),
  })),
);

const plans = computed(() =>
  cards(
    "plan",
    ["mdi-cellphone-lock", "mdi-cloud-outline", "mdi-star-circle-outline"],
    { price: price.value },
  ),
);

const limits = computed(() =>
  cards("limit", [
    "mdi-chart-timeline-variant",
    "mdi-text-box-search-outline",
    "mdi-timer-sand",
    "mdi-alert-circle-outline",
  ]),
);

const privacy = computed(() =>
  cards(
    "privacy",
    ["mdi-cellphone-lock", "mdi-shield-lock-outline", "mdi-incognito"],
    { dontKeep: t("library.dontKeep") },
  ),
);

const faq = computed(() =>
  [1, 2, 3, 4, 5, 6].map((i) => ({
    q: t(`situationWhatToReply.faq${i}Q`),
    a: t(`situationWhatToReply.faq${i}A`, { price: price.value }),
  })),
);

useToolSchema({ faqItems: faq });
</script>

<style lang="scss" scoped>
.hero-upload {
  margin-top: 1.5rem;
}

.hero-coach {
  max-width: 640px;
  margin: 1.5rem auto 0;
  padding: clamp(1rem, 4vw, 1.6rem);
  border-radius: 24px;
  background: #ffffff;
  color: #1d1d1f;
  text-align: start;
}

.hero-next {
  margin-top: 1.5rem;
  text-align: center;
}

.plans-title {
  margin-top: clamp(2.5rem, 6vw, 4rem);
  font-size: clamp(1.3rem, 2.4vw, 1.7rem);
  font-weight: 700;
}

// Under its own heading, not a section title: closer than the cards' default.
.landing-cards.plans {
  margin-top: 1.5rem;
}

.support {
  display: flex;
  gap: 0.9rem;
  max-width: 640px;
  margin: 2rem auto 0;
  padding: 1.2rem 1.4rem;
  border-left: 4px solid #b45309;
  border-radius: 16px;
  background: #f5f5f7;
  text-align: left;
  line-height: 1.5;

  p {
    margin-top: 0.4rem;
  }
}

.support__icon {
  flex: none;
  color: #b45309;
}

.support__device {
  max-width: 640px;
  margin: 1.2rem auto 0;
  font-size: 0.95rem;
  color: rgba(29, 29, 31, 0.68);
}

.landing-page__guide-link {
  margin-top: 2rem;

  a {
    color: $c-blue-accent-dark;
    font-weight: 600;
    text-decoration: none;

    &:hover {
      text-decoration: underline;
    }
  }
}
</style>
