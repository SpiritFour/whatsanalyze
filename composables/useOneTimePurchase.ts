const STORAGE_KEY = "whatsanalyze_one_time_purchase";

export interface OneTimePurchase {
  /** Stripe Checkout Session the payment was confirmed against. */
  sessionId: string;
  /**
   * Fingerprint of the chat this payment unlocks. A single payment buys the
   * PDF of the chat it was started from, so the next upload has to pay again.
   * Null is an entry from before purchases named a chat, and unlocks nothing.
   */
  chatFingerprint: string | null;
  /**
   * True while the PDF the user just paid for still has to start downloading.
   * Set when returning from Checkout, cleared once the download has fired, so
   * a later navigation does not download the file all over again.
   */
  pendingDownload: boolean;
  checkRefund?: boolean;
}

interface StoredPurchase {
  sessionId?: string;
  checkRefund?: boolean;
  chatFingerprint?: string | null;
}

/**
 * Access to the full PDF bought with a single payment. It is kept for the
 * browser session (not forever) because it unlocks the chat the user is
 * currently analyzing, and it survives the Checkout redirect, which is a full
 * page load. Like the subscription flag this only gates a PDF the browser
 * builds itself — the meaningful check is the paid Checkout Session confirmed
 * by Stripe before the flag is ever set.
 */
export const useOneTimePurchase = () =>
  useState<OneTimePurchase | null>("one_time_purchase", () => null);

const readStoredPurchase = (): StoredPurchase | null => {
  if (typeof window === "undefined") return null;
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as StoredPurchase) : null;
  } catch (err) {
    console.warn("Failed to read one-time purchase:", err);
    return null;
  }
};

const writeStoredPurchase = (stored: StoredPurchase) => {
  if (typeof window === "undefined") return;
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(stored));
  } catch (err) {
    console.warn("Failed to persist one-time purchase:", err);
  }
};

/**
 * Note which chat is being paid for before handing the user to Stripe. The
 * redirect is a full page load, so the answer has to be written down now —
 * coming back we only get a session id, which says nothing about the chat.
 */
export const rememberOneTimeCheckoutChat = (chatFingerprint: string | null) => {
  writeStoredPurchase({ chatFingerprint });
};

export const restoreOneTimePurchase = (): OneTimePurchase | null => {
  const stored = readStoredPurchase();
  // Without a session id this is only the note we left before the redirect:
  // the checkout was started but never paid.
  if (!stored?.sessionId) return null;
  return {
    sessionId: stored.sessionId,
    chatFingerprint: stored.chatFingerprint ?? null,
    pendingDownload: false,
    checkRefund: stored.checkRefund,
  };
};

export const persistOneTimePurchase = (
  sessionId: string,
  checkRefund = false,
): OneTimePurchase => {
  const chatFingerprint = readStoredPurchase()?.chatFingerprint ?? null;
  writeStoredPurchase({ sessionId, chatFingerprint, checkRefund });
  return { sessionId, chatFingerprint, checkRefund, pendingDownload: true };
};

// Only a confirmed refund removes a cached unlock. A lost connection should
// not destroy a paid purchase, nor should a late response erase a new one.
export async function refreshPdfAccess() {
  const purchase = useOneTimePurchase();
  const current = purchase.value;
  if (!current?.checkRefund) return true;
  try {
    const { data } = await useNuxtApp().$firebase.callFunction(
      "getCheckoutSession",
      { sessionId: current.sessionId },
    );
    if (data.payment_status === "refunded") {
      if (purchase.value?.sessionId === current.sessionId)
        purchase.value = null;
      if (readStoredPurchase()?.sessionId === current.sessionId)
        writeStoredPurchase({});
      return false;
    }
  } catch {
    // Recheck on the next visit.
  }
  return true;
}

/** Does this purchase unlock the chat currently on screen? */
export const unlocksChat = (
  purchase: OneTimePurchase | null,
  fingerprint: string | null,
): boolean => {
  // A purchase that names no chat unlocks no chat. Anything else would hand
  // the full PDF to whatever is open, which is the hole this exists to close.
  if (!purchase?.chatFingerprint || !fingerprint) return false;
  return purchase.chatFingerprint === fingerprint;
};

