<template>
  <!-- A flow of its own over the page: full screen on a phone, like an app's
       own screen, a big dialog on bigger screens. Its bar holds whatever the
       flow puts there, then the close button. Escape and a click beside the
       panel close it too. Used by the upload flow (components/UploadFlow.vue)
       and the AI flow (components/ai/AiFlow.vue). -->
  <Teleport to="body">
    <div class="flow-sheet wa-scope" v-bind="$attrs" @click.self="close">
      <section
        ref="panel"
        class="flow-sheet__panel"
        :style="{ '--flow-sheet-width': `${width}px` }"
        role="dialog"
        aria-modal="true"
        :aria-labelledby="labelledby"
        tabindex="-1"
      >
        <header class="flow-sheet__bar">
          <slot name="bar" />
          <button
            type="button"
            class="flow-sheet__icon"
            :aria-label="closeLabel"
            :data-testid="closeTestid"
            @click="close"
          >
            <AppIcon name="mdi-close" size="22" />
          </button>
        </header>
        <slot />
      </section>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";

defineOptions({ inheritAttrs: false });

const props = withDefaults(
  defineProps<{
    /** The id of the flow's title. */
    labelledby?: string;
    closeLabel: string;
    closeTestid?: string;
    /** The panel's width on bigger screens. */
    width?: number;
    /** Closed, the page behind is where it was when the flow opened. */
    keepScroll?: boolean;
  }>(),
  {
    labelledby: undefined,
    closeTestid: undefined,
    width: 600,
    keepScroll: false,
  },
);
const emit = defineEmits<{ close: [] }>();

const panel = ref<HTMLElement | null>(null);

function close() {
  emit("close");
}

/**
 * Escape wherever the focus is, but not the one meant for a dialog opened
 * from inside the flow (components/ui/Dialog.vue), which closes that.
 */
function onKeydown(event: KeyboardEvent) {
  if (event.key !== "Escape" || event.defaultPrevented) return;
  if (document.querySelector("dialog[open]")) return;
  close();
}

// The page behind stays where it is. A scrollIntoView in the flow scrolls
// the window too, overflow hidden or not: `keepScroll` puts it back.
let overflow = "";
let scrollTop = 0;
onMounted(() => {
  overflow = document.documentElement.style.overflow;
  scrollTop = window.scrollY;
  document.documentElement.style.overflow = "hidden";
  window.addEventListener("keydown", onKeydown);
  // Into the flow, off the link behind that opened it.
  panel.value?.focus({ preventScroll: true });
});
onBeforeUnmount(() => {
  document.documentElement.style.overflow = overflow;
  if (props.keepScroll)
    window.scrollTo({ top: scrollTop, behavior: "instant" });
  window.removeEventListener("keydown", onKeydown);
});

defineExpose({ focus: () => panel.value?.focus() });
</script>

<style scoped lang="scss">
.flow-sheet {
  position: fixed;
  inset: 0;
  z-index: 2400;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.5rem;
  background: rgba(5, 8, 9, 0.72);
}

.flow-sheet__panel {
  display: flex;
  flex-direction: column;
  width: min(100%, var(--flow-sheet-width));
  max-height: min(100%, 860px);
  border-radius: 22px;
  background: #ffffff;
  color: $wa-ink;
  box-shadow: 0 30px 80px rgba(0, 0, 0, 0.5);
  overflow: hidden;
  outline: none;
}

// A phone gets the whole screen, like an app's own setup.
@media (max-width: 599px) {
  .flow-sheet {
    padding: 0;
  }

  .flow-sheet__panel {
    width: 100%;
    height: 100%;
    max-height: none;
    border-radius: 0;
  }
}

.flow-sheet__bar {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem 1rem;
  padding-top: calc(0.75rem + env(safe-area-inset-top));
  border-bottom: 1px solid $wa-border;
}

.flow-sheet__icon {
  display: inline-flex;
  padding: 0.35rem;
  border-radius: 50%;
  color: $wa-ink-muted;
  cursor: pointer;

  &:hover,
  &:focus-visible {
    background: $wa-surface-light;
  }
}
</style>
