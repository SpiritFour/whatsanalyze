import type { SharedChatState } from "~/composables/useChatTool";
import { analyticsLibrary } from "~/composables/useAnalytics";
import {
  useLibrary,
  useSavedChatLabels,
  type ChatActivity,
  type SavedChat,
} from "~/composables/useLibrary";

/** The tools a chat's page in the hub opens it in. */
export const HUB_TOOLS = {
  reading: { path: "/tools/ai-chat-analyzer", icon: "mdi-creation-outline" },
  stats: { path: "/results", icon: "mdi-chart-box-outline" },
  pdf: { path: "/tools/whatsapp-to-pdf", icon: "mdi-file-pdf-box" },
  wrapped: { path: "/wrapped", icon: "mdi-star-four-points-outline" },
} as const;
export type HubTool = keyof typeof HUB_TOOLS;
type Origin = "left_off" | "timeline" | "tile" | "ask";

const ITEM_ICONS: Record<ChatActivity["kind"], string> = {
  upload: "mdi-tray-arrow-up",
  reading: "mdi-creation-outline",
  coach: "mdi-message-text-outline",
  picture: "mdi-star-four-points-outline",
  wrapped: "mdi-star-four-points-outline",
  pdf: "mdi-file-pdf-box",
  court: "mdi-file-pdf-box",
  visa: "mdi-file-pdf-box",
  voice: "mdi-file-pdf-box",
  reply: "mdi-message-text-outline",
  "texting-first": "mdi-chart-box-outline",
  "losing-interest": "mdi-chart-box-outline",
};

/** Where a tool that recorded what it made opens the chat again. */
const ITEM_PATHS: Partial<Record<ChatActivity["kind"], string>> = {
  pdf: HUB_TOOLS.pdf.path,
  voice: HUB_TOOLS.pdf.path,
  court: "/tools/court-evidence",
  visa: "/tools/proof-of-relationship",
  reply: "/tools/what-to-reply",
  "texting-first": "/tools/always-texting-first",
  "losing-interest": "/tools/losing-interest",
};

/**
 * The hub (pages/chats.vue): what each saved chat has gathered, how one line
 * of it reads, and opening a chat or one of its items where it was made.
 */
