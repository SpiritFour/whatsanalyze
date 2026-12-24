<template>
  <!-- What a Wrapped looks like, for the page's first screen: slides of the
       sample chat's story as a fan of cards. A new one comes to the front
       every few seconds, or with a click or a swipe; the play button opens
       the whole story. The cards are
       built from the story's own slide styles and strings, so they follow the
       page's language, but read no store: the first three are in the
       prerendered HTML. -->
  <figure class="story-preview" data-testid="wrapped-preview">
    <div
      class="story-preview__fan"
      :class="{ 'is-playing': playing }"
      @pointerdown="pressed"
      @pointerup="released"
      @click="switchCard"
    >
      <div
        v-for="(card, index) in CARDS"
        :key="card"
        class="story-preview__card"
        :class="`story-preview__card--${place(index)}`"
        :data-card="card"
        aria-hidden="true"
      >
        <!-- The story's own progress bar. The current step fills while its
             card is in front, and the deck moves on when it is full. -->
        <span class="story-preview__progress">
          <span
            v-for="(_, step) in CARDS"
            :key="step"
            :class="{ 'is-done': step < index, 'is-current': step === index }"
            @animationend="next"
          />
        </span>

        <WrappedStoryContainer
          v-if="card === 'age'"
          theme="sunset"
          :eyebrow="t('results.story.age.eyebrow')"
        >
          <p class="story-title">{{ t("results.story.age.title") }}</p>
          <div
            v-for="person in SAMPLE.ages"
            :key="person.name"
            class="story-preview__row story-card"
          >
            <span class="story-preview__text">
              <span class="story-preview__name">{{ person.name }}</span>
              <span class="story-preview__small">{{ ageReasons }}</span>
            </span>
            <span class="story-preview__age story-big">{{ person.age }}</span>
          </div>
          <p class="story-preview__verdict">
            {{ t("results.story.age.same") }}
          </p>
        </WrappedStoryContainer>

        <WrappedStoryContainer
          v-else-if="card === 'chemistry'"
          theme="mint"
          :eyebrow="t('results.story.chemistry.eyebrow')"
        >
          <p class="story-title">
            {{ t("results.story.chemistry.title", { names: "Emma & Leo" }) }}
          </p>
          <p class="story-preview__number story-big">{{ SAMPLE.sync }}%</p>
          <p class="story-preview__verdict">
            {{ t("results.story.chemistry.unit") }} ·
            {{ t("results.story.chemistry.bands.strong") }}
          </p>
          <span
            v-for="part in SAMPLE.syncParts"
            :key="part.id"
            class="story-preview__part"
          >
            <span>{{ t(`results.story.chemistry.parts.${part.id}`) }}</span>
            <span class="story-preview__track">
              <i :style="{ width: `${part.value}%` }" />
            </span>
          </span>
        </WrappedStoryContainer>

        <WrappedStoryContainer
          v-else-if="card === 'roles'"
          theme="violet"
          :eyebrow="t('results.story.roles.eyebrow')"
        >
          <p class="story-title">{{ t("results.story.roles.title") }}</p>
          <div
            v-for="role in SAMPLE.roles"
            :key="role.id"
            class="story-preview__row story-card"
          >
            <span class="story-preview__emoji">{{ role.emoji }}</span>
            <span class="story-preview__text">
              <span class="story-preview__label">{{ role.name }}</span>
              <span class="story-preview__role">{{
                t(`results.story.roles.list.${role.id}.title`)
              }}</span>
              <span class="story-preview__small">{{
                t(`results.story.roles.list.${role.id}.line`, {
                  value: fmt(role.value),
                })
              }}</span>
            </span>
          </div>
        </WrappedStoryContainer>

        <WrappedStoryContainer
          v-else-if="card === 'soft'"
          theme="rose"
          :eyebrow="t('results.story.soft.eyebrow')"
        >
          <p class="story-title">{{ t("results.story.soft.title") }}</p>
          <div
            v-for="row in SAMPLE.soft"
            :key="row.kind"
            class="story-preview__row story-card"
          >
            <span class="story-preview__emoji">{{ row.emoji }}</span>
            <span class="story-preview__text">
              <span class="story-preview__role">{{
                t(`results.story.soft.kinds.${row.kind}`)
              }}</span>
              <span class="story-preview__people">
                <span v-for="[name, count] in row.people" :key="name"
                  >{{ name }} <b>{{ fmt(count) }}</b></span
                >
              </span>
            </span>
          </div>
        </WrappedStoryContainer>

        <WrappedStoryContainer
          v-else-if="card === 'podium'"
          theme="ink"
          :eyebrow="t('results.story.podium.eyebrow')"
        >
          <p class="story-title">{{ t("results.emoji.topTitle") }}</p>
          <span class="story-preview__podium">
            <span
              v-for="entry in SAMPLE.emojis"
              :key="entry.emoji"
              class="story-preview__step"
            >
              <span>{{ entry.emoji }}</span>
              <i :style="{ height: `${entry.height}rem` }" />
              <b>{{ fmt(entry.count) }}</b>
            </span>
          </span>
        </WrappedStoryContainer>

        <WrappedStoryContainer
          v-else-if="card === 'left'"
          theme="night"
          :eyebrow="t('results.story.left.eyebrow')"
        >
          <p class="story-title">{{ t("results.story.left.title") }}</p>
          <p class="story-preview__waited story-big story-accent">
            {{ waited }}
          </p>
          <p class="story-preview__verdict">
            {{
              t("results.story.left.waited.note", {
                name: "Leo",
                time: waited,
                other: "Emma",
              })
            }}
          </p>
        </WrappedStoryContainer>

        <!-- With Pro: the AI's cards, as it wrote them for the sample chat. -->
        <WrappedStoryContainer
          v-else-if="card === 'ai-awards' || card === 'ai-emojis'"
          :theme="card === 'ai-awards' ? 'lime' : 'violet'"
          eyebrow="Pro"
        >
          <p class="story-title">
            {{
              t(`results.story.ai.${card === "ai-awards" ? "title" : "emojis"}`)
            }}
          </p>
          <div
            v-for="row in card === 'ai-awards' ? aiAwards : aiEmojis"
            :key="row.name"
            class="story-preview__row story-card"
          >
            <span class="story-preview__emoji">{{ row.emoji }}</span>
            <span class="story-preview__text">
              <span v-if="row.label" class="story-preview__label">{{
                row.label
              }}</span>
              <span class="story-preview__role">{{ row.name }}</span>
              <span class="story-preview__small">{{ row.reason }}</span>
            </span>
          </div>
        </WrappedStoryContainer>

        <WrappedStoryContainer
          v-else-if="card === 'ai-message'"
          theme="sunset"
          eyebrow="Pro"
        >
          <p class="story-title">{{ t("results.story.ai.message") }}</p>
          <p class="story-preview__quote">
            {{ t("home.aiCards.sample.quote") }}
          </p>
          <p class="story-preview__verdict">Leo</p>
          <p class="story-preview__small">{{ t("home.aiCards.sample.why") }}</p>
        </WrappedStoryContainer>

        <WrappedStoryContainer
          v-else-if="card === 'ai-movie'"
          theme="ink"
          eyebrow="Pro"
        >
          <p class="story-preview__small">{{ t("results.story.ai.movie") }}</p>
          <p class="story-title">{{ t("home.aiCards.sample.film") }}</p>
          <span class="story-preview__clap">🎬</span>
          <p class="story-preview__verdict">
            {{ t("home.aiCards.sample.tagline") }}
          </p>
          <p
            v-for="[name, role] in [
              ['Emma', 'role1'],
              ['Leo', 'role2'],
            ]"
            :key="name"
            class="story-preview__star story-card"
          >
            <b>{{ name }}</b> {{ t(`home.aiCards.sample.${role}`) }}
          </p>
        </WrappedStoryContainer>

        <WrappedStoryContainer
          v-else-if="card === 'ai-gag' || card === 'ai-forecast'"
          :theme="card === 'ai-gag' ? 'rose' : 'night'"
          eyebrow="Pro"
        >
          <p class="story-title">
            {{ aiCardTitle(card === "ai-gag" ? "gag" : "forecast", year, t) }}
          </p>
          <span class="story-preview__clap">{{
            card === "ai-gag" ? "🤡" : "🔮"
          }}</span>
          <p class="story-preview__verdict">
            {{
              t(`home.aiCards.sample.${card === "ai-gag" ? "gag" : "forecast"}`)
            }}
          </p>
        </WrappedStoryContainer>

        <WrappedStoryContainer
          v-else-if="card === 'ai-names'"
          theme="lime"
          eyebrow="Pro"
        >
          <p class="story-title">{{ t("results.story.ai.names") }}</p>
          <p class="story-preview__chat-name">
            {{ t("home.aiCards.sample.name1") }}
          </p>
          <p class="story-preview__small">
            {{ t("results.story.ai.namesAlso") }}
          </p>
          <span class="story-chip">{{ t("home.aiCards.sample.name2") }}</span>
          <span class="story-chip">{{ t("home.aiCards.sample.name3") }}</span>
        </WrappedStoryContainer>

        <WrappedStoryContainer
          v-else
          theme="lime"
          :eyebrow="t('results.story.total.eyebrow')"
        >
          <p class="story-preview__number story-big">
            {{ fmt(SAMPLE.messages) }}
          </p>
          <p class="story-preview__unit">{{ t("results.story.total.unit") }}</p>
          <span class="story-chip">{{
            t("results.story.total.perDay", { count: fmt(SAMPLE.perDay) })
          }}</span>
          <span class="story-chip">{{
            t("results.story.total.daysTalked", {
              count: fmt(SAMPLE.daysTalked),
            })
          }}</span>
          <span class="story-chip">{{
            t("results.story.total.words", { count: fmt(SAMPLE.words) })
          }}</span>
        </WrappedStoryContainer>
      </div>

      <button
        type="button"
        class="story-preview__play"
        data-testid="wrapped-preview-open"
        :aria-label="t('uploadFlow.sampleWrapped')"
        @pointerdown.stop
        @click.stop="$emit('open', aiCard)"
      >
        <AppIcon name="mdi-play" size="26" />
      </button>
    </div>
    <figcaption class="story-preview__caption mono-label">
      {{ t("exampleDataLabel") }}
    </figcaption>
  </figure>
