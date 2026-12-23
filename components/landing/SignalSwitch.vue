<template>
  <!-- The move this page is about: from WhatsApp to Signal, with the old chat
       kept as a PDF on the way. The apps' own logos, the rest drawn here. -->
  <div class="signal-switch" data-testid="signal-switch" aria-hidden="true">
    <div class="signal-switch__app signal-switch__app--from">
      <span class="signal-switch__face">😈</span>
      <span class="signal-switch__tile" :style="{ background: whatsapp.color }">
        <svg viewBox="0 0 24 24"><path :d="whatsapp.logo" /></svg>
      </span>
      <span class="signal-switch__name">WhatsApp</span>
    </div>

    <div class="signal-switch__way">
      <span class="signal-switch__page">
        <span class="signal-switch__bubble" />
        <span class="signal-switch__bubble signal-switch__bubble--own" />
        <span class="signal-switch__bubble signal-switch__bubble--short" />
        <span class="signal-switch__bubble signal-switch__bubble--own" />
        <span class="signal-switch__badge">PDF</span>
      </span>
      <svg class="signal-switch__arrow" viewBox="0 0 120 24">
        <path d="M4 12h106M100 4l10 8-10 8" />
      </svg>
    </div>

    <div class="signal-switch__app signal-switch__app--to">
      <span class="signal-switch__face">😇</span>
      <span class="signal-switch__tile" :style="{ background: signal.color }">
        <svg viewBox="0 0 24 24"><path :d="signal.logo" /></svg>
      </span>
      <span class="signal-switch__name">Signal</span>
    </div>
  </div>
</template>

<script setup>
import { getSupportedMessenger } from "~/utils/messengers/supported";

const whatsapp = getSupportedMessenger("whatsapp");
const signal = getSupportedMessenger("signal");
</script>

<style lang="scss" scoped>
.signal-switch {
  // Sizes follow the picture's own width, so it is one drawing at any size.
  container-type: inline-size;
  position: relative;
  display: grid;
  grid-template-columns: 1fr 0.9fr 1fr;
  align-content: center;
  align-items: center;
  width: 100%;
  max-width: 560px;
  aspect-ratio: 16 / 9;
  margin: 0 auto;
  overflow: hidden;
  border: 1px solid rgba(245, 245, 247, 0.12);
  border-radius: $wa-radius-lg;
  background:
    radial-gradient(
      circle at 12% 50%,
      rgba(37, 211, 102, 0.32),
      transparent 48%
    ),
    radial-gradient(
      circle at 88% 50%,
      rgba(59, 118, 240, 0.42),
      transparent 48%
    ),
    #11201f;
  box-shadow: 0 24px 50px rgba(0, 0, 0, 0.45);
}

.signal-switch__app {
  position: relative;
  top: 2.5cqw;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 3cqw;
}

.signal-switch__tile {
  display: grid;
  place-items: center;
  width: 22cqw;
  height: 22cqw;
  border-radius: 5.5cqw;
  box-shadow: 0 2cqw 5cqw rgba(0, 0, 0, 0.4);

  svg {
    width: 62%;
    height: 62%;
    fill: #ffffff;
  }
}

.signal-switch__app--from .signal-switch__tile {
  transform: rotate(-6deg);
}

.signal-switch__app--to .signal-switch__tile {
  transform: rotate(4deg);
}

.signal-switch__face {
  position: absolute;
  top: -8cqw;
  right: 1.5cqw;
  z-index: 1;
  font-size: 13cqw;
  line-height: 1;
  filter: drop-shadow(0 1cqw 1.5cqw rgba(0, 0, 0, 0.4));
}

.signal-switch__app--from .signal-switch__face {
  right: auto;
  left: 1.5cqw;
}

.signal-switch__name {
  color: #f5f5f7;
  font-size: 4.2cqw;
  font-weight: 700;
}

.signal-switch__way {
  position: relative;
  top: 2.5cqw;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 3cqw;
}

.signal-switch__page {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 1.6cqw;
  width: 18cqw;
  height: 24cqw;
  padding: 2.4cqw 2cqw;
  border-radius: 1.6cqw;
  background: #ffffff;
  box-shadow: 0 2cqw 5cqw rgba(0, 0, 0, 0.45);
}

.signal-switch__bubble {
  width: 70%;
  height: 2.8cqw;
  border-radius: 1.2cqw;
  background: #e4e6e8;
}

.signal-switch__bubble--own {
  align-self: flex-end;
  background: #b9efc6;
}

.signal-switch__bubble--short {
  width: 48%;
}

.signal-switch__badge {
  position: absolute;
  right: -3cqw;
  bottom: 2cqw;
  padding: 0.8cqw 2cqw;
  border-radius: 1.2cqw;
  background: #dd2c00;
  color: #ffffff;
  font-size: 3.6cqw;
  font-weight: 800;
  line-height: 1.2;
}

.signal-switch__arrow {
  width: 22cqw;
  fill: none;
  stroke: #f5f5f7;
  stroke-width: 5;
  stroke-linecap: round;
  stroke-linejoin: round;
}

// Right to left, the way runs from the right: so do the arrow and the light.
[dir="rtl"] .signal-switch {
  background:
    radial-gradient(
      circle at 88% 50%,
      rgba(37, 211, 102, 0.32),
      transparent 48%
    ),
    radial-gradient(
      circle at 12% 50%,
      rgba(59, 118, 240, 0.42),
      transparent 48%
    ),
    #11201f;
}

[dir="rtl"] .signal-switch__arrow {
  transform: scaleX(-1);
}
</style>
