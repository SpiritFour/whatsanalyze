<template>
  <section class="share" aria-labelledby="share-title">
    <h3 id="share-title" class="share__title">
      {{ t("toolsAi.shareTitle") }}
    </h3>
    <p>
      {{ card ? t("toolsAi.shareTextCard") : t("toolsAi.shareTextPlain") }}
    </p>

    <!-- Pro: the card the link shows as its preview. Drawn as soon as the
         reading is there; the rough versions show while it is drawn. -->
    <template v-if="card">
      <div v-if="shown" class="share__frame">
        <img
          class="share__image"
          :class="{ 'share__image--rough': busy }"
          :src="shown"
          :alt="
            busy
              ? t('toolsAi.shareDrawing')
              : t('toolsAi.imageAlt', { vibe: report.insights.vibe })
          "
          width="1080"
          height="1620"
        />
        <span v-if="busy" class="share__drawing" aria-hidden="true">
          {{ t("toolsAi.shareDrawing") }}
        </span>
      </div>
      <!-- At low quality the model rarely sends a rough version first: an
           empty frame filling up instead, so the wait shows progress -->
      <div
        v-else-if="busy"
        class="share__frame share__frame--waiting"
        role="status"
        :aria-label="t('toolsAi.shareDrawing')"
      >
        <span class="share__progress" />
      </div>
    </template>

    <!-- One action on every device: the link. The card travels as its
         preview, not as a file. -->
    <UiButton :loading="!prepared" :disabled="!prepared" @click="share">
      {{ canNativeShare ? t("toolsAi.shareButton") : t("toolsAi.shareCopy") }}
    </UiButton>
    <p v-if="statusKey" class="share__done" role="status">
      {{ t(statusKey) }}
    </p>

    <div
      v-if="card && (canTryAnother || limitHint || retry)"
      class="share__side"
    >
      <button
        v-if="retry"
        type="button"
        class="share__link"
        @click="create('button')"
      >
        {{ t("toolsAi.shareRetry") }}
      </button>
      <button
        v-else-if="canTryAnother"
        type="button"
        class="share__link"
        @click="create('again')"
      >
        {{ t("toolsAi.shareTryStyle") }}
      </button>
      <span v-if="limitHint" class="share__hint">{{ limitHint }}</span>
    </div>

    <p v-if="errorKey" class="share__error" role="alert">{{ t(errorKey) }}</p>
    <p class="share__note">
      {{
        card ? t("toolsAi.sharePrivacyCard") : t("toolsAi.sharePrivacyPlain")
      }}
    </p>
  </section>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, shallowRef, watch } from "vue";
import * as Sentry from "~/utils/sentry";
import type { AiLanguage } from "~/functions/src/ai/insights";
import {
  IMAGE_STYLES,
  type ImageCard,
} from "~/functions/src/ai/shareImagePrompt";
import type { KeptPicture } from "~/composables/useLibrary";
import type { AiReport } from "~/utils/ai/report";
import { analyticsChat, analyticsTools } from "~/composables/useAnalytics";
import { callableErrorCode } from "~/utils/ai/cloudErrors";
import {
  publishSharePictureInCloud,
  shareImageInCloud,
  type CloudAllowance,
} from "~/utils/ai/cloudModel";
import { captionShareImage, previewCopy } from "~/utils/ai/shareImage";
import {
  ChatTooLargeError,
  buildShareLinkUrl,
  bytesToBase64Url,
} from "~/utils/social/shareLink";
import { prepareSharedAnalysis } from "~/utils/social/shareLinkStore";

/**
 * "Share this analysis": one block, one button, on every device. It shares
 * the encrypted link to the reading. For Pro, a card of the chat's cast is
 * drawn as soon as the reading is there; the link then carries it, and where
 * a picture page is set up, chats show it as the link's preview.
 */
const props = defineProps<{
  /** The reading with the real names back in: what the link carries. */
  report: AiReport;
  /** What the card is drawn from, in placeholders; null: no card (not Pro). */
  card: ImageCard | null;
  credentials: () => { email: string; subscriptionId: string };
  /** The reader's language, for the funny line on the card. */
  language: AiLanguage;
  /** A card already made of this reading: shown, not drawn again. */
  kept?: KeptPicture | null;
}>();
const emit = defineEmits<{
  created: [picture: KeptPicture];
  /** Drawing or not: the reading's cover stands in meanwhile. */
  drawing: [busy: boolean];
}>();
const { t } = useI18n();
const localePath = useLocalePath();

const busy = ref(false);
watch(busy, (now) => emit("drawing", now));
const picture = ref<string | null>(props.kept?.image ?? null);
const allowance = ref<CloudAllowance | null>(null);
const errorKey = ref<string | null>(null);
/** Drawing failed for a reason a second try may fix. */
const retry = ref(false);
const statusKey = ref<string | null>(null);
const canNativeShare = ref(false);
/** The style of the card on screen. */
let style = props.kept?.style ?? "";
/** Cards made of this reading: each next one is drawn in the next style. */
let variant = IMAGE_STYLES.findIndex((s) => s.id === style) + 1;
/** Its funny line, for the link preview's description. */
let caption: string | null = props.kept?.caption ?? null;
const { sharePictureBase } = useRuntimeConfig().public;

