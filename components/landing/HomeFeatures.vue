<template>
  <!-- What the home page does, along the bottom of its first screen: the PDF
       and the charts on the sides, the AI reading in the middle as a present
       with its question already asked. Each opens the same upload as
       "Analyze your chat now", and the chat then goes to that page
       (AnalyzerLanding). Plain CSS animation, so it costs no script and
       nothing moves once the user asks for less motion. -->
  <nav class="home-features" :aria-label="t('homeLanding.features.label')">
    <button
      type="button"
      class="home-feature home-feature--side"
      data-testid="home-feature-pdf"
      @click="choose('pdf', 'pdf_tool')"
    >
      <img
        :src="pdfThumb"
        alt=""
        class="home-feature__thumb"
        width="240"
        height="340"
      />
      <span class="home-feature__title">{{
        t("homeLanding.features.pdfTitle")
      }}</span>
      <span class="home-feature__text">{{
        t("homeLanding.features.pdfText")
      }}</span>
    </button>

    <!-- In late December the AI card asks the New Year's question instead
         (utils/ai/questions.js, SEASONAL_QUESTIONS), same place and size. -->
    <button
      v-if="newYear"
      type="button"
      class="home-feature home-feature--ai"
      data-testid="home-feature-newyear"
      @click="choose('newyear', 'new_year')"
    >
      <span class="home-feature__glow" aria-hidden="true"></span>
      <span class="home-feature__eyebrow mono-label">
        <AppIcon name="mdi-creation-outline" size="14" />
        {{ t("homeLanding.features.newYearEyebrow") }}
      </span>
      <span class="home-gift home-year" aria-hidden="true">
        <span class="home-gift__spark home-gift__spark--1">✦</span>
        <span class="home-gift__spark home-gift__spark--2">✦</span>
        <span class="home-gift__spark home-gift__spark--3">✧</span>
        <svg viewBox="0 0 64 64" class="home-gift__svg">
          <g class="home-year__burst" stroke-linecap="round" stroke-width="3">
            <path d="M32 6v9M32 49v9M6 32h9M49 32h9" stroke="#ffd166" />
            <path
              d="M14 14l6 6M44 44l6 6M14 50l6-6M44 20l6-6"
              stroke="#25d366"
            />
          </g>
          <circle cx="32" cy="32" r="13" fill="#21a68d" />
          <text
            x="32"
            y="36.5"
            text-anchor="middle"
            font-size="11"
            font-weight="700"
            fill="#fff"
          >
            {{ comingYear }}
          </text>
        </svg>
      </span>
      <span class="home-feature__question">{{
        t("homeLanding.features.newYearQuestion")
      }}</span>
      <ProBadge v-if="isProQuestion('newyear')" class="home-feature__pro" />
      <span class="home-feature__cta">
        {{ t("homeLanding.features.newYearCta") }}
        <AppIcon name="mdi-arrow-right" size="16" />
      </span>
    </button>

    <button
      v-else
      type="button"
      class="home-feature home-feature--ai"
      data-testid="home-feature-ai"
      @click="choose('ai', 'ai')"
    >
      <span class="home-feature__glow" aria-hidden="true"></span>
      <span class="home-feature__eyebrow mono-label">
        <AppIcon name="mdi-creation-outline" size="14" />
        {{ t("homeLanding.features.aiEyebrow") }}
      </span>
      <span class="home-gift" aria-hidden="true">
        <span class="home-gift__spark home-gift__spark--1">✦</span>
        <span class="home-gift__spark home-gift__spark--2">✦</span>
        <span class="home-gift__spark home-gift__spark--3">✧</span>
        <svg viewBox="0 0 64 64" class="home-gift__svg">
          <g class="home-gift__box">
            <rect x="10" y="28" width="44" height="30" rx="4" fill="#21a68d" />
            <rect x="28" y="28" width="8" height="30" fill="#ffd166" />
          </g>
          <g class="home-gift__lid">
            <rect x="6" y="19" width="52" height="11" rx="3" fill="#25d366" />
            <rect x="28" y="19" width="8" height="11" fill="#ffd166" />
            <path
              d="M32 19c-4-9-14-11-14-4 0 4 7 5 14 4zm0 0c4-9 14-11 14-4 0 4-7 5-14 4z"
              fill="#ffd166"
            />
          </g>
        </svg>
      </span>
      <span class="home-feature__question">{{
        t("homeLanding.features.aiQuestion")
      }}</span>
      <span class="home-feature__cta">
        {{ t("homeLanding.features.aiCta") }}
        <AppIcon name="mdi-arrow-right" size="16" />
      </span>
    </button>

    <button
      type="button"
      class="home-feature home-feature--side"
      data-testid="home-feature-charts"
      @click="choose('charts', 'charts')"
    >
      <img
        :src="chartsThumb"
        alt=""
        class="home-feature__thumb"
        width="240"
        height="340"
      />
      <span class="home-feature__title">{{
        t("homeLanding.features.chartsTitle")
      }}</span>
      <span class="home-feature__text">{{
        t("homeLanding.features.chartsText")
      }}</span>
    </button>
  </nav>
