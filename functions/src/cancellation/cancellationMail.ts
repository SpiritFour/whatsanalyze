/**
 * What a cancellation from /cancel sets off: the confirmation the customer
 * gets, in the language of the page, and the note to the team when something
 * is left to do by hand. The page shows and saves the same record. Kept free
 * of Firebase, so it can be tested on its own (test/cancellation.test.mjs).
 */

import { escapeHtml, type MailMessage } from "../mailMessages";
import {
  copyFor as sharedCopyFor,
  formatReceived,
  lastDayKept,
} from "../withdrawal/withdrawalMail";

/** What can be cancelled: the subscriptions. The PDF is bought once. */
export const CONTRACTS = ["pro", "ultra"] as const;
export type Contract = (typeof CONTRACTS)[number];
export const CONTRACT_NAMES: Record<Contract, string> = {
  pro: "WhatsAnalyze Pro",
  ultra: "WhatsAnalyze Ultra",
};

export const KINDS = ["ordinary", "good_cause"] as const;
export type Kind = (typeof KINDS)[number];

export type Cancellation = {
  kind: Kind;
  /** Only for good cause, as the customer typed it. */
  reason: string;
  name: string;
  email: string;
  contract: Contract;
  /** Subscription ID, as the customer typed it; may be empty. */
  reference: string;
  /** The day it should end, YYYY-MM-DD. Empty: as soon as possible. */
  endDate: string;
  locale: string;
  receivedAt: Date;
};

type Copy = {
  subject: string;
  received: string;
  declaration: Record<Kind, string>;
  reference: string;
  reason: string;
  end: string;
  earliest: string;
  via: string;
  /** Stripe has the end date. */
  ends: string;
  /** It hasn't: someone looks it up. */
  endsSoon: string;
  endsOn: string;
  checkReason: string;
  apple: string;
  paypal: string;
};

