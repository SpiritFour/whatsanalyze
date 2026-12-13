<template>
  <!-- A modal on the native <dialog>: the browser handles focus, Escape and
       the top layer. A click on the backdrop closes it. In <body>, so a
       screenshot of the section it is opened from never includes it. -->
  <Teleport to="body">
    <dialog
      ref="el"
      class="ui-dialog"
      :style="{ width: `${width}px` }"
      @close="$emit('update:modelValue', false)"
      @click.self="el.close()"
    >
      <slot v-if="modelValue" />
    </dialog>
  </Teleport>
</template>

<script setup>
import { onMounted, ref, watch } from "vue";

const props = defineProps({
  modelValue: { type: Boolean, default: false },
  width: { type: [Number, String], default: 500 },
});
defineEmits(["update:modelValue"]);

const el = ref(null);
const sync = () => {
  if (!el.value) return;
  if (props.modelValue && !el.value.open) el.value.showModal();
  else if (!props.modelValue && el.value.open) el.value.close();
};
onMounted(sync);
watch(() => props.modelValue, sync, { flush: "post" });
</script>

<style>
.ui-dialog {
  margin: auto;
  max-width: calc(100% - 48px);
  max-height: calc(100% - 48px);
  padding: 0;
  border: 0;
  background: transparent;
  overflow: auto;
}

.ui-dialog::backdrop {
  background: rgba(0, 0, 0, 0.32);
}

html:has(.ui-dialog[open]) {
  overflow: hidden;
}
</style>
