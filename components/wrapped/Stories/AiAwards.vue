<template>
  <!-- An award for everyone, written by the AI; before that, what the AI
       slides are, what they cost and what is sent for them. -->
  <WrappedStoryContainer
    theme="lime"
    :eyebrow="t('results.story.ai.eyebrow')"
    :title="t('results.story.ai.title')"
  >
    <div
      v-if="aiSlidesState === 'ready' && aiSlides"
      class="ai-list"
      :class="{ 'ai-list--compact': aiSlides.awards.length > 3 }"
      data-testid="ai-awards"
    >
      <div
        v-for="(award, index) in aiSlides.awards"
        :key="award.alias"
        class="ai-row story-card story-in"
        :style="{ '--i': index * 2 + 2 }"
      >
        <span class="ai-row__emoji story-pop" :style="{ '--i': index * 2 + 3 }">
          {{ award.emoji }}
        </span>
        <div class="min-w-0">
          <p class="ai-row__name">{{ award.alias }}</p>
          <p class="ai-row__title">{{ award.title }}</p>
          <p class="ai-row__text">{{ award.reason }}</p>
        </div>
      </div>
    </div>

    <div
      v-else-if="aiSlidesState === 'working'"
      class="ai-working"
      role="status"
      data-testid="ai-working"
    >
      <span class="ai-working__emoji" aria-hidden="true">🏆</span>
      <p class="font-bold">{{ t("results.story.ai.working") }}</p>
      <p class="story-muted text-sm">{{ t("results.story.ai.workingText") }}</p>
    </div>

    <div v-else class="ai-offer" data-testid="ai-offer">
      <ul class="ai-offer__list story-card story-in" style="--i: 2">
        <li v-for="[emoji, line] in inside" :key="emoji">
          <span aria-hidden="true">{{ emoji }}</span> {{ line }}
        </li>
      </ul>

      <p v-if="problem" class="ai-offer__problem" role="alert">
        {{ problem }}
      </p>

      <button
        v-if="canMake"
        type="button"
        class="story-btn story-in"
        style="--i: 3"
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
      <template v-else-if="canBuy">
        <button
          type="button"
          class="story-btn story-in"
          style="--i: 3"
          :disabled="leaving"
          data-testid="ai-buy"
          @click="buy"
        >
          {{ t("results.story.ai.buy", { price }) }}
        </button>
        <p class="story-muted text-xs">{{ t("results.story.ai.oneTime") }}</p>
        <NuxtLink
          :to="subscribePath"
          class="story-btn story-btn--ghost story-btn--small story-in no-underline"
          style="--i: 4"
          data-testid="ai-pro"
          @click="goPro"
        >
          {{ t("results.story.ai.pro") }}
        </NuxtLink>
      </template>
      <p v-if="canMake || canBuy" class="ai-offer__consent">
        {{ t("results.story.ai.consent") }}
      </p>
    </div>
  </WrappedStoryContainer>
</template>

<script lang="ts" setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";
import {
  ITEM_WRAPPED_AI,
  analyticsTools,
  analyticsWrapped,
} from "~/composables/useAnalytics";
import { useWrappedStory } from "~/composables/useWrappedStory";
import { WRAPPED_AI_PRICE, formatPrice } from "~/utils/pricing";
import {
  fetchWrappedSlidesCheckoutUrl,
  goToCheckout,
  onBackFromCheckout,
} from "~/utils/subscription";
import { aiSlides, aiSlidesState } from "~/utils/wrapped/aiSlides";
import { useStoryContext, useStoryControls } from "~/utils/wrapped/story";

const { people, isGroup, year, t } = useWrappedStory();
const { locale } = useI18n();
const localePath = useLocalePath();
const ai = useStoryContext()?.ai;
const controls = useStoryControls();

const price = computed(() => formatPrice(WRAPPED_AI_PRICE, locale.value));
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

/** Nothing left to pay: Pro, or bought for this story. */
const covered = computed(
  // Read with the state, which changes whenever the purchase does.
  () => !!aiSlidesState.value && (!!ai?.subscribed.value || !!ai?.purchased()),
);
const canMake = computed(
  () => covered.value && !["limit", "noChat"].includes(aiSlidesState.value),
);
const chatGone = ref(false);
const canBuy = computed(
  () => !covered.value && !chatGone.value && aiSlidesState.value !== "noChat",
);

const checkoutFailed = ref(false);
const problem = computed(() => {
  if (chatGone.value) return t("results.story.ai.noChat");
  if (checkoutFailed.value) return t("results.story.ai.checkoutFailed");
  const state = aiSlidesState.value;
  return ["failed", "used", "limit", "unpaid", "noChat"].includes(state)
    ? t(`results.story.ai.${state}`)
    : "";
});

const leaving = ref(false);
const buy = async () => {
  if (leaving.value) return;
  leaving.value = true;
  checkoutFailed.value = false;
  controls.pause("checkout");
  try {
    // Nobody pays for slides whose chat isn't here to make them from.
    if (!(await ai?.prepare())) {
      chatGone.value = true;
      leaving.value = false;
      return;
    }
    await goToCheckout({
      checkoutType: "one_time",
      source: "wrapped_ai",
      item: ITEM_WRAPPED_AI,
      fetchUrl: (sourcePage) =>
        fetchWrappedSlidesCheckoutUrl(
          localePath("/wrapped/results"),
          sourcePage,
        ),
    });
  } catch (error) {
    console.error("Error starting checkout:", error);
    checkoutFailed.value = true;
    leaving.value = false;
  }
};

const subscribePath = computed(() =>
  localePath({
    path: "/subscribe",
    query: { from: localePath("/wrapped/results") },
  }),
);
const goPro = () => {
  analyticsTools.ctaClick("wrapped_ai", "subscribe");
  // For after the subscription: the chat's messages are gone by then.
  void ai?.prepare();
};

// The story waits here while they are written, unless the reader goes on.
watch(
  aiSlidesState,
  (state) => {
    if (state === "working") controls.pause("ai");
    else controls.resume("ai");
  },
  { immediate: true },
);

let stopBack = () => {};
onMounted(() => {
  if (canBuy.value && aiSlidesState.value === "offer") {
    analyticsWrapped.aiSlides("offered");
  }
  stopBack = onBackFromCheckout(() => {
    leaving.value = false;
  });
});
onBeforeUnmount(() => stopBack());
</script>

<style>
/* Shared by the AI's three slides. */
.ai-list {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  width: 100%;
  max-width: 20rem;
  margin-top: 0.3rem;
}

.ai-row {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  padding: 0.8rem 1rem;
  text-align: start;
}

.ai-row__emoji {
  font-size: 2.4rem;
  line-height: 1;
}

.ai-row__name {
  margin: 0;
  font-size: 0.72rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--s-accent);
}

.ai-row__title {
  margin: 0.1rem 0;
  font-size: 1.15rem;
  font-weight: 900;
  line-height: 1.15;
  letter-spacing: -0.01em;
  overflow-wrap: anywhere;
}

.ai-row__text {
  margin: 0;
  font-size: 0.82rem;
  font-weight: 600;
  line-height: 1.35;
  color: var(--s-muted);
  overflow-wrap: anywhere;
}

.ai-list--compact .ai-row {
  padding: 0.45rem 0.8rem;
}

.ai-list--compact .ai-row__emoji {
  font-size: 1.6rem;
}

.ai-list--compact .ai-row__title {
  font-size: 0.98rem;
}

.ai-list--compact .ai-row__text {
  font-size: 0.74rem;
}
</style>

<style scoped>
.ai-offer {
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