/** The latest rough version while the card is drawn. */
const rough = ref<string | null>(null);
const shown = computed(() => (busy.value && rough.value) || picture.value);

const canTryAnother = computed(
  () =>
    !!picture.value &&
    !busy.value &&
    (!allowance.value || allowance.value.remaining > 0),
);

/**
 * The day's allowance, only once it runs low: from 20% left, and at the
 * latest when one is left. Most never get there.
 */
const limitHint = computed(() => {
  const left = allowance.value?.remaining;
  const limit = allowance.value?.limit ?? 0;
  if (left === undefined || busy.value) return null;
  if (left <= 0) return t("toolsAi.shareNoMore");
  if (left > Math.max(1, Math.floor(limit * 0.2))) return null;
  return left === 1
    ? t("toolsAi.shareLastPicture")
    : t("toolsAi.sharePicturesLeft", { left });
});

onMounted(() => {
  canNativeShare.value =
    typeof navigator !== "undefined" && Boolean(navigator.share);
  watch(
    picture,
    (image) => {
      prepare(image).catch((error) => {
        if (error instanceof ChatTooLargeError) {
          errorKey.value = "shareLinkTooLarge";
          return;
        }
        console.error("Could not prepare the share link", error);
        Sentry.captureException(error);
        errorKey.value = "shareLinkError";
      });
    },
    { immediate: true },
  );
  // Drawn straight away, so the card is usually there by the time the
  // reader has read the reading. Once per reading: a new reading mounts a
  // new block (its :key).
  if (props.card && !picture.value) void create("auto");
});

const ERRORS: Record<string, string> = {
  image_daily_limit: "toolsAi.shareNoMore",
  image_refused: "toolsAi.shareCardRefused",
};

async function create(trigger: "auto" | "button" | "again") {
  const card = props.card;
  if (!card || busy.value) return;
  busy.value = true;
  rough.value = null;
  errorKey.value = null;
  retry.value = false;
  try {
    const result = await shareImageInCloud(
      useNuxtApp().$functions,
      props.credentials(),
      { card, language: props.language, variant },
      (partial) => (rough.value = `data:image/jpeg;base64,${partial}`),
    );
    variant += 1;
    style = result.style;
    caption = result.caption;
    allowance.value = result.allowance;
    picture.value = await captionShareImage(
      `data:${result.mediaType};base64,${result.image}`,
      {
        title: props.report.insights.vibe,
        kicker: t("toolsAi.imageKicker"),
        caption: result.caption,
        footer: "whatsanalyze.com",
      },
    );
    emit("created", { image: picture.value, caption, style });
    analyticsTools.aiImageCreated(card.people.length, trigger);
  } catch (error: any) {
    const code = callableErrorCode(error?.message);
    if (code === "image_daily_limit" && allowance.value) {
      allowance.value = { ...allowance.value, remaining: 0 };
    }
    errorKey.value = ERRORS[code] ?? "toolsAi.shareCardFailed";
    retry.value = !ERRORS[code];
    if (!ERRORS[code]) Sentry.captureException(error);
  } finally {
    busy.value = false;
  }
}

/**
 * The link, made before the tap: iOS opens the share sheet only straight
 * from it, with nothing awaited first. The encrypted reading and the public
 * card upload only once the reader actually shares (`upload`), once.
 *
 * With a card, and where a picture page is set up, the link goes through it,
 * so chats show the card as the link's preview; the reading's key stays
 * after the `#`, which no server sees.
 */
const prepared = shallowRef<{
  link: string;
  withCard: boolean;
  upload: () => Promise<unknown>;
} | null>(null);

async function prepare(image: string | null) {
  prepared.value = null;
  statusKey.value = null;
  const target = `${window.location.origin}${localePath("/s")}`;
  const reading = await prepareSharedAnalysis({
    ...props.report,
    imageCard: undefined,
    image,
  });
  let link = buildShareLinkUrl(
    window.location.origin,
    localePath("/s"),
    reading.token,
  );
  let publish = async () => {};
  if (image && sharePictureBase) {
    const id = bytesToBase64Url(crypto.getRandomValues(new Uint8Array(16)));
    const copy = await previewCopy(image);
    const about = t("toolsAi.sharePreviewAbout");
    link = `${String(sharePictureBase).replace(/\/$/, "")}/p/${id}#${reading.token}`;
    publish = () =>
      publishSharePictureInCloud(useNuxtApp().$functions, props.credentials(), {
        id,
        image: copy.slice(copy.indexOf(",") + 1),
        target,
        title: props.report.insights.vibe,
        caption,
        description: caption ? `${about} ${caption}` : about,
      }).then(
        () => {},
        // Still a working link: the page forwards to the reading without
        // a preview.
        (error) => {
          console.warn("Could not publish the share picture", error);
          Sentry.captureException(error);
        },
      );
  }
  if (picture.value !== image) return;
  let uploading: Promise<unknown> | null = null;
  prepared.value = {
    link,
    withCard: !!image,
    upload: () => (uploading ??= Promise.all([reading.upload(), publish()])),
  };
}

