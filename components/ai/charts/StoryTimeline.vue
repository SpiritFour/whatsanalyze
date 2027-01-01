<template>
  <ChartCard
    v-slot="{ width }"
    :title="moments.length ? t('toolsAi.storyTitle') : pace"
    :sub="
      openable
        ? `${pace} · ${t('toolsAi.storyTap')}`
        : moments.length
          ? pace
          : t('toolsAi.moodSub')
    "
  >
    <svg
      class="chart"
      :viewBox="`0 0 ${width} ${HEIGHT}`"
      :width="width"
      :height="HEIGHT"
      role="img"
      :aria-label="`${pace}: ${series[0]} → ${series.at(-1)}`"
    >
      <g v-for="(p, i) in chapters(width)" :key="i">
        <rect
          :x="p.x1"
          :y="TOP - 8"
          :width="p.x2 - p.x1"
          :height="BASE - TOP + 8"
          fill="rgba(33,166,141,.09)"
          rx="4"
        />
        <text
          v-if="p.title"
          :x="p.left"
          :y="p.y"
          fill="#1d1d1f"
          class="chapter"
        >
          {{ p.title }}
        </text>
        <rect
          v-else-if="locked"
          :x="p.left"
          :y="p.y - 8"
          :width="p.room"
          height="8"
          rx="4"
          fill="rgba(29,29,31,.16)"
        />
      </g>
      <line
        :x1="PAD"
        :x2="width - PAD"
        :y1="BASE"
        :y2="BASE"
        stroke="rgba(29,29,31,.12)"
      />
      <path
        :d="`M${line(width).join('L')}L${width - PAD},${BASE}L${PAD},${BASE}Z`"
        fill="rgba(33,166,141,.16)"
      />
      <polyline
        :points="line(width).join(' ')"
        fill="none"
        stroke="#21a68d"
        stroke-width="2"
        stroke-linejoin="round"
      />
      <text
        v-for="tick in ticks(width)"
        :key="tick.x"
        :x="tick.x"
        :y="HEIGHT - 7"
        text-anchor="middle"
        fill="rgba(29,29,31,.62)"
      >
        {{ tick.label }}
      </text>
      <!-- The rows below are the buttons; a dot is a second way to tap one -->
      <g
        v-for="(dot, i) in dots(width)"
        :key="i"
        :class="{ dot: openable }"
        data-testid="story-dot"
        @click="show(i)"
      >
        <circle :cx="dot.x" :cy="dot.y" r="16" fill="transparent" />
        <circle
          :cx="dot.x"
          :cy="dot.y"
          r="9"
          :fill="color(moments[i])"
          :stroke="open === i ? '#1d1d1f' : '#fff'"
          :stroke-width="open === i ? 3 : 2"
        />
        <text
          :x="dot.x"
          :y="dot.y + 4"
          text-anchor="middle"
          fill="#fff"
          class="chapter"
        >
          {{ i + 1 }}
        </text>
      </g>
    </svg>

    <div
      v-if="moments.length"
      class="story"
      :class="{ 'story--wide': width > 600 && openable }"
    >
      <ol>
        <li v-for="(m, i) in moments" :key="i" v-bind="written">
          <component
            :is="around(m) ? 'button' : 'div'"
            :type="around(m) ? 'button' : undefined"
            class="story__row"
            :class="{ 'story__row--years': long }"
            :aria-expanded="around(m) ? open === i : undefined"
            @click="show(i, width <= 600)"
          >
            <b :style="{ color: color(m) }">{{ i + 1 }}</b>
            <span class="story__muted" :class="{ story__locked: !m.title }">{{
              day(m.date)
            }}</span>
            <span>
              <strong v-if="m.title">{{ m.title }}</strong>
              <strong v-else class="story__locked" aria-hidden="true"
                >Only in the full report</strong
              >
              <span
                v-if="around(m)"
                class="story__muted story__quote"
                dir="auto"
              >
                {{ first(quote(m).author) }}: “{{ quote(m).text }}”
              </span>
              <span
                v-else-if="locked"
                class="story__quote story__locked"
                aria-hidden="true"
                >The message where it happened</span
              >
            </span>
          </component>
          <StoryChat
            v-if="open === i && width <= 600"
            :messages="around(m)!.messages"
            :people="facts.people"
          />
        </li>
      </ol>
      <StoryChat
        v-if="open !== null && width > 600"
        :messages="around(moments[open])!.messages"
        :people="facts.people"
      />
    </div>
  </ChartCard>
