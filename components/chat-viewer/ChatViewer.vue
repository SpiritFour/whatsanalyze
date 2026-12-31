<template>
  <section
    class="chat-viewer"
    :aria-label="t('toolsChatViewer.chatLabel')"
    data-testid="chat-viewer"
  >
    <div class="chat-viewer__bar">
      <form class="chat-viewer__search" role="search" @submit.prevent="step(1)">
        <AppIcon name="mdi-magnify" size="20" />
        <input
          v-model="query"
          type="text"
          inputmode="search"
          enterkeyhint="search"
          autocomplete="off"
          autocapitalize="off"
          spellcheck="false"
          dir="auto"
          :placeholder="t('toolsChatViewer.search')"
          :aria-label="t('toolsChatViewer.search')"
          data-testid="viewer-search"
          @keydown.enter.shift.prevent="step(-1)"
          @keydown.escape="query = ''"
        />
        <button
          v-if="query"
          type="button"
          class="chat-viewer__clear"
          :aria-label="t('toolsChatViewer.clearSearch')"
          @click="clearSearch"
        >
          <AppIcon name="mdi-close" size="18" />
        </button>
      </form>
      <button
        type="button"
        class="chat-viewer__tool"
        :aria-expanded="panel === 'filter'"
        :aria-controls="filterId"
        data-testid="viewer-filter"
        @click="togglePanel('filter')"
      >
        <AppIcon name="mdi-filter-variant" size="20" />
        <span class="chat-viewer__tool-label">{{
          t("toolsChatViewer.filter")
        }}</span>
        <span v-if="filterCount" class="chat-viewer__badge">{{
          filterCount
        }}</span>
      </button>
      <button
        type="button"
        class="chat-viewer__tool"
        :aria-expanded="panel === 'jump'"
        :aria-controls="jumpId"
        data-testid="viewer-jump"
        @click="togglePanel('jump')"
      >
        <AppIcon name="mdi-calendar-range" size="20" />
        <span class="chat-viewer__tool-label">{{
          t("toolsChatViewer.jump")
        }}</span>
      </button>
    </div>

    <div
      v-if="panel === 'filter'"
      :id="filterId"
      class="chat-viewer__panel"
      data-testid="viewer-filter-panel"
      @keydown.escape="panel = ''"
    >
      <div class="chat-viewer__fields">
        <label class="chat-viewer__field">
          {{ t("toolsChatViewer.person") }}
          <select
            v-model="filters.person"
            data-testid="viewer-person"
            @change="noteFilter('person')"
          >
            <option value="">{{ t("toolsChatViewer.everyone") }}</option>
            <option v-for="name in people" :key="name" :value="name">
              {{ name }}
            </option>
          </select>
        </label>
        <label class="chat-viewer__field">
          {{ t("toolsChatViewer.from") }}
          <input
            v-model="filters.from"
            type="date"
            :min="firstDay"
            :max="filters.to || lastDay"
            data-testid="viewer-from"
            @change="noteFilter('date')"
          />
        </label>
        <label class="chat-viewer__field">
          {{ t("toolsChatViewer.to") }}
          <input
            v-model="filters.to"
            type="date"
            :min="filters.from || firstDay"
            :max="lastDay"
            data-testid="viewer-to"
            @change="noteFilter('date')"
          />
        </label>
      </div>
      <div class="chat-viewer__kinds">
        <label
          v-for="kind in KIND_NAMES"
          :key="kind"
          class="chat-viewer__kind"
          :class="{ 'is-empty': !index?.counts[kind] }"
        >
          <input
            v-model="filters.kinds"
            type="checkbox"
            :value="kind"
            :disabled="!index?.counts[kind]"
            :data-testid="`viewer-kind-${kind}`"
            @change="noteFilter(kind)"
          />
          {{ t(`toolsChatViewer.${kind}`) }}
          <span class="chat-viewer__kind-count">{{
            number(index?.counts[kind] ?? 0)
          }}</span>
        </label>
      </div>
      <button type="button" class="chat-viewer__done" @click="panel = ''">
        {{ t("toolsChatViewer.show") }}
      </button>
    </div>

    <div
      v-if="panel === 'jump'"
      :id="jumpId"
      class="chat-viewer__panel"
      @keydown.escape="panel = ''"
    >
      <label class="chat-viewer__field">
        {{ t("toolsChatViewer.jump") }}
        <input
          type="date"
          :value="jumpDay"
          :min="firstDay"
          :max="lastDay"
          data-testid="viewer-date"
          @change="jumpToDate($event.target.value)"
        />
      </label>
      <div v-if="years.length > 1" class="chat-viewer__years">
        <button
          v-for="{ year, position } in years"
          :key="year"
          type="button"
          class="chat-viewer__year"
          @click="jumpToYear(position)"
        >
          {{ year }}
        </button>
      </div>
    </div>

    <div v-if="searchText" class="chat-viewer__hits">
      <p role="status" data-testid="viewer-hits">
        {{
          !hits
            ? t("toolsChatViewer.searching")
            : hits.length
              ? t("toolsChatViewer.hits", {
                  current: number(at + 1),
                  total: number(hits.length),
                })
              : t("toolsChatViewer.noHits")
        }}
      </p>
      <template v-if="hits?.length">
        <button
          type="button"
          class="chat-viewer__list-toggle"
          :aria-expanded="listOpen"
          data-testid="viewer-list-toggle"
          @click="listOpen = !listOpen"
        >
          {{ t(`toolsChatViewer.${listOpen ? "hideList" : "showList"}`) }}
        </button>
        <button
          type="button"
          class="chat-viewer__step"
          :aria-label="t('toolsChatViewer.previous')"
          data-testid="viewer-previous"
          @click="step(-1)"
        >
          <AppIcon name="mdi-chevron-up" size="24" />
        </button>
        <button
          type="button"
          class="chat-viewer__step"
          :aria-label="t('toolsChatViewer.next')"
          data-testid="viewer-next"
          @click="step(1)"
        >
          <AppIcon name="mdi-chevron-down" size="24" />
        </button>
      </template>
    </div>

    <div
      class="chat-viewer__body"
      :class="{ 'has-results': hits?.length, 'is-list': listOpen }"
    >
      <ChatViewerResults
        v-if="hits?.length"
        class="chat-viewer__results"
        :messages="messages"
        :hits="hits"
        :at="at"
        :query="searchText"
        :transcripts="transcripts"
        :label="t('toolsChatViewer.results')"
        @pick="pick"
      />
      <ChatViewerList
        ref="list"
        class="chat-viewer__chat"
        :messages="messages"
        :shown="shown"
        :attachments="attachments"
        :transcripts="transcripts"
        :me="myself"
        :colors="colors"
        :query="searchText"
        :current="hits?.[at] ?? -1"
        :label="t('toolsChatViewer.chatLabel')"
      />
      <div
        v-if="nothing"
        class="chat-viewer__nothing"
        role="status"
        data-testid="viewer-nothing"
      >
        <p class="chat-viewer__nothing-title">{{ nothing }}</p>
        <p v-if="searchText && filterCount">
          {{ t("toolsChatViewer.filtersOn") }}
        </p>
        <p v-if="searchText && unheard">
          {{ t("toolsChatViewer.voiceNotSearched", unheard) }}
        </p>
        <button
          v-if="filterCount"
          type="button"
          class="chat-viewer__done"
          @click="clearFilters"
        >
          {{ t("toolsChatViewer.clearFilters") }}
        </button>
      </div>
    </div>

    <div class="chat-viewer__foot">
      <p data-testid="viewer-count">
        {{
          shown
            ? t("toolsChatViewer.countFiltered", {
                count: number(shown.length),
                total: number(messages.length),
              })
            : t("toolsChatViewer.count", { count: number(messages.length) })
        }}
        <button
          v-if="filterCount"
          type="button"
          class="chat-viewer__link"
          data-testid="viewer-clear-filters"
          @click="clearFilters"
        >
          {{ t("toolsChatViewer.clearFilters") }}
        </button>
      </p>
      <!-- The other tools take the open chat over (useSharedChat): all of
           it, which is what the line says. -->
      <div class="chat-viewer__next">
        <span>{{ t("toolsChatViewer.wholeChat") }}</span>
        <NuxtLink
          :to="pdfPath"
          class="chat-viewer__action"
          data-testid="viewer-pdf"
          @click="analyticsTools.ctaClick('viewer', 'pdf')"
        >
          {{ t("toolsChatViewer.pdf") }}
        </NuxtLink>
        <NuxtLink
          :to="localePath('/tools/court-evidence')"
          class="chat-viewer__action"
          data-testid="viewer-court"
          @click="analyticsTools.ctaClick('viewer', 'court')"
        >
          {{ t("toolsChatViewer.court") }}
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<script setup>
/**
 * A chat to read and search: the message list, a search with every hit
 * listed, filters and a jump to a date. Everything happens in this tab.
 * Analytics learns which parts are used, never what was typed, who wrote or
 * which day was picked.
 */
