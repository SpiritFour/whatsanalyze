<template>
  <div class="report">
    <!-- The analyzer: the share picture opens the reading as its cover; a
         free preview's is locked -->
    <AiCover
      v-if="cover"
      :key="insights.summary"
      :picture="picture ?? null"
      :state="cover"
      :vibe="insights.vibe"
      :people="names"
      :written="written"
      :shareable="shareable"
      :failed="failed"
      :subscribe-to="subscribeLink"
      @share="emit('share')"
      @retry="emit('retry')"
      @subscribe="analyticsTools.ctaClick('ai', 'subscribe', arm)"
    />
    <!-- A share link: the whole card, title and funny line included, as it
         was shared -->
    <img
      v-else-if="image"
      class="report-image"
      :src="image"
      :alt="t('toolsAi.imageAlt', { vibe: insights.vibe })"
      width="1080"
      height="1620"
    />

    <!-- What the AI wrote carries its language, so it reads in its own
         direction and script whatever the page's locale -->
    <!-- A reading without the answer in one line (on-device, or from before
         the charts) opens with the whole answer -->
    <AiAnswer
      v-if="insights.answer && !insights.answerShort"
      :report="report"
      :live="live"
      :me="me"
      :written="written"
      :why-locked="whyLocked"
      @quote="openQuote($event, 'answer')"
      @subscribe="analyticsTools.ctaClick('ai', 'subscribe', arm)"
    />
    <div class="report-card report-summary">
      <span v-if="insights.vibe" class="vibe-pill" v-bind="written">
        <AppIcon name="mdi-creation-outline" size="16" />
        {{ insights.vibe }}
      </span>
      <p v-bind="written">{{ insights.summary }}</p>
      <p v-if="coverageText" class="report-coverage mono-label">
        {{ coverageText }}
      </p>
      <!-- What it was told from earlier readings of the same chat -->
      <details
        v-if="builtOn?.length"
        class="report-built"
        data-testid="reading-built-on"
      >
        <summary class="mono-label">
          {{ t("toolsAi.builtOn", builtOn.length) }}
        </summary>
        <ul>
          <li v-for="fact in builtOn" :key="fact">{{ fact }}</li>
        </ul>
      </details>
      <div v-if="insights.answerShort" class="report-short" v-bind="written">
        <span v-if="report.question" class="mono-label report-short__q">
          {{ report.question }}
        </span>
        <p>
          <b>{{ insights.answerShort }}</b>
          {{ " " }}
          <button
            v-if="insights.answer"
            type="button"
            class="report-short__more"
            @click="toAnswer"
          >
            {{ t("toolsAi.answerFull") }} ↓
          </button>
        </p>
      </div>
    </div>

    <template v-if="report.facts && charts">
      <StoryTimeline
        v-if="charts.timeline"
        :story="insights.timeline"
        :facts="report.facts"
        :charts="charts"
        :around="report.moments"
        :locked="!!report.locked"
        :written="written"
      />
      <!-- A free preview: the way to the full report, right after the
           first chart -->
      <div v-if="report.locked" class="report-unlock">
        <LandingButton
          :to="subscribeLink"
          @click="analyticsTools.ctaClick('ai', 'subscribe', arm)"
        >
          {{ t("toolsAi.lockedButton") }}
        </LandingButton>
      </div>
      <MoodChart
        v-if="charts.mood"
        :mood="charts.mood"
        :caption="insights.captions?.mood"
        :locked="!!report.locked"
        :written="written"
      />
    </template>

    <template v-if="insights.people.length || locked.people">
      <h3 class="report-heading">{{ t("toolsAi.peopleTitle") }}</h3>
      <PairScore
        v-if="charts?.score"
        :charts="charts"
        :people="report.facts!.people"
      />
      <div class="report-grid">
        <div
          v-for="p in insights.people"
          :key="p.name"
          class="report-card"
          v-bind="written"
        >
          <div class="person-head">
            <span
              class="avatar-circle"
              :style="{ background: colorOf(p.name) }"
              >{{ p.name.charAt(0) }}</span
            >
            <div>
              <strong>{{ p.name }}</strong>
              <span class="mono-label person-role">{{ cap(p.role) }}</span>
            </div>
          </div>
          <p>{{ p.style }}</p>
          <p
            v-if="attachment(p)"
            class="person-attachment"
            :style="{ background: `${colorOf(p.name)}1f` }"
          >
            <b>{{ attachment(p) }}</b>
            <template v-if="p.attachmentLine">
              · {{ p.attachmentLine }}</template
            >
          </p>
        </div>
        <NuxtLink
          v-for="n in locked.people"
          :key="`locked-${n}`"
          v-bind="lockedLink"
        >
          <div
            v-if="teaserPerson(n - 1)"
            class="person-head report-named"
            v-bind="written"
          >
            <span
              class="avatar-circle"
              :style="{ background: colorOf(teaserPerson(n - 1)!.name) }"
              >{{ teaserPerson(n - 1)!.name.charAt(0) }}</span
            >
            <div>
              <strong>{{ teaserPerson(n - 1)!.name }}</strong>
              <span class="mono-label person-role">{{
                cap(teaserPerson(n - 1)!.role)
              }}</span>
            </div>
          </div>
          <div v-else class="person-head" aria-hidden="true">
            <span class="avatar-circle">?</span>
            <strong>{{ FILLER_TITLE }}</strong>
          </div>
          <p aria-hidden="true">{{ FILLER_TEXT }}</p>
          <span v-if="teaserPerson(n - 1)" class="report-lockline report-named">
            <AppIcon name="mdi-lock-outline" size="14" />
            {{ t("toolsAi.lockedButton") }}
          </span>
          <AppIcon v-else name="mdi-lock-outline" class="report-locked__icon" />
        </NuxtLink>
      </div>
      <TextingScales
        v-if="charts?.scales"
        :people="report.facts!.people"
        :scales="charts.scales"
        :read="
          insights.people.length ? insights.people : (teasers?.people ?? [])
        "
      />
    </template>

    <template v-for="section in sections" :key="section.key">
      <template v-if="section.items.length || locked[section.key]">
        <h3 class="report-heading">{{ t(section.title) }}</h3>
        <BalanceBoard
          v-if="section.key === 'dynamics' && charts?.balance"
          :rows="charts.balance"
          :people="report.facts!.people"
          :caption="insights.captions?.balance"
          :locked="!!report.locked"
          :written="written"
        />
        <div
          class="report-grid"
          :class="{ 'report-grid--two': section.key === 'dynamics' }"
        >
          <div
            v-for="(item, i) in section.items"
            :key="item.title"
            class="report-card"
            v-bind="written"
          >
            <strong>{{ item.title }}</strong>
            <p>{{ item.description }}</p>
            <AiFactBadge
              v-if="
                section.key === 'dynamics' &&
                badges[i] &&
                report.facts &&
                !charted(badges[i]!)
              "
              :kind="badges[i]!"
              :facts="report.facts"
            />
            <AiQuotes
              :ids="item.cites"
              :quotes="report.quotes"
              :me="me"
              :live="live"
              @open="openQuote($event, section.key)"
            />
          </div>
          <NuxtLink
            v-for="n in locked[section.key]"
            :key="`locked-${n}`"
            v-bind="lockedLink"
          >
            <!-- Named: its real title and what it quotes, the body still
                 cut on the server -->
            <template v-if="teaserOf(section.key, n - 1)">
              <strong class="report-named" v-bind="written">{{
                teaserOf(section.key, n - 1)!.title
              }}</strong>
              <p aria-hidden="true">{{ FILLER_TEXT }}</p>
              <span
                v-if="teaserOf(section.key, n - 1)!.quotes"
                class="report-lockline report-named"
              >
                <AppIcon name="mdi-lock-outline" size="14" />
                {{ quoted(teaserOf(section.key, n - 1)!.quotes) }}
              </span>
            </template>
            <template v-else>
              <strong aria-hidden="true">{{ FILLER_TITLE }}</strong>
              <p aria-hidden="true">{{ FILLER_TEXT }}</p>
              <AppIcon name="mdi-lock-outline" class="report-locked__icon" />
            </template>
          </NuxtLink>
        </div>
      </template>

      <!-- Between how they interact and what they talk about: what changed,
           the whole answer, what to do with it, and asking on -->
      <template v-if="section.key === 'dynamics'">
        <ChangedLately v-if="changed" :facts="report.facts!" />
        <AiAnswer
          v-if="insights.answer && insights.answerShort"
          ref="fullAnswer"
          :report="report"
          :live="live"
          :me="me"
          :written="written"
          :why-locked="whyLocked"
          @quote="openQuote($event, 'answer')"
          @subscribe="analyticsTools.ctaClick('ai', 'subscribe', arm)"
        />
        <!-- What to do with this: one thing to try, one to ask, one to watch -->
        <template v-if="steps">
          <h3 class="report-heading">{{ t("toolsAi.nextStepsTitle") }}</h3>
          <div class="report-card report-steps">
            <div class="step">
              <span class="step__kind step__kind--try">{{
                t("toolsAi.stepTry")
              }}</span>
              <p v-bind="written">{{ steps.try }}</p>
            </div>
            <div class="step">
              <span class="step__kind step__kind--ask">{{
                t("toolsAi.stepAsk")
              }}</span>
              <p v-bind="written">“{{ steps.ask }}”</p>
              <button
                v-if="live"
                type="button"
                class="step__btn"
                data-testid="reading-ask-coach"
                @click="askCoach"
              >
                {{ t("toolsAi.stepAsk") }} ›
              </button>
            </div>
            <div class="step">
              <span class="step__kind step__kind--watch">{{
                t("toolsAi.stepWatch")
              }}</span>
              <p v-bind="written">{{ steps.watch }}</p>
              <!-- A number a card above already draws: one line here -->
              <AiFactBadge
                v-if="steps.watchBadge !== 'none' && report.facts"
                :kind="steps.watchBadge"
                :facts="report.facts"
                :compact="
                  charted(steps.watchBadge) || badges.includes(steps.watchBadge)
                "
              />
              <template v-if="live && !sample">
                <p v-if="reminded" class="step__done" role="status">
                  {{ t("toolsAi.remindDone") }}
                </p>
                <button
                  v-else
                  type="button"
                  class="step__btn step__btn--outline"
                  data-testid="reading-remind"
                  @click="remind"
                >
                  <AppIcon name="mdi-bell-outline" size="16" />
                  {{ t("toolsAi.remindButton") }}
                </button>
              </template>
            </div>
          </div>
        </template>
        <NuxtLink v-else-if="named && teasers?.steps" v-bind="lockedLink">
          <strong class="report-named">{{
            t("toolsAi.nextStepsTitle")
          }}</strong>
          <span class="report-lockline">
            <AppIcon name="mdi-lock-outline" size="14" />
            {{ t("toolsAi.lockedSteps") }}
          </span>
        </NuxtLink>
        <slot name="coach" />
      </template>
    </template>

    <template v-if="insights.highlights.length || locked.highlights">
      <h3 class="report-heading">{{ t("toolsAi.highlightsTitle") }}</h3>
      <ul
        v-if="insights.highlights.length"
        class="report-card highlights"
        v-bind="written"
      >
        <li v-for="(h, i) in insights.highlights" :key="h">
          {{ h }}
          <AiQuotes
            :ids="insights.highlightCites?.[i]"
            :quotes="report.quotes"
            :me="me"
            :live="live"
            @open="openQuote($event, 'highlights')"
          />
        </li>
      </ul>
      <NuxtLink
        v-if="locked.highlights && named && teasers"
        v-bind="lockedLink"
      >
        <!-- Moments have no titles to name: just how many, and what they quote -->
        <span class="report-lockline report-named">
          <AppIcon name="mdi-lock-outline" size="14" />
          {{
            t(
              "toolsAi.lockedMoments",
              { n: locked.highlights },
              locked.highlights,
            )
          }}
          <template v-if="momentQuotes"> · {{ quoted(momentQuotes) }}</template>
        </span>
      </NuxtLink>
      <NuxtLink v-else-if="locked.highlights" v-bind="lockedLink">
        <ul class="highlights" aria-hidden="true">
          <li v-for="n in locked.highlights" :key="n">{{ FILLER_TITLE }}</li>
        </ul>
        <AppIcon name="mdi-lock-outline" class="report-locked__icon" />
      </NuxtLink>
    </template>

    <!-- A free preview: what the full report adds, and how to get it -->
    <div v-if="report.locked" class="report-card report-locked">
      <AppIcon name="mdi-lock-outline" size="28" color="#818cf8" />
      <strong>{{ t("toolsAi.lockedTitle") }}</strong>
      <ul class="report-locked__pro">
        <li v-for="n in 5" :key="n">
          <AppIcon name="mdi-check-circle-outline" size="16" color="#21a68d" />
          {{ t(`toolsAi.lockedPro${n}`) }}
        </li>
      </ul>
      <LandingButton
        :to="subscribeLink"
        @click="analyticsTools.ctaClick('ai', 'subscribe', arm)"
      >
        {{ t("toolsAi.lockedButton") }}
      </LandingButton>
    </div>

    <p class="report-disclaimer">{{ t("toolsAi.reportDisclaimer") }}</p>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from "vue";
