<template>
  <div class="wa-scope text-center">
    <div
      :class="
        isSimple
          ? ''
          : 'rounded-token-lg border border-solid border-[rgba(29,29,31,0.08)] bg-wa-surface-white p-6 shadow-card md:p-8'
      "
    >
      <h3
        v-if="!isSimple"
        class="m-0 text-xl font-bold text-wa-ink md:text-2xl"
      >
        {{ $t("downloadAllGraphs") }}
      </h3>
      <p v-if="!isSimple" class="m-0 mb-6 mt-2 text-sm text-wa-ink-muted">
        {{ $t("shareWithFriends") }}
      </p>

      <v-dialog v-model="dialog" width="600">
        <template #activator="{ props: activatorProps }">
          <UiButton
            :loading="loading"
            size="lg"
            v-bind="activatorProps"
            @click="download"
          >
            <IconDownload v-if="!loading" />
            {{ $t("downloadResults") }}
          </UiButton>
        </template>

        <v-card class="wa-scope relative rounded-token-lg">
          <button
            type="button"
            class="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full text-lg text-wa-ink-faint hover:bg-[rgba(29,29,31,0.06)] hover:text-wa-ink"
            :aria-label="$t('closeButton')"
            @click="dialog = false"
          >
            ✕
          </button>

          <div class="px-7 py-7 text-left">
            <h3 class="m-0 pr-8 text-xl font-bold text-wa-ink">
              {{ imageUrl ? $t("imageReady") : $t("didWeMake") }}
            </h3>
            <p v-if="!imageUrl" class="m-0 mt-1 text-sm text-wa-ink-muted">
              {{ $t("getResults") }}
            </p>

            <!-- Rendering. A CSS transform animation, so it keeps turning
                 while html2canvas holds the page. -->
            <div
              v-if="loading"
              class="mt-6 flex justify-center"
              role="status"
              data-testid="image-loading"
            >
              <span class="download-popup__spinner" aria-hidden="true" />
              <span class="sr-only">{{ $t("didWeMake") }}</span>
            </div>

            <p
              v-else-if="failed"
              class="m-0 mt-4 text-sm font-semibold text-[#cf4a30]"
              role="alert"
            >
              {{ $t("imageFailed") }}
            </p>

            <!-- Ready. Saving is a tap of its own: iOS only downloads or
                 opens the share sheet from a tap, and the render outlasts the
                 one that started it. The preview can be long-pressed too. -->
            <div v-else-if="imageUrl" class="mt-4 flex flex-col gap-4">
              <img
                :src="imageUrl"
                alt=""
                class="download-popup__preview"
                data-testid="image-preview"
              />
              <UiButton size="lg" data-testid="image-save" @click="save">
                <IconDownload />
                {{ $t("saveImage") }}
              </UiButton>
            </div>

            <!-- Optional: the image is free, a donation is a thank-you. -->
            <div
              class="mt-6 flex flex-wrap items-center justify-between gap-3 border-0 border-t border-solid border-[rgba(29,29,31,0.08)] pt-5 text-sm text-wa-ink-muted"
            >
              <span>{{ $t("buyUsCoffee") }}</span>
              <form
                ref="paypalForm"
                action="https://www.paypal.com/donate"
                method="post"
                target="_blank"
              >
                <input
                  name="hosted_button_id"
                  type="hidden"
                  value="EPCYG8WEF289G"
                />
                <UiButton variant="secondary" size="sm" @click="donate">
                  {{ $t("donateWithPaypal") }}
                </UiButton>
              </form>
            </div>
          </div>
        </v-card>
      </v-dialog>

      <!-- The other way of sharing results. It sits here rather than in a card
           of its own: both answers to "how do I show someone this" belong in
           the same place. -->
      <div v-if="$slots.secondary && !isSimple" class="mt-6">
        <slot name="secondary" />
      </div>

      <!-- Hidden on a shared analysis: the PDF is built from the chat, and
           the section this jumps to is not on that page. -->
      <div v-if="!isSimple && !hidePdfLink" class="mt-8">
        <p class="m-0 mb-3 text-sm text-wa-ink-muted">
          {{ $t("lookingFor") }}
          <b class="text-wa-ink">{{ $t("pdfDownload") }}</b
          >?
        </p>
        <UiButton variant="secondary" @click="jumpToPdfDownload">
          {{ $t("goToPDF") }}
          <span aria-hidden="true">&rarr;</span>
        </UiButton>
      </div>
    </div>
  </div>
</template>

<script>
import html2canvas from "html2canvas";
import { scrollTo } from "~/utils/scroll";
import { analyticsChat, analyticsSite } from "~/composables/useAnalytics";
import {
  canvasToPngBlob,
  downloadBlob,
  isIos,
  safeCanvasScale,
  saveImage,
} from "~/utils/image/encodePng";
import { composeSummary, measureSummary } from "~/utils/summaryLayout";

