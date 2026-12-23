<template>
  <!-- The hub: every chat saved on this device and everything done with it
       (docs/saved-chats.md, "The hub"). Rendered in the browser only: it
       shows nothing but what this device keeps. /chats is the list, and
       /chats?chat=<id> one chat; wide screens show both side by side. -->
  <div class="hub">
    <ClientOnly>
      <div
        v-if="ready && chats.length"
        class="hub__shell"
        :class="selected ? 'hub__shell--chat' : 'hub__shell--list'"
      >
        <LibraryHubList class="hub__list" :selected-id="shown?.id ?? null" />
        <LibraryHubChat
          v-if="shown"
          :key="shown.id"
          class="hub__chat"
          :chat="shown"
          :items="hub.activity.value[shown.id] ?? []"
        />
      </div>
      <section v-else-if="ready" class="hub__empty" data-testid="hub-empty">
        <h1 class="hub__empty-title">{{ t("library.yourChats") }}</h1>
        <p class="hub__empty-text">{{ t("hub.empty") }}</p>
        <LibraryHubAdd open />
      </section>
    </ClientOnly>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, watch } from "vue";
import { analyticsLibrary } from "~/composables/useAnalytics";
import { useHub } from "~/composables/useHub";
import { useLibrary } from "~/composables/useLibrary";

const { t } = useI18n();
const route = useRoute();
const library = useLibrary();
const { chats, ready } = library;
const hub = useHub();

useHead({
  title: () => t("hub.seoTitle"),
  meta: [{ name: "robots", content: "noindex" }],
});

/** The chat the address names, if it is saved here. */
const selected = computed(() =>
  library.chatById(
    typeof route.query.chat === "string" ? route.query.chat : null,
  ),
);
/** Beside the list on a wide screen: that chat, or the one used last. */
const shown = computed(() => selected.value ?? chats.value[0] ?? null);

onMounted(async () => {
  await library.load();
  analyticsLibrary.hubOpened(chats.value.length);
});
// Also when another tab saved or forgot a chat.
watch(chats, () => void hub.loadActivity(), { immediate: true });
watch(
  () => selected.value?.id,
  (id) => {
    if (id) analyticsLibrary.hubChatOpened(!!selected.value?.isGroup);
  },
  { immediate: true },
);
</script>

<style lang="scss" scoped>
.hub {
  min-height: 70vh;
  background: $wa-surface-light;
  color: $wa-ink;
}

.hub__shell,
.hub__empty {
  max-width: $wa-shell-width;
  margin: 0 auto;
  padding: 1.5rem 1rem 2.5rem;
}

.hub__empty {
  display: grid;
  gap: 1rem;
  max-width: 640px;
}

.hub__empty-title {
  font-size: 2.1rem;
  font-weight: 700;
  line-height: 1.1;
}

.hub__empty-text {
  color: $wa-ink-muted;
}

// A phone shows one of the two: the list, or the chosen chat.
@media (max-width: 959px) {
  .hub__shell--list .hub__chat,
  .hub__shell--chat .hub__list {
    display: none;
  }

  .hub__shell--chat {
    padding-top: 0.5rem;
  }
}

@media (min-width: 960px) {
  .hub__shell {
    display: grid;
    grid-template-columns: minmax(260px, 320px) minmax(0, 1fr);
    align-items: start;
    gap: 2rem;
    padding: 2rem 1.5rem 3rem;
  }
}
</style>