</template>

<script setup>
import { analyticsTools } from "~/composables/useAnalytics";
import { useSeasonalQuestions } from "~/composables/useSeasonalQuestions";
import { isProQuestion } from "~/utils/ai/questions";
// A page of the PDF and the sample's charts, cut small (a few kB each).
import pdfThumb from "~/assets/img/home-feature-pdf.webp";
import chartsThumb from "~/assets/img/home-feature-charts.webp";

const emit = defineEmits(["choose"]);
const { t } = useI18n();

// Decided when the page is rendered, so the prerendered page and the
// browser agree (composables/useSeasonalQuestions.ts).
const seasonal = useSeasonalQuestions();
const newYear = computed(() => seasonal.value.includes("newyear"));
/** The year the resolutions are for: next year until it has begun. */
const comingYear = useState("home-coming-year", () => {
  const now = new Date();
  return now.getMonth() === 0 ? now.getFullYear() : now.getFullYear() + 1;
});

/** "pdf", "ai", "newyear" or "charts": where the chat goes once it is uploaded. */
function choose(next, cta) {
  analyticsTools.ctaClick("home_features", cta);
  emit("choose", next);
}
</script>

<style lang="scss" scoped>
.home-features {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.5fr) minmax(0, 1fr);
  align-items: stretch;
  gap: 1rem;
  width: 100%;
  max-width: 62rem;
  margin: 0 auto;
}

.home-feature {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.35rem;
  padding: 1rem 0.75rem;
  border: 1px solid rgba(245, 245, 247, 0.1);
  border-radius: 18px;
  background: rgba(245, 245, 247, 0.04);
  color: #f5f5f7;
  font: inherit;
  text-align: center;
  text-decoration: none;
  cursor: pointer;
  transition:
    transform 0.2s ease,
    border-color 0.2s ease,
    background 0.2s ease;

  &:hover,
  &:focus-visible {
    transform: translateY(-3px);
    border-color: rgba(245, 245, 247, 0.25);
    background: rgba(245, 245, 247, 0.07);
  }
}

.home-feature__thumb {
  width: auto;
  height: 88px;
  border-radius: 6px;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.35);
  transform: rotate(-3deg);
  transition: transform 0.2s ease;
}

.home-feature:hover .home-feature__thumb,
.home-feature:focus-visible .home-feature__thumb {
  transform: rotate(0) scale(1.05);
}

.home-feature__title {
  font-weight: 700;
  font-size: 1rem;
}

.home-feature__text {
  font-size: 0.85rem;
  line-height: 1.4;
  color: rgba(245, 245, 247, 0.6);
}

// The present: a border of light running round it, a glow breathing behind
// it and a lid that pops every few seconds.
@property --home-feature-angle {
  syntax: "<angle>";
  initial-value: 0deg;
  inherits: false;
}