import {
  computed,
  nextTick,
  onBeforeUnmount,
  reactive,
  ref,
  shallowRef,
  useId,
  watch,
} from "vue";
import ChatViewerList from "~/components/chat-viewer/ChatViewerList.vue";
import ChatViewerResults from "~/components/chat-viewer/ChatViewerResults.vue";
import { analyticsTools } from "~/composables/useAnalytics";
import { chatFingerprint } from "~/utils/chatFingerprint";
import {
  KINDS,
  NO_FILTERS,
  activeFilters,
  buildIndex,
  dayOf,
  dayOfInput,
  filterMessages,
  inputOfDay,
  lowerBound,
  peopleIn,
  positionOfDay,
  searchMessages,
  yearsIn,
} from "~/utils/chatViewer";
import { foldQuery } from "~/utils/chatViewer/text";
import { messengerQuery } from "~/utils/messengers/supported";
import { transcriptsFor } from "~/utils/transcribe/voiceTranscripts";

const props = defineProps({
  /**
   * The parsed chat, not reactive: there can be tens of thousands. Another
   * chat is another viewer (the page keys it), with nothing left over.
   */
  messages: { type: Array, required: true },
  attachments: { type: Array, default: () => [] },
  /** The visitor, once they said which one they are. */
  me: { type: String, default: "" },
  messenger: { type: String, default: undefined },
});