import type { ComponentPublicInstance } from "vue";
import type { AiReport } from "~/utils/ai/report";
import { namesLocks } from "~/utils/ai/previewTest";
import { PERSON_COLORS } from "~/utils/ai/chartFacts";
import StoryTimeline from "~/components/ai/charts/StoryTimeline.vue";
import MoodChart from "~/components/ai/charts/MoodChart.vue";
import ChangedLately from "~/components/ai/charts/ChangedLately.vue";
import BalanceBoard from "~/components/ai/charts/BalanceBoard.vue";
import PairScore from "~/components/ai/charts/PairScore.vue";
import TextingScales from "~/components/ai/charts/TextingScales.vue";

/** Reminders opted into, until there is a way to send them. */
const REMINDERS_KEY = "ai-reading-reminders";
import { analyticsTools } from "~/composables/useAnalytics";
import { htmlLang, textDirection } from "~/utils/ai/languages";

/**
 * An AI chat report, as the analyzer shows it and as a share link opens it
 * (pages/s.vue): one component, so a friend sees what the sender saw.
 */
const props = defineProps<{
  report: AiReport;
  /**
   * The chat is on this page (the analyzer): a quote opens it, "Ask the
   * coach" asks, and the reminder can be set. Not in a share link.
   */
  live?: boolean;
  /** The sample chat: no reminder about people who don't exist. */
  sample?: boolean;
  /** The reader's real name, if known: whose quotes are theirs. */
  me?: string | null;
  /** The preview test's group (utils/ai/previewTest.js), on a preview. */
  arm?: string | null;
  /** The analyzer's cover on top, and what it says until its picture is there. */
  cover?: "drawing" | "still" | "locked" | null;
  /** The cover's picture, once drawn. */
  picture?: string | null;
  /** Drawing it failed: why, for the cover to say (and offer a retry). */
  failed?: "retry" | "limit" | "refused" | null;
  /** The cover's share icon shares the reading (emits share). */
  shareable?: boolean;
  /** The earlier findings this reading was sent with, if any. */
  builtOn?: string[];
}>();
const emit = defineEmits<{
  /** A quote tapped: open the chat at this message. */
  quote: [string];
  /** "Ask the coach": the question, to ask there. */
  ask: [string];
  /** The cover's share icon: share the reading, as its Share block does. */
  share: [];
  /** The cover's "Try again": draw the picture again. */
  retry: [];
}>();
const { t, locale } = useI18n();
const subscribeLink = useSubscribeLink();