</template>

<script setup lang="ts">
import { computed, ref, watch } from "vue";
import type { Moment, PlacedInsights } from "~/functions/src/ai/insights";
import type { AiReport, ChartFacts, ReadingFacts } from "~/utils/ai/report";
import { analyticsTools } from "~/composables/useAnalytics";
import ChartCard from "~/components/ai/charts/ChartCard.vue";
import StoryChat from "~/components/ai/charts/StoryChat.vue";

/**
 * The chat's story: messages a week, counted by the page, with the AI's
 * chapters and moments on it. A moment opens the messages around it, one at
 * a time: under its row on a phone, beside the list on a wide screen.
 */
const props = defineProps<{
  story?: PlacedInsights["timeline"];
  facts: ReadingFacts;
  charts: ChartFacts;
  around?: AiReport["moments"];
  /** A free preview: some moments came without message or title (preview.ts). */
  locked?: boolean;
  written: Record<string, string>;
}>();
const { t, locale } = useI18n();

const PAD = 8;
/** The plot under the chapters' two lines of titles, if there are any. */
const TOP = props.story?.periods.length ? 44 : 14;
const BASE = TOP + 104;
const HEIGHT = BASE + 24;

const pace = computed(() =>
  t(`toolsAi.pace_${props.facts.weekly.step ?? "week"}`),
);

const series = computed(() => props.facts.weekly.series);
const time = (iso: string) => new Date(`${iso}T12:00`).getTime();
const within = (ms: number) =>
  Math.min(props.charts.to, Math.max(props.charts.from, ms));
const xOf = (ms: number, width: number) =>
  PAD +
  ((within(ms) - props.charts.from) / (props.charts.to - props.charts.from)) *
    (width - 2 * PAD);
const yOf = (value: number) =>
  BASE - (value / Math.max(1, ...series.value)) * (BASE - TOP);

const line = (width: number) =>
  series.value.map(
    (v, i) =>
      `${(PAD + (i * (width - 2 * PAD)) / (series.value.length - 1)).toFixed(1)},${yOf(v).toFixed(1)}`,
  );

const moments = computed(() =>
  (props.story?.moments ?? []).filter(
    // One without a title is a blurred row, which only a preview has.
    (m) => !isNaN(time(m.date)) && (m.title || props.locked),
  ),
);
const around = (m: Moment) => (m.cite && props.around?.[m.cite]) || null;
const quote = (m: Moment) => around(m)!.messages[around(m)!.at];
const openable = computed(() => moments.value.some(around));
const firstOpen = () => {
  const i = moments.value.findIndex(around);
  return i < 0 ? null : i;
};
const open = ref(firstOpen());
// Another saved reading reuses this component: its moments are not these.
watch(
  [() => props.story, () => props.around],
  () => (open.value = firstOpen()),
);
/** `toggle`: a second tap closes it, where it opens in the list. */
function show(i: number, toggle = false) {
  if (!around(moments.value[i])) return;
  if (open.value === i) {
    if (toggle) open.value = null;
    return;
  }
  open.value = i;
  analyticsTools.aiReadingQuoteOpen("timeline");
}

const first = (name: string) => name.split(/\s+/)[0];
const color = (m: Moment) => (m.tense ? "#c2570a" : "#147a67");
/** The day; in a chat of years, which year it was says more. */
const long = props.charts.to - props.charts.from > 2 * 365 * 864e5;
const day = (iso: string) =>
  new Date(time(iso)).toLocaleDateString(
    locale.value,
    long
      ? { month: "short", year: "numeric" }
      : { day: "numeric", month: "short" },
  );

