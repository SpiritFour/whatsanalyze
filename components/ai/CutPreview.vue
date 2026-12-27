<template>
  <!-- Something long, cut off at a fixed height with a button for the rest,
       so what is in it can change without moving the page. -->
  <div class="cut" :class="{ 'cut--open': open }">
    <slot name="head" />
    <!-- Used or reached by keyboard: nothing stays under the cut -->
    <div @focusin="ready && (open = true)" @click.capture="openFirst">
      <slot />
    </div>
    <div v-if="ready && !open" class="cut__more">
      <button
        type="button"
        class="cut__open"
        :data-testid="`${name}-open`"
        @click="showAll"
      >
        {{ label }}
        <AppIcon name="mdi-chevron-down" size="20" />
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { nextTick, ref } from "vue";

const props = defineProps<{
  /** For the button's test ID. */
  name: string;
  /** What the button says: "Show the whole reading". */
  label: string;
  /** There is something to show. */
  ready: boolean;
}>();
const emit = defineEmits<{ open: [] }>();
const open = ref(false);

function showAll() {
  open.value = true;
  emit("open");
}

/** A button in the cut part: all of it first, then what it does. */
async function openFirst(event: MouseEvent) {
  const button = (event.target as Element).closest("button");
  if (open.value || !props.ready || !button) return;
  event.stopPropagation();
  open.value = true;
  await nextTick();
  button.click();
}
</script>

<style scoped lang="scss">
.cut {
  position: relative;
  width: 100%;
  max-width: 860px;
  height: 660px;
  overflow: hidden;
  padding: 1.25rem;
  border: 1px solid rgba(29, 29, 31, 0.1);
  border-radius: 22px;
  background: #ececf0;
  text-align: start;

  &--open {
    height: auto;
    min-height: 660px;
  }

  &__more {
    position: absolute;
    inset-inline: 0;
    bottom: 0;
    z-index: 11;
    display: flex;
    justify-content: center;
    padding: 6rem 1rem 1.25rem;
    background: linear-gradient(rgba(236, 236, 240, 0), #ececf0 75%);
    // The fade lies over the content, only its button takes the tap.
    pointer-events: none;
  }

  &__open {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    min-height: 44px;
    padding: 0.5rem 1.2rem;
    border: 1px solid rgba(29, 29, 31, 0.18);
    border-radius: 100px;
    background: #fff;
    color: #1d1d1f;
    font-weight: 600;
    pointer-events: auto;
    cursor: pointer;
  }
}

@media (max-width: 599px) {
  // Nearly edge to edge: the width goes to what is in it.
  .cut {
    width: calc(100% + 2rem);
    margin-inline: -1rem;
    padding: 0.9rem 0.5rem;
    border-radius: 18px;
  }
}
</style>
