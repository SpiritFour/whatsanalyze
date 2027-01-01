/**
 * The mails a withdrawal from /withdrawal sets off: the receipt the customer
 * gets, in the language of the page, and the note to the team. Kept free of
 * Firebase, so it can be tested on its own (test/withdrawal.test.mjs). What
 * asks the customer for proof is worded as for a cancellation.
 */

import {
  fill,
  proofLines,
  type Contract,
} from "../cancellation/cancellationMail";
import { escapeHtml, type MailMessage } from "../mailMessages";
import {
  copyFor as sharedCopyFor,
  formatReceived,
  lastDayKept,
  longDate,
  receipt,
  withdrawalDeclaration,
  type Withdrawal,
} from "./withdrawalMail";

/** The Stripe payment that a withdrawal refunds. */
export type Payment = {
  intent: string;
  amount: number;
  currency: string;
  live: boolean;
};

/** Nothing happened in Stripe: why, and what the customer is asked for. */
export type Untouched = {
  why?: string;
  /** Email and ID matched, or the link was used. */
  proven?: boolean;
  /** No proof: ask for the ID, and for the address too if nothing was found. */
  ask?: "id" | "address and id";
  /** The one that fits, which the customer can withdraw from by link. */
  link?: { subscriptionId: string; until: Date };
  state?: undefined;
};

/** How far the refund got. */
export type Refund = {
  payment: Payment;
  state:
    "started" | "done" | "notEnded" | "pending" | "approval" | "unconfirmed";
  /** The refund's ID or status, or Stripe's error code. */
  detail?: string;
};

export type Outcome = Untouched | Refund;

type Copy = {
  /** No ID, but one subscription that fits: the link, and around it. */
  confirmSubject: string;
  confirm: string;
  confirmLink: string;
  confirmUntil: string;
  /** Goes with the questions: nothing happens before the answer. */
  onlyThen: string;
  /** Once Stripe has refunded it. */
  refundedSubject: string;
  refunded: string;
  ended: string;
};

