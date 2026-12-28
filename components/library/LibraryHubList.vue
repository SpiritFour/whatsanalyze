<template>
  <!-- The hub's list (pages/chats.vue): every saved chat with what exists
       for it and what was done last, where the visitor left off, adding a
       chat, and the way to the backup and the storage panel. -->
  <div class="hub-list">
    <header class="hub-list__head">
      <h1 class="hub-list__title">{{ t("library.yourChats") }}</h1>
      <!-- What that means, and how to forget them: the storage panel. -->
      <button
        type="button"
        class="hub-list__lead"
        :title="t('library.panelOpen')"
        data-testid="hub-saved"
        @click="library.openPanel()"
      >
        <AppIcon name="mdi-shield-check-outline" size="18" />
        {{ t("hub.lead", chats.length) }}
      </button>
    </header>

    <section
      v-if="leftOff"
      class="hub-list__left-off"
      data-testid="hub-left-off"
    >
      <span class="hub-list__kicker">{{ t("hub.leftOff") }}</span>
      <p class="hub-list__left-off-text">
        {{ name(leftOff.chat) }} · {{ hub.itemLabel(leftOff.item) }}:
        <b>{{ hub.itemTitle(leftOff.item) }}</b>
      </p>
      <UiButton
        size="sm"
        :disabled="hub.busy.value"
        @click="hub.openItem(leftOff.chat, leftOff.item, 'left_off')"
      >
        {{ t("hub.continue") }}
      </UiButton>
    </section>

    <ul class="hub-list__chats">
      <li v-for="chat in chats" :key="chat.id">
        <NuxtLink
          :to="hub.chatLink(chat.id)"
          class="hub-card"
          :class="{ 'hub-card--on': chat.id === selectedId }"
          :aria-current="chat.id === selectedId ? 'true' : undefined"
          data-testid="hub-chat-card"
        >
          <span class="hub-card__row">
            <span class="hub-card__avatar" aria-hidden="true">{{
              initials(chat)
            }}</span>
            <span class="hub-card__info">
              <strong class="hub-card__name">{{ name(chat) }}</strong>
              <span class="hub-card__meta">{{ meta(chat) }}</span>
            </span>
            <AppIcon
              name="mdi-chevron-right"
              size="20"
              class="hub-card__chevron"
            />
          </span>
          <span v-if="chips(chat).length" class="hub-card__chips">
            <span
              v-for="chip in chips(chat)"
              :key="chip"
              class="hub-card__chip"
            >
              {{ chip }}
            </span>
          </span>
          <span v-if="latest(chat)" class="hub-card__latest">
            <template v-if="latest(chat)!.at">
              <b>{{ ago(latest(chat)!.at!) }}</b> ·
            </template>
            {{ hub.itemLabel(latest(chat)!) }}:
            {{ hub.itemTitle(latest(chat)!) }}
          </span>
        </NuxtLink>
      </li>
    </ul>

    <LibraryHubAdd />

    <div class="hub-list__links">
      <button type="button" @click="library.downloadBackup()">
        {{ t("library.backupDownload") }}
      </button>
      <button type="button" @click="library.openPanel()">
        {{ t("hub.storage") }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import {
  useLibrary,
  useSavedChatLabels,
  type SavedChat,
} from "~/composables/useLibrary";
import { useHub } from "~/composables/useHub";
import { activityCounts } from "~/utils/library/activity";

defineProps<{
  /** The chat on screen beside the list (wide screens). */
  selectedId: string | null;
}>();

const { t } = useI18n();
const library = useLibrary();
const { chats } = library;
const hub = useHub();
const { name, range, ago, initials } = useSavedChatLabels();

const items = (chat: SavedChat) => hub.activity.value[chat.id] ?? [];
const latest = (chat: SavedChat) => items(chat)[0] ?? null;

const meta = (chat: SavedChat) =>
  [t("hub.messages", { count: hub.count(chat.counts.messages) }), range(chat)]
    .filter(Boolean)
    .join(" · ");

/** What exists for a chat: readings, questions, pictures, Wrapped years. */
function chips(chat: SavedChat) {
  const counts = activityCounts(items(chat));
  return [
    counts.readings && t("hub.chipReadings", counts.readings),
    counts.questions && t("hub.chipQuestions", counts.questions),
    counts.pictures && t("hub.chipPictures", counts.pictures),
    counts.pdfs && t("hub.chipPdfs", counts.pdfs),
    ...(chat.wrappedYears ?? []).map((year) => `Wrapped ${year}`),
  ].filter(Boolean) as string[];
}

/** The newest item of the chat used last (the list is in that order). */
const leftOff = computed(() => {
  const chat = chats.value[0];
  const item = chat && latest(chat);
  return item ? { chat, item } : null;
});
</script>

<style lang="scss" scoped>
.hub-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  min-width: 0;
}

