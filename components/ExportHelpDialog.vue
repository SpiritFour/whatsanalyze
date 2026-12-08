<template>
  <v-dialog
    :model-value="true"
    :fullscreen="smAndDown"
    max-width="820"
    aria-labelledby="export-help-title"
    scrollable
    @update:model-value="close"
  >
    <v-card class="export-help wa-scope" data-testid="export-help">
      <header class="export-help__head">
        <h2 id="export-help-title" class="export-help__title">
          {{ $t("toolDropzone.exportHelp.title", { messenger: app.name }) }}
        </h2>
        <button
          type="button"
          class="export-help__close"
          :aria-label="$t('toolDropzone.exportHelp.close')"
          @click="close"
        >
          <v-icon size="22">mdi-close</v-icon>
        </button>
      </header>

      <v-card-text class="export-help__body">
        <p class="export-help__intro">
          {{ $t("toolDropzone.exportHelp.intro") }}
        </p>

        <ExportExplainer v-if="isWhatsApp" hide-cta />
        <MessengerExportSteps v-else :messenger="app" />

        <p class="export-help__remember">
          <v-icon size="18" color="#21a68d">mdi-folder-marker-outline</v-icon>
          <span>{{ $t("toolDropzone.exportHelp.remember") }}</span>
        </p>

        <details
          v-if="isWhatsApp"
          class="export-help__more"
          @toggle="trackCantFind"
        >
          <summary>{{ $t("toolDropzone.exportHelp.cantFind") }}</summary>
          <ul>
            <li>{{ $t("toolDropzone.exportHelp.tipIphone") }}</li>
            <li>{{ $t("toolDropzone.exportHelp.tipUnzipped") }}</li>
            <li>{{ $t("toolDropzone.exportHelp.tipAndroid") }}</li>
            <li>{{ $t("toolDropzone.exportHelp.tipComputer") }}</li>
          </ul>
        </details>
      </v-card-text>

      <footer class="export-help__foot">
        <button type="button" class="export-help__pick" @click="pick">
          <v-icon size="18">mdi-file-upload-outline</v-icon>
          {{ $t("toolDropzone.selectFile") }}
        </button>
      </footer>
    </v-card>
  </v-dialog>
</template>

<script>
import { useDisplay } from "vuetify";
import { analyticsSite } from "~/composables/useAnalytics";
import { SUPPORTED_MESSENGERS } from "~/utils/messengers/supported";

/**
 * The export steps, opened from the upload box itself, so a visitor who
 * doesn't have the file yet learns how to get it without leaving the box.
 * "Select Chat File" closes it and opens the file picker in the same tap.
 */
export default {
  name: "ExportHelpDialog",
  props: {
    // An entry of SUPPORTED_MESSENGERS; WhatsApp when not given.
    messenger: { type: Object, default: null },
    // Where the upload box is, for analytics: "home", "pwa".
    source: { type: String, default: "home" },
  },
  emits: ["close", "pick"],
  setup() {
    const { smAndDown } = useDisplay();
    return { smAndDown };
  },
  data() {
    return { cantFindTracked: false };
  },
  computed: {
    app() {
      return this.messenger || SUPPORTED_MESSENGERS[0];
    },
    isWhatsApp() {
      return this.app.id === "whatsapp";
    },
  },
  methods: {
    close() {
      this.$emit("close");
    },
    pick() {
      analyticsSite.exportHelp("pick", this.app.id, this.source);
      // Synchronous, so the file picker still opens inside this tap: iOS
      // Safari ignores a picker opened after the gesture has ended.
      this.$emit("pick");
    },
    trackCantFind(event) {
      if (!event.target.open || this.cantFindTracked) return;
      this.cantFindTracked = true;
      analyticsSite.exportHelp("cant_find", this.app.id, this.source);
    },
  },
};
</script>

<style lang="scss" scoped>
.export-help {
  display: flex;
  flex-direction: column;
  background: $wa-surface-white;
  color: $wa-ink;
}

.export-help__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 1rem 1.25rem;
  border-bottom: 1px solid $wa-border;
}

.export-help__title {
  margin: 0;
  font-size: clamp(1.1rem, 3vw, 1.35rem);
  font-weight: 700;
  letter-spacing: -0.01em;
}

.export-help__close {
  display: inline-flex;
  padding: 0.4rem;
  border-radius: 50%;
  color: $wa-ink-muted;
  &:hover,
  &:focus-visible {
    background: $wa-surface-light;
  }
}

.export-help__body {
  padding: 1rem 1.25rem 1.5rem !important;
  // v-card-text spaces its letters out; the rest of the site doesn't.
  letter-spacing: normal !important;
}

.export-help__intro {
  margin: 0 0 1rem;
  color: $wa-ink-muted;
}

.export-help__remember {
  display: flex;
  align-items: flex-start;
  gap: 0.5rem;
  max-width: 44rem;
  margin: 1.5rem auto 0;
  padding: 0.75rem 1rem;
  border-radius: $wa-radius-sm;
  background: $wa-accent-soft;
  font-size: 0.95rem;
}

.export-help__more {
  max-width: 44rem;
  margin: 1rem auto 0;
  font-size: 0.95rem;

  summary {
    cursor: pointer;
    font-weight: 600;
    color: $wa-accent-dark;
  }

  ul {
    margin: 0.6rem 0 0;
    padding-inline-start: 1.2rem;
  }

  li + li {
    margin-top: 0.4rem;
  }
}

.export-help__foot {
  display: flex;
  justify-content: center;
  padding: 0.85rem 1.25rem calc(0.85rem + env(safe-area-inset-bottom));
  border-top: 1px solid $wa-border;
  background: $wa-surface-white;
}

.export-help__pick {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  width: min(100%, 22rem);
  padding: 0.85em 1.8em;
  border-radius: $wa-radius-pill;
  background: $wa-accent;
  color: $wa-surface-white;
  font-weight: 600;
  box-shadow: $wa-shadow-accent;
  &:hover,
  &:focus-visible {
    background: $wa-accent-light;
  }
}
</style>