</template>

<script lang="ts" setup>
import { computed, onMounted, ref } from "vue";
import { aiCardTitle, type AiCardKind } from "~/utils/wrapped/aiCards";
import { getTargetYear } from "~/utils/wrapped/dateUtils";
import { formatCount } from "~/utils/wrapped/story";

defineEmits<{
  /** With the AI's card in front, for the story to open on it. */
  open: [card?: AiCardKind];
}>();

// The order they come to the front in: the ones people talk about first, and
// no two alike in colour side by side.
const FREE = [
  "age",
  "chemistry",
  "roles",
  "soft",
  "podium",
  "left",
  "total",
] as const;
// One free, one of Pro's.
const WITH_AI = [
  "age",
  "ai-emojis",
  "chemistry",
  "ai-awards",
  "roles",
  "ai-message",
  "podium",
  "ai-gag",
  "left",
  "ai-names",
  "soft",
  "ai-movie",
  "total",
  "ai-forecast",
] as const;
// The AI cards aren't for everyone yet (nuxt.config.js).
const CARDS: readonly (typeof WITH_AI)[number][] = useRuntimeConfig().public
  .wrappedAi
  ? WITH_AI
  : FREE;

// What the sample chat's story says (static/sample/chat.txt). The e2e test
// "shows the sample's own story in the hero" compares the two.
const SAMPLE = {
  messages: 1496,
  perDay: 6,
  daysTalked: 253,
  words: 5174,
  waitedHours: 20,
  sync: 81,
  syncParts: [
    { id: "balance", value: 84 },
    { id: "starts", value: 67 },
    { id: "presence", value: 85 },
  ],
  ages: [
    { name: "Emma", age: 25 },
    { name: "Leo", age: 29 },
  ],
  roles: [
    { name: "Emma", id: "starter", emoji: "🚀", value: 66 },
    { name: "Leo", id: "earlyBird", emoji: "🐦", value: 21 },
  ],
  soft: [
    {
      kind: "love",
      emoji: "❤️",
      people: [
        ["Emma", 21],
        ["Leo", 1],
      ],
    },
    {
      kind: "sorry",
      emoji: "🙏",
      people: [
        ["Leo", 22],
        ["Emma", 5],
      ],
    },
    {
      kind: "night",
      emoji: "🌙",
      people: [
        ["Leo", 7],
        ["Emma", 6],
      ],
    },
  ] as { kind: string; emoji: string; people: [string, number][] }[],
  // As on a podium: the winner in the middle.
  emojis: [
    { emoji: "😂", count: 38, height: 4 },
    { emoji: "❤️", count: 67, height: 6 },
    { emoji: "👍", count: 36, height: 3 },
  ],
};

