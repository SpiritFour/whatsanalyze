<template>
  <!-- The box comes from the parent (a height class); the cloud fills it. -->
  <div ref="box" class="cloud" role="img" :aria-label="label">
    <canvas ref="canvas" class="cloud__canvas"></canvas>
  </div>
</template>

<script>
import { inkFor } from "~/utils/chartTheme";
import { layoutCloud, wordColor } from "~/utils/wordCloud";

/**
 * A word or emoji cloud drawn on a canvas (layout in utils/wordCloud.js).
 *
 * A canvas, not SVG: the share button, the summary image (html2canvas) and
 * the PDF's capture all copy a canvas as it is, so the cloud looks the same
 * on screen, in a shared picture and on paper. Drawn once per size and data
 * change, without animation.
 */
export default {
  name: "CloudCanvas",
  props: {
    /** [{ text, value }] */
    words: { type: Array, default: () => [] },
    minFont: { type: Number, default: 10 },
    maxFont: { type: Number, default: 60 },
    fontFamily: { type: String, default: "sans-serif" },
    fontWeight: { type: [String, Number], default: 600 },
    colorWords: Boolean,
    /** Every n-th word stands on end; 0 for none. */
    rotateEvery: { type: Number, default: 0 },
    /** What a screen reader says the picture shows. */
    title: { type: String, default: "" },
  },
  data() {
    return { width: 0, height: 0 };
  },
  computed: {
    label() {
      const top = [...this.words]
        .sort((a, b) => b.value - a.value)
        .slice(0, 10)
        .map((word) => word.text)
        .join(", ");
      return this.title ? `${this.title}: ${top}` : top;
    },
  },
  watch: {
    words: "draw",
    colorWords: "draw",
  },
  mounted() {
    this.observer = new ResizeObserver(() => this.resize());
    this.observer.observe(this.$refs.box);
    this.resize();
  },
  beforeUnmount() {
    this.observer?.disconnect();
  },
  methods: {
    resize() {
      const box = this.$refs.box;
      if (!box) return;
      const width = Math.floor(box.clientWidth);
      const height = Math.floor(box.clientHeight);
      if (width === this.width && height === this.height) return;
      this.width = width;
      this.height = height;
      this.draw();
    },
    font(size) {
      return `${this.fontWeight} ${size}px ${this.fontFamily}`;
    },
    draw() {
      const canvas = this.$refs.canvas;
      if (!canvas || !this.width || !this.height) return;
      const scale = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = this.width * scale;
      canvas.height = this.height * scale;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      ctx.clearRect(0, 0, this.width, this.height);

      const measure = (text, size) => {
        ctx.font = this.font(size);
        const metrics = ctx.measureText(text);
        return {
          width: metrics.width,
          ascent: metrics.actualBoundingBoxAscent || size * 0.8,
          descent: metrics.actualBoundingBoxDescent || size * 0.2,
        };
      };
      const placed = layoutCloud(this.words, {
        width: this.width,
        height: this.height,
        minFont: this.minFont,
        maxFont: this.maxFont,
        measure,
        rotateEvery: this.rotateEvery,
      });

      const ink = this.colorWords && inkFor(canvas);
      // The share image puts the canvas on white. Keep a dark card behind
      // its light lettering when a browser extension recolours the page.
      if (ink.dark) {
        ctx.fillStyle = ink.surface;
        ctx.fillRect(0, 0, this.width, this.height);
      }
      ctx.textBaseline = "alphabetic";
      ctx.textAlign = "left";
      for (const word of placed) {
        ctx.save();
        ctx.font = this.font(word.size);
        ctx.fillStyle = this.colorWords
          ? wordColor(word.text, ink.dark)
          : "#111b21";
        ctx.translate(word.x + word.w / 2, word.y + word.h / 2);
        if (word.rotated) ctx.rotate(-Math.PI / 2);
        ctx.fillText(
          word.text,
          -word.textWidth / 2,
          (word.ascent - word.descent) / 2,
        );
        ctx.restore();
      }
    },
  },
};
</script>

<style scoped>
.cloud {
  position: relative;
  width: 100%;
  height: 100%;
}

.cloud__canvas {
  display: block;
  width: 100%;
  height: 100%;
}
</style>