/** The preview's locked cards name what they hold, for this group. */
const named = computed(() => namesLocks(props.arm));
const teasers = computed(() => props.report.locked?.teasers ?? null);
const teaserPerson = (i: number) =>
  (named.value && teasers.value?.people[i]) || null;
const teaserOf = (key: "dynamics" | "topics", i: number) =>
  (named.value && teasers.value?.[key][i]) || null;
const quoted = (n: number) => t("toolsAi.lockedQuotes", { n }, n);
/** What a preview says of the answer's reasons: how many, and their quotes. */
const whyLocked = computed(() => {
  const cut = named.value && teasers.value?.why;
  return cut
    ? `${t("toolsAi.lockedWhy", { n: cut.points })} · ${quoted(cut.quotes)}`
    : "";
});
const momentQuotes = computed(
  () => teasers.value?.highlights.reduce((a, b) => a + b, 0) ?? 0,
);
/** Roles come back "the planner" or "The planner": shown capitalized. */
const cap = (text: string) =>
  text.charAt(0).toLocaleUpperCase() + text.slice(1);

/** What the charts draw; a reading from before them, or one made on the
 * device, shows without. */
const charts = computed(() => props.report.facts?.charts ?? null);
/** A preview's people are cut to their names and roles (preview.ts). */
const names = computed(() =>
  (insights.value.people.length
    ? insights.value.people
    : (teasers.value?.people ?? [])
  ).map((p) => p.name),
);
const colorOf = (name: string) =>
  PERSON_COLORS[
    charts.value && props.report.facts!.people.length === 2
      ? props.report.facts!.people.indexOf(name)
      : 0
  ] ?? PERSON_COLORS[0];
