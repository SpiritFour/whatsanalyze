<template>
  <!-- The real messages around one of the story's moments -->
  <div class="story-chat" data-testid="story-chat">
    <p
      v-for="(m, i) in messages"
      :key="i"
      :class="{ other: m.author !== people[0] }"
    >
      <small>{{ m.author.split(/\s+/)[0] }}</small>
      <span dir="auto">{{ m.text }}</span>
    </p>
  </div>
</template>

<script setup lang="ts">
import type { ReadingQuote } from "~/utils/ai/report";

defineProps<{ messages: ReadingQuote[]; people: string[] }>();
</script>

<style scoped lang="scss">
.story-chat {
  display: grid;
  gap: 0.4rem;
  padding: 0.8rem;
  border-radius: 14px;
  background: #f1efe9;
  font-size: 0.92rem;
  line-height: 1.4;

  p {
    margin: 0;
    padding: 0.4rem 0.7rem;
    border-radius: 12px;
    background: #fff;
    justify-self: start;
    max-width: 88%;
    overflow-wrap: anywhere;
  }
  small {
    display: block;
    font-weight: 600;
    color: #147a67;
  }
  .other {
    justify-self: end;
    background: #e3e6ff;

    small {
      color: #4f55c4;
    }
  }
}
</style>