const { t, locale } = useI18n();
const year = getTargetYear();
const aiAwards = computed(() =>
  [
    ["Emma", "📣", 1],
    ["Leo", "😴", 2],
  ].map(([label, emoji, n]) => ({
    label,
    emoji,
    name: t(`home.aiCards.sample.award${n}`),
    reason: t(`home.aiCards.sample.reason${n}`),
  })),
);
const aiEmojis = computed(() =>
  [
    ["Emma", "🌅", 1],
    ["Leo", "🧳", 2],
  ].map(([name, emoji, n]) => ({
    label: "",
    emoji,
    name,
    reason: t(`home.aiCards.sample.emoji${n}`),
  })),
);
const fmt = (value: number) => formatCount(value, locale.value);
const waited = computed(() =>
  t("results.story.time.hours", { count: SAMPLE.waitedHours }),
);
const ageReasons = computed(() =>
  ["shortMessages", "noFullStops"]
    .map((id) => t(`results.story.age.reasons.${id}`))
    .join(" · "),
);

const active = ref(0);
const aiCard = computed(() => {
  const card = CARDS[active.value];
  return card.startsWith("ai-") ? (card.slice(3) as AiCardKind) : undefined;
});
// The first bar starts with the page's script, not before it: one that
// filled up unheard would leave the deck standing.
const playing = ref(false);
onMounted(() => {
  playing.value = true;
});