const ATTACHMENTS = ["secure", "anxious", "avoidant"];
/** The style's name in the page's language, between two people only. */
const attachment = (p: { attachment?: string }) =>
  charts.value?.score && ATTACHMENTS.includes(p.attachment ?? "")
    ? t(`toolsAi.attachment_${p.attachment}`)
    : "";

/** "What changed lately" is on the page (chartFacts.js decides). */
const changed = computed(
  () =>
    !!charts.value &&
    charts.value.changed !== false &&
    props.report.facts!.weekly.earlier !== null,
);
/**
 * A chart on the page shows this badge's number already, so a card doesn't
 * draw it again. In a group, only the badge has everyone's starts.
 */
const charted = (badge: string) =>
  badge === "starts"
    ? !!charts.value?.balance ||
      (changed.value && props.report.facts!.people.length === 2)
    : changed.value;

const fullAnswer = ref<ComponentPublicInstance[]>([]);
const toAnswer = () =>
  fullAnswer.value[0]?.$el.scrollIntoView({
    behavior: "smooth",
    block: "center",
  });

/** A reading from before the next steps shows without them. */
const steps = computed(() => {
  const s = insights.value.nextSteps;
  return s?.try && s.ask && s.watch ? s : null;
});
/** Each dynamic's badge, each kind on its first card only. */
const badges = computed(() => {
  const seen = new Set<string>();
  return insights.value.dynamics.map((d) => {
    const badge = (d as { badge?: string }).badge;
    if (!badge || badge === "none" || seen.has(badge)) return null;
    seen.add(badge);
    return badge;
  });
});