const COPY: Record<string, Copy> = {
  en: {
    subject: "We received your cancellation - WhatsAnalyze",
    received: "we received your cancellation on {time}.",
    declaration: {
      ordinary: "I hereby cancel my contract for {product}.",
      good_cause:
        "I hereby cancel my contract for {product} for good cause (extraordinary cancellation).",
    },
    reference: "Subscription ID",
    reason: "Reason",
    end: "Contract ends",
    earliest: "as soon as possible",
    via: "Sent with the button “cancel now” on whatsanalyze.com.",
    ends: "Your contract ends on {date}. You have access until then. Nothing more will be charged.",
    endsSoon:
      "Your contract ends as soon as possible. We'll send you the exact date by email.",
    endsOn:
      "You want your contract to end on {date}. We'll check that and confirm the end date by email.",
    checkReason:
      "We'll check your reason and tell you by email whether the contract ends sooner.",
    apple:
      "Did you buy Pro in the iPhone app? Then you pay through Apple, and only you can stop that: Settings → your name → Subscriptions, or {link}.",
    paypal:
      "Do you still pay through PayPal? Then we stop the payments there for you. You can also do it yourself: in PayPal under Settings → Payments → Automatic payments.",
  },
  de: {
    subject: "Deine Kündigung ist eingegangen - WhatsAnalyze",
    received: "deine Kündigung ist am {time} bei uns eingegangen.",
    declaration: {
      ordinary: "Hiermit kündige ich meinen Vertrag über {product} ordentlich.",
      good_cause:
        "Hiermit kündige ich meinen Vertrag über {product} außerordentlich aus wichtigem Grund.",
    },
    reference: "Abo-ID",
    reason: "Kündigungsgrund",
    end: "Vertragsende",
    earliest: "zum nächstmöglichen Zeitpunkt",
    via: "Abgegeben mit der Schaltfläche „jetzt kündigen“ auf whatsanalyze.com.",
    ends: "Dein Vertrag endet am {date}. So lange hast du weiter Zugang. Es wird nichts mehr abgebucht.",
    endsSoon:
      "Dein Vertrag endet zum nächstmöglichen Zeitpunkt. Das genaue Datum schicken wir dir per E-Mail.",
    endsOn:
      "Dein Vertrag soll am {date} enden. Wir prüfen das und bestätigen dir das Enddatum per E-Mail.",
    checkReason:
      "Wir prüfen deinen Grund und sagen dir per E-Mail, ob der Vertrag früher endet.",
    apple:
      "Hast du Pro in der iPhone-App gekauft? Dann zahlst du über Apple, und nur du kannst das dort beenden: Einstellungen → dein Name → Abonnements, oder {link}.",
    paypal:
      "Zahlst du noch über PayPal? Dann stoppen wir die Zahlungen dort für dich. Du kannst es auch selbst tun: in PayPal unter Einstellungen → Zahlungen → Automatische Zahlungen.",
  },
  es: {
    subject: "Hemos recibido tu cancelación - WhatsAnalyze",
    received: "Hemos recibido tu cancelación el {time}.",
    declaration: {
      ordinary: "Por la presente cancelo mi contrato de {product}.",
      good_cause:
        "Por la presente cancelo mi contrato de {product} por causa justificada (cancelación extraordinaria).",
    },
    reference: "ID de suscripción",
    reason: "Motivo",
    end: "Fin del contrato",
    earliest: "lo antes posible",
    via: "Enviado con el botón «cancelar ahora» en whatsanalyze.com.",
    ends: "Tu contrato termina el {date}. Hasta entonces conservas el acceso. No se te cobrará nada más.",
    endsSoon:
      "Tu contrato termina lo antes posible. Te enviaremos la fecha exacta por correo.",
    endsOn:
      "Quieres que tu contrato termine el {date}. Lo comprobaremos y te confirmaremos la fecha por correo.",
    checkReason:
      "Revisaremos tu motivo y te diremos por correo si el contrato termina antes.",
    apple:
      "¿Compraste Pro en la app para iPhone? Entonces pagas a través de Apple y solo tú puedes detenerlo: Ajustes → tu nombre → Suscripciones, o {link}.",
    paypal:
      "¿Todavía pagas con PayPal? Entonces detenemos allí los pagos por ti. También puedes hacerlo tú: en PayPal, en Configuración → Pagos → Pagos automáticos.",
  },
  fr: {
    subject: "Nous avons reçu votre résiliation - WhatsAnalyze",
    received: "Nous avons reçu votre résiliation le {time}.",
    declaration: {
      ordinary: "Par la présente, je résilie mon contrat {product}.",
      good_cause:
        "Par la présente, je résilie mon contrat {product} pour motif grave (résiliation extraordinaire).",
    },
    reference: "ID d'abonnement",
    reason: "Motif",
    end: "Fin du contrat",
    earliest: "dès que possible",
    via: "Envoyé avec le bouton « résilier maintenant » sur whatsanalyze.com.",
    ends: "Votre contrat prend fin le {date}. Vous gardez l'accès jusque-là. Plus rien ne sera débité.",
    endsSoon:
      "Votre contrat prend fin dès que possible. Nous vous enverrons la date exacte par e-mail.",
    endsOn:
      "Vous souhaitez que votre contrat prenne fin le {date}. Nous vérifions et vous confirmons la date de fin par e-mail.",
    checkReason:
      "Nous examinons votre motif et vous dirons par e-mail si le contrat prend fin plus tôt.",
    apple:
      "Vous avez acheté Pro dans l'app iPhone ? Vous payez alors par Apple, et vous seul pouvez l'arrêter : Réglages → votre nom → Abonnements, ou {link}.",
    paypal:
      "Vous payez encore par PayPal ? Nous y arrêtons alors les paiements pour vous. Vous pouvez aussi le faire vous-même : dans PayPal, sous Paramètres → Paiements → Paiements automatiques.",
  },
  pt: {
    subject: "Recebemos seu cancelamento - WhatsAnalyze",
    received: "Recebemos seu cancelamento em {time}.",
    declaration: {
      ordinary: "Pela presente, cancelo meu contrato de {product}.",
      good_cause:
        "Pela presente, cancelo meu contrato de {product} por justa causa (cancelamento extraordinário).",
    },
    reference: "ID da assinatura",
    reason: "Motivo",
    end: "Fim do contrato",
    earliest: "o mais cedo possível",
    via: "Enviado com o botão “cancelar agora” em whatsanalyze.com.",
    ends: "Seu contrato termina em {date}. Até lá, você mantém o acesso. Nada mais será cobrado.",
    endsSoon:
      "Seu contrato termina o mais cedo possível. Enviaremos a data exata por e-mail.",
    endsOn:
      "Você quer que seu contrato termine em {date}. Vamos verificar e confirmar a data por e-mail.",
    checkReason:
      "Vamos analisar seu motivo e avisar por e-mail se o contrato termina antes.",
    apple:
      "Comprou o Pro no app para iPhone? Então você paga pela Apple, e só você pode parar isso: Ajustes → seu nome → Assinaturas, ou {link}.",
    paypal:
      "Ainda paga pelo PayPal? Então paramos os pagamentos lá para você. Você também pode fazer isso: no PayPal, em Configurações → Pagamentos → Pagamentos automáticos.",
  },
  it: {
    subject: "Abbiamo ricevuto la tua disdetta - WhatsAnalyze",
    received: "Abbiamo ricevuto la tua disdetta il {time}.",
    declaration: {
      ordinary: "Con la presente disdico il mio contratto per {product}.",
      good_cause:
        "Con la presente disdico il mio contratto per {product} per giusta causa (disdetta straordinaria).",
    },
    reference: "ID abbonamento",
    reason: "Motivo",
    end: "Fine del contratto",
    earliest: "appena possibile",
    via: "Inviato con il pulsante “disdici ora” su whatsanalyze.com.",
    ends: "Il tuo contratto termina il {date}. Fino ad allora mantieni l'accesso. Non ti verrà addebitato altro.",
    endsSoon:
      "Il tuo contratto termina appena possibile. Ti invieremo la data esatta via email.",
    endsOn:
      "Vuoi che il tuo contratto termini il {date}. Lo verifichiamo e ti confermiamo la data via email.",
    checkReason:
      "Esamineremo il tuo motivo e ti diremo via email se il contratto termina prima.",
    apple:
      "Hai acquistato Pro nell'app per iPhone? Allora paghi tramite Apple e solo tu puoi interrompere i pagamenti: Impostazioni → il tuo nome → Abbonamenti, oppure {link}.",
    paypal:
      "Paghi ancora con PayPal? Allora interrompiamo noi i pagamenti lì. Puoi farlo anche tu: in PayPal, in Impostazioni → Pagamenti → Pagamenti automatici.",
  },
  ja: {
    subject: "解約を受け付けました - WhatsAnalyze",
    received: "{time}に解約を受け付けました。",
    declaration: {
      ordinary: "私は、{product}の契約をここに解約します。",
      good_cause:
        "私は、{product}の契約を、やむを得ない事由によりここに解約します（特別解約）。",
    },
    reference: "サブスクリプションID",
    reason: "解約の理由",
    end: "契約の終了",
    earliest: "できるだけ早く",
    via: "whatsanalyze.comの「今すぐ解約する」ボタンから送信されました。",
    ends: "契約は{date}に終了します。それまでは引き続きご利用いただけます。今後の請求はありません。",
    endsSoon:
      "契約はできるだけ早く終了します。正確な終了日はメールでお知らせします。",
    endsOn:
      "ご希望の契約終了日は{date}です。確認のうえ、終了日をメールでお知らせします。",
    checkReason:
      "理由を確認し、契約がより早く終了するかどうかをメールでお知らせします。",
    apple:
      "iPhoneアプリでProを購入しましたか？その場合はAppleを通じたお支払いのため、ご自身でのみ停止できます：設定 → 自分の名前 → サブスクリプション、または {link}",
    paypal:
      "まだPayPalでお支払いですか？その場合はこちらで支払いを停止します。ご自身で停止することもできます：PayPalの設定 → 支払い → 自動支払い。",
  },
  ko: {
    subject: "계약 해지가 접수되었어요 - WhatsAnalyze",
    received: "{time}에 계약 해지가 접수되었어요.",
    declaration: {
      ordinary: "본인은 {product} 계약을 해지합니다.",
      good_cause:
        "본인은 중대한 사유로 {product} 계약을 해지합니다(특별 해지).",
    },
    reference: "구독 ID",
    reason: "해지 사유",
    end: "계약 종료",
    earliest: "가능한 한 빨리",
    via: "whatsanalyze.com의 “지금 해지하기” 버튼으로 보냈어요.",
    ends: "계약은 {date}에 끝나요. 그때까지 계속 이용할 수 있어요. 더 이상 결제되지 않아요.",
    endsSoon:
      "계약은 가능한 한 빨리 끝나요. 정확한 날짜는 이메일로 알려드릴게요.",
    endsOn:
      "{date}에 계약이 끝나기를 원하셨어요. 확인한 뒤 종료일을 이메일로 알려드릴게요.",
    checkReason:
      "사유를 확인하고 계약이 더 일찍 끝나는지 이메일로 알려드릴게요.",
    apple:
      "iPhone 앱에서 Pro를 구매하셨나요? 그렇다면 Apple을 통해 결제되며 본인만 중단할 수 있어요: 설정 → 내 이름 → 구독, 또는 {link}",
    paypal:
      "아직 PayPal로 결제하시나요? 그렇다면 저희가 결제를 중단해 드려요. 직접 하실 수도 있어요: PayPal의 설정 → 결제 → 자동 결제.",
  },
  "zh-hant": {
    subject: "我們已收到你的終止通知 - WhatsAnalyze",
    received: "我們已於 {time} 收到你的終止通知。",
    declaration: {
      ordinary: "本人在此終止 {product} 的合約。",
      good_cause: "本人在此基於重大事由終止 {product} 的合約（特別終止）。",
    },
    reference: "訂閱編號",
    reason: "終止原因",
    end: "合約結束",
    earliest: "盡快",
    via: "透過 whatsanalyze.com 上的「立即終止」按鈕送出。",
    ends: "你的合約將於 {date} 結束。在那之前你仍可繼續使用，之後不會再扣款。",
    endsSoon: "你的合約會盡快結束。我們會以電子郵件告知確切日期。",
    endsOn:
      "你希望合約於 {date} 結束。我們會確認，並以電子郵件告知你結束日期。",
    checkReason: "我們會審視你的原因，並以電子郵件告知合約是否會提早結束。",
    apple:
      "你是在 iPhone App 內購買 Pro 的嗎？那麼款項是透過 Apple 支付，只有你本人可以停止：設定 → 你的名字 → 訂閱項目，或 {link}",
    paypal:
      "你還在用 PayPal 付款嗎？我們會在那裡替你停止付款。你也可以自己操作：PayPal 的設定 → 付款 → 自動付款。",
  },
  hi: {
    subject: "हमें आपका रद्दीकरण मिल गया है - WhatsAnalyze",
    received: "हमें आपका रद्दीकरण {time} को मिला।",
    declaration: {
      ordinary: "मैं {product} का अपना अनुबंध रद्द करता/करती हूँ।",
      good_cause:
        "मैं गंभीर कारण से {product} का अपना अनुबंध रद्द करता/करती हूँ (असाधारण रद्दीकरण)।",
    },
    reference: "सब्सक्रिप्शन ID",
    reason: "रद्द करने का कारण",
    end: "अनुबंध की समाप्ति",
    earliest: "जितनी जल्दी हो सके",
    via: "whatsanalyze.com पर “अभी रद्द करें” बटन से भेजा गया।",
    ends: "आपका अनुबंध {date} को समाप्त होगा। तब तक आपका एक्सेस बना रहेगा। अब और कोई शुल्क नहीं लिया जाएगा।",
    endsSoon:
      "आपका अनुबंध जितनी जल्दी हो सके समाप्त होगा। सही तारीख हम आपको ईमेल से बताएँगे।",
    endsOn:
      "आप चाहते हैं कि आपका अनुबंध {date} को समाप्त हो। हम इसकी जाँच करके समाप्ति की तारीख ईमेल से बताएँगे।",
    checkReason:
      "हम आपका कारण देखकर ईमेल से बताएँगे कि अनुबंध पहले समाप्त होगा या नहीं।",
    apple:
      "क्या आपने Pro iPhone ऐप में खरीदा था? तो भुगतान Apple के ज़रिए होता है और उसे केवल आप ही रोक सकते हैं: सेटिंग्स → आपका नाम → सब्सक्रिप्शन, या {link}",
    paypal:
      "क्या आप अब भी PayPal से भुगतान करते हैं? तो हम वहाँ आपके लिए भुगतान रोक देंगे। आप खुद भी कर सकते हैं: PayPal में सेटिंग्स → भुगतान → स्वचालित भुगतान।",
  },
  he: {
    subject: "קיבלנו את הודעת סיום המנוי שלך - WhatsAnalyze",
    received: "קיבלנו את הודעת סיום המנוי שלך בתאריך {time}.",
    declaration: {
      ordinary: "אני מסיים/ת בזאת את החוזה שלי עבור {product}.",
      good_cause:
        "אני מסיים/ת בזאת את החוזה שלי עבור {product} מסיבה מוצדקת (סיום חריג).",
    },
    reference: "מזהה מנוי",
    reason: "סיבת הסיום",
    end: "סיום החוזה",
    earliest: "בהקדם האפשרי",
    via: "נשלח באמצעות הכפתור “לסיים עכשיו” באתר whatsanalyze.com.",
    ends: "החוזה שלך מסתיים בתאריך {date}. עד אז הגישה נשמרת. לא יהיו חיובים נוספים.",
    endsSoon:
      "החוזה שלך מסתיים בהקדם האפשרי. את התאריך המדויק נשלח אליך באימייל.",
    endsOn:
      "ביקשת שהחוזה יסתיים בתאריך {date}. נבדוק ונאשר את תאריך הסיום באימייל.",
    checkReason: "נבדוק את הסיבה ונודיע באימייל אם החוזה מסתיים מוקדם יותר.",
    apple:
      "קנית Pro באפליקציה לאייפון? התשלום עובר דרך Apple, ורק לך יש אפשרות לעצור אותו: הגדרות ← השם שלך ← מינויים, או {link}",
    paypal:
      "התשלום עדיין דרך PayPal? נעצור שם את התשלומים בשבילך. אפשר גם לבד: ב-PayPal תחת הגדרות ← תשלומים ← תשלומים אוטומטיים.",
  },
};