function step(by: 1 | -1) {
  active.value = (active.value + by + CARDS.length) % CARDS.length;
}
const next = () => step(1);

// A swipe steps like the cards move: to the left brings the one on the right.
const SWIPE = 30;
let pressedAt: number | null = null;
let swiped = false;
function pressed(event: PointerEvent) {
  pressedAt = event.clientX;
  swiped = false;
}
function released(event: PointerEvent) {
  const moved = pressedAt === null ? 0 : event.clientX - pressedAt;
  pressedAt = null;
  if (Math.abs(moved) < SWIPE) return;
  swiped = true;
  step(moved < 0 ? 1 : -1);
}
/** A click on the card behind on the left goes back, any other one on. */
function switchCard(event: MouseEvent) {
  if (swiped) {
    swiped = false;
    return;
  }
  const back = (event.target as Element).closest(".story-preview__card--left");
  step(back ? -1 : 1);
}

/** Where a card lies: the next one waits on the right, the last one left. */
function place(index: number) {
  const offset = (index - active.value + CARDS.length) % CARDS.length;
  if (offset === 0) return "front";
  if (offset === 1) return "right";
  return offset === CARDS.length - 1 ? "left" : "deck";
}
</script>

<style lang="scss" scoped>
.story-preview {
  // Everything in the fan is sized from one card's width.
  --card: 240px;
  --left: -120%;
  --right: 20%;

  margin: 0;
}