/** The dots, on the line at their day, pushed apart where they would touch. */
function dots(width: number) {
  const GAP = 19;
  const xs = moments.value.map((m) => xOf(time(m.date), width));
  for (let i = 0; i < xs.length; i++)
    xs[i] = Math.max(xs[i], i ? xs[i - 1] + GAP : 10);
  for (let i = xs.length - 1; i >= 0; i--)
    xs[i] = Math.min(xs[i], i < xs.length - 1 ? xs[i + 1] - GAP : width - 10);
  return xs.map((x) => ({
    x,
    // Clear of the axis, where it would cover a month.
    y: Math.min(
      BASE - 9,
      yOf(
        series.value[
          Math.round(
            ((x - PAD) / (width - 2 * PAD)) * (series.value.length - 1),
          )
        ] ?? 0,
      ),
    ),
  }));
}

/** Roughly how wide a label is: scripts without an alphabet are wider. */
const textWidth = (text: string) =>
  [...text].reduce((w, c) => w + (/[\u1100-\uffff]/.test(c) ? 11.5 : 6.4), 0);

/** The chapters as bands, their titles on two lines so neighbours fit. */
function chapters(width: number) {
  const right = [0, 0];
  return (props.story?.periods ?? [])
    .filter((p) => time(p.to) > time(p.from))
    .map((p, i) => {
      const x1 = xOf(time(p.from), width);
      const x2 = xOf(time(p.to), width);
      const row = i % 2;
      const wanted = p.title ? textWidth(p.title) : 60;
      const left = Math.max(
        right[row],
        Math.min((x1 + x2 - wanted) / 2, width - wanted),
      );
      const room = Math.max(0, Math.min(wanted, width - left));
      let title = p.title;
      while (title && textWidth(title) > room + 1) title = title.slice(0, -1);
      if (title !== p.title) title = title.length > 3 ? `${title}…` : "";
      right[row] = left + room + 8;
      return { x1, x2, left, room, y: row ? 12 : 28, title };
    });
}

/** Up to five months along the bottom. */
function ticks(width: number) {
  const { from, to } = props.charts;
  const start = new Date(from);
  const months: Date[] = [];
  for (let m = 1; ; m++) {
    const d = new Date(start.getFullYear(), start.getMonth() + m, 1);
    if (d.getTime() > to) break;
    months.push(d);
  }
  return months
    .filter((_, i) => i % Math.ceil(months.length / 5) === 0)
    .map((d) => {
      const label = d.toLocaleDateString(
        locale.value,
        long ? { month: "short", year: "2-digit" } : { month: "short" },
      );
      // Never past the edge, where it would be cut off.
      const half = textWidth(label) / 2 + 1;
      return {
        x: Math.min(width - half, Math.max(half, xOf(d.getTime(), width))),
        label,
      };
    });
}
</script>

<style scoped lang="scss">
.chapter {
  font-weight: 600;
}
.dot {
  cursor: pointer;
}
.story {
  margin-top: 0.8rem;

  &--wide {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1.4rem;
    align-items: start;
  }
  ol {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    gap: 0.2rem;
  }
  &__row {
    display: grid;
    grid-template-columns: 1.1rem 4rem 1fr;
    gap: 0.4rem;
    width: 100%;
    padding: 0.55rem 0.6rem;
    border-radius: 12px;
    font-size: 0.95rem;
    line-height: 1.4;
    text-align: start;
    overflow-wrap: anywhere;

    &--years {
      grid-template-columns: 1.1rem 4.7rem 1fr;
    }

    &[aria-expanded="true"] {
      background: rgba(33, 166, 141, 0.1);
    }
  }
  button.story__row {
    cursor: pointer;
  }
  &__muted {
    color: rgba(29, 29, 31, 0.62);
  }
  &__quote {
    display: block;
  }
  &__locked {
    filter: blur(5px);
    user-select: none;
  }
}
</style>
