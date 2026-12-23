<template>
  <!-- After the story and the sharing: the cards the AI can add to it. A
       subscriber has them written here, everyone else gets the way to Pro.
       One outline around the tab and what is under it; the slots are the
       two buttons beside the tab. -->
  <div ref="root" class="ai-offer" data-testid="ai-offer">
    <svg class="ai-offer__outline" aria-hidden="true">
      <path :d="outline" />
    </svg>
    <div class="ai-offer__row">
      <div class="ai-offer__side"><slot name="start" /></div>
      <p ref="tab" class="ai-offer__tab">{{ t("results.story.ai.more") }}</p>
      <div class="ai-offer__side"><slot name="end" /></div>
    </div>

    <div ref="panel" class="ai-offer__panel">
      <div
        v-if="aiSlidesState === 'working'"
        class="ai-working"
        role="status"
        data-testid="ai-working"
      >
        <span class="ai-working__emoji" aria-hidden="true">🏆</span>
        <p class="ai-offer__title">{{ t("results.story.ai.working") }}</p>
        <p class="ai-offer__note">{{ t("results.story.ai.workingText") }}</p>
      </div>

      <template v-else>
        <ul class="ai-offer__cards">
          <li v-for="[emoji, line] in inside" :key="emoji">
            <span aria-hidden="true">{{ emoji }}</span> {{ line }}
          </li>
        </ul>

        <p v-if="problem" class="ai-offer__title" role="alert">
          {{ problem }}
        </p>
        <p v-else-if="winner" class="ai-offer__title ai-offer__tease">
          {{ t("results.story.ai.whichAward", { name: winner }) }}
        </p>

        <template v-if="!subscribed">
          <NuxtLink
            :to="subscribePath"
            class="ai-offer__cta"
            data-testid="ai-pro"
            @click="goPro"
          >
            {{ t("results.story.ai.want", { n: AI_CARD_COUNT }) }}
            <AppIcon name="mdi-arrow-right" size="18" />
          </NuxtLink>
          <p class="ai-offer__note">
            <b>{{ t("results.story.ai.withPro") }}</b> {{ price }}
          </p>
        </template>
        <template
          v-else-if="aiSlidesState === 'offer' || aiSlidesState === 'failed'"
        >
          <button
            type="button"
            class="ai-offer__cta"
            data-testid="ai-make"
            @click="count"
          >
            {{
              t(
                aiSlidesState === "failed"
                  ? "results.story.ai.retry"
                  : "results.story.ai.reveal",
                { n: AI_CARD_COUNT },
              )
            }}
            <AppIcon name="mdi-arrow-right" size="18" />
          </button>
          <p class="ai-offer__note">
            <b>✓ {{ t("results.story.ai.included") }}</b>
          </p>
        </template>
      </template>
    </div>

    <!-- Before anything is sent: what goes where, and time to say no, as in
         the AI analyzer. Escape and a tap beside it are a no too. -->
    <UiDialog
      :model-value="left !== null"
      width="420"
      @update:model-value="cancel"
    >
      <div
        v-if="left !== null"
        class="ai-send"
        role="status"
        data-testid="ai-send"
      >
        <AiSendCountdown :left="left" :seconds="AI_SEND_SECONDS" />
        <UiButton
          variant="secondary"
          data-testid="ai-send-cancel"
          @click="cancel"
        >
          {{ t("toolsAi.autoSendCancel") }}
        </UiButton>
        <p class="ai-send__consent">{{ t("results.story.ai.consent") }}</p>
      </div>
    </UiDialog>
  </div>
</template>

<script lang="ts" setup>
import {
  computed,
  nextTick,
  onBeforeUnmount,
  onMounted,
  ref,
  watch,
} from "vue";
import { analyticsTools, analyticsWrapped } from "~/composables/useAnalytics";
import { useWrappedStory } from "~/composables/useWrappedStory";
import { AI_SEND_SECONDS } from "~/utils/ai/sendCountdown";
import { INTRO_PRICE, SUBSCRIPTION_PRICE, formatPrice } from "~/utils/pricing";
import { AI_CARD_COUNT } from "~/utils/wrapped/aiCards";
import { aiSlidesState, leaveForPro } from "~/utils/wrapped/aiSlides";
import { useStoryContext, useStoryControls } from "~/utils/wrapped/story";

const { year, people, t } = useWrappedStory();
const { locale } = useI18n();
const localePath = useLocalePath();
const ai = useStoryContext()?.ai;
const controls = useStoryControls();
const subscribed = computed(() => !!ai?.subscribed.value);

const inside = computed(() => [
  ["🏆", t("results.story.ai.awards")],
  ["🫵", t("results.story.ai.emojis")],
  ["🔮", t("results.story.ai.yourForecast", { year: Number(year.value) + 1 })],
]);

/** Someone else in the chat: their award is the one to be curious about. */
const winner = computed(() => {
  // Until the reader said who they are, the second one listed.
  const known = people.value.some((person) => person.isMe);
  const others = people.value.filter((person) => !person.isMe);
  return (known ? others[0] : others[1])?.short ?? "";
});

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

/** The countdown's seconds left; null when it isn't counting. */
const left = ref<number | null>(null);
let timer: ReturnType<typeof setInterval> | undefined;
const stop = () => {
  clearInterval(timer);
  left.value = null;
};
const count = () => {
  if (left.value !== null) return;
  left.value = AI_SEND_SECONDS;
  timer = setInterval(() => {
    left.value = (left.value ?? 1) - 1;
    if (left.value > 0) return;
    stop();
    ai?.make();
  }, 1000);
};
const cancel = () => {
  // The dialog also reports closing once it ran out.
  if (left.value === null) return;
  stop();
  analyticsWrapped.aiSlides("cancelled");
};
onBeforeUnmount(stop);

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

