/**
 * What a withdrawal from /withdrawal sets off: the receipt the customer gets,
 * in the language of the page, and the note to the team. Kept free of
 * Firebase, so it can be tested on its own (test/withdrawal.test.mjs).
 */

import { escapeHtml, type MailMessage } from "../mailMessages";

/** What can be bought on the site. The product names are the same everywhere. */
export const PURCHASES = ["pro", "ultra", "pdf"] as const;
export type Purchase = (typeof PURCHASES)[number];

export type Withdrawal = {
  name: string;
  email: string;
  purchase: Purchase;
  /** Subscription ID or date of purchase, as the customer typed it. */
  reference: string;
  locale: string;
  receivedAt: Date;
};

type Copy = {
  subject: string;
  hello: string;
  received: string;
  content: string;
  declaration: string;
  product: Record<Purchase, string>;
  name: string;
  email: string;
  reference: string;
  time: string;
  next: string;
  reply: string;
};

const COPY: Record<string, Copy> = {
  en: {
    subject: "We received your withdrawal - WhatsAnalyze",
    hello: "Hello {name},",
    received: "we received your withdrawal on {time}.",
    content: "What you sent us",
    declaration: "I hereby withdraw from my contract for {product}.",
    product: {
      pro: "WhatsAnalyze Pro (subscription)",
      ultra: "WhatsAnalyze Ultra (subscription)",
      pdf: "the PDF export",
    },
    name: "Name",
    email: "Email",
    reference: "Subscription ID or date of purchase",
    time: "Received",
    next: "We'll check your purchase and get back to you by email. If money is due back to you, you get it within 14 days, the way you paid.",
    reply:
      "Please keep this email. If something is wrong, or if this wasn't you, just reply.",
  },
  de: {
    subject: "Dein Widerruf ist eingegangen - WhatsAnalyze",
    hello: "Hallo {name},",
    received: "dein Widerruf ist am {time} bei uns eingegangen.",
    content: "Das hast du uns geschickt",
    declaration: "Hiermit widerrufe ich meinen Vertrag über {product}.",
    product: {
      pro: "WhatsAnalyze Pro (Abo)",
      ultra: "WhatsAnalyze Ultra (Abo)",
      pdf: "den PDF-Export",
    },
    name: "Name",
    email: "E-Mail",
    reference: "Abo-ID oder Kaufdatum",
    time: "Eingegangen",
    next: "Wir prüfen deinen Kauf und melden uns per E-Mail. Steht dir Geld zu, bekommst du es innerhalb von 14 Tagen auf demselben Weg zurück, auf dem du bezahlt hast.",
    reply:
      "Bitte heb diese E-Mail auf. Stimmt etwas nicht oder warst du das nicht, antworte einfach.",
  },
  es: {
    subject: "Hemos recibido tu desistimiento - WhatsAnalyze",
    hello: "Hola, {name}:",
    received: "Hemos recibido tu desistimiento el {time}.",
    content: "Lo que nos has enviado",
    declaration: "Por la presente desisto de mi contrato de {product}.",
    product: {
      pro: "WhatsAnalyze Pro (suscripción)",
      ultra: "WhatsAnalyze Ultra (suscripción)",
      pdf: "exportación en PDF",
    },
    name: "Nombre",
    email: "Correo electrónico",
    reference: "ID de suscripción o fecha de compra",
    time: "Recibido",
    next: "Revisaremos tu compra y te responderemos por correo. Si te corresponde un reembolso, lo recibirás en un plazo de 14 días por el mismo medio con el que pagaste.",
    reply:
      "Guarda este correo. Si algo no es correcto o no has sido tú, solo tienes que responder.",
  },
  fr: {
    subject: "Nous avons reçu votre rétractation - WhatsAnalyze",
    hello: "Bonjour {name},",
    received: "Nous avons reçu votre rétractation le {time}.",
    content: "Ce que vous nous avez envoyé",
    declaration:
      "Je vous notifie par la présente ma rétractation du contrat portant sur {product}.",
    product: {
      pro: "WhatsAnalyze Pro (abonnement)",
      ultra: "WhatsAnalyze Ultra (abonnement)",
      pdf: "l'export PDF",
    },
    name: "Nom",
    email: "E-mail",
    reference: "ID d'abonnement ou date d'achat",
    time: "Reçu",
    next: "Nous vérifions votre achat et vous répondons par e-mail. Si un remboursement vous est dû, vous le recevrez dans les 14 jours, par le moyen de paiement que vous avez utilisé.",
    reply:
      "Conservez cet e-mail. Si quelque chose est inexact ou si ce n'était pas vous, répondez simplement.",
  },
  pt: {
    subject: "Recebemos sua retratação - WhatsAnalyze",
    hello: "Olá, {name}!",
    received: "Recebemos sua retratação em {time}.",
    content: "O que você nos enviou",
    declaration: "Pela presente, retrato-me do meu contrato de {product}.",
    product: {
      pro: "WhatsAnalyze Pro (assinatura)",
      ultra: "WhatsAnalyze Ultra (assinatura)",
      pdf: "exportação em PDF",
    },
    name: "Nome",
    email: "E-mail",
    reference: "ID da assinatura ou data da compra",
    time: "Recebido",
    next: "Vamos verificar sua compra e responder por e-mail. Se houver valor a devolver, você o recebe em até 14 dias, pelo mesmo meio de pagamento que usou.",
    reply:
      "Guarde este e-mail. Se algo estiver errado ou se não foi você, basta responder.",
  },
  it: {
    subject: "Abbiamo ricevuto il tuo recesso - WhatsAnalyze",
    hello: "Ciao {name},",
    received: "Abbiamo ricevuto il tuo recesso il {time}.",
    content: "Che cosa ci hai inviato",
    declaration: "Con la presente recedo dal mio contratto per {product}.",
    product: {
      pro: "WhatsAnalyze Pro (abbonamento)",
      ultra: "WhatsAnalyze Ultra (abbonamento)",
      pdf: "l'esportazione in PDF",
    },
    name: "Nome",
    email: "Email",
    reference: "ID abbonamento o data di acquisto",
    time: "Ricevuto",
    next: "Controlliamo il tuo acquisto e ti rispondiamo via email. Se ti spetta un rimborso, lo ricevi entro 14 giorni con lo stesso metodo di pagamento che hai usato.",
    reply:
      "Conserva questa email. Se qualcosa non va o se non l'hai inviato tu, basta rispondere.",
  },
  ja: {
    subject: "契約の撤回を受け付けました - WhatsAnalyze",
    hello: "{name} 様",
    received: "{time}に契約の撤回を受け付けました。",
    content: "送信された内容",
    declaration: "私は、{product}の契約をここに撤回します。",
    product: {
      pro: "WhatsAnalyze Pro（サブスクリプション）",
      ultra: "WhatsAnalyze Ultra（サブスクリプション）",
      pdf: "PDFエクスポート",
    },
    name: "お名前",
    email: "メールアドレス",
    reference: "サブスクリプションIDまたは購入日",
    time: "受付日時",
    next: "ご購入内容を確認し、メールでご連絡します。返金がある場合は、お支払いに使われた方法で14日以内に返金します。",
    reply:
      "このメールは保管してください。内容に誤りがある場合や、お心当たりがない場合は、このメールにご返信ください。",
  },
  ko: {
    subject: "계약 철회가 접수되었어요 - WhatsAnalyze",
    hello: "{name} 님, 안녕하세요.",
    received: "{time}에 계약 철회가 접수되었어요.",
    content: "보내 주신 내용",
    declaration: "본인은 {product} 계약을 철회합니다.",
    product: {
      pro: "WhatsAnalyze Pro(구독)",
      ultra: "WhatsAnalyze Ultra(구독)",
      pdf: "PDF 내보내기",
    },
    name: "이름",
    email: "이메일",
    reference: "구독 ID 또는 구매일",
    time: "접수 시각",
    next: "구매 내역을 확인한 뒤 이메일로 답변드릴게요. 환불 금액이 있으면 결제하신 수단으로 14일 이내에 돌려드려요.",
    reply:
      "이 이메일을 보관해 주세요. 잘못된 내용이 있거나 본인이 보낸 것이 아니라면 이 메일에 답장해 주세요.",
  },
  "zh-hant": {
    subject: "我們已收到你的撤銷通知 - WhatsAnalyze",
    hello: "{name}，你好：",
    received: "我們已於 {time} 收到你的撤銷通知。",
    content: "你送出的內容",
    declaration: "本人在此撤銷{product}的合約。",
    product: {
      pro: " WhatsAnalyze Pro（訂閱）",
      ultra: " WhatsAnalyze Ultra（訂閱）",
      pdf: " PDF 匯出",
    },
    name: "姓名",
    email: "電子郵件",
    reference: "訂閱編號或購買日期",
    time: "收到時間",
    next: "我們會確認你的購買紀錄，並以電子郵件回覆。如有應退款項，會在 14 天內退回你原本的付款方式。",
    reply:
      "請保留這封電子郵件。如果內容有誤，或這不是你本人送出的，直接回覆即可。",
  },
  hi: {
    subject: "हमें आपकी अनुबंध वापसी मिल गई है - WhatsAnalyze",
    hello: "नमस्ते {name},",
    received: "हमें आपकी अनुबंध वापसी {time} को मिली।",
    content: "आपने हमें यह भेजा",
    declaration: "मैं {product} के लिए अपना अनुबंध वापस लेता/लेती हूँ।",
    product: {
      pro: "WhatsAnalyze Pro (सब्सक्रिप्शन)",
      ultra: "WhatsAnalyze Ultra (सब्सक्रिप्शन)",
      pdf: "PDF एक्सपोर्ट",
    },
    name: "नाम",
    email: "ईमेल",
    reference: "सब्सक्रिप्शन ID या खरीद की तारीख",
    time: "मिलने का समय",
    next: "हम आपकी खरीद की जाँच करके ईमेल से जवाब देंगे। अगर पैसे वापस बनते हैं, तो वे 14 दिनों के भीतर उसी तरीके से लौटाए जाएँगे जिससे आपने भुगतान किया था।",
    reply:
      "कृपया यह ईमेल सँभालकर रखें। अगर कुछ गलत है या यह आपने नहीं भेजा, तो बस इसका जवाब दें।",
  },
  he: {
    subject: "קיבלנו את הודעת הביטול שלך - WhatsAnalyze",
    hello: "שלום {name},",
    received: "קיבלנו את הודעת הביטול שלך בתאריך {time}.",
    content: "מה ששלחת לנו",
    declaration: "אני מבטל/ת בזאת את העסקה שלי עבור {product}.",
    product: {
      pro: "WhatsAnalyze Pro (מנוי)",
      ultra: "WhatsAnalyze Ultra (מנוי)",
      pdf: "ייצוא PDF",
    },
    name: "שם",
    email: "אימייל",
    reference: "מזהה מנוי או תאריך הרכישה",
    time: "התקבל",
    next: "נבדוק את הרכישה ונחזור אליך באימייל. אם מגיע לך החזר, הוא יתקבל תוך 14 ימים באמצעי התשלום שבו השתמשת.",
    reply:
      "כדאי לשמור את האימייל הזה. אם משהו לא נכון, או אם לא שלחת את הבקשה, אפשר פשוט להשיב להודעה.",
  },
};

