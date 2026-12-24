<template>
  <!-- A round icon with its label under it, on the last slide. -->
  <button type="button" class="finale-action">
    <span>
      <svg
        viewBox="0 0 24 24"
        width="18"
        height="18"
        fill="currentColor"
        aria-hidden="true"
      >
        <path :d="icon" />
      </svg>
    </span>
    <slot />
  </button>
</template>

<script lang="ts" setup>
defineProps<{ icon: string }>();
</script>

<style scoped>
.finale-action {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.25rem;
  min-width: 0;
  font-size: 0.7rem;
  font-weight: 700;
  line-height: 1.15;
  text-align: center;
  cursor: pointer;
}

.finale-action:disabled {
  opacity: 0.6;
  cursor: default;
}

.finale-action span {
  display: grid;
  place-items: center;
  width: 2.75rem;
  height: 2.75rem;
  border-radius: 9999px;
  background: var(--s-card);
  border: 1px solid var(--s-line);
}
</style>
