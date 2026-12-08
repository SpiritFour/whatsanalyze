<template>
  <section ref="root" class="pic" aria-labelledby="pic-title">
    <h3 id="pic-title" class="pic__title">{{ t("toolsAi.imageTitle") }}</h3>
    <p>{{ t("toolsAi.imageText") }}</p>

    <!-- While it is drawn: the rough versions as they come, then the picture -->
    <div v-if="shown" class="pic__frame">
      <img
        class="pic__image"
        :class="{ 'pic__image--rough': busy }"
        :src="shown"
        :alt="
          busy
            ? t('toolsAi.imageCreating')
            : t('toolsAi.imageAlt', { vibe: report.insights.vibe })
        "
        width="1080"
        height="1620"
      />
      <span v-if="busy" class="pic__drawing" aria-hidden="true">
        {{ t("toolsAi.imageCreating") }}
      </span>
    </div>
    <!-- At low quality the model rarely sends a rough version first: an empty
         frame filling up instead, so the wait shows progress anyway -->
    <div
      v-else-if="busy"
      class="pic__frame pic__frame--waiting"
      aria-hidden="true"
    >
      <span class="pic__progress" />
    </div>

    <template v-if="!picture || busy">
      <UiButton :loading="busy" :disabled="busy" @click="create('button')">
        {{ busy ? t("toolsAi.imageCreating") : t("toolsAi.imageButton") }}
      </UiButton>
      <p v-if="busy" class="pic__hint" role="status">
        {{ t("toolsAi.imageWait") }}
      </p>
    </template>

    <template v-else>
      <div class="pic__actions">
        <UiButton :loading="!prepared" :disabled="!prepared" @click="share">
          {{
            canShareFiles ? t("toolsAi.imageShare") : t("toolsAi.imageDownload")
          }}
        </UiButton>
        <UiButton
          v-if="!allowance || allowance.remaining > 0"
          variant="ghost"
          :disabled="busy"
          @click="create('again')"
        >
          {{ t("toolsAi.imageAgain") }}
        </UiButton>
      </div>
      <p v-if="copied" class="pic__done" role="status">
        {{ t("toolsAi.imageLinkCopied") }}
      </p>
    </template>

    <p v-if="allowance" class="pic__hint">
      {{
        t("toolsAi.imageLeft", {
          left: allowance.remaining,
          limit: allowance.limit,
        })
      }}
    </p>
    <p v-if="errorKey" class="pic__error" role="alert">{{ t(errorKey) }}</p>
  </section>
</template>

<script setup lang="ts">
import {
  computed,
  onBeforeUnmount,
  onMounted,
  ref,
  shallowRef,
  watch,
} from "vue";
import * as Sentry from "@sentry/nuxt";
import type { AiLanguage } from "~/functions/src/ai/insights";
import {
  IMAGE_STYLES,
  type ImageCard,
} from "~/functions/src/ai/shareImagePrompt";
import type { KeptPicture } from "~/composables/useLibrary";
import type { AiReport } from "~/utils/ai/report";
import { analyticsTools } from "~/composables/useAnalytics";
import { callableErrorCode } from "~/utils/ai/cloudErrors";
import {
  publishSharePictureInCloud,
  shareImageInCloud,
  type CloudAllowance,
} from "~/utils/ai/cloudModel";
import {
  captionShareImage,
  dataUrlToFile,
  previewCopy,
} from "~/utils/ai/shareImage";
import { buildShareLinkUrl, bytesToBase64Url } from "~/utils/social/shareLink";
import { prepareSharedAnalysis } from "~/utils/social/shareLinkStore";

/**
 * "Make a picture of this chat", for Pro: an illustration of the chat's cast
 * by their roles, captioned with the reading's vibe, to share with the link
 * to the reading. The picture also rides in that link, so whoever opens it
 * sees it on top of the reading (AiReport.vue).
 */