export function useHub() {
  const { t, locale } = useI18n();
  const localePath = useLocalePath();
  const library = useLibrary();
  const labels = useSavedChatLabels();
  // By key, like useLibrary: composables/useChatTool.ts brings the parser.
  const sharedChat = useState<SharedChatState | null>("shared_chat_data");
  /** A question typed here, for the AI page to pick up (never in the URL). */
  const question = useState<string | null>("hub_question", () => null);
  /** Each saved chat's activity, newest first, by chat id. */
  const activity = useState<Record<string, ChatActivity[]>>(
    "hub_activity",
    () => ({}),
  );
  const busy = useState<boolean>("hub_busy", () => false);

  async function loadActivity() {
    const entries = await Promise.all(
      library.chats.value.map(
        async (chat) => [chat.id, await library.activity(chat.id)] as const,
      ),
    );
    activity.value = Object.fromEntries(entries);
  }

  // -- how an item reads -----------------------------------------------------

  const count = (value: number) => value.toLocaleString(locale.value);

  const itemLabel = (item: ChatActivity) =>
    item.kind === "upload"
      ? t(item.first ? "hub.itemFirstUpload" : "hub.itemUpload")
      : t(
          {
            reading: "hub.itemReading",
            coach: "hub.itemCoach",
            picture: "hub.itemPicture",
            wrapped: "hub.itemWrapped",
            pdf: "hub.itemPdf",
            court: "hub.itemCourt",
            visa: "hub.itemVisa",
            voice: "hub.itemVoice",
            reply: "situationWhatToReply.navLabel",
            "texting-first": "hub.itemCoach",
            "losing-interest": "hub.itemCoach",
          }[item.kind],
        );

  function itemTitle(item: ChatActivity) {
    switch (item.kind) {
      case "upload":
        return t("hub.itemUploadTitle", {
          count: count(item.messages ?? 0),
          range: labels.range({
            firstDate: item.firstDate ?? null,
            lastDate: item.lastDate ?? null,
          }),
        });
      case "reading":
        return item.question || t("library.readingGeneral");
      case "coach":
        return `“${item.question}”`;
      case "picture":
        return item.caption || t("hub.itemPictureTitle");
      case "pdf":
      case "court":
      case "visa":
        return t(item.full ? "hub.itemPdfFull" : "hub.itemPdfPreview", {
          range: labels.range({
            firstDate: item.firstDate ?? null,
            lastDate: item.lastDate ?? null,
          }),
        });
      case "voice":
        return t("hub.itemVoiceTitle");
      case "reply":
        return t("hub.itemReplyTitle");
      case "texting-first":
        return t("situationTextingFirst.navLabel");
      case "losing-interest":
        return t("situationLosingInterest.navLabel");
      default:
        return t("hub.itemWrappedTitle", { year: item.year });
    }
  }

  function itemNote(item: ChatActivity) {
    if (item.kind === "reading") {
      return t(
        {
          local: "library.ranLocal",
          cloud: "library.ranCloud",
          preview: "library.ranPreview",
        }[item.ranOn ?? "cloud"],
      );
    }
    if (item.kind === "coach" && (item.questions ?? 0) > 1) {
      return t("hub.itemCoachMore", (item.questions ?? 1) - 1);
    }
    return "";
  }

  /** An upload is a fact, not a place: everything else opens again. */
  const canOpen = (item: ChatActivity) => item.kind !== "upload";

  // -- opening ---------------------------------------------------------------

  const chatLink = (id: string | null) =>
    localePath({ path: "/chats", query: id ? { chat: id } : {} });

  /** Open a saved chat in a tool, which picks it up without a new upload. */
  async function openIn(
    chat: SavedChat,
    path: string,
    query: Record<string, string> = {},
  ) {
    if (busy.value) return;
    busy.value = true;
    try {
      // These open a saved chat themselves (components/wrapped/Upload.vue,
      // pages/results.vue), so their address leads back to it.
      if (path === HUB_TOOLS.wrapped.path || path === HUB_TOOLS.stats.path) {
        await navigateTo(localePath({ path, query: { chat: chat.id } }));
        return;
      }
      const opened = await library.open(chat.id, { source: "hub" });
      if (!opened) return;
      sharedChat.value = library.toShared(opened);
      await navigateTo(localePath({ path, query }));
    } finally {
      busy.value = false;
    }
  }

  function openTool(chat: SavedChat, tool: HubTool) {
    analyticsLibrary.hubItemOpened(tool, "tile");
    return openIn(chat, HUB_TOOLS[tool].path);
  }

  /** A reading, conversation, picture or Wrapped year, where it was made. */
  function openItem(chat: SavedChat, item: ChatActivity, origin: Origin) {
    analyticsLibrary.hubItemOpened(item.kind, origin);
    if (item.kind === "upload") return navigateTo(chatLink(chat.id));
    if (item.kind === "wrapped") return openIn(chat, HUB_TOOLS.wrapped.path);
    const path = ITEM_PATHS[item.kind];
    // The reply help is on the page's "whole chat" side.
    if (path)
      return openIn(chat, path, item.kind === "reply" ? { mode: "chat" } : {});
    return openIn(chat, HUB_TOOLS.reading.path, {
      ...(item.readingId ? { reading: item.readingId } : {}),
      ...(item.kind === "coach" ? { coach: "open" } : {}),
    });
  }

  /** "Ask your chat": the AI page, on this chat, with the question typed. */
  function ask(chat: SavedChat, text: string) {
    const asked = text.trim();
    if (!asked) return;
    question.value = asked;
    analyticsLibrary.hubItemOpened("question", "ask");
    return openIn(chat, HUB_TOOLS.reading.path);
  }

  return {
    activity,
    busy,
    loadActivity,
    count,
    itemLabel,
    itemTitle,
    itemNote,
    itemIcon: (item: ChatActivity) => ITEM_ICONS[item.kind],
    canOpen,
    chatLink,
    openTool,
    openItem,
    ask,
  };
}