export const CANCELLATION_LANGUAGES = Object.keys(COPY);

const copyFor = (locale: string): Copy => COPY[locale] ?? COPY.en;

/** Apple's own page for subscriptions bought in an app. */
const APPLE_SUBSCRIPTIONS = "https://apps.apple.com/account/subscriptions";

// Functions as replacements throughout, or a "$&" someone typed is expanded.
const fill = (text: string, values: Record<string, string>) =>
  text.replace(/\{(\w+)\}/g, (_, key) => values[key]);

/** The day in Germany, YYYY-MM-DD, as the page's date field has it. */
export const berlinDay = (at: Date) =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Berlin" }).format(at);

const longDate = (at: Date | string, locale: string) =>
  new Intl.DateTimeFormat(locale === "zh-hant" ? "zh-Hant" : locale, {
    dateStyle: "long",
    timeZone: "Europe/Berlin",
  }).format(typeof at === "string" ? new Date(`${at}T12:00:00Z`) : at);

export type CancellationRecord = {
  declaration: string;
  facts: [label: string, value: string][];
  via: string;
};

/**
 * The declaration with everything it was sent with: on the page, in the file
 * it saves and in the confirmation. No time yet: it wasn't received.
 */
export function cancellationRecord(
  c: Omit<Cancellation, "receivedAt"> & { receivedAt?: Date },
): CancellationRecord {
  const copy = copyFor(c.locale);
  const shared = sharedCopyFor(c.locale);
  const facts: [string, string][] = [
    [shared.name, c.name],
    [shared.email, c.email],
    [copy.reference, c.reference],
    [copy.reason, c.reason],
    [copy.end, c.endDate ? longDate(c.endDate, c.locale) : copy.earliest],
    [shared.time, c.receivedAt ? formatReceived(c.receivedAt, c.locale) : ""],
  ];
  return {
    declaration: fill(copy.declaration[c.kind], {
      product: CONTRACT_NAMES[c.contract],
    }),
    facts: facts.filter(([, value]) => value),
    via: copy.via,
  };
}