const COPY: Record<string, Copy> = {
  en: {
    confirmSubject: "Please confirm your withdrawal - WhatsAnalyze",
    confirm:
      "You didn't give a subscription ID, so we can't tell yet whether this request came from you. We only refund your money and end your subscription once you confirm it: open this link and tap the button there. Your withdrawal counts from the moment the form reached us.",
    confirmLink: "Confirm that I withdrew",
    confirmUntil:
      "The link works until {time}. Without your confirmation we don't refund or end anything, and your subscription continues unchanged.",
    onlyThen:
      "We only refund or end something once you've confirmed in this way that the request came from you. Without your confirmation your subscription continues unchanged. Once you've confirmed, your withdrawal counts from the moment the form reached us.",
    refundedSubject:
      "We refunded your money and ended your subscription - WhatsAnalyze",
    refunded:
      "We've refunded {amount}, everything you paid, the way you paid. It can take up to 10 business days to reach your account.",
    ended: "Your subscription has ended, and you won't be charged again.",
  },
  de: {
    confirmSubject: "Bitte bestätige deinen Widerruf - WhatsAnalyze",
    confirm:
      "Du hast keine Abo-ID angegeben. Deshalb wissen wir noch nicht, ob die Anfrage wirklich von dir kommt. Wir erstatten dir das Geld und beenden dein Abo erst, wenn du das bestätigst: Öffne diesen Link und tippe dort auf die Schaltfläche. Dein Widerruf zählt ab dem Moment, in dem das Formular bei uns eingegangen ist.",
    confirmLink: "Bestätigen, dass ich widerrufen habe",
    confirmUntil:
      "Der Link funktioniert bis {time}. Ohne deine Bestätigung erstatten und beenden wir nichts, und dein Abo läuft unverändert weiter.",
    onlyThen:
      "Wir erstatten und beenden erst etwas, wenn du uns so bestätigt hast, dass die Anfrage von dir kommt. Ohne deine Bestätigung läuft dein Abo unverändert weiter. Hast du sie bestätigt, zählt dein Widerruf ab dem Moment, in dem das Formular bei uns eingegangen ist.",
    refundedSubject: "Geld erstattet, Abo beendet - WhatsAnalyze",
    refunded:
      "Wir haben dir {amount} erstattet, also alles, was du bezahlt hast. Das Geld kommt auf demselben Weg zurück, auf dem du bezahlt hast. Bis es auf deinem Konto ist, kann es bis zu 10 Werktage dauern.",
    ended: "Dein Abo ist beendet, und es wird nichts mehr abgebucht.",
  },
  es: {
    confirmSubject: "Confirma tu desistimiento - WhatsAnalyze",
    confirm:
      "No indicaste ningún ID de suscripción, así que todavía no sabemos si la solicitud es realmente tuya. Solo te devolveremos el dinero y terminaremos tu suscripción cuando lo confirmes: abre este enlace y pulsa el botón. Tu desistimiento contará desde el momento en que recibimos el formulario.",
    confirmLink: "Confirmar que he desistido yo",
    confirmUntil:
      "El enlace funciona hasta el {time}. Sin tu confirmación no reembolsamos ni terminamos nada y tu suscripción continúa sin cambios.",
    onlyThen:
      "Solo reembolsaremos o terminaremos algo cuando nos hayas confirmado así que la solicitud es tuya. Sin tu confirmación, tu suscripción continúa sin cambios. Una vez confirmado, tu desistimiento contará desde el momento en que recibimos el formulario.",
    refundedSubject:
      "Te hemos devuelto el dinero y tu suscripción ha terminado - WhatsAnalyze",
    refunded:
      "Te hemos reembolsado {amount}, todo lo que pagaste, por el mismo medio con el que pagaste. Puede tardar hasta 10 días hábiles en llegar a tu cuenta.",
    ended: "Tu suscripción ha terminado y no se te volverá a cobrar.",
  },
  fr: {
    confirmSubject: "Confirmez votre rétractation - WhatsAnalyze",
    confirm:
      "Vous n'avez pas indiqué d'ID d'abonnement. Nous ne savons donc pas encore si cette demande vient bien de vous. Nous ne vous rembourserons et ne mettrons fin à votre abonnement qu'après votre confirmation : ouvrez ce lien et appuyez sur le bouton. Votre rétractation comptera à partir du moment où nous avons reçu le formulaire.",
    confirmLink: "Confirmer que c'est bien moi qui me suis rétracté",
    confirmUntil:
      "Le lien fonctionne jusqu'au {time}. Sans votre confirmation, nous ne remboursons rien et ne mettons fin à rien, et votre abonnement continue sans changement.",
    onlyThen:
      "Nous ne rembourserons rien et ne mettrons fin à rien tant que vous ne nous aurez pas ainsi confirmé que la demande vient de vous. Sans votre confirmation, votre abonnement continue sans changement. Une fois confirmée, votre rétractation compte à partir du moment où nous avons reçu le formulaire.",
    refundedSubject:
      "Vous êtes remboursé et votre abonnement est terminé - WhatsAnalyze",
    refunded:
      "Nous vous avons remboursé {amount}, soit tout ce que vous avez payé, par le moyen de paiement que vous avez utilisé. L'argent peut mettre jusqu'à 10 jours ouvrés à arriver sur votre compte.",
    ended: "Votre abonnement est terminé et vous ne serez plus débité.",
  },
  pt: {
    confirmSubject: "Confirme sua retratação - WhatsAnalyze",
    confirm:
      "Você não informou o ID da assinatura, então ainda não sabemos se o pedido foi mesmo seu. Só devolvemos seu dinheiro e encerramos sua assinatura depois que você confirmar: abra este link e toque no botão. Sua retratação conta desde o momento em que recebemos o formulário.",
    confirmLink: "Confirmar que fui eu que me retratei",
    confirmUntil:
      "O link funciona até {time}. Sem a sua confirmação, não reembolsamos nem encerramos nada e sua assinatura continua sem alterações.",
    onlyThen:
      "Só reembolsamos ou encerramos algo depois que você nos confirmar assim que o pedido foi seu. Sem a sua confirmação, sua assinatura continua sem alterações. Depois de confirmada, sua retratação conta desde o momento em que recebemos o formulário.",
    refundedSubject:
      "Devolvemos seu dinheiro e encerramos sua assinatura - WhatsAnalyze",
    refunded:
      "Reembolsamos {amount}, tudo o que você pagou, pelo mesmo meio de pagamento que usou. Pode levar até 10 dias úteis para o valor chegar à sua conta.",
    ended: "Sua assinatura foi encerrada e não haverá novas cobranças.",
  },
  it: {
    confirmSubject: "Conferma il tuo recesso - WhatsAnalyze",
    confirm:
      "Non hai indicato un ID abbonamento, quindi non sappiamo ancora se la richiesta viene davvero da te. Ti rimborsiamo e terminiamo il tuo abbonamento solo dopo la tua conferma: apri questo link e tocca il pulsante. Il tuo recesso vale dal momento in cui abbiamo ricevuto il modulo.",
    confirmLink: "Conferma che ho esercitato io il recesso",
    confirmUntil:
      "Il link funziona fino al {time}. Senza la tua conferma non rimborsiamo e non terminiamo nulla, e il tuo abbonamento continua senza modifiche.",
    onlyThen:
      "Rimborsiamo o terminiamo qualcosa solo quando ci avrai confermato in questo modo che la richiesta viene da te. Senza la tua conferma il tuo abbonamento continua senza modifiche. Una volta confermato, il tuo recesso vale dal momento in cui abbiamo ricevuto il modulo.",
    refundedSubject:
      "Ti abbiamo rimborsato e il tuo abbonamento è terminato - WhatsAnalyze",
    refunded:
      "Ti abbiamo rimborsato {amount}, cioè tutto quello che hai pagato, con lo stesso metodo di pagamento che hai usato. Possono volerci fino a 10 giorni lavorativi prima che arrivi sul tuo conto.",
    ended: "Il tuo abbonamento è terminato e non ti verrà addebitato altro.",
  },
  ja: {
    confirmSubject: "契約の撤回の確認をお願いします - WhatsAnalyze",
    confirm:
      "サブスクリプションIDのご入力がなかったため、ご本人からのお申し込みかどうかをまだ確認できていません。返金とサブスクリプションの終了は、ご本人の確認をいただいてから行います。このリンクを開き、ボタンをタップしてください。契約の撤回は、フォームを受け付けた時点のものとして扱います。",
    confirmLink: "自分が契約を撤回したことを確認する",
    confirmUntil:
      "リンクは{time}まで有効です。確認がない場合、返金も終了の手続きも行わず、サブスクリプションはそのまま継続します。",
    onlyThen:
      "この方法でご本人からのお申し込みであることを確認できてから、はじめて返金や終了の手続きを行います。確認がない場合、サブスクリプションはそのまま継続します。確認後、契約の撤回はフォームを受け付けた時点から有効となります。",
    refundedSubject:
      "返金が完了し、サブスクリプションは終了しました - WhatsAnalyze",
    refunded:
      "お支払いいただいた全額{amount}を、お支払いに使われた方法で返金しました。お手元に届くまで、最大10営業日かかることがあります。",
    ended: "サブスクリプションは終了しました。今後の請求はありません。",
  },
  ko: {
    confirmSubject: "계약 철회를 확인해 주세요 - WhatsAnalyze",
    confirm:
      "구독 ID를 입력하지 않으셔서 본인이 요청하신 것인지 아직 알 수 없어요. 본인 확인을 해주셔야 환불하고 구독을 종료해요. 이 링크를 열고 버튼을 눌러 주세요. 계약 철회는 양식이 접수된 시점부터 인정돼요.",
    confirmLink: "본인이 철회했음을 확인하기",
    confirmUntil:
      "링크는 {time}까지 사용할 수 있어요. 확인해 주지 않으시면 환불도 종료도 하지 않고 구독은 그대로 계속돼요.",
    onlyThen:
      "이렇게 본인이 요청하신 것을 확인해 주셔야 환불하거나 종료해요. 확인해 주지 않으시면 구독은 그대로 계속돼요. 확인해 주시면 계약 철회는 양식이 접수된 시점부터 유효해요.",
    refundedSubject: "환불이 처리되고 구독이 종료되었어요 - WhatsAnalyze",
    refunded:
      "결제하신 금액 전액 {amount}을(를) 결제하신 수단으로 환불했어요. 입금되기까지 영업일 기준 최대 10일이 걸릴 수 있어요.",
    ended: "구독이 종료되었으며, 더 이상 결제되지 않아요.",
  },
  "zh-hant": {
    confirmSubject: "請確認你的撤銷通知 - WhatsAnalyze",
    confirm:
      "你沒有填寫訂閱編號，因此我們還無法確定這項要求是否由你本人提出。我們會在你確認之後才退款並終止訂閱：請開啟這個連結，然後點一下按鈕。撤銷通知以我們收到表單的時間為準。",
    confirmLink: "確認是我本人要撤銷",
    confirmUntil:
      "連結在 {time} 之前有效。如果你沒有確認，我們不會退款，也不會終止任何項目，你的訂閱會照常繼續。",
    onlyThen:
      "你以這種方式確認申請由你本人提出之後，我們才會退款或終止訂閱。如果你沒有確認，你的訂閱會照常繼續。確認之後，你的撤銷通知自我們收到表單時起算。",
    refundedSubject: "已退款，訂閱已結束 - WhatsAnalyze",
    refunded:
      "我們已將你支付的全部款項 {amount} 退回你原本的付款方式。款項最多可能需要 10 個工作天才會入帳。",
    ended: "你的訂閱已結束，之後不會再扣款。",
  },
  hi: {
    confirmSubject: "कृपया अपनी अनुबंध वापसी की पुष्टि करें - WhatsAnalyze",
    confirm:
      "आपने सब्सक्रिप्शन ID नहीं दी थी, इसलिए हम अभी नहीं जानते कि यह अनुरोध सच में आपने भेजा है या नहीं। आपकी पुष्टि के बाद ही हम पैसे लौटाएँगे और आपका सब्सक्रिप्शन समाप्त करेंगे: यह लिंक खोलें और वहाँ बटन दबाएँ। आपकी अनुबंध वापसी उस समय से गिनी जाएगी जब फ़ॉर्म हमें मिला था।",
    confirmLink: "पुष्टि करें कि अनुबंध मैंने ही वापस लिया है",
    confirmUntil:
      "लिंक {time} तक काम करेगा। आपकी पुष्टि के बिना हम न पैसे लौटाएँगे, न कुछ समाप्त करेंगे, और आपका सब्सक्रिप्शन पहले की तरह चलता रहेगा।",
    onlyThen:
      "हम पैसे तभी लौटाएँगे या कुछ तभी समाप्त करेंगे जब आप इस तरह पुष्टि कर देंगे कि अनुरोध आपने किया है। आपकी पुष्टि के बिना आपका सब्सक्रिप्शन पहले की तरह चलता रहेगा। पुष्टि के बाद आपकी अनुबंध वापसी उस समय से गिनी जाएगी जब फ़ॉर्म हमें मिला।",
    refundedSubject:
      "आपके पैसे लौटा दिए गए हैं और सब्सक्रिप्शन समाप्त हो गया है - WhatsAnalyze",
    refunded:
      "हमने आपके चुकाए पूरे पैसे, यानी {amount}, उसी तरीके से लौटा दिए हैं जिससे आपने भुगतान किया था। आपके खाते में पहुँचने में 10 कार्यदिवस तक लग सकते हैं।",
    ended:
      "आपका सब्सक्रिप्शन समाप्त हो गया है और आगे कोई पैसा नहीं लिया जाएगा।",
  },
  he: {
    confirmSubject: "נא לאשר את ביטול העסקה - WhatsAnalyze",
    confirm:
      "לא ציינת מזהה מנוי, ולכן עדיין איננו יודעים אם הבקשה באמת הגיעה ממך. נחזיר את הכסף ונסיים את המנוי רק אחרי האישור שלך: יש לפתוח את הקישור הזה וללחוץ על הכפתור. הודעת הביטול תיחשב מהרגע שבו קיבלנו את הטופס.",
    confirmLink: "לאשר שזו הייתה הבקשה שלי",
    confirmUntil:
      "הקישור פועל עד {time}. בלי האישור שלך לא נחזיר כסף ולא נסיים דבר, והמנוי ימשיך ללא שינוי.",
    onlyThen:
      "נחזיר כסף או נסיים משהו רק אחרי אישור כזה שהבקשה הגיעה ממך. בלי האישור שלך המנוי ימשיך ללא שינוי. אחרי האישור, הודעת הביטול תיחשב מהרגע שבו קיבלנו את הטופס.",
    refundedSubject: "הכסף הוחזר והמנוי הסתיים - WhatsAnalyze",
    refunded:
      "החזרנו לך {amount}, את כל מה ששילמת, באמצעי התשלום שבו השתמשת. ייתכן שיעברו עד 10 ימי עסקים עד שהכסף יגיע לחשבון.",
    ended: "המנוי שלך הסתיים, ולא יהיו חיובים נוספים.",
  },
};