export const WITHDRAWAL_LANGUAGES = Object.keys(COPY);

export const copyFor = (locale: string): Copy =>
  COPY[WITHDRAWAL_LANGUAGES.find((l) => l === locale) ?? "en"];

/**
 * When a withdrawal reached us, to the minute and with its time zone: the
 * page and the receipt show the same string.
 */
export function formatReceived(at: Date, locale: string): string {
  return new Intl.DateTimeFormat(locale === "zh-hant" ? "zh-Hant" : locale, {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Europe/Berlin",
    timeZoneName: "short",
  }).format(at);
}

/** The sentence that withdraws, shown before the last tap and in the receipt. */
export function withdrawalDeclaration(
  purchase: Purchase,
  locale: string,
): string {
  const copy = copyFor(locale);
  return copy.declaration.replace("{product}", () => copy.product[purchase]);
}

/** Receipt for the customer: content, date and time of their withdrawal. */
export function withdrawalReceipt(w: Withdrawal): MailMessage {
  const copy = copyFor(w.locale);
  const time = formatReceived(w.receivedAt, w.locale);
  const declaration = withdrawalDeclaration(w.purchase, w.locale);
  // A function as the replacement, or a "$&" in a name would be expanded.
  const hello = copy.hello.replace("{name}", () => w.name);
  const received = copy.received.replace("{time}", () => time);
  const facts: [string, string][] = [
    [copy.name, w.name],
    [copy.email, w.email],
    ...(w.reference ? [[copy.reference, w.reference] as [string, string]] : []),
    [copy.time, time],
  ];
  const e = escapeHtml;
  return {
    subject: copy.subject,
    text:
      `${hello}\n\n${received}\n\n${copy.content}:\n\n${declaration}\n\n` +
      facts.map(([label, value]) => `- ${label}: ${value}`).join("\n") +
      `\n\n${copy.next}\n\n${copy.reply}\n\nWhatsAnalyze`,
    html:
      `<html><body dir="${w.locale === "he" ? "rtl" : "ltr"}">` +
      `<p>${e(hello)}</p><p>${e(received)}</p>` +
      `<h3>${e(copy.content)}</h3><p>${e(declaration)}</p><ul>` +
      facts
        .map(([label, value]) => `<li>${e(label)}: ${e(value)}</li>`)
        .join("") +
      `</ul><p>${e(copy.next)}</p><p>${e(copy.reply)}</p>` +
      `<p>WhatsAnalyze</p></body></html>`,
  };
}