export default {
  name: "DownloadPopup",
  props: {
    chat: { type: Object },
    isSimple: { default: false, type: Boolean },
    hidePdfLink: { type: Boolean, default: false },
  },
  data() {
    return {
      dialog: false,
      loading: false,
      failed: false,
      // The finished image, kept so "Save image" can hand it over again.
      imageBlob: null,
      imageUrl: "",
      suffix: this.isSimple ? "-top" : "",
    };
  },
  computed: {
    fileName() {
      const names = (this.chat?.messagesPerPerson || [])
        .slice(0, 2)
        .map((person) => person.name)
        .join("-");
      return "whatsanalyze.com-results-" + names + ".png";
    },
  },
  watch: {
    // An image of the previous chat must not be offered for the next one.
    chat() {
      this.clearImage();
    },
  },
  beforeUnmount() {
    this._unmounted = true;
    if (this._downloadTimer) {
      clearTimeout(this._downloadTimer);
      this._downloadTimer = null;
    }
    this.clearImage();
  },
  methods: {
    clearImage() {
      if (this.imageUrl) URL.revokeObjectURL(this.imageUrl);
      this.imageUrl = "";
      this.imageBlob = null;
    },
    download: function () {
      if (this.loading) return;
      this.clearImage();
      this.failed = false;
      this.loading = true;
      analyticsChat.download("chart_image", "graphs");
      // Long enough for the dialog and its spinner to be painted before
      // html2canvas takes the page.
      this._downloadTimer = setTimeout(async () => {
        this._downloadTimer = null;
        try {
          const target = document.querySelector("#download-graphs");
          // The user can navigate away during the delay, unmounting
          // #download-graphs.
          if (this._unmounted || !target) return;

          let additionalHeight = 0;
          document
            .querySelectorAll(".additional-height")
            .forEach((a) => (additionalHeight += a.clientHeight));

          let negativeHeight = 0;
          document
            .querySelectorAll("[remove-height-in-html2-canvas]")
            .forEach((a) => (negativeHeight -= a.clientHeight));

          const height =
            target.clientHeight + additionalHeight + negativeHeight;

          // On a phone the cards are one long column; they are re-packed
          // into columns afterwards so the image is not a thin strip.
          const repack = window.matchMedia("(max-width: 767px)").matches;
          const scale = safeCanvasScale(
            target.clientWidth,
            height,
            Math.min(window.devicePixelRatio || 1, 2),
          );
          let summary = null;

          const renderedCanvas = await html2canvas(target, {
            scrollX: 0,
            scrollY: -window.scrollY,
            height,
            // Under iOS's canvas size limit, past which the image is blank.
            scale,
            logging: false,
            useCORS: true,
            backgroundColor: "#ffffff",
            onclone: function (clonedDoc) {
              if (clonedDoc.documentElement) {
                clonedDoc.documentElement.style.backgroundColor = "#ffffff";
              }
              if (clonedDoc.body) {
                clonedDoc.body.style.backgroundColor = "#ffffff";
              }
              let nonVisibleStuff = clonedDoc.querySelectorAll(
                ".only-visible-to-html2canvas",
              );
              nonVisibleStuff.forEach((y) => (y.style.display = "block"));
              if (repack) {
                summary = measureSummary(
                  clonedDoc.querySelector("#download-graphs"),
                );
              }
              return clonedDoc;
            },
          });

          if (this._unmounted) return;

          let image = renderedCanvas;
          if (summary) {
            try {
              image = composeSummary(renderedCanvas, summary, scale);
            } catch (err) {
              // The straight capture is still a usable picture.
              console.error("Could not re-pack the summary image", err);
            }
          }
          // Let go of the canvas memory now; iOS counts it against the page.
          if (image !== renderedCanvas) {
            renderedCanvas.width = renderedCanvas.height = 0;
          }

          // PNG encoding happens in a Web Worker (utils/image/encodePng).
          const blob = await canvasToPngBlob(image);
          image.width = image.height = 0;
          if (this._unmounted) return;

          this.imageBlob = blob;
          this.imageUrl = URL.createObjectURL(blob);

          // Elsewhere the file just arrives. iOS needs the tap on "Save
          // image": a download started this long after the click shows its
          // prompt and then never delivers the file.
          if (!isIos()) downloadBlob(blob, this.fileName);
        } catch (err) {
          console.error("Failed to render download canvas", err);
          this.failed = true;
        } finally {
          this.loading = false;
        }
      }, 400);
    },
    save() {
      if (this.imageBlob) void saveImage(this.imageBlob, this.fileName);
    },
    donate() {
      this.paypalButtonPressed();
      this.$refs.paypalForm.submit();
    },
    paypalButtonPressed() {
      analyticsSite.donateClicked("results_download");
    },
    jumpToPdfDownload() {
      analyticsSite.jumpToUpload("pdf_download_cta");
      scrollTo("#payButton", { offset: 100 });
    },
  },
};
</script>

<style scoped>
.download-popup__spinner {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: 4px solid rgba(33, 166, 141, 0.2);
  border-top-color: #21a68d;
  animation: download-popup-spin 0.8s linear infinite;
  will-change: transform;
}

@keyframes download-popup-spin {
  to {
    transform: rotate(360deg);
  }
}

.download-popup__preview {
  display: block;
  width: 100%;
  max-height: 45vh;
  object-fit: contain;
  object-position: top;
  border-radius: 12px;
  border: 1px solid rgba(29, 29, 31, 0.08);
  background: #f5f5f7;
}
</style>
