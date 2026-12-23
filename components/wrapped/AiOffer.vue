<template>
  <!-- After the story and the sharing: the slides the AI can add to it. A
       subscriber has them written here, everyone else gets the way to Pro. -->
  <div class="ai-offer" data-testid="ai-offer">
    <p class="story-eyebrow">{{ t("results.story.ai.eyebrow") }}</p>
    <p class="ai-offer__title">{{ t("results.story.ai.title") }}</p>

    <div
      v-if="aiSlidesState === 'working'"
      class="ai-working"
      role="status"
      data-testid="ai-working"
    >
      <span class="ai-working__emoji" aria-hidden="true">🏆</span>
      <p class="font-bold">{{ t("results.story.ai.working") }}</p>
      <p class="story-muted text-sm">{{ t("results.story.ai.workingText") }}</p>
    </div>

    <template v-else>
      <ul class="ai-offer__list story-card">
        <li v-for="[emoji, line] in inside" :key="emoji">
          <span aria-hidden="true">{{ emoji }}</span> {{ line }}
        </li>
      </ul>

      <p v-if="problem" class="ai-offer__problem" role="alert">
        {{ problem }}
      </p>

      <template v-if="!subscribed">
        <NuxtLink
          :to="subscribePath"
          class="story-btn no-underline"
          data-testid="ai-pro"
          @click="goPro"
        >
          {{ t("results.story.ai.pro") }}
        </NuxtLink>
        <p class="story-muted text-xs">{{ price }}</p>
      </template>
      <button
        v-else-if="aiSlidesState === 'offer' || aiSlidesState === 'failed'"
        type="button"
        class="story-btn"
        data-testid="ai-make"
        @click="ai?.make()"
      >
        {{
          t(
            aiSlidesState === "failed"
              ? "results.story.ai.retry"
              : "results.story.ai.make",
          )
        }}
      </button>
      <p class="ai-offer__consent">{{ t("results.story.ai.consent") }}</p>
    </template>
  </div>
</template>

<script lang="ts" setup>
import { computed, nextTick, onMounted, watch } from "vue";
import { analyticsTools, analyticsWrapped } from "~/composables/useAnalytics";
import { useWrappedStory } from "~/composables/useWrappedStory";
import { INTRO_PRICE, SUBSCRIPTION_PRICE, formatPrice } from "~/utils/pricing";
import { aiSlidesState, leaveForPro } from "~/utils/wrapped/aiSlides";
import { useStoryContext, useStoryControls } from "~/utils/wrapped/story";

const { people, isGroup, year, t } = useWrappedStory();
const { locale } = useI18n();
const localePath = useLocalePath();
const ai = useStoryContext()?.ai;
const controls = useStoryControls();
const subscribed = computed(() => !!ai?.subscribed.value);

const inside = computed(() => [
  [
    "🏆",
    isGroup.value
      ? t("results.story.ai.awardsAll")
      : t("results.story.ai.awardsFor", {
          names: new Intl.ListFormat(locale.value).format(
            people.value.map((person) => person.short),
          ),
        }),
  ],
  ["📖", t("results.story.ai.chapters", { year: year.value })],
  ["🤡", t("results.story.ai.gag")],
  ["🔮", t("results.story.ai.forecast", { year: Number(year.value) + 1 })],
]);

const price = computed(() => {
  const intro = formatPrice(INTRO_PRICE, locale.value);
  const full = formatPrice(SUBSCRIPTION_PRICE, locale.value);
  return `${intro} ${t("home.subscriptionAd.pro.introSuffix")} · ${t(
    "home.subscriptionAd.pro.followOn",
    { price: full },
  )}`;
});

const problem = computed(() =>
  ["failed", "limit", "noChat"].includes(aiSlidesState.value)
    ? t(`results.story.ai.${aiSlidesState.value}`)
    : "",
);

const subscribePath = computed(() =>
  localePath({
    path: "/subscribe",
    query: { from: localePath("/wrapped/results") },
  }),
);
const goPro = () => {
  analyticsTools.ctaClick("wrapped_ai", "subscribe");
  leaveForPro();
  // For after the checkout: the chat's messages are gone from memory then.
  void ai?.prepare();
};

// Written while they waited here: straight to the first of them. Sync, as
// this offer is gone by the time an ordinary watcher would run.
watch(
  aiSlidesState,
  async (now, before) => {
    if (before !== "working" || now !== "ready") return;
    await nextTick();
    controls.open("AiAwards");
  },
  { flush: "sync" },
);

onMounted(() => {
  if (!subscribed.value) analyticsWrapped.aiSlides("offered");
});
</script>

<style scoped>
.ai-offer {
  margin-top: 1.25rem;
  padding-top: 1rem;
  border-top: 1px solid rgb(255 255 255 / 0.15);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.6rem;
  width: 100%;
  max-width: 20rem;
}

.ai-offer p {
  margin: 0;
}

.ai-offer p.ai-offer__title {
  font-size: 1.25rem;
  font-weight: 900;
  line-height: 1.15;
}

.ai-offer__list {
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
  width: 100%;
  margin: 0.2rem 0 0.4rem;
  padding: 0.95rem 1.1rem;
  list-style: none;
  text-align: start;
  font-size: 0.95rem;
  font-weight: 700;
  line-height: 1.3;
}

.ai-offer__problem {
  font-size: 0.85rem;
  font-weight: 700;
}

.ai-offer__consent {
  font-size: 0.68rem;
  line-height: 1.4;
  color: var(--s-muted);
}

.ai-working {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.4rem;
}

.ai-working p {
  margin: 0;
}

.ai-working__emoji {
  font-size: 4rem;
  line-height: 1.2;
  animation: ai-wobble 1.2s ease-in-out infinite alternate;
}

@keyframes ai-wobble {
  from {
    rotate: -8deg;
  }
  to {
    rotate: 8deg;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ai-working__emoji {
    animation: none;
  }
}
</style>