.story-preview__fan {
  position: relative;
  height: calc(var(--card) * 1.72);
  cursor: pointer;
  user-select: none;
  // Sideways is a swipe, up and down still scrolls the page.
  touch-action: pan-y;
}

// Only transform and opacity change, so the page never moves with the deck.
.story-preview__card {
  position: absolute;
  top: calc(var(--card) * 0.06);
  left: 50%;
  z-index: 1;
  width: var(--card);
  height: calc(var(--card) * 1.58);
  overflow: hidden;
  border-radius: 1.5rem;
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.55);
  transition:
    transform 0.6s cubic-bezier(0.3, 0.9, 0.3, 1),
    opacity 0.4s ease;
}

.story-preview__card--deck {
  opacity: 0;
  transform: translateX(-50%) scale(0.8);
}

.story-preview__card--left {
  z-index: 2;
  transform: translateX(var(--left)) rotate(-8deg) scale(0.9);
}

.story-preview__card--right {
  z-index: 2;
  transform: translateX(var(--right)) rotate(8deg) scale(0.9);
}

.story-preview__card--front {
  z-index: 3;
  transform: translateX(-50%) rotate(-1.5deg);
}

.story-preview__play {
  position: absolute;
  bottom: 0;
  left: 50%;
  z-index: 4;
  display: grid;
  cursor: pointer;
  place-items: center;
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background: #ffffff;
  color: #0d1418;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
  transform: translateX(-50%);
  transition: transform 0.2s ease;

  &:hover {
    transform: translateX(-50%) scale(1.1);
  }

  &:focus-visible {
    outline: 3px solid #60d8bd;
    outline-offset: 4px;
  }
}

// Still: the story's drifting blurs would keep a phone repainting.
.story-preview :deep(.story-blob) {
  animation: none;
}

.story-preview :deep(.story-slide__body) {
  // The play button lies over the bottom edge.
  padding: 1.75rem 1rem 2.4rem;
  overflow: hidden;
}

.story-preview :deep(.story-eyebrow) {
  font-size: 0.65rem;
}

.story-title {
  font-size: 1.3rem;
}

.story-preview__progress {
  position: absolute;
  z-index: 1;
  top: 0.65rem;
  right: 0.9rem;
  left: 0.9rem;
  display: flex;
  gap: 0.25rem;

  span {
    position: relative;
    flex: 1;
    height: 3px;
    overflow: hidden;
    border-radius: 99px;
    background: rgba(255, 255, 255, 0.38);
    box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.16);

    &::after {
      content: "";
      position: absolute;
      inset: 0;
      background: #ffffff;
      transform: scaleX(0);
      transform-origin: left;
    }

    &.is-done::after {
      transform: none;
    }
  }
}

.is-playing .story-preview__card--front .is-current::after {
  animation: story-preview-step 5s linear forwards;
}

// Someone reading a card, or about to tap it, keeps it.
.story-preview__fan:focus-within .is-current::after {
  animation-play-state: paused;
}

@media (hover: hover) {
  .story-preview__fan:hover .is-current::after {
    animation-play-state: paused;
  }
}

@keyframes story-preview-step {
  to {
    transform: none;
  }
}

// No animation, so no step ends and the deck stays as it is.
@media (prefers-reduced-motion: reduce) {
  .is-playing .story-preview__card--front .is-current::after {
    animation: none;
  }
}

.story-preview__number {
  font-size: 4.2rem;
}

// "20 h", but also "20 Std." and "20 घंटे".
.story-preview__waited {
  font-size: 3.2rem;
  white-space: nowrap;
}