const { t, locale } = useI18n();
const localePath = useLocalePath();
const number = (value) => value.toLocaleString(locale.value);

const KIND_NAMES = Object.keys(KINDS);
/** Light enough to read on a dark bubble, unlike the charts' colours. */
const NAME_COLORS = [
  "#60d8bd",
  "#ffb38a",
  "#8cc4ff",
  "#ffd166",
  "#8be38b",
  "#f9b4d0",
  "#c0b5ff",
  "#ffa8a3",
];

const list = ref(null);
const filterId = useId();
const jumpId = useId();

// ----- the chat ---------------------------------------------------------------

const people = computed(() => peopleIn(props.messages));
const colors = computed(() =>
  Object.fromEntries(
    people.value.map((name, at) => [
      name,
      NAME_COLORS[at % NAME_COLORS.length],
    ]),
  ),
);
/** Whose messages are on the right: the visitor, else whoever wrote more. */
const myself = computed(() => {
  if (props.me && people.value.includes(props.me)) return props.me;
  const counts = new Map(people.value.map((name) => [name, 0]));
  for (const { author } of props.messages) {
    if (counts.has(author)) counts.set(author, counts.get(author) + 1);
  }
  let most = "";
  for (const [name, count] of counts) {
    if (!most || count > counts.get(most)) most = name;
  }
  return most;
});
/** Voice messages already written out for this chat, in this tab. */
const transcripts = computed(() => {
  const fingerprint = chatFingerprint({ chatObject: props.messages });
  return fingerprint ? transcriptsFor(fingerprint) : {};
});

const index = shallowRef(null);
let building = 0;
watch(
  transcripts,
  async (spoken) => {
    const run = ++building;
    const built = await buildIndex(props.messages, {
      transcripts: spoken,
      cancelled: () => run !== building,
    });
    if (built) index.value = built;
  },
  { immediate: true },
);