/** Full calendar years a withdrawal is kept, as the privacy policy says. */
const YEARS_KEPT = 6;

/**
 * When a withdrawal is deleted: YEARS_KEPT years after the end of the year it
 * arrived in. That year is the German one, and it ends an hour before UTC's.
 */
export function withdrawalExpiry(receivedAt: Date): Date {
  const year = Number(
    new Intl.DateTimeFormat("en", {
      year: "numeric",
      timeZone: "Europe/Berlin",
    }).format(receivedAt),
  );
  return new Date(`${year + YEARS_KEPT + 1}-01-01T00:00:00+01:00`);
}

/** Days we have to pay back what is due, from the day the withdrawal arrived. */
const REFUND_DAYS = 14;

const longDate = (at: Date) =>
  at.toLocaleDateString("en-GB", {
    dateStyle: "long",
    timeZone: "Europe/Berlin",
  });

/** The last day a note to the team stays in the support mailbox. */
export const lastDayKept = (receivedAt: Date) =>
  longDate(new Date(withdrawalExpiry(receivedAt).getTime() - 1));

/**
 * Note to the support inbox. Replying to it writes to the customer. Our code
 * can't delete it there, so it says itself when it has to go.
 */
export function withdrawalNotice(w: Withdrawal): MailMessage {
  const deadline = longDate(
    new Date(w.receivedAt.getTime() + REFUND_DAYS * 24 * 60 * 60 * 1000),
  );
  const lines = [
    `Withdrawal: ${withdrawalDeclaration(w.purchase, "en")}`,
    `Name: ${w.name}`,
    `Email: ${w.email}`,
    `Subscription ID or date: ${w.reference || "not given"}`,
    `Received: ${formatReceived(w.receivedAt, "en")}`,
    `Language: ${w.locale}`,
  ];
  const refund =
    w.purchase === "pdf"
      ? `Find the purchase in Stripe, refund what is due by ${deadline}`
      : `Find the purchase in Stripe, refund it in full by ${deadline} (that also ends the subscription; keep nothing for the days used)`;
  const todo =
    `Nothing was cancelled or refunded automatically. ${refund} and answer the customer (reply to this mail). ` +
    "The address isn't verified: check that it belongs to the purchase before refunding.";
  const keep = `Keep this mail and your answers to the customer until ${lastDayKept(w.receivedAt)}, then delete them from the mailbox: that doesn't happen automatically.`;
  return {
    subject: `Withdrawal (Widerruf): ${COPY.en.product[w.purchase]}`,
    text: `${lines.join("\n")}\n\n${todo}\n\n${keep}`,
    html: `<ul>${lines.map((l) => `<li>${escapeHtml(l)}</li>`).join("")}</ul><p>${escapeHtml(todo)}</p><p>${escapeHtml(keep)}</p>`,
  };
}
