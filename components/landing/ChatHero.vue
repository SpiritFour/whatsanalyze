<template>
  <!-- The first screen of every page that takes a chat, laid out like the
       home page's: title, one privacy line, the upload box. A page that
       shows what it makes (a PDF page, a sample report) gives it as `side`:
       on a wide screen it stands to the right of the title and the box, on
       a narrow one it follows them. -->
  <LandingHero
    :class="['chat-hero', { 'chat-hero--side': $slots.side }]"
    :breadcrumbs="breadcrumbs"
    :title="title"
    :subtitle="subtitle"
  >
    <template v-if="$slots.title" #title>
      <slot name="title" />
    </template>
    <template v-if="$slots['after-title']" #after-title>
      <slot name="after-title" />
    </template>
    <div class="chat-hero__upload">
      <p
        class="chat-hero__privacy"
        :class="{ 'chat-hero__privacy--ai': privacy !== 'local' }"
      >
        <AppIcon name="mdi-lock-outline" size="12" color="#25d366" />
        <span class="mono-label">{{ privacyLine }}</span>
      </p>
      <slot />
      <slot name="after-upload" />
      <p v-if="note" class="chat-hero__note">{{ note }}</p>
    </div>
    <div v-if="$slots.side" class="chat-hero__side">
      <slot name="side" />
    </div>
  </LandingHero>
</template>

<script setup>
import { provide } from "vue";

const { t } = useI18n();
const props = defineProps({
  breadcrumbs: { type: Array, default: () => [] },
  title: { type: String, required: true },
  subtitle: { type: String, default: "" },
  // Under the box: price or account terms ("Free preview · No account").
  note: { type: String, default: "" },
  // "ai" on pages that offer the cloud reading next to the on-device one,
  // where "stays on your device" would be untrue.
  privacy: { type: String, default: "local" },
});

// The box's own privacy bar would say it a second time.
provide("chatHero", true);

const PRIVACY_LINES = {
  local: "uploadFlow.privateLine",
  ai: "uploadFlow.aiPrivateLine",
  // Done on the device, with cloud AI only for who asks for it (Wrapped).
  optionalAi: "uploadFlow.optionalAiPrivateLine",
  // Cloud only, like what-to-reply's paste box.
  cloud: "uploadFlow.cloudPrivateLine",
};
const privacyLine = computed(() =>
  t(PRIVACY_LINES[props.privacy] ?? PRIVACY_LINES.local),
);
</script>

<style lang="scss" scoped>
.chat-hero__upload {
  max-width: 640px;
  margin: 0 auto;
}

// "Upload directly" is for those who have the file already: on a pointer it
// shows when the box is hovered, out of the way at its bottom edge. On touch
// there is no hover, and tapping the box opens the file picker anyway.
.chat-hero__upload :deep(.chat-upload__direct) {
  position: absolute;
  left: 50%;
  bottom: 0.3rem;
  margin: 0;
  padding: 2px 8px;
  font-size: 0.75rem;
  white-space: nowrap;
  opacity: 0;
  transform: translateX(-50%);
  transition: opacity 0.2s ease;
}

.chat-hero__upload :deep(.chat-upload:hover .chat-upload__direct),
.chat-hero__upload :deep(.chat-upload:focus-within .chat-upload__direct) {
  opacity: 0.8;
}

@media (hover: hover) {
  .chat-hero__upload :deep(.chat-upload) {
    padding-bottom: max(clamp(0.8rem, 3vw, 2rem), 1.9rem);
  }
}

@media (hover: none) {
  .chat-hero__upload :deep(.chat-upload__direct) {
    display: none;
  }
}

.chat-hero__privacy {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin-bottom: 1rem;
  font-size: 0.75rem;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: $wa-ink-invert-faint;
  opacity: 0.7;
}

.chat-hero__note {
  margin-top: 1rem;
  font-size: 0.9rem;
  color: $wa-ink-invert-muted;
}

.chat-hero__side {
  margin-top: clamp(2rem, 5vw, 3.5rem);
}

