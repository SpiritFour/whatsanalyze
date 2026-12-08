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
        <UiButton :loading="sharing" @click="share">
          {{
            canShareFiles ? t("toolsAi.imageShare") : t("toolsAi.imageDownload")
          }}
        </UiButton>
        <UiButton
          v-if="allowance && allowance.remaining > 0"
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
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import * as Sentry from "@sentry/nuxt";
import type { AiLanguage } from "~/functions/src/ai/insights";
import type { ImageCard } from "~/functions/src/ai/shareImagePrompt";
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
import { buildShareLinkUrl } from "~/utils/social/shareLink";
import { storeSharedAnalysis } from "~/utils/social/shareLinkStore";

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
}>();
const emit = defineEmits<{ created: [picture: string] }>();
const { t } = useI18n();
const localePath = useLocalePath();

const busy = ref(false);
const sharing = ref(false);
const copied = ref(false);
const picture = ref<string | null>(null);
const allowance = ref<CloudAllowance | null>(null);
const errorKey = ref<string | null>(null);
const canShareFiles = ref(false);
/** One link per picture: sharing twice doesn't store the reading twice. */
let link: string | null = null;
/** Pictures made of this reading: each next one is drawn in the next style. */
let variant = 0;
/** The style of the picture on screen, for its file name. */
let style = "";
/** Its funny line, for the link preview's description. */
let caption: string | null = null;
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
    link = null;
    emit("created", picture.value);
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
 * The link to the reading, with the picture in it. Where a picture page is
 * set up, the link goes through it, so chats show the picture as the link's
 * preview; the reading's key stays after the `#`, which no server sees.
 */
async function makeLink(url: string) {
  const target = `${window.location.origin}${localePath("/s")}`;
  const token = await storeSharedAnalysis({
    ...props.report,
    imageCard: undefined,
    image: url,
  });
  if (sharePictureBase) {
    try {
      const id = await publishSharePictureInCloud(
        useNuxtApp().$functions,
        props.credentials(),
        {
          image: await previewCopy(url).then((copy) =>
            copy.slice(copy.indexOf(",") + 1),
          ),
          target,
          title: props.report.insights.vibe,
          caption,
        },
      );
      return `${String(sharePictureBase).replace(/\/$/, "")}/p/${id}#${token}`;
    } catch (error) {
      // Still a working link, only without the preview.
      console.warn("Could not publish the share picture", error);
      Sentry.captureException(error);
    }
  }
  return buildShareLinkUrl(window.location.origin, localePath("/s"), token);
}

async function share() {
  if (!picture.value || sharing.value) return;
  sharing.value = true;
  errorKey.value = null;
  try {
    const file = await dataUrlToFile(
      picture.value,
      style ? `whatsanalyze-chat-${style}.jpg` : "whatsanalyze-chat.jpg",
    );
    if (!link) link = await makeLink(picture.value);
    const text = t("toolsAi.imageShareText", { link });
    if (canShareFiles.value) {
      await navigator.share({ files: [file], text });
      analyticsTools.aiImageShared("native");
    } else {
      // No share sheet with files (most desktops): the picture as a
      // download, the link on the clipboard.
      const a = document.createElement("a");
      a.href = URL.createObjectURL(file);
      a.download = file.name;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 10_000);
      await navigator.clipboard?.writeText(text).then(
        () => (copied.value = true),
        () => {},
      );
      analyticsTools.aiImageShared("download");
    }
  } catch (error: any) {
    // Closing the share sheet isn't a failure.
    if (error?.name !== "AbortError") {
      console.error("Could not share the picture", error);
      Sentry.captureException(error);
      errorKey.value = "toolsAi.imageError";
    }
  } finally {
    sharing.value = false;
  }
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
