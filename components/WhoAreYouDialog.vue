<template>
  <!-- "Which one is you?" after an upload or a saved chat was picked
       (composables/useWhoAreYou.ts). Mounted once by SiteHeader, a plain
       overlay like ChatChooser, since /wrapped has no <v-app>. -->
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
        <h2 id="who-are-you-title">👋 {{ t("whoAreYou.title") }}</h2>
        <p class="who-are-you__muted">{{ t("whoAreYou.text") }}</p>

        <ul class="who-are-you__list">
          <li v-for="person in question.people" :key="person">
            <button
              type="button"
              class="who-are-you__person"
              @click="answer(person)"
            >
              <v-icon size="20" color="#21a68d">mdi-account-outline</v-icon>
              <span class="who-are-you__name">{{ shown(person) }}</span>
            </button>
          </li>
        </ul>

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
import { setWhoAreYouMounted, useWhoAreYou } from "~/composables/useWhoAreYou";

const { t } = useI18n();
const { question, answer } = useWhoAreYou();
const sheet = ref<HTMLElement | null>(null);

// Exports mark names with invisible direction characters.
const shown = (name: string) => name.replace(/‎/g, "").trim();

watch(sheet, (panel) => panel?.focus(), { flush: "post" });

onMounted(() => setWhoAreYouMounted(true));
// Leaving the page is a skip.
onBeforeUnmount(() => setWhoAreYouMounted(false));
</script>

<style lang="scss" scoped>
.who-are-you {
  position: fixed;
  inset: 0;
  z-index: 2000;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding: clamp(1rem, 10vh, 6rem) 1rem;
  overflow-y: auto;
  background: rgba(0, 0, 0, 0.6);
}

.who-are-you__sheet {
  width: 100%;
  max-width: 26rem;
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

  h2 {
    font-size: 1.25rem;
    font-weight: 700;
  }
}

.who-are-you__muted {
  font-size: 0.9rem;
  color: $wa-ink-muted;
}

.who-are-you__list {
  display: grid;
  gap: 0.4rem;
  // A big group scrolls instead of pushing "Skip" off the screen.
  max-height: 50vh;
  overflow-y: auto;
  list-style: none;
  padding: 0;
  margin: 0;
}

.who-are-you__person {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 0.7rem;
  padding: 0.75rem 0.9rem;
  border: 1px solid $wa-border;
  border-radius: $wa-radius-lg;
  text-align: left;
  font-weight: 600;
  cursor: pointer;

  &:hover,
  &:focus-visible {
    border-color: $wa-accent;
    background: $wa-accent-soft;
  }
}

.who-are-you__name {
  flex: 1;
  min-width: 0;
  overflow-wrap: anywhere;
}

.who-are-you__skip {
  justify-self: center;
  padding: 0.4rem 1rem;
  border-radius: $wa-radius-pill;
  color: $wa-ink-muted;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;

  &:hover,
  &:focus-visible {
    background: $wa-surface-light;
    color: $wa-ink;
  }
}
</style>
