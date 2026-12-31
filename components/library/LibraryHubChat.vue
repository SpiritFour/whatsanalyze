<template>
  <!-- One saved chat in the hub (pages/chats.vue): ask it, open it in a
       tool, and everything done with it so far. A new card about the chat
       goes in here, after "Everything so far". -->
  <article class="hub-chat" data-testid="hub-chat">
    <NuxtLink :to="hub.chatLink(null)" class="hub-chat__back">
      <AppIcon name="mdi-chevron-left" size="20" />
      {{ t("library.yourChats") }}
    </NuxtLink>

    <header class="hub-chat__head">
      <span class="hub-chat__avatar" aria-hidden="true">{{
        initials(chat)
      }}</span>
      <div class="hub-chat__names">
        <h2 class="hub-chat__name">{{ name(chat) }}</h2>
        <p class="hub-chat__meta">{{ meta }}</p>
        <!-- The storage panel, with "Forget this chat" -->
        <button
          type="button"
          class="hub-chat__saved"
          :title="t('library.panelOpen')"
          data-testid="hub-chat-saved"
          @click="library.openPanel(chat.id)"
        >
          <AppIcon name="mdi-shield-check-outline" size="18" />
          {{ t("library.saved") }}
        </button>
      </div>
    </header>

    <form class="hub-chat__card hub-chat__ask" @submit.prevent="ask">
      <h3 class="hub-chat__title">{{ t("hub.askTitle") }}</h3>
      <p class="hub-chat__text">{{ t("hub.askText") }}</p>
      <div class="hub-chat__field">
        <label :for="askId" class="sr-only">{{ t("hub.askLabel") }}</label>
        <input
          :id="askId"
          v-model="question"
          type="text"
          :maxlength="MAX_QUESTION_CHARS"
          :placeholder="t('hub.askPlaceholder')"
        />
        <UiButton
          size="sm"
          :disabled="hub.busy.value || !question.trim()"
          @click="ask"
        >
          {{ t("hub.askButton") }}
        </UiButton>
      </div>
    </form>

    <div class="hub-chat__tiles">
      <button
        v-for="tile in tiles"
        :key="tile.tool"
        type="button"
        class="hub-chat__tile"
        :disabled="hub.busy.value"
        :data-testid="`hub-tool-${tile.tool}`"
        @click="hub.openTool(chat, tile.tool)"
      >
        <span class="hub-chat__tile-icon">
          <AppIcon :name="HUB_TOOLS[tile.tool].icon" size="20" />
        </span>
        <strong>{{ tile.title }}</strong>
        <span>{{ tile.text }}</span>
      </button>
    </div>

    <section class="hub-chat__card" data-testid="hub-everything">
      <h3 class="hub-chat__title">{{ t("hub.everything") }}</h3>
      <p class="hub-chat__text">{{ t("hub.everythingText") }}</p>
      <ol class="hub-chat__days">
        <li v-for="group in days" :key="group.day ?? 'undated'">
          <h4 class="hub-chat__day">
            {{ group.day === null ? t("hub.undated") : date(group.day) }}
          </h4>
          <ul>
            <li v-for="item in group.items" :key="item.id">
              <component
                :is="hub.canOpen(item) ? 'button' : 'div'"
                class="hub-chat__item"
                :type="hub.canOpen(item) ? 'button' : undefined"
                :disabled="hub.canOpen(item) ? hub.busy.value : undefined"
                :data-kind="item.kind"
                @click="
                  hub.canOpen(item) && hub.openItem(chat, item, 'timeline')
                "
              >
                <span
                  class="hub-chat__item-icon"
                  :class="{ 'hub-chat__item-icon--plain': !hub.canOpen(item) }"
                >
                  <AppIcon :name="hub.itemIcon(item)" size="18" />
                </span>
                <span class="hub-chat__item-words">
                  <span class="hub-chat__item-label">{{
                    hub.itemLabel(item)
                  }}</span>
                  <span class="hub-chat__item-title">{{
                    hub.itemTitle(item)
                  }}</span>
                  <span v-if="hub.itemNote(item)" class="hub-chat__item-note">{{
                    hub.itemNote(item)
                  }}</span>
                </span>
                <AppIcon
                  v-if="hub.canOpen(item)"
                  name="mdi-chevron-right"
                  size="20"
                  class="hub-chat__item-open"
                />
              </component>
            </li>
          </ul>
        </li>
      </ol>
    </section>

    <!-- What the readings found, kept with the chat and sent along with the
         next cloud request (utils/library/known.js). -->
    <section class="hub-chat__card" data-testid="hub-known">
      <div class="hub-chat__known-head">
        <h3 class="hub-chat__title">{{ t("hub.known") }}</h3>
        <button
          v-if="known.length"
          type="button"
          class="hub-chat__manage"
          :aria-pressed="managing"
          @click="managing = !managing"
        >
          {{ managing ? t("hub.knownDone") : t("hub.knownManage") }}
        </button>
      </div>
      <p class="hub-chat__text">
        {{ known.length ? t("hub.knownText") : t("hub.knownEmpty") }}
      </p>
      <ul v-if="known.length" class="hub-chat__facts">
        <li v-for="fact in known" :key="fact.id" class="hub-chat__fact">
          <template v-if="managing">
            <input
              class="hub-chat__fact-input"
              type="text"
              :value="fact.text"
              :maxlength="MAX_FACT_CHARS"
              :aria-label="t('hub.knownEdit')"
              @change="
                changeKnown(fact, ($event.target as HTMLInputElement).value)
              "
            />
            <button
              type="button"
              class="hub-chat__manage"
              @click="changeKnown(fact, null)"
            >
              {{ t("hub.knownRemove") }}
            </button>
          </template>
          <template v-else>
            <span class="hub-chat__fact-text">{{ fact.text }}</span>
            <span class="hub-chat__item-note">{{
              fact.by === "you"
                ? t("hub.knownByYou")
                : t("hub.knownFromReading", { date: date(fact.at) })
            }}</span>
          </template>
        </li>
      </ul>
    </section>
  </article>
