<template>
  <!-- "This is your chat with …" when a newer export of a saved chat is
       dropped (composables/useChatUpdate.ts). Mounted once by SiteHeader,
       the same sheet as "Which one is you?". -->
  <Teleport to="body">
    <div
      v-if="question"
      class="chat-update"
      role="dialog"
      aria-modal="true"
      aria-labelledby="chat-update-title"
      data-testid="chat-update"
      @click.self="answer(false)"
      @keydown.esc="answer(false)"
    >
      <div ref="sheet" class="chat-update__sheet" tabindex="-1">
        <h2 id="chat-update-title">
          {{ t("chatUpdate.title", { name: withWhom }) }}
        </h2>
        <p class="chat-update__muted">
          {{
            t(
              "chatUpdate.text",
              { count: question.added.toLocaleString(locale), date: since },
              question.added,
            )
          }}
          {{ t("chatUpdate.kept") }}
        </p>
        <p
          v-for="[name, saved] in question.renamed"
          :key="name"
          class="chat-update__muted"
        >
          {{
            t("chatUpdate.renamed", { name: shown(name), saved: shown(saved) })
          }}
        </p>
        <button
          type="button"
          class="chat-update__update"
          data-testid="chat-update-yes"
          @click="answer(true)"
        >
          {{ t("chatUpdate.update", { name: labels.name(question.chat) }) }}
        </button>
        <button
          type="button"
          class="chat-update__separate"
          data-testid="chat-update-separate"
          @click="answer(false)"
        >
          {{ t("chatUpdate.separate") }}
        </button>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";
import {
  setChatUpdateMounted,
  useChatUpdate,
} from "~/composables/useChatUpdate";
import { useSavedChatLabels } from "~/composables/useLibrary";

const { t, locale } = useI18n();
const { question, answer } = useChatUpdate();
const labels = useSavedChatLabels();
const sheet = ref<HTMLElement | null>(null);

// Exports mark names with invisible direction characters.
const shown = (name: string) => name.replace(/‎/g, "").trim();

/** The other people once the chat knows who "me" is, otherwise its name. */
const withWhom = computed(() => {
  const chat = question.value?.chat;
  if (!chat) return "";
  const others = chat.participants.filter((name) => name !== chat.me);
  return chat.me && others.length
    ? labels.people({ ...chat, participants: others })
    : labels.name(chat);
});

const since = computed(() =>
  question.value
    ? new Date(question.value.since).toLocaleDateString(locale.value, {
        day: "numeric",
        month: "long",
      })
    : "",
);

watch(sheet, (panel) => panel?.focus(), { flush: "post" });

onMounted(() => setChatUpdateMounted(true));
// Leaving the page keeps the upload as a chat of its own.
onBeforeUnmount(() => setChatUpdateMounted(false));
</script>

<style lang="scss" scoped>
// A sheet from the bottom of the screen; a card at the bottom on bigger
// screens.
.chat-update {
  position: fixed;
  inset: 0;
  z-index: 2000;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  background: rgba(0, 0, 0, 0.45);
}

.chat-update__sheet {
  width: 100%;
  max-width: 30rem;
  max-height: 88vh;
  overflow-y: auto;
  padding: 1.4rem 1.25rem calc(1.4rem + env(safe-area-inset-bottom));
  border-radius: 22px 22px 0 0;
  background: $wa-surface-white;
  color: $wa-ink;
  box-shadow: 0 -10px 40px rgba(0, 0, 0, 0.25);
  display: grid;
  gap: 0.7rem;
  line-height: 1.5;
  text-align: start;
  animation: chat-update-up 0.25s ease-out;

  &:focus {
    outline: none;
  }

  h2 {
    margin: 0;
    font-size: 1.4rem;
    font-weight: 750;
    letter-spacing: -0.015em;
    overflow-wrap: anywhere;
  }
}

@media (min-width: 600px) {
  .chat-update {
    padding-bottom: 2rem;
  }

  .chat-update__sheet {
    border-radius: 22px;
  }
}

@keyframes chat-update-up {
  from {
    transform: translateY(40px);
    opacity: 0;
  }
}

.chat-update__muted {
  margin: -0.3rem 0 0;
  color: $wa-ink-muted;
}

.chat-update__update,
.chat-update__separate {
  width: 100%;
  min-height: 3rem;
  padding: 0.7rem 1rem;
  border: 1.5px solid $wa-accent;
  border-radius: $wa-radius-pill;
  font-size: 1rem;
  font-weight: 700;
  overflow-wrap: anywhere;
  cursor: pointer;
}

.chat-update__update {
  margin-top: 0.5rem;
  background: $wa-accent;
  color: #fff;

  &:hover,
  &:focus-visible {
    background: $wa-accent-dark;
    border-color: $wa-accent-dark;
  }
}

.chat-update__separate {
  background: transparent;
  color: $wa-accent-dark;

  &:hover,
  &:focus-visible {
    background: $wa-accent-soft;
  }
}
</style>