export interface PurchaseDelivery {
  /**
   * confirming: back from Checkout, asking Stripe whether it was paid.
   * building: paid, the PDF is being made (its voice messages transcribed
   * first, where asked for). media: paid for with voice messages as text,
   * but the chat came back without its audio; waiting for the export to be
   * dropped again. ready / failed: how that ended.
   */
  stage: "confirming" | "building" | "media" | "ready" | "failed";
  /** What the PDF build is doing right now, as PdfDownloadPopup says it. */
  status?: string;
  /** Percent of the pages laid out, 0 while that has not started. */
  progress?: number;
  /**
   * Ready, but not saved yet: on iPhone and iPad the PDF goes to the share
   * sheet on a tap of "Save PDF" (PdfDownloadPopup's `download`).
   */
  tapToSave?: boolean;
}

/**
 * Where the buyer's PDF is between the redirect back from Checkout and the
 * file landing on their device. Confirming the payment and building a long
 * chat take seconds each, and the page they come back to is scrolled to the
 * top, so OneTimePurchaseReturn shows this in a card that stays on screen.
 */
export const usePurchaseDelivery = () =>
  useState<PurchaseDelivery | null>("purchase_delivery", () => null);

const SUBSCRIBE_KEY = "whatsanalyze_pdf_after_subscribe";
/** Long enough for a checkout, short enough not to surprise anyone later. */
const SUBSCRIBE_NOTE_MAX_AGE_MS = 2 * 60 * 60 * 1000;

interface SubscribeForPdfNote {
  chatFingerprint: string;
  /** The page the PDF paywall was on, which /subscribe sends them back to. */
  origin?: string;
  /** Set by /subscribe once the new subscription checked out as active. */
  paid?: boolean;
  at: number;
}

const readSubscribeNote = (): SubscribeForPdfNote | null => {
  if (typeof window === "undefined") return null;
  try {
    const note = JSON.parse(
      sessionStorage.getItem(SUBSCRIBE_KEY) || "null",
    ) as SubscribeForPdfNote | null;
    if (!note?.chatFingerprint) return null;
    if (Date.now() - note.at > SUBSCRIBE_NOTE_MAX_AGE_MS) return null;
    return note;
  } catch {
    return null;
  }
};

const writeSubscribeNote = (note: SubscribeForPdfNote | null) => {
  if (typeof window === "undefined") return;
  try {
    if (note) sessionStorage.setItem(SUBSCRIBE_KEY, JSON.stringify(note));
    else sessionStorage.removeItem(SUBSCRIBE_KEY);
  } catch {
    // No storage: they get the download button, just not the delivery.
  }
};

/**
 * The PDF paywall's "Subscribe" was clicked for this chat. Like a one-time
 * purchase, the visitor came for this chat's PDF: once they are back with a
 * subscription, PdfDownloadPopup makes it for them (takeSubscribedPdf).
 */
export const rememberSubscribeForPdf = (
  chatFingerprint: string | null,
  origin?: string,
) => {
  if (!chatFingerprint) return;
  writeSubscribeNote({ chatFingerprint, origin, at: Date.now() });
};

/** Paths compared without their trailing slash: "/de/" and "/de" agree. */
const samePath = (a: string, b: string) =>
  a.replace(/\/+$/, "") === b.replace(/\/+$/, "");

/** Did this tab come to /subscribe from a PDF paywall, not paid yet? */
export const waitingSubscribeForPdf = (): boolean => {
  const note = readSubscribeNote();
  return Boolean(note && !note.paid);
};

/**
 * /subscribe confirmed a fresh checkout. Marks the note paid, so only a real
 * subscription started from the PDF paywall delivers a PDF — not a visitor who
 * clicked "Subscribe", turned back and logged into an old one later. Returns
 * whether they are on their way back to a PDF.
 */
export const confirmSubscribeForPdf = (origin?: string): boolean => {
  const note = readSubscribeNote();
  if (!note) return false;
  // Subscribed on the way back to another page (say the AI analyzer, after
  // turning back from the PDF): no PDF is owed, and none is promised.
  if (note.origin && origin && !samePath(note.origin, origin)) {
    writeSubscribeNote(null);
    return false;
  }
  writeSubscribeNote({ ...note, paid: true });
  return true;
};

/** Is a PDF of this chat owed to a new subscriber? Without handing it out. */
export const subscribedPdfOwed = (chatFingerprint: string | null): boolean => {
  const note = readSubscribeNote();
  return (
    !!note?.paid &&
    !!chatFingerprint &&
    note.chatFingerprint === chatFingerprint
  );
};

/** Is a PDF of this chat owed to a new subscriber? Hands it out once. */
export const takeSubscribedPdf = (chatFingerprint: string | null): boolean => {
  const note = readSubscribeNote();
  if (!note?.paid || !chatFingerprint) return false;
  if (note.chatFingerprint !== chatFingerprint) return false;
  writeSubscribeNote(null);
  return true;
};