/** The tab and the panel under it as one line, from where they are. */
const root = ref<HTMLElement | null>(null);
const tab = ref<HTMLElement | null>(null);
const panel = ref<HTMLElement | null>(null);
const outline = ref("");
const draw = () => {
  if (!root.value || !tab.value || !panel.value) return;
  const l = tab.value.offsetLeft;
  const r = l + tab.value.offsetWidth;
  const top = panel.value.offsetTop;
  const w = root.value.offsetWidth;
  const h = root.value.offsetHeight;
  const c = 18;
  const arc = (x: number, y: number, sweep = 1) =>
    `A${c} ${c} 0 0 ${sweep} ${x} ${y}`;
  outline.value = [
    `M${l + c} ${tab.value.offsetTop}H${r - c}`,
    arc(r, tab.value.offsetTop + c),
    `V${top - c}${arc(r + c, top, 0)}H${w - c}${arc(w, top + c)}`,
    `V${h - c}${arc(w - c, h)}H${c}${arc(0, h - c)}V${top + c}`,
    `${arc(c, top)}H${l - c}${arc(l, top - c, 0)}`,
    `V${tab.value.offsetTop + c}${arc(l + c, tab.value.offsetTop)}Z`,
  ].join("");
};
let sizes: ResizeObserver | undefined;
onMounted(() => {
  if (!subscribed.value) analyticsWrapped.aiSlides("offered");
  sizes = new ResizeObserver(draw);
  for (const el of [root.value, tab.value, panel.value]) {
    if (el) sizes.observe(el);
  }
});
onBeforeUnmount(() => sizes?.disconnect());
</script>

<style scoped>
.ai-offer {
  position: relative;
  width: 100%;
  max-width: 21.5rem;
}

.ai-offer p {
  margin: 0;
}

.ai-offer__outline {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
  pointer-events: none;
  fill: rgb(33 166 141 / 0.07);
  stroke: #21a68d;
  stroke-width: 2;
}

.ai-offer__row {
  display: grid;
  grid-template-columns: 4.3rem minmax(0, 1fr) 4.3rem;
  gap: 0.35rem;
  align-items: end;
}

/* Clear of the line under them. */
.ai-offer__side {
  position: relative;
  display: grid;
  padding-bottom: 0.5rem;
}

.ai-offer p.ai-offer__tab {
  display: grid;
  place-items: center;
  align-self: end;
  min-height: 3.4rem;
  padding: 0.5rem 0.6rem 0.1rem;
  font-size: 1.02rem;
  font-weight: 900;
  line-height: 1.12;
  text-align: center;
  text-wrap: balance;
}

.ai-offer__panel {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.45rem;
  padding: 0.65rem 0.75rem 0.7rem;
  text-align: center;
}

.ai-offer__cards {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.45rem;
  width: 100%;
  margin: 0.1rem 0;
  padding: 0;
  list-style: none;
}

.ai-offer__cards li {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.15rem;
  min-height: 3.7rem;
  padding: 0.35rem 0.25rem;
  border-radius: 0.75rem;
  background: #d6ff3f;
  color: #10210f;
  font-size: 0.7rem;
  font-weight: 800;
  line-height: 1.15;
  overflow-wrap: anywhere;
  rotate: -3deg;
}

.ai-offer__cards li:nth-child(2) {
  background: #fff3d1;
  color: #221a0c;
  rotate: none;
}

.ai-offer__cards li:nth-child(3) {
  background: #ffd9e8;
  color: #3d0a25;
  rotate: 3deg;
}

.ai-offer__cards span {
  font-size: 1.25rem;
  line-height: 1;
}

.ai-offer p.ai-offer__title {
  font-size: 1.02rem;
  font-weight: 900;
  line-height: 1.15;
  overflow-wrap: anywhere;
}

/* A very short screen: the room goes to the card that gets shared. */
@media (max-height: 600px) {
  .ai-offer__tease {
    display: none;
  }
}

.ai-offer .ai-offer__cta {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  width: 100%;
  padding: 0.68rem 0.8rem;
  border-radius: 9999px;
  background: #21a68d;
  color: #fff;
  font-size: 0.95rem;
  font-weight: 900;
  line-height: 1.15;
  text-decoration: none;
  box-shadow: 0 8px 24px rgb(33 166 141 / 0.35);
  cursor: pointer;
}

[dir="rtl"] .ai-offer__cta :deep(svg) {
  transform: scaleX(-1);
}

.ai-offer__note {
  font-size: 0.72rem;
  line-height: 1.35;
  color: var(--s-muted);
}

.ai-offer__note b {
  color: var(--s-fg);
}

/* In <body>, away from the slide: the AI analyzer's white card. */
.ai-send {
  display: grid;
  gap: 0.75rem;
  padding: 1.5rem;
  border-radius: 20px;
  border: 1px solid rgb(33 166 141 / 0.35);
  background: #fff;
  color: #1d1d1f;
  font-family: Inter, system-ui, sans-serif;
  text-align: center;
}

.ai-send__consent {
  margin: 0;
  font-size: 0.78rem;
  line-height: 1.45;
  color: rgb(29 29 31 / 0.65);
}

.ai-working {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.4rem;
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