// ----- filters ----------------------------------------------------------------

const filters = reactive({ ...NO_FILTERS, kinds: [] });
const panel = ref("");
const filterCount = computed(() => activeFilters(filters));
const shown = computed(() =>
  index.value ? filterMessages(props.messages, index.value, filters) : null,
);
const firstDay = computed(() => inputOfDay(dayOf(props.messages[0].date)));
const lastDay = computed(() => inputOfDay(dayOf(props.messages.at(-1).date)));

function togglePanel(name) {
  panel.value = panel.value === name ? "" : name;
  if (panel.value) listOpen.value = false;
  if (name === "jump") jumpDay.value = dayAtTop();
}

function clearFilters() {
  Object.assign(filters, { ...NO_FILTERS, kinds: [] });
}

/** Which kind of filter was used: never the name or the day in it. */
const noteFilter = (mode) => analyticsTools.viewerFilter(mode);

// ----- jumping ----------------------------------------------------------------

const jumpDay = ref("");
const years = computed(() =>
  index.value ? yearsIn(index.value, shown.value) : [],
);

function dayAtTop() {
  const message = props.messages[list.value?.topMessage() ?? 0];
  return message ? inputOfDay(dayOf(message.date)) : "";
}

function jumpToDate(value) {
  const day = dayOfInput(value);
  if (!day || !index.value) return;
  jumpDay.value = value;
  list.value?.scrollToPosition(
    positionOfDay(index.value, shown.value, day),
    "start",
  );
  analyticsTools.viewerJump("date");
}

function jumpToYear(position) {
  list.value?.scrollToPosition(position, "start");
  jumpDay.value = "";
  panel.value = "";
  analyticsTools.viewerJump("year");
}

// ----- search -----------------------------------------------------------------

const query = ref("");
/** The search being shown: a moment behind the typing. */
const searchText = ref("");
/** The hits as positions in the chat; null while searching. */
const hits = shallowRef(null);
const at = ref(0);
const unheard = ref(0);
const listOpen = ref(false);
/** Where the reader was when the search began: the first hit after it. */
let startedAt = 0;
let typing;
let noting;
let searching = 0;

watch(query, (text) => {
  clearTimeout(typing);
  const folded = foldQuery(text);
  if (!folded) {
    searchText.value = "";
    listOpen.value = false;
    return;
  }
  if (!searchText.value) startedAt = list.value?.topMessage() ?? 0;
  typing = setTimeout(() => (searchText.value = folded), 180);
});

watch([searchText, shown, index], async ([text]) => {
  const run = ++searching;
  clearTimeout(noting);
  if (!text || !index.value) {
    hits.value = null;
    return;
  }
  const result = await searchMessages(
    index.value,
    shown.value,
    text,
    () => run !== searching,
  );
  if (!result) return;
  hits.value = result.hits;
  unheard.value = result.unheard;
  const after = lowerBound(result.hits, startedAt);
  at.value = after < result.hits.length ? after : 0;
  if (result.hits.length) {
    void nextTick(() => list.value?.scrollToMessage(result.hits[at.value]));
  }
  // Once the typing has stopped, so one search counts once.
  noting = setTimeout(
    () => analyticsTools.viewerSearch(result.hits.length > 0),
    1500,
  );
});

function goTo(hit) {
  at.value = hit;
  startedAt = hits.value[hit];
  list.value?.scrollToMessage(startedAt);
}

function step(by) {
  const total = hits.value?.length;
  if (!total) return;
  goTo((at.value + by + total) % total);
  analyticsTools.viewerJump(by > 0 ? "next" : "previous");
}

function pick(hit) {
  goTo(hit);
  listOpen.value = false;
  list.value?.focus();
  analyticsTools.viewerJump("result");
}

function clearSearch(event) {
  query.value = "";
  event.currentTarget.closest("form").querySelector("input").focus();
}

const nothing = computed(() => {
  if (searchText.value) {
    return hits.value && !hits.value.length
      ? t("toolsChatViewer.nothing", { query: query.value.trim() })
      : "";
  }
  return shown.value && !shown.value.length
    ? t("toolsChatViewer.nothingFiltered")
    : "";
});

