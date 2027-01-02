<template>
  <!-- The export steps for one messenger: the second step of the upload
       flow (components/UploadFlow.vue). WhatsApp has its own illustrated
       explainer; the other apps a numbered list per platform. -->
  <div class="export-help" data-testid="export-help">
    <p class="export-help__intro">
      {{
        $t(
          isWhatsApp
            ? "toolDropzone.exportHelp.intro"
            : "toolDropzone.exportHelp.introOther",
        )
      }}
    </p>

    <!-- Before the steps: Meta takes long to make an export, and an HTML one
         has to be asked for again -->
    <p
      v-if="needsJson"
      class="export-help__format"
      data-testid="export-help-json"
    >
      <AppIcon name="mdi-alert-circle-outline" size="18" color="#b45309" />
      <span>{{ $t("toolDropzone.exportHelp.jsonFormat") }}</span>
    </p>

    <ExportExplainer v-if="isWhatsApp" hide-cta :skip-install="skipInstall" />
    <div v-else-if="guide" class="export-help__guide">
      <div v-if="platforms.length > 1" class="export-help__tabs" role="tablist">
        <button
          v-for="option in platforms"
          :key="option"
          type="button"
          role="tab"
          class="export-help__tab"
          :class="{ 'is-active': option === platform }"
          :aria-selected="option === platform"
          @click="platform = option"
        >
          {{ $t(`toolDropzone.exportHelp.platforms.${option}`) }}
        </button>
      </div>
      <p v-else-if="platform !== 'any'" class="export-help__platform">
        {{ $t(`toolDropzone.exportHelp.platforms.${platform}`) }}
      </p>
      <ol class="export-help__steps" data-testid="export-help-steps">
        <li v-for="step in stepCount" :key="`${platform}-${step}`">
          <!-- The sites a step names open in a new tab -->
          <template
            v-for="(part, i) in withLinks(
              $t(
                `toolDropzone.exportHelp.guides.${guide}.${platform}.${step - 1}`,
              ),
            )"
            :key="i"
          >
            <a
              v-if="part.href"
              :href="part.href"
              target="_blank"
              rel="noopener"
              class="export-help__link"
              >{{ part.text }}</a
            >
            <template v-else>{{ part.text }}</template>
          </template>
        </li>
      </ol>
    </div>
    <MessengerExportSteps v-else :messenger="app" />

    <p class="export-help__remember">
      <AppIcon name="mdi-folder-marker-outline" size="18" color="#21a68d" />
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
  </div>
</template>

<script>
import { analyticsSite } from "~/composables/useAnalytics";
import {
  defaultPlatform,
  EXPORT_HELP_GUIDES,
  exportHelpGuide,
  stepWithLinks,
} from "~/utils/messengers/exportHelp";
import { SUPPORTED_MESSENGERS } from "~/utils/messengers/supported";

export default {
  name: "ExportHelpSteps",
  props: {
    // An entry of SUPPORTED_MESSENGERS; WhatsApp when not given.
    messenger: { type: Object, default: null },
    // Where the upload box is, for analytics: "home", "tool_pdf".
    source: { type: String, default: "home" },
    // On Android, without installing this site first ("question first").
    skipInstall: { type: Boolean, default: false },
  },
  data() {
    return { cantFindTracked: false, platform: null };
  },
  computed: {
    app() {
      return this.messenger || SUPPORTED_MESSENGERS[0];
    },
    isWhatsApp() {
      return this.app.id === "whatsapp";
    },
    guide() {
      return exportHelpGuide(this.app.id);
    },
    needsJson() {
      return ["facebook", "instagram"].includes(this.guide);
    },
    platforms() {
      return this.guide ? Object.keys(EXPORT_HELP_GUIDES[this.guide]) : [];
    },
    stepCount() {
      return this.guide ? EXPORT_HELP_GUIDES[this.guide][this.platform] : 0;
    },
  },
  created() {
    // Shown after a tap, so this only ever runs in the browser.
    if (this.guide) {
      this.platform = defaultPlatform(
        this.platforms,
        globalThis.navigator?.userAgent,
      );
    }
  },
  methods: {
    withLinks: stepWithLinks,
    trackCantFind(event) {
      if (!event.target.open || this.cantFindTracked) return;
      this.cantFindTracked = true;
      analyticsSite.exportHelp("cant_find", this.app.id, this.source);
    },
  },
};
</script>

<style lang="scss" scoped>
.export-help__intro {
  margin: 0 0 1rem;
  color: $wa-ink-muted;
}

.export-help__guide {
  max-width: 44rem;
  margin-inline: auto;
}

.export-help__tabs {
  display: flex;
  width: fit-content;
  gap: 0.25rem;
  padding: 0.25rem;
  margin: 0 auto 1rem;
  border-radius: $wa-radius-pill;
  background: $wa-surface-light;
  border: 1px solid $wa-border;
}

.export-help__tab {
  padding: 0.45rem 1.1rem;
  border-radius: $wa-radius-pill;
  font-weight: 600;
  color: $wa-ink-muted;

  &.is-active {
    background: $wa-accent;
    color: $wa-surface-white;
  }
}

.export-help__platform {
  margin: 0 0 0.75rem;
  font-weight: 700;
}

.export-help__link {
  color: #157a67;
  font-weight: 600;
  text-decoration: underline;
  text-underline-offset: 2px;
  overflow-wrap: anywhere;
}

.export-help__steps {
  margin: 0;
  padding: 0;
  list-style: none;
  counter-reset: export-step;

  li {
    position: relative;
    padding-block: 0.55rem;
    padding-inline-start: 2.4rem;
    counter-increment: export-step;
    line-height: 1.5;

    &::before {
      content: counter(export-step);
      position: absolute;
      inset-inline-start: 0;
      top: 0.5rem;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 1.7rem;
      height: 1.7rem;
      border-radius: 50%;
      background: $wa-accent-soft;
      color: $wa-accent-dark;
      font-size: 0.85rem;
      font-weight: 700;
    }
  }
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

.export-help__format {
  display: flex;
  align-items: flex-start;
  gap: 0.5rem;
  max-width: 44rem;
  margin: 0 auto 1rem;
  padding: 0.75rem 1rem;
  border-radius: $wa-radius-sm;
  background: #fff7ed;
  font-weight: 600;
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
</style>
