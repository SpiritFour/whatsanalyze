<template>
  <!-- Fixed to the viewport, so it lands in the middle of the downloaded
       summary image if html2canvas is allowed to see it. -->
  <div
    class="bottom-right"
    :class="{ 'is-first-screen': !scrolled }"
    data-html2canvas-ignore
  >
    <button
      type="button"
      class="tab"
      :aria-label="$t('writeUs')"
      @click="dialog = true"
    >
      <span class="rotate-text">{{ $t("writeUs") }}</span>
      <IconPencil class="rotate-image" />
    </button>

    <!-- Loaded only when asked for, so it costs other pages nothing. -->
    <LazyFeedbackDialog v-if="dialog" @close="dialog = false" />
  </div>
</template>

<script>
export default {
  data() {
    return {
      dialog: false,
      scrolled: false,
    };
  },
  mounted() {
    this.onScroll();
    window.addEventListener("scroll", this.onScroll, { passive: true });
  },
  beforeUnmount() {
    window.removeEventListener("scroll", this.onScroll);
  },
  methods: {
    onScroll() {
      this.scrolled = window.scrollY > 80;
    },
  },
};
</script>

<style scoped>
.bottom-right {
  position: fixed;
  right: 0;
  bottom: 10vh;
  z-index: 2;
}

.rotate-text {
  writing-mode: vertical-rl;
  transform: rotate(180deg);
}

.rotate-image {
  transform: rotate(-90deg);
}

/* A tab glued to the edge of the window, reading bottom-to-top. */
.tab {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.4rem;
  padding: 0.9rem 0.5rem;
  border: none;
  border-radius: 10px 0 0 10px;
  background: #00535f;
  color: #ffffff;
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.18);
  transition: background 0.2s ease;
}

.tab:hover {
  background: #0c808c;
}

/* A phone has no margin beside the page for the tab, so it lay over the
   text. There it is a small round button in the corner, and it waits for the
   first scroll, so the first screen is all the page's own. */
@media (max-width: 599px) {
  .is-first-screen .tab {
    visibility: hidden;
  }

  .bottom-right {
    right: 0.6rem;
    bottom: calc(0.6rem + env(safe-area-inset-bottom));
  }

  .rotate-text {
    display: none;
  }

  .rotate-image {
    transform: none;
  }

  .tab {
    justify-content: center;
    width: 40px;
    height: 40px;
    padding: 0;
    border-radius: 50%;
  }
}
</style>