// ----- the other tools --------------------------------------------------------

const pdfPath = computed(() =>
  localePath({
    path: "/tools/whatsapp-to-pdf",
    query: messengerQuery(props.messenger),
  }),
);

onBeforeUnmount(() => {
  building++;
  searching++;
  clearTimeout(typing);
  clearTimeout(noting);
});
</script>

<style scoped>
.chat-viewer {
  --viewer-line: rgba(29, 29, 31, 0.14);
  display: flex;
  flex-direction: column;
  position: relative;
  height: calc(100dvh - var(--wa-header-height, 60px) - 1.5rem);
  min-height: 26rem;
  max-height: 56rem;
  overflow: hidden;
  border: 1px solid var(--viewer-line);
  border-radius: 16px;
  background: #fff;
  color: #1d1d1f;
  text-align: start;
}

.chat-viewer :where(button) {
  font: inherit;
  cursor: pointer;
}

.chat-viewer
  :is(button, a, select, input):not(.chat-viewer__search input):focus-visible {
  outline: 3px solid #227373;
  outline-offset: 2px;
}

.chat-viewer__bar {
  display: flex;
  gap: 0.5rem;
  padding: 0.6rem;
}

.chat-viewer__search {
  display: flex;
  flex: 1;
  align-items: center;
  gap: 0.4rem;
  min-width: 0;
  margin: 0;
  padding-inline: 0.75rem 0.25rem;
  border: 1px solid #75757a;
  border-radius: 12px;
}

.chat-viewer__search:focus-within {
  border-color: #227373;
  box-shadow: 0 0 0 2px #227373;
}

.chat-viewer__search input {
  flex: 1;
  min-width: 0;
  height: 42px;
  padding: 0;
  border: 0;
  outline: 0;
  background: none;
  color: inherit;
  /* 16px: below that, iOS zooms the page in on focus. */
  font: inherit;
  font-size: 16px;
}

.chat-viewer__search input::placeholder {
  color: #5f5f64;
  opacity: 1;
}

.chat-viewer__clear,
.chat-viewer__step {
  display: grid;
  flex: none;
  place-items: center;
  width: 40px;
  height: 40px;
  padding: 0;
  border: 0;
  border-radius: 10px;
  background: none;
  color: inherit;
}

.chat-viewer__step:hover,
.chat-viewer__clear:hover {
  background: #f5f5f7;
}

.chat-viewer__tool {
  display: inline-flex;
  position: relative;
  flex: none;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  min-width: 44px;
  height: 44px;
  padding: 0 0.7rem;
  border: 1px solid var(--viewer-line);
  border-radius: 12px;
  background: #fff;
  color: inherit;
  font-size: 0.9rem;
}

.chat-viewer__tool[aria-expanded="true"] {
  border-color: #227373;
  background: #e4f4f1;
}

.chat-viewer__badge {
  display: grid;
  place-items: center;
  min-width: 20px;
  height: 20px;
  padding: 0 5px;
  border-radius: 10px;
  background: #227373;
  color: #fff;
  font-size: 0.75rem;
  font-weight: 700;
}

.chat-viewer__panel {
  /* On a short phone it scrolls rather than push the rest out. */
  min-height: 0;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  padding: 0.25rem 0.75rem 0.75rem;
  border-bottom: 1px solid var(--viewer-line);
}

.chat-viewer__fields {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.6rem;
}

.chat-viewer__fields > :first-child {
  grid-column: 1 / -1;
}

.chat-viewer__field {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  min-width: 0;
  font-size: 0.8rem;
  font-weight: 600;
}

.chat-viewer__field :is(select, input) {
  box-sizing: border-box;
  width: 100%;
  min-width: 0;
  height: 42px;
  padding: 0 0.6rem;
  border: 1px solid #75757a;
  border-radius: 10px;
  background: #fff;
  color: inherit;
  font: inherit;
  font-size: 16px;
  font-weight: 400;
}