function openQuote(id: string, section: string) {
  analyticsTools.aiReadingQuoteOpen(section);
  emit("quote", id);
}
function askCoach() {
  analyticsTools.aiReadingCoachStep();
  emit("ask", steps.value!.ask);
}

/**
 * "Remind me in 4 weeks": the opt-in is kept on this device, with the
 * number to compare, until reminders can be sent.
 */
const reminded = ref(false);
function remind() {
  const badge = steps.value?.watchBadge ?? "none";
  analyticsTools.aiReadingRemind(badge);
  reminded.value = true;
  try {
    const kept = JSON.parse(localStorage.getItem(REMINDERS_KEY) ?? "[]");
    kept.push({
      due: new Date(Date.now() + 28 * 864e5).toISOString(),
      badge,
      facts: props.report.facts ?? null,
    });
    localStorage.setItem(REMINDERS_KEY, JSON.stringify(kept.slice(-20)));
  } catch {
    // Storage blocked: the opt-in is still counted.
  }
}

/** What the free preview left out: that many blurred cards per section. */
const locked = computed(
  () =>
    props.report.locked ?? { people: 0, dynamics: 0, topics: 0, highlights: 0 },
);
// Blurred stand-ins: the real text never reaches a preview's browser.
const FILLER_TITLE = "Something only the full report shows";
const FILLER_TEXT =
  "A closer look at this chat, with the moments that show it and what it says about the two of you.";