const money = ({ amount, currency }: Payment, locale: string) =>
  new Intl.NumberFormat(locale === "zh-hant" ? "zh-Hant" : locale, {
    style: "currency",
    currency: currency.toUpperCase(),
  }).format(amount / 100);

/**
 * Receipt for the customer: content, date and time of their withdrawal. Says
 * that it is refunded and ended only when Stripe has done both. Without proof
 * it promises neither, and first asks for the ID, or with `link` for the tap
 * at `confirmUrl`. `reference` tells support that a reply belongs to it.
 */
export function withdrawalReceipt(
  w: Withdrawal,
  outcome: Outcome,
  reference: string,
  confirmUrl = "",
): MailMessage {
  const copy = COPY[w.locale] ?? COPY.en;
  const shared = sharedCopyFor(w.locale);
  const time = formatReceived(w.receivedAt, w.locale);
  const { link, ask } = outcome.state ? {} : outcome;
  const done = outcome.state === "done";
  const before = [
    fill(shared.hello, { name: w.name }),
    fill(shared.received, { time }),
    ...(link || ask
      ? proofLines(w.locale, copy, {
          contract: w.purchase as Contract,
          link,
          confirmUrl,
          nothingFound: ask === "address and id",
        })
      : []),
  ];
  const facts: [string, string][] = [
    [shared.name, w.name],
    [shared.email, w.email],
    ...(w.reference
      ? [[shared.reference, w.reference] as [string, string]]
      : []),
    [shared.time, time],
  ];
  const after = [
    ...(done
      ? [
          fill(copy.refunded, { amount: money(outcome.payment, w.locale) }),
          copy.ended,
          shared.reply,
        ]
      : link || ask
        ? []
        : [shared.next, shared.reply]),
  ];
  return receipt({
    subject: done
      ? copy.refundedSubject
      : link || ask
        ? copy.confirmSubject
        : shared.subject,
    locale: w.locale,
    before,
    declaration: withdrawalDeclaration(w.purchase, w.locale),
    facts,
    after,
    reference,
    link: { url: confirmUrl, label: copy.confirmLink },
  });
}