.hub-list__title {
  font-size: 2.1rem;
  font-weight: 700;
  line-height: 1.1;
  color: $wa-ink;
}

.hub-list__lead {
  display: inline-flex;
  align-items: center;
  align-self: flex-start;
  gap: 0.35rem;
  min-height: 44px;
  color: $wa-accent-dark;
  font-size: 0.95rem;
  font-weight: 500;
  text-align: start;
  cursor: pointer;

  &:hover,
  &:focus-visible {
    text-decoration: underline;
  }
}

.hub-list__left-off {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.6rem;
  padding: 1.1rem;
  border-radius: $wa-radius-xl;
  background: $wa-surface-dark;
  color: $wa-ink-invert;
}

.hub-list__kicker {
  font-size: 0.8rem;
  font-weight: 500;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: $wa-accent-light;
}

.hub-list__left-off-text {
  font-size: 1.05rem;
  line-height: 1.35;
  overflow-wrap: anywhere;
}

.hub-list__chats {
  display: grid;
  gap: 1rem;
  list-style: none;
  margin: 0;
  padding: 0;
}

.hub-card {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  padding: 1rem;
  border: 1px solid $wa-border;
  border-radius: $wa-radius-xl;
  background: $wa-surface-white;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.06);
  color: $wa-ink;
  text-decoration: none;

  &:hover,
  &:focus-visible {
    border-color: $wa-accent;
  }
}

.hub-card__row {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.hub-card__avatar {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 3rem;
  height: 3rem;
  border-radius: 50%;
  background: #dfe9e6;
  color: $wa-accent-dark;
  font-weight: 700;
}

.hub-card__info {
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  flex: 1;
  min-width: 0;
}

.hub-card__name {
  font-size: 1.1rem;
  overflow-wrap: anywhere;
}

.hub-card__meta {
  font-size: 0.88rem;
  color: $wa-ink-muted;
}

.hub-card__chevron {
  color: $wa-ink-faint;
}

.hub-card__chips {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}

.hub-card__chip {
  padding: 0.25rem 0.6rem;
  border-radius: $wa-radius-pill;
  background: $wa-accent-soft;
  color: $wa-accent-dark;
  font-size: 0.8rem;
  font-weight: 500;
}

.hub-card__latest {
  padding-top: 0.6rem;
  border-top: 1px solid $wa-border;
  font-size: 0.88rem;
  color: $wa-ink-muted;
  overflow-wrap: anywhere;

  b {
    color: $wa-ink;
  }
}

.hub-list__links {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0 1.5rem;

  button {
    min-height: 44px;
    color: $wa-accent-dark;
    font-size: 0.95rem;
    font-weight: 500;
    cursor: pointer;

    &:hover,
    &:focus-visible {
      text-decoration: underline;
    }
  }
}

// Beside the chosen chat: short rows, and the chosen one outlined. What a
// row leaves out is on the chat's own page next to it.
@media (min-width: 960px) {
  .hub-list__title {
    font-size: 1.5rem;
  }

  .hub-list__left-off,
  .hub-card__chips,
  .hub-card__meta,
  .hub-card__chevron {
    display: none;
  }

  .hub-list__chats {
    gap: 0.5rem;
  }

  .hub-card {
    padding: 0.75rem;
    border-color: transparent;
    background: transparent;
    box-shadow: none;

    &--on {
      border: 2px solid $wa-accent-dark;
      background: $wa-surface-white;
    }
  }

  .hub-card__latest {
    padding: 0 0 0 3.75rem;
    margin-top: -1.6rem;
    border: 0;
    font-size: 0.8rem;
  }

  .hub-list__links {
    justify-content: flex-start;
  }
}
</style>