/** The link's upload failing leaves a link that opens nothing: say so. */
const uploaded = (ready: NonNullable<typeof prepared.value>) =>
  ready.upload().then(
    () => true,
    (error) => {
      console.error("Could not upload the shared reading", error);
      Sentry.captureException(error);
      statusKey.value = null;
      errorKey.value = "shareLinkError";
      return false;
    },
  );

async function copy(text: string) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const area = document.createElement("textarea");
  area.value = text;
  area.style.position = "fixed";
  area.style.opacity = "0";
  document.body.appendChild(area);
  area.select();
  document.execCommand("copy");
  document.body.removeChild(area);
}

function shared(
  method: "native" | "clipboard",
  withCard: boolean,
  link: string,
) {
  analyticsChat.share(
    method === "native" ? "native_share" : "clipboard",
    "ai_report",
    link,
  );
  if (withCard) analyticsTools.aiImageShared(method);
}

/** The cover's share icon shares through here too. */
defineExpose({ share });

/** No await before navigator.share or the clipboard: see `prepare`. */
function share() {
  const ready = prepared.value;
  if (!ready) return;
  if (errorKey.value?.startsWith("shareLink")) errorKey.value = null;
  statusKey.value = null;
  if (canNativeShare.value) {
    navigator.share({ text: t("toolsAi.shareMessage"), url: ready.link }).then(
      async () => {
        if (await uploaded(ready)) statusKey.value = "shareLinkShared";
        shared("native", ready.withCard, ready.link);
      },
      (error) => {
        // Closing the share sheet isn't a failure.
        if (error?.name === "AbortError") return;
        console.error("Could not share the link", error);
        Sentry.captureException(error);
        errorKey.value = "shareLinkError";
      },
    );
    return;
  }
  copy(ready.link).then(
    async () => {
      if (await uploaded(ready))
        statusKey.value = ready.withCard
          ? "toolsAi.shareCopiedCard"
          : "shareLinkCopied";
      shared("clipboard", ready.withCard, ready.link);
    },
    (error) => {
      console.error("Could not copy the link", error);
      Sentry.captureException(error);
      errorKey.value = "shareLinkError";
    },
  );
}
</script>

<style scoped lang="scss">
.share {
  display: grid;
  gap: 0.9rem;
  justify-items: start;
  padding: 1.4rem 1.3rem;
  border-radius: 18px;
  background: #fff;
  border: 1px solid rgba(33, 166, 141, 0.35);
  color: #1d1d1f;
  line-height: 1.5;

  p {
    margin: 0;
  }
}

.share__title {
  margin: 0;
  font-size: 1.25rem;
  font-weight: 700;
}

.share__frame {
  position: relative;
  width: 100%;
  max-width: 22rem;
}

.share__frame--waiting {
  aspect-ratio: 2 / 3;
  overflow: hidden;
  border-radius: 14px;
  background: linear-gradient(160deg, #e6f4f1, #f5f5f7);
}

/* Fills over ~20 s, about how long a low-quality card takes, and stops
   short of the end until the card is there. */
.share__progress {
  position: absolute;
  inset: auto 1rem 1rem;
  height: 6px;
  border-radius: 3px;
  background: rgba(34, 115, 115, 0.15);
}

.share__progress::after {
  content: "";
  display: block;
  height: 100%;
  width: 0;
  border-radius: inherit;
  background: #21a68d;
  animation: share-fill 20s cubic-bezier(0.2, 0.7, 0.3, 1) forwards;
}

@keyframes share-fill {
  to {
    width: 92%;
  }
}

@media (prefers-reduced-motion: reduce) {
  .share__progress::after {
    animation: none;
    width: 50%;
  }
}

.share__image {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 14px;
  box-shadow: 0 8px 28px rgba(0, 0, 0, 0.18);
  transition: filter 0.4s ease;

  &--rough {
    filter: blur(6px) saturate(0.9);
  }
}

.share__drawing {
  position: absolute;
  inset: auto 0 1rem;
  margin: 0 auto;
  width: max-content;
  padding: 0.35rem 0.9rem;
  border-radius: 100px;
  background: rgba(2, 46, 64, 0.75);
  color: #fff;
  font-weight: 600;
  font-size: 0.9rem;
}

.share__side {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem 1rem;
  align-items: baseline;
}

.share__link {
  padding: 0;
  border: 0;
  background: none;
  color: #227373;
  font-weight: 600;
  text-decoration: underline;
  text-underline-offset: 3px;
  cursor: pointer;
}

.share__hint,
.share__note {
  font-size: 0.85rem;
  color: rgba(29, 29, 31, 0.6);
}

.share__done {
  color: #127a67;
  font-weight: 600;
}

.share__error {
  color: #d93b3b;
  font-size: 0.9rem;
}
</style>