/** Days to withdraw in, the day of the purchase not counted (§ 187 BGB). */
export const WITHDRAWAL_DAYS = 14;

/** Calendar days in Germany, as the last day runs until midnight. */
export function daysSincePurchase(boughtAt: Date, receivedAt: Date): number {
  const day = (at: Date) =>
    Date.parse(at.toLocaleDateString("sv-SE", { timeZone: "Europe/Berlin" }));
  return (day(receivedAt) - day(boughtAt)) / (24 * 60 * 60 * 1000);
}

/** Days we have to pay back what is due, from the day the withdrawal arrived. */
const REFUND_DAYS = 14;

const SUBJECTS = {
  started: "refund started",
  done: "refunded and ended",
  notEnded: "refunded, CHECK THE END",
  pending: "refund pending, CHECK",
  approval: "refund WAITS FOR APPROVAL",
  unconfirmed: "refund NOT CONFIRMED, CHECK",
};

/** What the automatic refund did, and what is left for a person. */
function refundNotice(
  { payment, state, detail }: Refund,
  deadline: string,
): string {
  const url = `https://dashboard.stripe.com/${payment.live ? "" : "test/"}payments/${payment.intent}`;
  const amount = money(payment, "en");
  const answer =
    "Our mail only confirmed the receipt, so answer the customer (reply to this mail)";
  return {
    started: `It is proven that the customer is the subscriber, and it was bought at most ${WITHDRAWAL_DAYS} days ago, so a full refund of ${amount} is starting now. A second note with the result follows within a few minutes. If it doesn't, look at ${url} before you do anything: the refund may have gone through. Then check that the subscription ends and answer the customer.`,
    done: `Nothing left to do. ${amount} was refunded in full (${detail}), access has ended, and the subscription doesn't renew (Stripe shows it as active until the end of its period). The customer was told. ${url}`,
    notEnded: `${amount} was refunded in full (${detail}): don't refund it again. But we couldn't confirm that the subscription ended. It usually still does within minutes, when Stripe tells us about the refund. Check that it doesn't renew: ${url} ${answer}.`,
    pending: `Stripe took the refund of ${amount} but hasn't finished it (status "${detail}", for example because our balance is too low): don't refund it again. Look at ${url}. The subscription ends by itself once the refund succeeds. ${answer} then, by ${deadline} at the latest.`,
    approval: `NOT refunded yet: Stripe holds the refund of ${amount} until someone approves it under Settings > Approvals > Requests. Approve it there by ${deadline} and don't refund it by hand as well. The request expires after 14 days. Once refunded, the subscription ends by itself. ${answer} then. ${url}`,
    unconfirmed: `Stripe didn't confirm the refund of ${amount} (${detail}). Look at ${url} first: if it was refunded, don't do it again. If not, and it isn't disputed, refund it in full by ${deadline}; that also ends the subscription. ${answer} then.`,
  }[state];
}