/** No link of a stranger's making in a mail we send to an address they typed. */
const withoutLinks = (value: string) => value.replace(/\w+:\/\/|www\./gi, "");

/**
 * Confirmation for the customer: what they declared, when it arrived and when
 * the contract ends. `endsAt` is what Stripe has; without it the date follows
 * by hand, and the mail says how Apple's and PayPal's payments end.
 */
export function cancellationReceipt(
  c: Cancellation,
  endsAt?: Date,
): MailMessage {
  const copy = copyFor(c.locale);
  const shared = sharedCopyFor(c.locale);
  const { declaration, facts, via } = cancellationRecord({
    ...c,
    reason: withoutLinks(c.reason),
  });
  const before = [
    fill(shared.hello, { name: c.name }),
    fill(copy.received, { time: formatReceived(c.receivedAt, c.locale) }),
  ];
  const after = [
    via,
    endsAt
      ? fill(copy.ends, { date: longDate(endsAt, c.locale) })
      : c.endDate
        ? fill(copy.endsOn, { date: longDate(c.endDate, c.locale) })
        : copy.endsSoon,
    ...(c.kind === "good_cause" ? [copy.checkReason] : []),
    ...(endsAt
      ? []
      : [fill(copy.apple, { link: APPLE_SUBSCRIPTIONS }), copy.paypal]),
    shared.reply,
    "WhatsAnalyze",
  ];
  const p = (lines: string[]) =>
    lines.map((l) => `<p>${escapeHtml(l)}</p>`).join("");
  return {
    subject: copy.subject,
    text: [
      ...before,
      `${shared.content}:`,
      declaration,
      facts.map(([label, value]) => `- ${label}: ${value}`).join("\n"),
      ...after,
    ].join("\n\n"),
    html:
      `<html><body dir="${c.locale === "he" ? "rtl" : "ltr"}">` +
      p(before) +
      `<h3>${escapeHtml(shared.content)}</h3>${p([declaration])}<ul>` +
      facts
        .map(
          ([label, value]) =>
            `<li>${escapeHtml(label)}: ${escapeHtml(value)}</li>`,
        )
        .join("") +
      `</ul>${p(after)}</body></html>`,
  };
}