const props = defineProps<{
  /** The reading with the real names back in: what the link carries. */
  report: AiReport;
  /** What the picture is drawn from, in placeholders (report.imageCard). */
  card: ImageCard;
  credentials: () => { email: string; subscriptionId: string };
  /** The reader's language, for the funny line under the picture. */
  language: AiLanguage;
  /** A picture already made of this reading: shown, not drawn again. */
  kept?: KeptPicture | null;
}>();
const emit = defineEmits<{ created: [picture: KeptPicture] }>();
const { t } = useI18n();
const localePath = useLocalePath();

const busy = ref(false);
const copied = ref(false);
const picture = ref<string | null>(props.kept?.image ?? null);
const allowance = ref<CloudAllowance | null>(null);
const errorKey = ref<string | null>(null);
const canShareFiles = ref(false);
/** The style of the picture on screen, for its file name. */
let style = props.kept?.style ?? "";
/** Pictures made of this reading: each next one is drawn in the next style. */
let variant = IMAGE_STYLES.findIndex((s) => s.id === style) + 1;
/** Its funny line, for the link preview's description. */
let caption: string | null = props.kept?.caption ?? null;
const { sharePictureBase } = useRuntimeConfig().public;

/** The latest rough version while the picture is drawn. */
const rough = ref<string | null>(null);
const shown = computed(() => (busy.value && rough.value) || picture.value);

const root = ref<HTMLElement | null>(null);
let observer: IntersectionObserver | null = null;

onMounted(() => {
  canShareFiles.value =
    typeof navigator !== "undefined" &&
    !!navigator.canShare?.({
      files: [new File([""], "x.jpg", { type: "image/jpeg" })],
    });
  // Start drawing once the card is on screen, so the picture is often ready
  // by the time the reader gets to it. Once per reading: a new reading
  // mounts a new card (its :key), and "Draw another one" stays a tap.
  if (typeof IntersectionObserver === "undefined" || !root.value) return;
  observer = new IntersectionObserver(
    (entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      observer?.disconnect();
      observer = null;
      if (!picture.value && !busy.value) void create("auto");
    },
    { threshold: 0.25 },
  );
  observer.observe(root.value);
});
onBeforeUnmount(() => observer?.disconnect());

const ERRORS: Record<string, string> = {
  image_daily_limit: "toolsAi.imageErrorLimit",
  image_refused: "toolsAi.imageErrorRefused",
  not_subscribed: "toolsAi.imageErrorPro",
};

async function create(trigger: "auto" | "button" | "again") {
  const card = props.card;
  if (busy.value) return;
  busy.value = true;
  rough.value = null;
  errorKey.value = null;
  copied.value = false;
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
    errorKey.value = ERRORS[code] ?? "toolsAi.imageError";
    if (!ERRORS[code]) Sentry.captureException(error);
  } finally {
    busy.value = false;
  }
}

/**
 * The file and the link, made as soon as there is a picture: iOS opens the
 * share sheet only straight from the tap, with nothing awaited first. The
 * link is worked out here; the encrypted reading and the public picture
 * upload only once the reader actually shares (`upload`), once.
 *
 * Where a picture page is set up, the link goes through it, so chats show
 * the picture as the link's preview; the reading's key stays after the `#`,
 * which no server sees.
 */
const prepared = shallowRef<{
  file: File;
  text: string;
  upload: () => Promise<unknown>;
} | null>(null);

