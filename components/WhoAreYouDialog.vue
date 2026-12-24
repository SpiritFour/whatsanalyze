<template>
  <!-- "Which one is you?" after an upload or a saved chat was picked
       (composables/useWhoAreYou.ts). Mounted once by SiteHeader, a plain
       overlay like ChatChooser. -->
  <Teleport to="body">
    <div
      v-if="question"
      class="who-are-you"
      role="dialog"
      aria-modal="true"
      aria-labelledby="who-are-you-title"
      data-testid="who-are-you"
      @click.self="answer(null)"
      @keydown.esc="answer(null)"
    >
      <div ref="sheet" class="who-are-you__sheet" tabindex="-1">
        <span class="who-are-you__grab" aria-hidden="true"></span>
        <!-- The chat is read already and its results build behind this -->
        <p v-if="question.total" class="who-are-you__read" role="status">
          <AppIcon name="mdi-check-circle-outline" size="18" color="#21a68d" />
          {{ t("uploadFlow.read", { count: question.total.toLocaleString() }) }}
        </p>
        <h2 id="who-are-you-title">{{ t("whoAreYou.title") }}</h2>
        <!-- "Not in this chat" is What should I reply?'s: there the name
             is for the reply, not the chat view, PDF and Wrapped. -->
        <p class="who-are-you__muted">
          {{ t(question.outsider ? "whoAreYou.textReply" : "whoAreYou.text") }}
        </p>

        <ul class="who-are-you__list">
          <li v-for="person in question.people" :key="person">
            <button
              type="button"
              class="who-are-you__person"
              @click="answer(person)"
            >
              <span class="who-are-you__avatar" aria-hidden="true">{{
                initials(person)
              }}</span>
              <span class="who-are-you__name">{{ shown(person) }}</span>
              <span
                v-if="question.counts?.[person]"
                class="who-are-you__count"
                >{{
                  t("chatChooser.messages", {
                    count: question.counts[person].toLocaleString(),
                  })
                }}</span
              >
            </button>
          </li>
        </ul>

        <button
          v-if="question.outsider"
          type="button"
          class="who-are-you__person who-are-you__outsider"
          data-testid="who-are-you-outsider"
          @click="answer(NOT_IN_CHAT)"
        >
          <span class="who-are-you__avatar" aria-hidden="true">
            <AppIcon name="mdi-account-off-outline" size="20" />
          </span>
          <span class="who-are-you__name">{{
            t("toolsAi.coachNotInChat")
          }}</span>
        </button>
        <button
          type="button"
          class="who-are-you__skip"
          data-testid="who-are-you-skip"
          @click="answer(null)"
        >
          {{ t("whoAreYou.skip") }}
        </button>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from "vue";
import {
  NOT_IN_CHAT,
  setWhoAreYouMounted,
  useWhoAreYou,
} from "~/composables/useWhoAreYou";

const { t } = useI18n();
const { question, answer } = useWhoAreYou();
const sheet = ref<HTMLElement | null>(null);

// Exports mark names with invisible direction characters.
const shown = (name: string) => name.replace(/‎/g, "").trim();
const initials = (name: string) =>
  shown(name)
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => [...word][0] ?? "")
    .join("")
    .toUpperCase();

watch(sheet, (panel) => panel?.focus(), { flush: "post" });

onMounted(() => setWhoAreYouMounted(true));
// Leaving the page is a skip.
onBeforeUnmount(() => setWhoAreYouMounted(false));
</script>

<style lang="scss" scoped>
// A sheet from the bottom of the screen over the results, which are already
// building behind it; a card at the bottom on bigger screens.
.who-are-you {
  position: fixed;
  inset: 0;
  z-index: 2000;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  background: rgba(0, 0, 0, 0.45);
}

.who-are-you__sheet {
  width: 100%;
  max-width: 30rem;
  max-height: 88vh;
  overflow-y: auto;
  padding: 0.6rem 1.25rem calc(1.4rem + env(safe-area-inset-bottom));
  border-radius: 22px 22px 0 0;
  background: $wa-surface-white;
  color: $wa-ink;
  box-shadow: 0 -10px 40px rgba(0, 0, 0, 0.25);
  display: grid;
  gap: 0.7rem;
  line-height: 1.5;
  text-align: start;
  animation: who-are-you-up 0.25s ease-out;

  &:focus {
    outline: none;
  }

  h2 {
    margin: 0.2rem 0 0;
    font-size: 1.4rem;
    font-weight: 750;
    letter-spacing: -0.015em;
  }
}

@media (min-width: 600px) {
  .who-are-you {
    padding-bottom: 2rem;
  }

  .who-are-you__sheet {
    border-radius: 22px;
  }
}

@keyframes who-are-you-up {
  from {
    transform: translateY(40px);
    opacity: 0;
  }
}

.who-are-you__grab {
  justify-self: center;
  width: 40px;
  height: 5px;
  border-radius: 9px;
  background: #d9dddd;
}

.who-are-you__read {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  margin: 0.2rem 0 0;
  padding: 0.6rem 0.8rem;
  border-radius: 12px;
  background: #f0faf7;
  color: $wa-accent-dark;
  font-size: 0.9rem;
  font-weight: 600;
}

.who-are-you__muted {
  margin: -0.4rem 0 0;
  font-size: 0.9rem;
  color: $wa-ink-muted;
}

.who-are-you__list {
  display: grid;
  gap: 0.5rem;
  // A big group scrolls instead of pushing "Skip" off the screen.
  max-height: 45vh;
  overflow-y: auto;
  list-style: none;
  padding: 0;
  margin: 0;
}

.who-are-you__person {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.65rem 0.85rem;
  border: 1.5px solid #e3e6e6;
  border-radius: 14px;
  text-align: start;
  font-weight: 650;
  font-size: 1rem;
  cursor: pointer;

  &:hover,
  &:focus-visible {
    border-color: $wa-accent;
    background: $wa-accent-soft;
  }
}

.who-are-you__avatar {
  display: flex;
  align-items: center;
  justify-content: center;
  flex: none;
  width: 2.1rem;
  height: 2.1rem;
  border-radius: 50%;
  background: #dfe9e6;
  color: #1f6f5f;
  font-size: 0.78rem;
  font-weight: 700;
}

.who-are-you__name {
  flex: 1;
  min-width: 0;
  overflow-wrap: anywhere;
}

.who-are-you__count {
  flex: none;
  font-size: 0.82rem;
  font-weight: 500;
  color: $wa-ink-muted;
}

.who-are-you__skip {
  justify-self: center;
  padding: 0.4rem 1rem;
  border-radius: $wa-radius-pill;
  color: $wa-ink-muted;
  font-size: 0.9rem;
  font-weight: 600;
  text-decoration: underline;
  text-underline-offset: 3px;
  cursor: pointer;

  &:hover,
  &:focus-visible {
    background: $wa-surface-light;
    color: $wa-ink;
  }
}
</style>