const lockedLink = computed(() => ({
  to: subscribeLink.value,
  class: [
    "report-card report-card--locked",
    { "report-card--named": named.value && !!teasers.value },
  ],
  "aria-label": t("toolsAi.lockedButton"),
  onClick: () => analyticsTools.ctaClick("ai", "subscribe", props.arm),
}));

const insights = computed(() => props.report.insights);
/** Only a JPEG data URL: the link's payload is someone else's input. */
const image = computed(() =>
  typeof props.report.image === "string" &&
  props.report.image.startsWith("data:image/jpeg;base64,")
    ? props.report.image
    : null,
);

/**
 * The language and direction of the AI's own text: a Hebrew reading right
 * to left, a Traditional Chinese one in its own glyphs, even on a page in
 * another locale (a saved reading opened after switching language). The
 * headings around it are the page's and keep its direction.
 */
const written = computed(() => {
  const language = props.report.language;
  return language
    ? { lang: htmlLang(language), dir: textDirection(language) }
    : {};
});

const sections = computed(() => [
  {
    key: "dynamics" as const,
    title: "toolsAi.dynamicsTitle",
    items: insights.value.dynamics,
  },
  {
    key: "topics" as const,
    title: "toolsAi.topicsTitle",
    items: insights.value.topics,
  },
]);

/** What the report is based on, counted by the page rather than the model. */
const coverageText = computed(() => {
  const c = props.report.coverage;
  if (!c) return "";
  const n = (v: number) => v.toLocaleString(locale.value);
  const date = (iso: string) =>
    new Date(iso).toLocaleDateString(locale.value, {
      month: "short",
      year: "numeric",
    });
  return t(
    c.parts > 1 ? "toolsAi.reportCoverageParts" : "toolsAi.reportCoverage",
    {
      total: n(c.total),
      from: date(c.from),
      to: date(c.to),
      read: n(Math.min(c.read, c.total)),
      parts: c.parts,
    },
  );
});
</script>

<style scoped lang="scss">
.report-image {
  justify-self: center;
  width: 100%;
  max-width: 24rem;
  height: auto;
  border-radius: 16px;
  box-shadow: 0 8px 28px rgba(0, 0, 0, 0.18);
}

