<template>
  <!-- What a transcribed voice note looks like in the chat: made up, and
       said to be. -->
  <figure class="voice-preview" data-testid="voice-preview">
    <div
      v-for="note in NOTES"
      :key="note.id"
      class="voice-preview__bubble"
      :class="{ 'voice-preview__bubble--own': note.own }"
    >
      <span class="voice-preview__name">{{ note.name }}</span>
      <span class="voice-preview__audio" aria-hidden="true">
        <span class="voice-preview__play">
          <AppIcon name="mdi-play" size="18" />
        </span>
        <span class="voice-preview__wave">
          <i
            v-for="(height, index) in WAVE"
            :key="index"
            :style="{ height: `${height}%` }"
          />
        </span>
        <span class="voice-preview__time">{{ note.length }}</span>
      </span>
      <span class="voice-preview__text">{{
        t(`voicePage.example.${note.id}`)
      }}</span>
    </div>
    <figcaption class="voice-preview__caption mono-label">
      {{ t("exampleDataLabel") }}
    </figcaption>
  </figure>
</template>

<script setup>
const { t } = useI18n();
const NOTES = [
  { id: "first", name: "Emma", length: "0:07" },
  { id: "second", name: "Leo", length: "0:05", own: true },
];
const WAVE = [
  30, 55, 80, 45, 95, 60, 35, 70, 100, 50, 75, 40, 65, 90, 55, 30, 60, 85, 45,
  70, 35, 50, 25, 40,
];
</script>

<style lang="scss" scoped>
.voice-preview {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  max-width: 440px;
  margin: 0 auto;
  text-align: start;
}

.voice-preview__bubble {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  width: 88%;
  padding: 0.75rem 1rem;
  border-radius: 4px 18px 18px;
  background: #1f2c33;
  color: #f5f5f7;
  box-shadow: 0 16px 36px rgba(0, 0, 0, 0.35);
}

.voice-preview__bubble--own {
  align-self: flex-end;
  border-radius: 18px 4px 18px 18px;
  background: #005c4b;
}

.voice-preview__name {
  color: #60d8bd;
  font-size: 0.8rem;
  font-weight: 700;
}

.voice-preview__audio {
  display: flex;
  align-items: center;
  gap: 0.6rem;
}

.voice-preview__play {
  display: grid;
  flex: none;
  place-items: center;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: #25d366;
  color: #0d1418;
}

.voice-preview__wave {
  display: flex;
  flex: 1;
  align-items: center;
  gap: 3px;
  height: 28px;

  i {
    flex: 1;
    max-width: 4px;
    border-radius: 2px;
    background: rgba(245, 245, 247, 0.55);
  }
}

.voice-preview__time {
  color: rgba(245, 245, 247, 0.7);
  font-size: 0.75rem;
  font-variant-numeric: tabular-nums;
}

.voice-preview__text {
  padding-top: 0.5rem;
  border-top: 1px solid rgba(245, 245, 247, 0.15);
  line-height: 1.45;
}

.voice-preview__caption {
  color: rgba(245, 245, 247, 0.6);
  font-size: 0.7rem;
  text-align: center;
}
</style>