.story-preview__unit {
  font-size: 1.3rem;
  font-weight: 900;
  line-height: 1.2;
}

.story-preview__row {
  display: flex;
  align-items: center;
  gap: 0.7rem;
  width: 100%;
  padding: 0.6rem 0.8rem;
  text-align: start;
}

.story-preview__emoji {
  font-size: 1.8rem;
  line-height: 1;
}

.story-preview__text {
  display: flex;
  flex: 1;
  flex-direction: column;
  min-width: 0;
}

.story-preview__label {
  font-size: 0.65rem;
  font-weight: 800;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--s-accent);
}

.story-preview__role {
  font-size: 1rem;
  font-weight: 900;
  line-height: 1.15;
}

.story-preview__small {
  margin-top: 0.15rem;
  font-size: 0.7rem;
  font-weight: 600;
  line-height: 1.25;
  color: var(--s-muted);
}

.story-preview__people {
  display: flex;
  gap: 0.8rem;
  margin-top: 0.1rem;
  font-size: 0.8rem;

  b {
    font-weight: 900;
    color: var(--s-accent);
  }
}

.story-preview__name {
  font-size: 1.1rem;
  font-weight: 900;
  line-height: 1.1;
}

.story-preview__age {
  font-size: 3rem;
  color: var(--s-accent);
  text-shadow: 0 3px 0 rgba(0, 0, 0, 0.18);
}

.story-preview__verdict {
  margin-top: 0.3rem;
  font-size: 0.9rem;
  font-weight: 900;
  line-height: 1.25;
}

.story-preview__part {
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: center;
  gap: 0.5rem;
  width: 100%;
  font-size: 0.72rem;
  font-weight: 800;
  line-height: 1.2;
  text-align: start;
}

.story-preview__track {
  height: 0.5rem;
  overflow: hidden;
  border-radius: 99px;
  background: var(--s-card);

  i {
    display: block;
    height: 100%;
    border-radius: 99px;
    background: var(--s-fg);
  }
}

.story-preview__podium {
  display: flex;
  align-items: flex-end;
  gap: 0.4rem;
  margin-top: 0.6rem;
}

.story-preview__step {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 3.6rem;
  font-size: 2.3rem;
  line-height: 1.2;

  i {
    width: 100%;
    border-radius: 0.6rem 0.6rem 0 0;
    background: var(--s-accent);
  }

  b {
    margin-top: 0.3rem;
    font-size: 0.95rem;
    font-weight: 900;
  }
}

.story-preview__quote {
  padding: 0.8rem 1rem;
  border-radius: 1rem 1rem 1rem 0.25rem;
  background: #ffffff;
  color: #3a0d1c;
  font-size: 1.1rem;
  font-weight: 800;
  line-height: 1.25;
  text-align: start;
  transform: rotate(-2deg);
}

.story-preview__chat-name {
  font-size: 1.6rem;
  font-weight: 900;
  line-height: 1.1;
}

.story-preview__clap {
  font-size: 2.6rem;
  line-height: 1.1;
}

.story-preview__star {
  width: 100%;
  padding: 0.4rem 0.7rem;
  font-size: 0.8rem;
  font-weight: 700;
  line-height: 1.25;
  text-align: start;

  b {
    color: var(--s-accent);
  }
}

.story-preview__caption {
  margin-top: 0.75rem;
  font-size: 0.7rem;
  text-align: center;
  color: rgba(245, 245, 247, 0.55);
}

// Half of a small laptop's width, or a phone: the side cards tuck in further
// behind the front one instead of running off the screen.
@media (min-width: 1000px) and (max-width: 1199px) {
  .story-preview {
    --card: 230px;
    --left: -92%;
    --right: -8%;
  }
}

@media (max-width: 599px) {
  .story-preview {
    --card: 230px;
    --left: -72%;
    --right: -28%;
  }
}
</style>