/** What is left for a person when Stripe wasn't touched. */
function untouchedNotice(
  w: Withdrawal,
  { why, proven, ask, link }: Untouched,
  reference: string,
  deadline: string,
): string {
  const nothing = `Nothing was cancelled or refunded automatically${why ? `: ${why}` : ""}.`;
  const refund =
    w.purchase === "pdf"
      ? `Find the purchase in Stripe, refund what is due by ${deadline}`
      : `Find the purchase in Stripe, refund it in full by ${deadline} (that also ends the subscription; keep nothing for the days used)`;
  const answer = `${refund} and answer the customer (reply to this mail).`;
  const proof = `a reply from ${w.email} that quotes our mail or "Ref: ${reference}" (a sender address alone can be faked), or a subscription ID that belongs to the email address the customer gives`;
  if (link)
    return `Do nothing unless the customer replies. ${nothing} We can't tell whether this came from the subscriber, so they got a link to confirm it, which works until ${formatReceived(link.until, "en")}. If they do, the refund and the end run by themselves and a second mail arrives here: "Confirmed: …". If they reply instead, this is proof: ${proof}. Then: ${answer}`;
  if (ask)
    return `Do not refund or end anything until the customer has proven it is them. ${nothing} They were asked for ${ask === "id" ? "the subscription ID" : "the email address of the purchase and the subscription ID"}, and the answer comes to this mailbox. This is proof: ${proof}. Then: ${answer}`;
  return `${nothing} ${answer} ${
    proven
      ? "It is proven that the customer is the subscriber."
      : "The address isn't verified: check that it belongs to the purchase before refunding."
  }`;
}