// On a phone the upload and sample buttons sat below the first screen: on a
// 375×812 screen "Select Chat File" ended at 814px, while iOS Safari shows
// about 640px. The room comes from the padding, a short subtitle, the
// privacy line and the box's icon. Breadcrumbs stay in the page's
// structured data but leave the first screen.
// `.chat-hero.landing-hero` outranks LandingHero's own padding.
@media (max-width: 599px) {
  .chat-hero.landing-hero {
    padding-top: 1.75rem;
  }

  .chat-hero {
    :deep(.landing-hero__breadcrumbs) {
      display: none;
    }

    :deep(.landing-hero__title) {
      font-size: 1.9rem;
    }

    // The copy's children join the hero's own column, so the page's own
    // picture can follow the upload box.
    :deep(.landing-hero__inner) {
      display: flex;
      flex-direction: column;
    }

    :deep(.landing-hero__copy) {
      display: contents;
    }

    :deep(.landing-hero__visual) {
      display: contents;
    }

    .chat-hero__upload {
      width: 100%;
      margin-top: 1.1rem;
    }

    :deep(.landing-hero__subtitle) {
      margin-top: 0.6rem;
      font-size: 1rem;
    }

    :deep(.chat-upload__bubble) {
      width: 44px;
      height: 44px;
      margin-bottom: 0.6rem;
    }

    :deep(.chat-upload__actions) {
      margin-top: 1.1rem;
    }
  }

  .chat-hero__privacy {
    flex-wrap: nowrap;
    gap: 0.35rem;
    margin-bottom: 0.75rem;
    font-size: 0.65rem;
    white-space: nowrap;
  }

  // Longer than the local line in some languages: rather than run off a
  // 360px screen, the text wraps, with the lock in front of its first word.
  .chat-hero__privacy--ai {
    display: block;
    white-space: normal;
    text-align: center;

    > * {
      // Wrapped's base styles make an icon a block.
      display: inline-block;
      margin-right: 0.35rem;
      vertical-align: middle;
    }

    > span {
      display: inline;
      margin-right: 0;
    }
  }
}

// Tablets and small laptops: centred, with less room above the box, so the
// whole box is on the first screen.
@media (min-width: 600px) and (max-width: 1099px) {
  .chat-hero.landing-hero {
    padding-top: 2.5rem;
  }

  .chat-hero {
    :deep(.landing-hero__title) {
      font-size: clamp(2.4rem, 5vw, 3.2rem);
    }

    :deep(.landing-hero__subtitle) {
      margin-top: 1rem;
      font-size: 1.1rem;
    }

    :deep(.landing-hero__visual) {
      margin-top: 1.6rem;
    }
  }
}

// Laptops: on a 1280×720 screen "Analyze your chat now" ended at 792px. The
// title, the room above it and the gaps follow the screen's height, so a
// short laptop gets a tighter hero and a tall monitor keeps the full one.
@media (min-width: 1100px) {
  .chat-hero.landing-hero {
    padding-top: clamp(1.5rem, 4vh, 4rem);
  }

  .chat-hero {
    :deep(.landing-hero__title) {
      font-size: clamp(2.6rem, min(4.2vw, 6.5vh), 4.2rem);
    }

    :deep(.landing-hero__subtitle) {
      margin-top: 1rem;
      font-size: clamp(1.1rem, 2.6vh, 1.45rem);
    }

    :deep(.landing-hero__visual) {
      margin-top: clamp(1rem, 3vh, 3rem);
    }
  }
}
// Wide screens: the page's picture to the right; the title, the privacy
// line and the box, left-aligned, to its left. The box itself looks as it
// does everywhere else. The rows that hold the copy and the box take any
// height the picture adds, so the two stay together, centred beside it.
@media (min-width: 1000px) {
  .chat-hero.chat-hero--side {
    text-align: left;

    :deep(.landing-hero__inner) {
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
      column-gap: clamp(2rem, 5vw, 4rem);
    }

    :deep(.landing-hero__breadcrumbs) {
      grid-column: 1 / -1;
      justify-content: flex-start;
    }

    :deep(.landing-hero__copy) {
      grid-column: 1;
      grid-row: 2;
      align-self: end;
    }

    :deep(.landing-hero__visual) {
      display: contents;
    }

    :deep(.landing-hero__title) {
      margin: 0;
      font-size: clamp(2rem, min(3.4vw, 6vh), 3.1rem);
    }

    :deep(.landing-hero__subtitle) {
      margin: 1rem 0 0;
    }

    .chat-hero__upload {
      grid-column: 1;
      grid-row: 3;
      align-self: start;
      width: 100%;
      margin: clamp(1rem, 3vh, 1.75rem) 0 0;
    }

    .chat-hero__privacy {
      justify-content: flex-start;
    }

    .chat-hero__side {
      grid-column: 2;
      grid-row: 2 / span 2;
      align-self: center;
      margin-top: 0;
    }
  }
}
</style>
