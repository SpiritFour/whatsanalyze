<template>
  <!-- A line of its own, so no other word in the title moves when this one
       changes. One grid cell holds every name at once, invisibly, so the line
       is as tall as the tallest of them should one wrap on a narrow phone. The names come from attributes through CSS, not text, so the
       heading still reads as a single sentence to search engines and screen
       readers. -->
  <span class="messenger-word">
    <span
      v-for="name in names"
      :key="`sizer-${name}`"
      class="messenger-word__sizer"
      :data-name="name"
      aria-hidden="true"
    ></span>
    <span class="messenger-word__current" :style="{ color: colors[index] }">
      {{ names[index] }}
    </span>
  </span>
</template>

<script>
export default {
  name: "MessengerWord",
  props: {
    // What the title says for each app, e.g. "WhatsApp Chat".
    names: { type: Array, required: true },
    colors: { type: Array, default: () => [] },
    index: { type: Number, default: 0 },
  },
};
</script>

<style lang="scss" scoped>
.messenger-word {
  display: grid;
  justify-items: center;
}

.messenger-word__sizer,
.messenger-word__current {
  grid-area: 1 / 1;
}

.messenger-word__sizer {
  visibility: hidden;

  &::before {
    content: attr(data-name);
  }
}

.messenger-word__current {
  display: inline-block;
}
</style>