async function prepare(url: string) {
  prepared.value = null;
  const file = await dataUrlToFile(
    url,
    style ? `whatsanalyze-chat-${style}.jpg` : "whatsanalyze-chat.jpg",
  );
  const target = `${window.location.origin}${localePath("/s")}`;
  const reading = await prepareSharedAnalysis({
    ...props.report,
    imageCard: undefined,
    image: url,
  });
  let link = buildShareLinkUrl(
    window.location.origin,
    localePath("/s"),
    reading.token,
  );
  let publish = async () => {};
  if (sharePictureBase) {
    const id = bytesToBase64Url(crypto.getRandomValues(new Uint8Array(16)));
    const image = await previewCopy(url).then((copy) =>
      copy.slice(copy.indexOf(",") + 1),
    );
    link = `${String(sharePictureBase).replace(/\/$/, "")}/p/${id}#${reading.token}`;
    publish = () =>
      publishSharePictureInCloud(useNuxtApp().$functions, props.credentials(), {
        id,
        image,
        target,
        title: props.report.insights.vibe,
        caption,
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
  if (picture.value !== url) return;
  let uploading: Promise<unknown> | null = null;
  prepared.value = {
    file,
    text: t("toolsAi.imageShareText", { link }),
    upload: () => (uploading ??= Promise.all([reading.upload(), publish()])),
  };
}

watch(
  picture,
  (url) => {
    if (!url) return;
    prepare(url).catch((error) => {
      console.error("Could not prepare the picture's link", error);
      Sentry.captureException(error);
      errorKey.value = "toolsAi.imageError";
    });
  },
  { immediate: true },
);

/** The link's upload failing leaves a link that opens nothing: say so. */
const uploaded = (ready: NonNullable<typeof prepared.value>) =>
  ready.upload().catch((error) => {
    console.error("Could not upload the shared reading", error);
    Sentry.captureException(error);
    errorKey.value = "toolsAi.imageError";
  });

/** No await before navigator.share: see `prepare`. */
function share() {
  const ready = prepared.value;
  if (!ready) return;
  errorKey.value = null;
  copied.value = false;
  if (canShareFiles.value) {
    navigator.share({ files: [ready.file], text: ready.text }).then(
      () => {
        analyticsTools.aiImageShared("native");
        void uploaded(ready);
      },
      (error) => {
        // Closing the share sheet isn't a failure.
        if (error?.name === "AbortError") return;
        console.error("Could not share the picture", error);
        Sentry.captureException(error);
        errorKey.value = "toolsAi.imageError";
      },
    );
    return;
  }
  // No share sheet with files (most desktops): the picture as a download,
  // the link on the clipboard.
  void uploaded(ready);
  const a = document.createElement("a");
  a.href = URL.createObjectURL(ready.file);
  a.download = ready.file.name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 10_000);
  navigator.clipboard?.writeText(ready.text).then(
    () => (copied.value = true),
    () => {},
  );
  analyticsTools.aiImageShared("download");
}
</script>

<style scoped lang="scss">
.pic {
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

.pic__title {
  margin: 0;
  font-size: 1.25rem;
  font-weight: 700;
}

.pic__frame {
  position: relative;
  width: 100%;
  max-width: 22rem;
}

.pic__frame--waiting {
  aspect-ratio: 2 / 3;
  overflow: hidden;
  border-radius: 14px;
  background: linear-gradient(160deg, #e6f4f1, #f5f5f7);
}

/* Fills over ~20 s, about how long a low-quality picture takes, and stops
   short of the end until the picture is there. */
.pic__progress {
  position: absolute;
  inset: auto 1rem 1rem;
  height: 6px;
  border-radius: 3px;
  background: rgba(34, 115, 115, 0.15);
}

.pic__progress::after {
  content: "";
  display: block;
  height: 100%;
  width: 0;
  border-radius: inherit;
  background: #21a68d;
  animation: pic-fill 20s cubic-bezier(0.2, 0.7, 0.3, 1) forwards;
}

@keyframes pic-fill {
  to {
    width: 92%;
  }
}

@media (prefers-reduced-motion: reduce) {
  .pic__progress::after {
    animation: none;
    width: 50%;
  }
}

.pic__image {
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

.pic__drawing {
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

.pic__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
  align-items: center;
}

.pic__hint {
  font-size: 0.85rem;
  color: rgba(29, 29, 31, 0.6);
}

.pic__done {
  color: #127a67;
  font-weight: 600;
}

.pic__error {
  color: #d93b3b;
  font-size: 0.9rem;
}
</style>