</template>

<script setup lang="ts">
import { computed, ref, useId, watch } from "vue";
import { HUB_TOOLS, useHub, type HubTool } from "~/composables/useHub";
import {
  useLibrary,
  useSavedChatLabels,
  type ChatActivity,
  type KnownFact,
  type SavedChat,
} from "~/composables/useLibrary";
import { groupByDay } from "~/utils/library/activity";

const props = defineProps<{
  chat: SavedChat;
  /** What was done with it, newest first (useLibrary's `activity`). */
  items: ChatActivity[];
}>();

const { t, locale } = useI18n();
const hub = useHub();
const { name, range, initials } = useSavedChatLabels();
const askId = useId();
// As long as the AI page takes (MAX_QUESTION_CHARS in functions/src/ai/insights.ts,
// not imported: it would bring the AI's schema onto this page).
const MAX_QUESTION_CHARS = 300;

const date = (time: number) =>
  new Intl.DateTimeFormat(locale.value, { dateStyle: "medium" }).format(
    new Date(time),
  );

const meta = computed(() =>
  [
    t("hub.messages", { count: hub.count(props.chat.counts.messages) }),
    range(props.chat),
    props.chat.me && t("hub.youAre", { name: props.chat.me }),
  ]
    .filter(Boolean)
    .join(" · "),
);

const question = ref("");
const ask = () => hub.ask(props.chat, question.value);

/** The tools that exist today, each opening this chat in it. */
const tiles = computed<{ tool: HubTool; title: string; text: string }[]>(() => {
  const reading = props.items.find((item) => item.kind === "reading");
  return [
    {
      tool: "reading",
      title: t("hub.tileReading"),
      text: reading?.at
        ? t("hub.tileReadingLatest", { date: date(reading.at) })
        : t("hub.tileReadingNone"),
    },
    { tool: "stats", title: t("hub.tileStats"), text: t("hub.tileStatsText") },
    { tool: "pdf", title: t("hub.tilePdf"), text: t("hub.tilePdfText") },
    {
      tool: "wrapped",
      title: t("hub.tileWrapped"),
      text: t("hub.tileWrappedText"),
    },
  ];
});

const days = computed(
  () =>
    groupByDay(props.items) as { day: number | null; items: ChatActivity[] }[],
);

// As long as one fact may be (MAX_FACT_CHARS in utils/library/known.js, not
// imported: the library loads on first use).
const MAX_FACT_CHARS = 200;
const library = useLibrary();
const known = ref<KnownFact[]>([]);
const managing = ref(false);
const loadKnown = async () => {
  known.value = await library.known(props.chat.id);
  if (!known.value.length) managing.value = false;
};
// Again whenever something was done with the chat: a new reading adds to it.
watch(() => props.items, loadKnown, { immediate: true });

/** Reword a fact, or remove it for good with null. */
async function changeKnown(fact: KnownFact, text: string | null) {
  await library.changeKnown(props.chat.id, fact.id, text);
  await loadKnown();
}
</script>

<style lang="scss" scoped>
.hub-chat {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  min-width: 0;
}

.hub-chat__back {
  display: inline-flex;
  align-items: center;
  align-self: flex-start;
  gap: 0.15rem;
  min-height: 44px;
  color: $wa-accent-dark;
  font-weight: 700;
  text-decoration: none;

  // On wide screens the list is right there, beside the chat.
  @media (min-width: 960px) {
    display: none;
  }
}

.hub-chat__head {
  display: flex;
  align-items: center;
  gap: 0.9rem;
}

.hub-chat__avatar {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 3.5rem;
  height: 3.5rem;
  border-radius: 50%;
  background: #dfe9e6;
  color: $wa-accent-dark;
  font-size: 1.1rem;
  font-weight: 700;
}

.hub-chat__names {
  min-width: 0;
}