.home-feature--ai {
  z-index: 0;
  padding: 1.1rem 1rem 1rem;
  border: 2px solid transparent;
  background:
    linear-gradient(#11201f, #11201f) padding-box,
    conic-gradient(
        from var(--home-feature-angle),
        #25d366,
        #ffd166,
        #ff6b9a,
        #60d8bd,
        #25d366
      )
      border-box;
  animation: home-feature-spin 4s linear infinite;

  &:hover,
  &:focus-visible {
    transform: translateY(-3px) scale(1.02);
    background:
      linear-gradient(#142825, #142825) padding-box,
      conic-gradient(
          from var(--home-feature-angle),
          #25d366,
          #ffd166,
          #ff6b9a,
          #60d8bd,
          #25d366
        )
        border-box;
  }
}

.home-feature__glow {
  position: absolute;
  inset: 10%;
  z-index: -1;
  border-radius: 50%;
  background: radial-gradient(
    circle,
    rgba(37, 211, 102, 0.45),
    rgba(255, 209, 102, 0.15) 50%,
    transparent 70%
  );
  filter: blur(24px);
  animation: home-feature-breathe 3s ease-in-out infinite;
  pointer-events: none;
}

.home-feature__eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  color: #ffd166;
  font-size: 0.7rem;
  letter-spacing: 0.08em;
}

// On the card's top edge: over nothing on a narrow phone, and nothing moves
// when it appears.
.home-feature__pro {
  position: absolute;
  top: -0.75em;
  inset-inline-end: 1rem;
}

.home-gift {
  position: relative;
  width: 64px;
  height: 64px;
  animation: home-gift-bob 3s ease-in-out infinite;
}

.home-gift__svg {
  width: 100%;
  height: 100%;
  overflow: visible;
}

// The New Year card's firework: its rays pulse like the present's sparks.
.home-year__burst {
  transform-origin: 32px 32px;
  animation: home-year-burst 3s ease-in-out infinite;
}

@keyframes home-year-burst {
  0%,
  100% {
    opacity: 0.55;
    transform: scale(0.9);
  }
  50% {
    opacity: 1;
    transform: scale(1.05);
  }
}

.home-gift__lid {
  transform-box: fill-box;
  transform-origin: 20% 100%;
  animation: home-gift-pop 3s ease-in-out infinite;
}

.home-gift__spark {
  position: absolute;
  color: #ffd166;
  font-size: 0.9rem;
  line-height: 1;
  opacity: 0;
  animation: home-gift-twinkle 3s ease-in-out infinite;

  &--1 {
    top: -4px;
    left: -10px;
  }

  &--2 {
    top: 6px;
    right: -14px;
    color: #ff6b9a;
    animation-delay: 0.4s;
  }

  &--3 {
    top: -14px;
    right: 8px;
    color: #60d8bd;
    animation-delay: 0.8s;
  }
}

.home-feature__question {
  font-weight: 700;
  font-size: 1.05rem;
  line-height: 1.3;
  background: linear-gradient(90deg, #f5f5f7, #ffd166, #f5f5f7);
  background-size: 200% 100%;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  animation: home-feature-shine 4s linear infinite;
}

.home-feature__cta {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  margin-top: 0.2rem;
  color: #25d366;
  font-weight: 600;
  font-size: 0.9rem;
}

@keyframes home-feature-spin {
  to {
    --home-feature-angle: 360deg;
  }
}

@keyframes home-feature-breathe {
  0%,
  100% {
    opacity: 0.55;
    transform: scale(0.9);
  }
  50% {
    opacity: 1;
    transform: scale(1.1);
  }
}

@keyframes home-gift-bob {
  0%,
  100% {
    transform: translateY(0) rotate(0);
  }
  50% {
    transform: translateY(-4px) rotate(-3deg);
  }
}

@keyframes home-gift-pop {
  0%,
  55%,
  100% {
    transform: translateY(0) rotate(0);
  }
  65% {
    transform: translateY(-9px) rotate(-14deg);
  }
  75% {
    transform: translateY(-2px) rotate(-4deg);
  }
}

@keyframes home-gift-twinkle {
  0%,
  50%,
  100% {
    opacity: 0;
    transform: scale(0.4);
  }
  65% {
    opacity: 1;
    transform: scale(1.2);
  }
}

@keyframes home-feature-shine {
  to {
    background-position: -200% 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .home-feature--ai,
  .home-feature__glow,
  .home-gift,
  .home-gift__lid,
  .home-gift__spark,
  .home-year__burst,
  .home-feature__question {
    animation: none;
  }

  .home-gift__spark {
    opacity: 1;
  }
}

// A phone: the sides keep their icon and title, the present its question.
@media (max-width: 599px) {
  .home-features {
    grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.6fr) minmax(0, 0.8fr);
    gap: 0.5rem;
  }

  .home-feature {
    padding: 0.75rem 0.4rem;
    border-radius: 14px;
  }

  .home-feature__thumb {
    height: 56px;
  }

  .home-feature__title {
    font-size: 0.8rem;
    line-height: 1.25;
  }

  .home-feature__text,
  .home-feature__eyebrow {
    display: none;
  }

  .home-feature {
    gap: 0.25rem;
  }

  .home-feature--ai {
    padding: 0.6rem 0.5rem;
  }

  .home-gift {
    width: 40px;
    height: 40px;
  }

  .home-feature__question {
    font-size: 0.8rem;
  }

  .home-feature__cta {
    margin-top: 0;
  }

  .home-feature__cta {
    font-size: 0.8rem;
  }
}

// A tall phone has the room to say what each one is, as on a laptop.
@media (max-width: 599px) and (min-height: 780px) {
  .home-feature__text,
  .home-feature__eyebrow {
    display: inline-flex;
  }

  .home-feature__text {
    font-size: 0.72rem;
    line-height: 1.35;
  }

  .home-feature__eyebrow {
    font-size: 0.62rem;
  }

  .home-gift {
    width: 52px;
    height: 52px;
  }
}
</style>
