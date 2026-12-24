<template>
  <!-- The box comes from the parent (a height class); the heart fills it. -->
  <div ref="box" class="heart-cloud" role="img" :aria-label="label">
    <!-- Always the finished picture. -->
    <canvas
      ref="canvas"
      class="heart-cloud__canvas"
      :class="{ 'heart-cloud__canvas--waiting': falling }"
    ></canvas>
    <canvas
      v-if="falling"
      ref="stage"
      class="heart-cloud__canvas heart-cloud__stage"
      aria-hidden="true"
    ></canvas>
  </div>
</template>

<script>
import {
  drawHeartCloud,
  drawHeartCloudInSlices,
  nextTask,
  paintHeart,
  wordSprites,
} from "~/utils/heartCloudCanvas";
import { GLASS, heartPolygon } from "~/utils/heartCloud";
import { FALL_MS, fallSchedule, poseAt } from "~/utils/heartCloudFall";

/**
 * A word cloud in the shape of a heart, drawn on a canvas
 * (utils/heartCloudCanvas.js).
 *
 * Everything, the gradient included, is painted into the canvas. Drawn once
 * per size and data change, in the font of the page and its charts.
 *
 * With `animate` the words fall into place the first time the heart is seen.
 * That plays on a second canvas laid over the finished picture, which stays
 * hidden, not undrawn, until the last word has landed.
 */
export default {
  name: "HeartCloudCanvas",
  props: {
    /** [{ text, value }] */
    words: { type: Array, default: () => [] },
    maxWords: { type: Number, default: 80 },
    /** What a screen reader says the picture shows. */
    title: { type: String, default: "" },
    animate: { type: Boolean, default: false },
    /** Colours, as GLASS in utils/heartCloud.js. */
    look: { type: Object, default: () => GLASS },
  },
  /** The finished picture is on show: drawn, and the last word has landed. */
  emits: ["settled"],
  data() {
    return { width: 0, height: 0, falling: false };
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
  },
  mounted() {
    this.observer = new ResizeObserver(() => this.resize());
    this.observer.observe(this.$refs.box);
    this.resize();
  },
  beforeUnmount() {
    this.observer?.disconnect();
    this.stopFall();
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
    draw() {
      const canvas = this.$refs.canvas;
      if (!canvas || !this.width || !this.height) return;
      const { width, height } = this;
      const scale = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * scale;
      canvas.height = height * scale;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      // A new size or word list mid-fall: go straight to the new picture.
      this.stopFall();

      if (!this.words.length) return;
      const animate =
        this.animate &&
        !this.played &&
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (animate) {
        this.fall(ctx, scale);
        return;
      }
      drawHeartCloud(ctx, this.words, {
        width,
        height,
        maxWords: this.maxWords,
        look: this.look,
      });
      this.$emit("settled");
    },
    /**
     * The empty heart now, the words once it is in view. `finished`: the
     * context of the canvas below, which gets the whole picture meanwhile.
     */
    async fall(finished, scale) {
      const ticket = this.ticket;
      // Stopped, or drawn anew, since this fall began.
      const stopped = () => ticket !== this.ticket;
      this.falling = true;
      await this.$nextTick();
      if (stopped()) return;
      const stage = this.$refs.stage;
      const ctx = stage?.getContext("2d");
      if (!ctx) return this.stopFall();
      const { width, height } = this;
      stage.width = width * scale;
      stage.height = height * scale;
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      const heart = heartPolygon(width, height);
      paintHeart(ctx, heart, width, height, this.look);

      const layout = await drawHeartCloudInSlices(finished, this.words, {
        width,
        height,
        maxWords: this.maxWords,
        look: this.look,
        stopped,
      });
      if (!layout) return;
      const { words } = layout;
      await nextTask();
      if (stopped()) return;

      // Words that have landed are kept as one picture, so a frame only draws
      // the ones still moving.
      const landed = document.createElement("canvas");
      landed.width = stage.width;
      landed.height = stage.height;
      const landedCtx = landed.getContext("2d");
      landedCtx.setTransform(scale, 0, 0, scale, 0, 0);
      paintHeart(landedCtx, heart, width, height, this.look);

      const paint = wordSprites(words, scale);
      let moving = fallSchedule(words, height);
      let start = null;
      const frame = (now) => {
        start ??= now;
        const elapsed = now - start;
        const still = [];
        for (const item of moving) {
          if (elapsed >= item.delay + FALL_MS) {
            paint(landedCtx, item.word);
          } else {
            still.push(item);
          }
        }
        moving = still;
        if (!moving.length) {
          this.stopFall();
          this.$emit("settled");
          return;
        }
        ctx.clearRect(0, 0, width, height);
        ctx.drawImage(landed, 0, 0, width, height);
        for (const { word, delay } of moving) {
          if (elapsed <= delay) continue;
          paint(ctx, word, poseAt(elapsed - delay, word, height));
        }
        this.frame = requestAnimationFrame(frame);
      };
      this.sight = new IntersectionObserver(
        (entries) => {
          if (!entries.some((entry) => entry.isIntersecting)) return;
          this.sight.disconnect();
          this.played = true;
          this.frame = requestAnimationFrame(frame);
        },
        { threshold: 0.35 },
      );
      this.sight.observe(this.$refs.box);
    },
    stopFall() {
      this.ticket = (this.ticket || 0) + 1;
      this.sight?.disconnect();
      cancelAnimationFrame(this.frame);
      this.falling = false;
    },
  },
};
</script>

<style scoped>
.heart-cloud {
  position: relative;
  width: 100%;
  height: 100%;
}

.heart-cloud__canvas {
  display: block;
  width: 100%;
  height: 100%;
}

.heart-cloud__canvas--waiting {
  opacity: 0;
}

.heart-cloud__stage {
  position: absolute;
  inset: 0;
}

@media print {
  .heart-cloud__canvas--waiting {
    opacity: 1;
  }

  .heart-cloud__stage {
    display: none;
  }
}
</style>