.hub-chat__name {
  font-size: 2.1rem;
  font-weight: 700;
  line-height: 1.1;
  color: $wa-ink;
  overflow-wrap: anywhere;
}

.hub-chat__meta {
  margin-top: 0.25rem;
  font-size: 0.88rem;
  line-height: 1.35;
  color: $wa-ink-muted;
}

.hub-chat__saved {
  display: inline-flex;
  align-items: center;
  align-self: flex-start;
  gap: 0.35rem;
  min-height: 44px;
  color: $wa-accent-dark;
  font-size: 0.88rem;
  font-weight: 500;
  text-align: start;
  cursor: pointer;

  &:hover,
  &:focus-visible {
    text-decoration: underline;
  }
}

.hub-chat__card {
  padding: 1.1rem;
  border: 1px solid $wa-border;
  border-radius: $wa-radius-xl;
  background: $wa-surface-white;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.06);
}

.hub-chat__ask {
  border-color: rgba(33, 166, 141, 0.45);
}

.hub-chat__title {
  font-size: 1.25rem;
  font-weight: 700;
  color: $wa-ink;
}

.hub-chat__text {
  margin-top: 0.2rem;
  font-size: 0.88rem;
  color: $wa-ink-muted;
}

.hub-chat__field {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-top: 0.75rem;
  padding: 0.35rem 0.35rem 0.35rem 0.9rem;
  border: 1px solid rgba(29, 29, 31, 0.3);
  border-radius: $wa-radius-lg;

  &:focus-within {
    border-color: $wa-accent;
  }

  input {
    flex: 1;
    min-width: 0;
    height: 44px;
    // 16px: iOS Safari zooms into anything smaller.
    font-size: 1rem;
    color: $wa-ink;
    background: transparent;
    outline: 0;
  }
}

.hub-chat__tiles {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 0.75rem;
}

.hub-chat__tile {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.5rem;
  padding: 0.9rem;
  border: 1px solid $wa-border;
  border-radius: $wa-radius-lg;
  background: $wa-surface-white;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.06);
  color: $wa-ink;
  text-align: start;
  cursor: pointer;

  &:hover,
  &:focus-visible {
    border-color: $wa-accent;
  }

  &:disabled {
    cursor: progress;
  }

  > span:last-child {
    font-size: 0.8rem;
    line-height: 1.3;
    color: $wa-ink-muted;
  }
}

.hub-chat__tile-icon,
.hub-chat__item-icon {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2.25rem;
  height: 2.25rem;
  background: $wa-accent-soft;
  color: $wa-accent-dark;
}

.hub-chat__tile-icon {
  border-radius: $wa-radius-sm;
}

.hub-chat__days,
.hub-chat__days ul {
  list-style: none;
  margin: 0;
  padding: 0;
}

.hub-chat__day {
  padding: 0.9rem 0 0.4rem;
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: $wa-ink-muted;
}

.hub-chat__item {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  width: 100%;
  padding: 0.75rem 0;
  border-top: 1px solid $wa-border;
  color: $wa-ink;
  text-align: start;
}

button.hub-chat__item {
  cursor: pointer;

  &:hover .hub-chat__item-title,
  &:focus-visible .hub-chat__item-title {
    color: $wa-accent-dark;
  }

  &:disabled {
    cursor: progress;
  }
}

.hub-chat__item-icon {
  border-radius: 50%;

  &--plain {
    background: rgba(29, 29, 31, 0.08);
    color: $wa-ink;
  }
}

.hub-chat__item-words {
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  flex: 1;
  min-width: 0;
}

.hub-chat__item-label,
.hub-chat__item-note {
  font-size: 0.82rem;
  color: $wa-ink-muted;
}

.hub-chat__item-title {
  line-height: 1.35;
  overflow-wrap: anywhere;
}

.hub-chat__item-open {
  align-self: center;
  color: $wa-ink-faint;
}

.hub-chat__known-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 1rem;
}

.hub-chat__manage {
  flex: none;
  min-height: 44px;
  color: $wa-accent-dark;
  font-weight: 700;
  cursor: pointer;
}

.hub-chat__facts {
  list-style: none;
  margin: 0.75rem 0 0;
  padding: 0;
}

.hub-chat__fact {
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  padding: 0.75rem 0;
  border-top: 1px solid $wa-border;
  overflow-wrap: anywhere;

  // Managing: the fact to reword, and "Remove" beside it.
  &:has(input) {
    flex-direction: row;
    align-items: center;
    gap: 0.5rem;
    padding: 0.35rem 0;
  }
}

.hub-chat__fact-text {
  line-height: 1.35;
}

.hub-chat__fact-input {
  flex: 1;
  min-width: 0;
  height: 44px;
  padding: 0 0.6rem;
  border: 1px solid rgba(29, 29, 31, 0.3);
  border-radius: $wa-radius-sm;
  // 16px: iOS Safari zooms into anything smaller.
  font-size: 1rem;
  color: $wa-ink;

  &:focus {
    border-color: $wa-accent;
    outline: 0;
  }
}
</style>
