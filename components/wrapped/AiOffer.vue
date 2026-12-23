<template>
  <!-- After the story and the sharing: the slides the AI can add to it. A
       subscriber has them written here, everyone else gets the way to Pro. -->
  <div class="ai-offer" data-testid="ai-offer">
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
      <p class="ai-offer__title">{{ t("results.story.ai.offerTitle") }}</p>
      <ul class="ai-offer__list">
        <li v-for="[emoji, line] in inside" :key="emoji">
          <span aria-hidden="true">{{ emoji }}</span> {{ line }}
        </li>
      </ul>

      <p v-if="problem" class="ai-offer__problem" role="alert">
        {{ problem }}
      </p>

      <div v-if="!subscribed" class="ai-offer__way">
        <NuxtLink
          :to="subscribePath"
          class="story-btn no-underline"
          data-testid="ai-pro"
          @click="goPro"
        >
          {{ t("results.story.ai.pro") }}
        </NuxtLink>
        <small>{{ price }}</small>
      </div>
      <template
        v-else-if="aiSlidesState === 'offer' || aiSlidesState === 'failed'"
      >
        <button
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

const { year, t } = useWrappedStory();
const { locale } = useI18n();
const localePath = useLocalePath();
const ai = useStoryContext()?.ai;
const controls = useStoryControls();
const subscribed = computed(() => !!ai?.subscribed.value);

const inside = computed(() => [
  ["🏆", t("results.story.ai.awards")],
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
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.5rem;
  width: 100%;
  max-width: 21rem;
  margin-top: 0.2rem;
  padding: 0.75rem 0.9rem;
  border: 1px solid rgb(214 255 63 / 0.4);
  border-radius: 1.1rem;
  background: linear-gradient(
    135deg,
    rgb(214 255 63 / 0.15),
    rgb(37 211 102 / 0.08)
  );
  text-align: start;
}

.ai-offer p {
  margin: 0;
}

.ai-offer p.ai-offer__title {
  font-size: 1rem;
  font-weight: 900;
  line-height: 1.15;
}

.ai-offer__list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, auto));
  gap: 0.25rem 0.8rem;
  margin: 0;
  padding: 0;
  list-style: none;
  font-size: 0.78rem;
  font-weight: 600;
  line-height: 1.3;
}

.ai-offer__way {
  display: flex;
  align-items: center;
  gap: 0.7rem;
}

.ai-offer__way .story-btn {
  flex: none;
}

.ai-offer__way small {
  font-size: 0.7rem;
  line-height: 1.3;
  color: var(--s-muted);
}

.ai-offer__problem {
  font-size: 0.8rem;
  font-weight: 700;
}

.ai-offer__consent {
  font-size: 0.68rem;
  line-height: 1.35;
  color: var(--s-muted);
}

.ai-working {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.4rem;
  width: 100%;
  text-align: center;
}

.ai-working p {
  margin: 0;
}

.ai-working__emoji {
  font-size: 2.5rem;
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