/** What happened in Stripe: the end date, or why nothing was changed there. */
export type Ending =
  { endsAt: Date; why?: undefined } | { endsAt?: undefined; why: string };

/** A paid-up subscription found under the address alone. */
export type FoundSubscription = {
  subscriptionId: string;
  plan: Contract;
  expiresAt: Date;
};

/**
 * Note to the support inbox, for what is left to do by hand. Replying to it
 * writes to the customer. Our code can't delete it there, so it says itself
 * when it has to go.
 */
export function cancellationNotice(
  c: Cancellation,
  ending: Ending,
  found?: FoundSubscription | null,
): MailMessage {
  const { declaration, facts } = cancellationRecord({ ...c, locale: "en" });
  const lines = [
    `Cancellation: ${declaration}`,
    ...facts.map(([label, value]) => `${label}: ${value}`),
    `Language: ${c.locale}`,
  ];
  const todo = ending.endsAt
    ? [
        `The renewal is off: the subscription ends on ${longDate(ending.endsAt, "en-GB")}, nothing more is charged.`,
        "Check the reason. If it holds, end the subscription right away in Stripe and refund the rest of the period.",
      ]
    : [
        `Nothing was changed in Stripe: ${ending.why}. End it by hand before the next payment.`,
        found
          ? `Paid-up subscription under this address: ${found.subscriptionId} (${CONTRACT_NAMES[found.plan]}, paid until ${longDate(found.expiresAt, "en-GB")}). The address isn't verified.`
          : "No paid-up Stripe subscription under this address. Look for the name and the ID, too.",
        `Stripe: cancel it "at the end of the period"${c.endDate ? ", or on the day the customer wants if that is later" : ""}.`,
        'An ID that starts with "I-" is an old PayPal subscription: cancel it in the PayPal account.',
        "Bought in the iOS app: only the customer can end it. The confirmation says how.",
        ...(c.kind === "good_cause"
          ? ["Check the reason: if it holds, the contract ends right away."]
          : []),
        ...(c.endDate
          ? []
          : [
              "The day it was received counts: refund a payment that went through after it.",
            ]),
      ];
  todo.push("Answer the customer with the end date (reply to this mail).");
  const keep = `Keep this mail and your answers to the customer until ${lastDayKept(c.receivedAt)}, then delete them from the mailbox: that doesn't happen automatically.`;
  const list = (items: string[]) =>
    `<ul>${items.map((l) => `<li>${escapeHtml(l)}</li>`).join("")}</ul>`;
  return {
    subject: `Cancellation (Kündigung): ${CONTRACT_NAMES[c.contract]}`,
    text: `${lines.join("\n")}\n\nTo do:\n${todo.map((l) => `- ${l}`).join("\n")}\n\n${keep}`,
    html: `${list(lines)}<p>To do:</p>${list(todo)}<p>${escapeHtml(keep)}</p>`,
  };
}
