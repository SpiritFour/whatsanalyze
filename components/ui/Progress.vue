<template>
  <!-- A thin bar: `value` (0-100) fills it, no value runs it indeterminate. -->
  <div
    role="progressbar"
    aria-valuemin="0"
    aria-valuemax="100"
    :aria-valuenow="value ?? undefined"
    class="relative h-1 overflow-hidden rounded-full bg-[rgba(33,166,141,0.25)]"
  >
    <div
      class="absolute inset-y-0 left-0 rounded-full bg-[#21a68d]"
      :class="value == null ? 'ui-progress--run w-2/5' : 'transition-[width]'"
      :style="value == null ? undefined : { width: `${value}%` }"
    ></div>
  </div>
</template>

<script setup>
defineProps({ value: { type: Number, default: undefined } });
</script>

<style>
.ui-progress--run {
  animation: ui-progress 1.4s ease-in-out infinite;
}

@keyframes ui-progress {
  from {
    transform: translateX(-100%);
  }
  to {
    transform: translateX(250%);
  }
}
</style>
