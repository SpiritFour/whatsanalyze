<template>
  <!-- The answer to the reader's question, and why -->
  <div class="report-card report-answer" v-bind="written">
    <span v-if="report.question" class="mono-label report-answer__q">
      {{ report.question }}
    </span>
    <!-- In one line first, or its opening words in bold if they say it -->
    <p v-if="short && !opening" class="report-answer__short">
      <b>{{ short }}</b>
    </p>
    <p>
      <b v-if="opening">{{ opening }}</b
      >{{ report.insights.answer.slice(opening.length) }}
    </p>
    <!-- The New Year's reading: its resolutions, by person, then together -->
    <div
      v-for="group in resolutionGroups"
      :key="group.who"
      class="report-resolutions"
      data-testid="ai-resolutions"
    >
      <span class="report-sub mono-label">{{ group.label }}</span>
      <ul>
        <li v-for="(r, i) in group.items" :key="i">
          <AppIcon
            name="mdi-check-circle-outline"
            size="18"
            color="#21a68d"
            class="report-resolutions__icon"
          />
          <span>
            <strong>{{ r.title }}</strong>
            <span v-if="r.description" class="report-resolutions__why">
              {{ r.description }}
            </span>
          </span>
        </li>
      </ul>
    </div>
    <!-- Why: the full reading's reasons, each with the messages behind it -->
    <template v-if="why.length">
      <span class="report-sub mono-label">{{ t("toolsAi.whyTitle") }}</span>
      <ul class="report-why">
        <li v-for="(w, i) in why" :key="i">
          {{ w.point }}
          <AiQuotes
            :ids="w.cites"
            :quotes="report.quotes"
            :me="me"
            :live="live"
            @open="emit('quote', $event)"
          />
        </li>
      </ul>
    </template>
    <NuxtLink
      v-else-if="whyLocked"
      :to="subscribeLink"
      class="report-lockline"
      @click="emit('subscribe')"
    >
      <AppIcon name="mdi-lock-outline" size="14" />
      {{ whyLocked }}
    </NuxtLink>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import type { AiReport } from "~/utils/ai/report";

const props = defineProps<{
  report: AiReport;
  live?: boolean;
  me?: string | null;
  /** The language and direction the AI wrote in. */
  written: Record<string, string>;
  /** A free preview: what the cut reasons hold. */
  whyLocked?: string;
}>();
const emit = defineEmits<{ quote: [string]; subscribe: [] }>();
const { t } = useI18n();
const subscribeLink = useSubscribeLink();

/**
 * The resolutions, one group per person in the order they come, and the
 * shared ones last. The model writes "together" for those, in English, as
 * its schema asks; anything that is no one's name counts as shared too.
 */
const resolutionGroups = computed(() => {
  const list = props.report.insights.resolutions ?? [];
  const names = new Set(
    (props.report.insights.people ?? []).map((p) => p.name),
  );
  const shares = (who: string) =>
    !who ||
    /^(together|both|all)$/i.test(who) ||
    who === t("toolsAi.resolutionsTogether") ||
    (names.size > 0 && !names.has(who));
  const groups = new Map<string, NonNullable<typeof list>>();
  for (const r of list) {
    const who = shares(r.who) ? "" : r.who;
    groups.set(who, [...(groups.get(who) ?? []), r]);
  }
  const shared = groups.get("");
  groups.delete("");
  return [
    ...[...groups].map(([who, items]) => ({ who, label: who, items })),
    ...(shared?.length
      ? [{ who: "", label: t("toolsAi.resolutionsTogether"), items: shared }]
      : []),
  ];
});

/** The answer in one line; on-device readings and older ones have none. */
const short = computed(() => props.report.insights.answerShort ?? "");
/** That line where the whole answer opens with it, not to say it twice. */
const opening = computed(() => {
  const words = short.value.replace(/[.!…。！]+$/u, "");
  const { answer } = props.report.insights;
  return words &&
    answer.startsWith(words) &&
    !/^\p{L}/u.test(answer.slice(words.length))
    ? words
    : "";
});

/** A reading from before reasons shows without them. */
const why = computed(() => props.report.insights.answerWhy ?? []);
</script>

<style scoped lang="scss">
.report-answer {
  border: 2px solid rgba(33, 166, 141, 0.45);

  &__q {
    font-size: 0.78rem;
    color: #157a67;
  }

  p {
    margin-top: 0.4rem;
    font-size: 1.05rem;
    line-height: 1.5;
  }

  &__short {
    font-size: 1.2rem !important;
  }
}
.report-sub {
  display: block;
  margin-top: 0.9rem;
  font-size: 0.72rem !important;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: rgba(29, 29, 31, 0.68);
}
.report-why {
  margin-top: 0.4rem;
  padding-inline-start: 1.2rem;
  display: grid;
  gap: 0.6rem;
}
.report-resolutions {
  ul {
    margin-top: 0.4rem;
    padding: 0;
    list-style: none;
    display: grid;
    gap: 0.55rem;
  }

  li {
    display: flex;
    gap: 0.5rem;
    align-items: flex-start;
    line-height: 1.45;
  }

  &__icon {
    flex-shrink: 0;
    margin-top: 0.1rem;
  }

  &__why {
    display: block;
    color: rgba(29, 29, 31, 0.72);
  }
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
</style>