.chat-viewer__kinds,
.chat-viewer__years {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.chat-viewer__years {
  max-height: 9rem;
  overflow-y: auto;
  padding: 3px;
}

.chat-viewer__kind,
.chat-viewer__year {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  min-height: 40px;
  padding: 0 0.75rem;
  border: 1px solid #75757a;
  border-radius: 20px;
  background: #fff;
  color: inherit;
  font-size: 0.88rem;
  cursor: pointer;
}

.chat-viewer__kind:has(:checked) {
  border-color: #227373;
  background: #e4f4f1;
}

.chat-viewer__kind.is-empty {
  border-color: var(--viewer-line);
  color: #66666b;
  cursor: default;
}

.chat-viewer__kind input {
  width: 18px;
  height: 18px;
  margin: 0;
  accent-color: #227373;
}

.chat-viewer__kind-count {
  color: #55555a;
}

.chat-viewer__done {
  flex: none;
  align-self: flex-start;
  min-height: 42px;
  padding: 0 1.1rem;
  border: 0;
  border-radius: 21px;
  background: #227373;
  color: #fff;
  font-weight: 600;
}

.chat-viewer__hits {
  display: flex;
  align-items: center;
  gap: 0.25rem;
  min-height: 44px;
  padding: 0 0.6rem 0.25rem 1rem;
}

.chat-viewer__hits p {
  flex: 1;
  margin: 0;
  font-size: 0.9rem;
  font-variant-numeric: tabular-nums;
}

.chat-viewer__list-toggle {
  min-height: 40px;
  padding: 0 0.75rem;
  border: 0;
  background: none;
  color: #1c6161;
  font-size: 0.9rem;
  font-weight: 600;
}

.chat-viewer__body {
  position: relative;
  flex: 1;
  min-height: 0;
}

.chat-viewer__chat {
  height: 100%;
}

/* On a phone the result list lies over the chat, which keeps its place. */
.chat-viewer__results {
  display: none;
  position: absolute;
  z-index: 2;
  inset: 0;
}

.is-list .chat-viewer__results {
  display: block;
}

.chat-viewer__nothing {
  display: flex;
  position: absolute;
  z-index: 3;
  inset: 0;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  padding: 1.5rem;
  overflow-y: auto;
  background: #f5f5f7;
  text-align: center;
}

.chat-viewer__nothing p {
  max-width: 30rem;
  margin: 0;
  overflow-wrap: anywhere;
}

.chat-viewer__nothing-title {
  font-size: 1.1rem;
  font-weight: 700;
}

.chat-viewer__nothing .chat-viewer__done {
  align-self: center;
}

.chat-viewer__foot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.4rem 1rem;
  padding: 0.6rem 0.75rem;
  border-top: 1px solid var(--viewer-line);
  font-size: 0.88rem;
}

.chat-viewer__foot p {
  margin: 0;
}

.chat-viewer__link {
  min-height: 24px;
  padding: 0 0.35rem;
  border: 0;
  background: none;
  color: #1c6161;
  text-decoration: underline;
}

.chat-viewer__next {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
}

.chat-viewer__action {
  display: inline-flex;
  align-items: center;
  min-height: 40px;
  padding: 0 1rem;
  border: 1px solid #227373;
  border-radius: 20px;
  color: #1c6161;
  font-weight: 600;
  text-decoration: none;
}

.chat-viewer__action:hover {
  background: #e4f4f1;
}

@media (max-width: 719px) {
  .chat-viewer__tool-label {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }
}

@media (min-width: 720px) {
  .chat-viewer__fields {
    grid-template-columns: 2fr 1fr 1fr;
  }

  .chat-viewer__fields > :first-child {
    grid-column: auto;
  }

  .chat-viewer__field {
    max-width: 22rem;
  }

  /* Room for both: the list stays beside the chat. */
  .chat-viewer__list-toggle {
    display: none;
  }

  .has-results {
    display: grid;
    grid-template-columns: 20rem minmax(0, 1fr);
  }

  .has-results .chat-viewer__results {
    display: block;
    position: static;
    min-height: 0;
    border-inline-end: 1px solid var(--viewer-line);
  }

  .has-results .chat-viewer__chat {
    min-height: 0;
  }
}
</style>
