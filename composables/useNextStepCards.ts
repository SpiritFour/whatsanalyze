import { ONE_TIME_PRICE, formatPrice } from "~/utils/pricing";
import { computed, ref } from "vue";

/**
 * The cards under an export guide's upload box: what to do with the chat
 * once it is open. Each leads straight into the chat dropped there.
 */
export function useNextStepCards() {
  const { t, locale } = useI18n();
  const localePath = useLocalePath();

  // Set once the dropzone holds a chat, dropped here or restored from
  // earlier in this tab. The cards then lead straight into that chat.
  const chatReady = ref(false);
  const nextSteps = computed(() => {
    const linkText = chatReady.value
      ? t("exportGuidePage.cardContinue")
      : t("exportGuidePage.cardOpen");
    return [
      {
        cta: "full_analyzer",
        icon: "mdi-chart-box-outline",
        title: t("exportGuidePage.cardStatsTitle"),
        text: t("exportGuidePage.cardStatsText"),
        to: localePath(chatReady.value ? { path: "/", hash: "#results" } : "/"),
        linkText,
      },
      {
        cta: "ai",
        icon: "mdi-creation-outline",
        title: t("exportGuidePage.cardAiTitle"),
        text: t("exportGuidePage.cardAiText"),
        to: localePath("/tools/ai-chat-analyzer"),
        linkText,
      },
      {
        cta: "pdf",
        icon: "mdi-file-document-outline",
        title: t("exportGuidePage.cardPdfTitle"),
        text: t("exportGuidePage.cardPdfText", {
          price: formatPrice(ONE_TIME_PRICE, locale.value),
        }),
        // The PDF tool picks up a chat already open in this visit, so it
        // is the right place with or without one.
        to: localePath("/tools/whatsapp-to-pdf"),
        linkText,
      },
      {
        cta: "court_pdf",
        icon: "mdi-scale-balance",
        title: t("exportGuidePage.cardCourtTitle"),
        text: t("exportGuidePage.cardCourtText"),
        to: localePath("/tools/court-evidence"),
        linkText,
      },
    ];
  });

  return { chatReady, nextSteps };
}