/**
 * Note to the support inbox. Replying to it writes to the customer. Our code
 * can't delete it there, so it says itself when it has to go. `confirmedAt`:
 * the second note, once the link was used.
 */
export function withdrawalNotice(
  w: Withdrawal,
  outcome: Outcome,
  reference: string,
  confirmedAt?: Date,
): MailMessage {
  const deadline = longDate(
    new Date(w.receivedAt.getTime() + REFUND_DAYS * 24 * 60 * 60 * 1000),
  );
  const lines = [
    `Withdrawal: ${withdrawalDeclaration(w.purchase, "en")}`,
    `Name: ${w.name}`,
    `Email: ${w.email}`,
    `Subscription ID or date: ${w.reference || "not given"}`,
    `Received: ${formatReceived(w.receivedAt, "en")}`,
    ...(confirmedAt
      ? [`Confirmed with the link: ${formatReceived(confirmedAt, "en")}`]
      : []),
    `Language: ${w.locale}`,
    `Ref: ${reference}`,
  ];
  const todo = outcome.state
    ? refundNotice(outcome, deadline)
    : untouchedNotice(w, outcome, reference, deadline);
  const keep = `Keep this mail and your answers to the customer until ${lastDayKept(w.receivedAt)}, then delete them from the mailbox: that doesn't happen automatically.`;
  return {
    subject: `${confirmedAt ? "Confirmed: " : ""}Withdrawal (Widerruf)${outcome.state ? `, ${SUBJECTS[outcome.state]}` : ""}: ${sharedCopyFor("en").product[w.purchase]}`,
    text: `${lines.join("\n")}\n\n${todo}\n\n${keep}`,
    html: `<ul>${lines.map((l) => `<li>${escapeHtml(l)}</li>`).join("")}</ul><p>${escapeHtml(todo)}</p><p>${escapeHtml(keep)}</p>`,
  };
}