.report {
  text-align: start;
  display: grid;
  gap: 1rem;
}
.report-heading {
  margin-top: 1rem;
  font-size: 1.2rem;
  font-weight: 700;
  color: #1d1d1f;
}
.report-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr));
  gap: 1rem;

  // Four one-line cards: two and two, never three and one.
  &--two {
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 400px), 1fr));
  }
}
.report-card {
  background: #fff;
  border-radius: 16px;
  padding: 1.2rem 1.4rem;
  box-shadow: 0 4px 22px rgba(0, 0, 0, 0.05);
  color: #1d1d1f;
  min-width: 0;
  overflow-wrap: anywhere;

  p {
    margin-top: 0.4rem;
    line-height: 1.5;
  }
}
.report-short {
  margin-top: 0.9rem;
  padding-top: 0.9rem;
  border-top: 1px solid rgba(29, 29, 31, 0.12);

  &__q {
    font-size: 0.78rem;
    color: #157a67;
  }
  &__more {
    color: #147a67;
    text-decoration: underline;
    cursor: pointer;
  }
}
.report-unlock {
  justify-self: center;
}
.report-coverage {
  font-size: 0.78rem !important;
  color: rgba(29, 29, 31, 0.55);
}
.report-built {
  font-size: 0.88rem;
  color: rgba(29, 29, 31, 0.7);

  summary {
    font-size: 0.78rem !important;
    cursor: pointer;
  }

  ul {
    margin: 0.4rem 0 0;
    padding-inline-start: 1.1rem;
    list-style: disc;
  }
}
.report-summary p {
  font-size: 1.1rem;
}
.vibe-pill {
  display: inline-flex;
  gap: 0.35rem;
  align-items: center;
  background: rgba(33, 166, 141, 0.12);
  color: #157a67;
  font-weight: 700;
  padding: 4px 12px;
  border-radius: 100px;
}
.person-head {
  display: flex;
  gap: 0.7rem;
  align-items: center;

  strong {
    display: block;
  }
}
.person-role {
  font-size: 0.72rem;
  color: rgba(29, 29, 31, 0.55);
}
.person-attachment {
  margin-top: 0.8rem !important;
  padding: 0.5rem 0.8rem;
  border-radius: 12px;
  font-size: 0.95rem;
}
.avatar-circle {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: #21a68d;
  color: #fff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  flex-shrink: 0;
}
.highlights {
  padding-inline-start: 2.4rem;
  display: grid;
  gap: 0.5rem;
}
.report-locked {
  display: grid;
  justify-items: center;
  gap: 0.6rem;
  text-align: center;
  border: 2px dashed rgba(129, 140, 248, 0.5);
}
.report-card--locked {
  position: relative;
  display: block;
  text-decoration: none;
  cursor: pointer;

  > :not(.report-locked__icon) {
    filter: blur(5px);
    user-select: none;
  }
}
.report-locked__pro {
  display: grid;
  gap: 0.35rem;
  margin: 0;
  padding: 0;
  list-style: none;
  text-align: start;
  li {
    display: flex;
    gap: 0.4rem;
    align-items: baseline;
  }
}
.report-locked__icon {
  position: absolute !important;
  inset: 0;
  margin: auto;
  color: #818cf8 !important;
}
.report-lockline {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  margin-top: 0.6rem;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 0.78rem;
  color: #5b63d3;
  text-decoration: none;
}
// Named locks: the title and the count readable, only the body blurred.
.report-card--named {
  border: 2px dashed rgba(129, 140, 248, 0.5);

  > .report-named,
  > .report-lockline {
    filter: none;
    user-select: auto;
  }
}
.report-steps {
  display: grid;
  gap: 0.6rem;
}
.step {
  display: grid;
  gap: 0.3rem;
  padding: 0.7rem 0.9rem;
  border-radius: 12px;
  background: #f5f5f7;

  p {
    margin: 0;
  }
  &__kind {
    font-family:
      ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
    font-size: 0.7rem;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    font-weight: 700;

    &--try {
      color: #157a67;
    }
    &--ask {
      color: #5b63d3;
    }
    &--watch {
      color: #cf4a30;
    }
  }
  &__btn {
    justify-self: start;
    display: inline-flex;
    align-items: center;
    gap: 0.3rem;
    margin-top: 0.3rem;
    border-radius: 100px;
    background: #e7f6f2;
    color: #1f7a6d;
    font-weight: 600;
    font-size: 0.85rem;
    padding: 0.35rem 0.9rem;
    cursor: pointer;

    &--outline {
      background: #fff;
      color: #1d1d1f;
      border: 1px solid rgba(29, 29, 31, 0.18);
      font-weight: 500;
    }
  }
  &__done {
    font-size: 0.85rem;
    color: rgba(29, 29, 31, 0.68);
  }
}
.report-disclaimer {
  font-size: 0.82rem;
  color: rgba(29, 29, 31, 0.55);
}
</style>
