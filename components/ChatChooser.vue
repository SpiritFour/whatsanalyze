<template>
  <!-- Which chat to open from an export that holds several (Signal writes
       every chat on the phone into one). Mounted once by SiteHeader; a plain
       overlay like LibraryPanel, since /wrapped has no <v-app>. -->
  <Teleport to="body">
    <div
      v-if="chats"
      class="chat-chooser"
      role="dialog"
      aria-modal="true"
      aria-labelledby="chat-chooser-title"
      @click.self="pick(null)"
      @keydown.esc="pick(null)"
    >
      <div ref="sheet" class="chat-chooser__sheet" tabindex="-1">
        <header class="chat-chooser__head">
          <h2 id="chat-chooser-title">{{ t("chatChooser.title") }}</h2>
          <button
            type="button"
            class="chat-chooser__close"
            :aria-label="t('common.close')"
            @click="pick(null)"
          >
            <v-icon size="22">mdi-close</v-icon>
          </button>
        </header>
        <p class="chat-chooser__muted">{{ t("chatChooser.intro") }}</p>

        <ul class="chat-chooser__list">
          <li v-for="chat in chats" :key="chat.id">
            <button type="button" class="chat-chooser__row" @click="pick(chat)">
              <v-icon size="22" color="#21a68d">
                {{
                  chat.isGroup
                    ? "mdi-account-multiple-outline"
                    : "mdi-account-outline"
                }}
              </v-icon>
              <span class="chat-chooser__name">{{ chat.title }}</span>
              <span class="chat-chooser__muted">
                {{
                  t("chatChooser.messages", {
                    count: chat.messages.length.toLocaleString(locale),
                  })
                }}
              </span>
            </button>
          </li>
        </ul>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import {
  computed,
  nextTick,
  onBeforeUnmount,
  onMounted,
  ref,
  watch,
} from "vue";
import { chatChooser, type ChooserChat } from "~/composables/useChatChooser";

const { t, locale } = useI18n();
const sheet = ref<HTMLElement | null>(null);
const chats = computed(() => chatChooser.chats);

function pick(chat: ChooserChat | null) {
  chatChooser.resolve?.(chat);
}

watch(chats, async (open) => {
  if (!open) return;
  await nextTick();
  sheet.value?.focus();
});

onMounted(() => {
  chatChooser.mounted = true;
});

onBeforeUnmount(() => {
  chatChooser.mounted = false;
  // Nobody is left to answer: open the biggest rather than hang the upload.
  if (chatChooser.chats) pick(chatChooser.chats[0] ?? null);
});
</script>

<style lang="scss" scoped>
.chat-chooser {
  position: fixed;
  inset: 0;
  z-index: 2000;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding: clamp(1rem, 6vh, 4rem) 1rem;
  overflow-y: auto;
  background: rgba(0, 0, 0, 0.6);
}

.chat-chooser__sheet {
  width: 100%;
  max-width: 30rem;
  padding: clamp(1.2rem, 4vw, 1.8rem);
  border-radius: $wa-radius-xl;
  background: $wa-surface-white;
  color: $wa-ink;
  box-shadow: $wa-shadow-lg;
  display: grid;
  gap: 0.8rem;
  line-height: 1.5;
  text-align: left;

  &:focus {
    outline: none;
  }
}

.chat-chooser__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;

  h2 {
    font-size: 1.25rem;
    font-weight: 700;
  }
}

.chat-chooser__close {
  padding: 0.3rem;
  border-radius: 50%;
  color: $wa-ink-muted;
  cursor: pointer;

  &:hover {
    background: $wa-surface-light;
  }
}

.chat-chooser__muted {
  font-size: 0.9rem;
  color: $wa-ink-muted;
}

.chat-chooser__list {
  display: grid;
  gap: 0.4rem;
  max-height: 60vh;
  overflow-y: auto;
  list-style: none;
  padding: 0;
  margin: 0;
}

.chat-chooser__row {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 0.7rem;
  padding: 0.7rem 0.8rem;
  border: 1px solid $wa-border;
  border-radius: $wa-radius-lg;
  text-align: left;
  cursor: pointer;

  &:hover,
  &:focus-visible {
    background: $wa-surface-light;
  }
}

.chat-chooser__name {
  flex: 1;
  min-width: 0;
  font-weight: 600;
  overflow-wrap: anywhere;
}
</style>
