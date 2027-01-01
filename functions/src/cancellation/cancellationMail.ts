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

/** Who takes the payments, by the ID: PayPal's start with "I-". */
export const providerOf = ({ reference }: Pick<Cancellation, "reference">) =>
  /^I-/i.test(reference) ? "PayPal" : "Stripe";

type Copy = {
  subject: string;
  received: string;
  declaration: Record<Kind, string>;
  reference: string;
  reason: string;
  end: string;
  earliest: string;
  via: string;
  /** Stripe or PayPal has the end date. */
  ends: string;
  /** It hasn't: someone looks it up. */
  endsSoon: string;
  endsOn: string;
  checkReason: string;
  apple: string;
  paypal: string;
  /** No ID, but one subscription that fits: the link, and around it. */
  confirmSubject: string;
  confirm: string;
  confirmLink: string;
  confirmUntil: string;
  /** The other two ways: a reply, or the ID. */
  confirmOther: string;
  confirmIgnore: string;
  /** No subscription found: what to answer, and where the ID is. */
  ask: string;
  askId: string;
  /** Instead of `askId`, for an ID that is PayPal's. */
  askPaypalId: string;
  /** No ID given, and no link: ask for it. */
  noId: string;
  /** Goes with both questions: nothing ends before the answer. */
  onlyThen: string;
  /** An ID we couldn't look up, as PayPal didn't answer. */
  checkId: string;
  /** As `checkReason` and `paypal`, while it isn't clear who wrote. */
  checkReasonLater: string;
  paypalLater: string;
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
    confirmSubject: "Please confirm your cancellation - WhatsAnalyze",
    confirm:
      "You didn't give a subscription ID, so we can't tell yet whether this request came from you. We only end your subscription once you confirm it: open this link and tap the button there. Your subscription then ends with the period you've paid for, and your cancellation counts from the moment the form reached us.",
    confirmLink: "Confirm that I cancelled",
    confirmUntil:
      "The link works until {time}. Without your confirmation we don't end anything, and your subscription continues unchanged.",
    confirmOther:
      "Or reply to this email from this address and leave its text in your reply. Or send the form again with your subscription ID, which ends it at once: it starts with “sub_” and is in the email you got after the purchase, “{mail}”.",
    confirmIgnore: "You didn't ask for this? Then you can ignore this email.",
    ask: "We couldn't find your subscription with these details. Please reply to this email with the email address you used for the purchase and your subscription ID, and leave the text of this email in your reply.",
    askId:
      "The ID starts with “sub_”. It's in the email you got after the purchase, with the subject “{mail}”.",
    askPaypalId:
      "Your ID starts with “I-”, so it belongs to a PayPal subscription. Please check it for typos, and give us the email address your PayPal account had when you bought it.",
    noId: "You didn't give a subscription ID, so we can't tell yet whether this request came from you. Please reply to this email from this address with your subscription ID, and leave the text of this email in your reply. Or send the form again with the ID.",
    onlyThen:
      "We only end your subscription once you've confirmed in this way that the request came from you. Without your confirmation we don't end anything, and your subscription continues unchanged. Once you've confirmed, your cancellation counts from the moment the form reached us.",
    checkId:
      "We first check whether your subscription ID belongs to this email address. Only then do we end your subscription and email you the end date. If something doesn't match, we'll ask you.",
    checkReasonLater:
      "We'll check your reason once it's clear that the cancellation came from you. We'll then tell you by email whether the contract ends sooner.",
    paypalLater:
      "Do you still pay through PayPal? There, too, we only stop the payments once it's clear that the cancellation came from you. You can also do it yourself: in PayPal under Settings → Payments → Automatic payments.",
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
    confirmSubject: "Bitte bestätige deine Kündigung - WhatsAnalyze",
    confirm:
      "Du hast keine Abo-ID angegeben. Deshalb wissen wir noch nicht, ob die Anfrage wirklich von dir kommt. Wir beenden dein Abo erst, wenn du das bestätigst: Öffne diesen Link und tippe dort auf die Schaltfläche. Dann endet dein Abo mit dem bezahlten Zeitraum, und deine Kündigung zählt ab dem Moment, in dem das Formular bei uns eingegangen ist.",
    confirmLink: "Bestätigen, dass ich gekündigt habe",
    confirmUntil:
      "Der Link funktioniert bis {time}. Ohne deine Bestätigung beenden wir nichts, und dein Abo läuft unverändert weiter.",
    confirmOther:
      "Oder antworte von dieser Adresse auf diese E-Mail und lass ihren Text in der Antwort stehen. Oder schick das Formular noch einmal mit deiner Abo-ID ab, dann geht es sofort. Die ID beginnt mit „sub_“ und steht in der E-Mail nach dem Kauf, „{mail}“.",
    confirmIgnore:
      "Die Anfrage kam nicht von dir? Dann kannst du diese E-Mail ignorieren.",
    ask: "Mit diesen Angaben haben wir dein Abo nicht gefunden. Antworte bitte auf diese E-Mail und nenn uns die E-Mail-Adresse, mit der du gekauft hast, und deine Abo-ID. Lass den Text dieser E-Mail in der Antwort stehen.",
    askId:
      "Die ID beginnt mit „sub_“. Sie steht in der E-Mail, die du nach dem Kauf bekommen hast, mit dem Betreff „{mail}“.",
    askPaypalId:
      "Deine ID beginnt mit „I-“, gehört also zu einem PayPal-Abo. Prüf sie bitte auf Tippfehler und nenn uns die E-Mail-Adresse, die dein PayPal-Konto beim Kauf hatte.",
    noId: "Du hast keine Abo-ID angegeben. Deshalb wissen wir noch nicht, ob die Anfrage wirklich von dir kommt. Antworte bitte von dieser Adresse auf diese E-Mail und nenn uns deine Abo-ID. Lass den Text dieser E-Mail in der Antwort stehen. Oder schick das Formular noch einmal mit der ID ab.",
    onlyThen:
      "Wir beenden dein Abo erst, wenn du uns so bestätigt hast, dass die Anfrage von dir kommt. Ohne deine Bestätigung beenden wir nichts, und dein Abo läuft unverändert weiter. Hast du sie bestätigt, zählt deine Kündigung ab dem Moment, in dem das Formular bei uns eingegangen ist.",
    checkId:
      "Wir prüfen zuerst, ob deine Abo-ID zu dieser E-Mail-Adresse gehört. Erst dann beenden wir dein Abo und schicken dir das Enddatum per E-Mail. Passt etwas nicht zusammen, fragen wir bei dir nach.",
    checkReasonLater:
      "Deinen Grund prüfen wir, sobald feststeht, dass die Kündigung von dir kommt. Dann sagen wir dir per E-Mail, ob der Vertrag früher endet.",
    paypalLater:
      "Zahlst du noch über PayPal? Auch dort stoppen wir die Zahlungen erst, wenn feststeht, dass die Kündigung von dir kommt. Du kannst es auch selbst tun: in PayPal unter Einstellungen → Zahlungen → Automatische Zahlungen.",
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
    confirmSubject: "Confirma tu cancelación - WhatsAnalyze",
    confirm:
      "No indicaste ningún ID de suscripción, así que todavía no sabemos si la solicitud es realmente tuya. Solo terminaremos tu suscripción cuando lo confirmes: abre este enlace y pulsa el botón. Tu suscripción terminará entonces al final del periodo pagado, y tu cancelación contará desde el momento en que recibimos el formulario.",
    confirmLink: "Confirmar que he cancelado yo",
    confirmUntil:
      "El enlace funciona hasta el {time}. Sin tu confirmación no terminamos nada y tu suscripción continúa sin cambios.",
    confirmOther:
      "También puedes responder a este correo desde esta dirección, dejando su texto en la respuesta, o volver a enviar el formulario con tu ID de suscripción, y entonces es inmediato: empieza por «sub_» y está en el correo que recibiste después de la compra, «{mail}».",
    confirmIgnore:
      "¿No lo has solicitado tú? Entonces puedes ignorar este correo.",
    ask: "No hemos encontrado tu suscripción con estos datos. Responde a este correo con la dirección de correo que usaste para la compra y tu ID de suscripción, y deja el texto de este correo en la respuesta.",
    askId:
      "El ID empieza por «sub_». Está en el correo que recibiste después de la compra, con el asunto «{mail}».",
    askPaypalId:
      "Tu ID empieza por «I-», así que corresponde a una suscripción de PayPal. Comprueba que no tenga errores e indícanos la dirección de correo que tenía tu cuenta de PayPal en el momento de la compra.",
    noId: "No indicaste ningún ID de suscripción, así que todavía no sabemos si la solicitud es realmente tuya. Responde a este correo desde esta dirección con tu ID de suscripción y deja el texto de este correo en la respuesta. O vuelve a enviar el formulario con el ID.",
    onlyThen:
      "Solo terminaremos tu suscripción cuando nos hayas confirmado así que la solicitud es tuya. Sin tu confirmación no terminamos nada y tu suscripción continúa sin cambios. Una vez confirmada, tu cancelación contará desde el momento en que recibimos el formulario.",
    checkId:
      "Primero comprobamos si tu ID de suscripción corresponde a esta dirección de correo. Solo entonces terminaremos tu suscripción y te enviaremos la fecha de fin por correo. Si algo no coincide, te preguntaremos.",
    checkReasonLater:
      "Revisaremos tu motivo cuando esté claro que la cancelación es tuya. Entonces te diremos por correo si el contrato termina antes.",
    paypalLater:
      "¿Todavía pagas con PayPal? También allí detendremos los pagos solo cuando esté claro que la cancelación es tuya. También puedes hacerlo tú: en PayPal, en Configuración → Pagos → Pagos automáticos.",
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
    confirmSubject: "Confirmez votre résiliation - WhatsAnalyze",
    confirm:
      "Vous n'avez pas indiqué d'ID d'abonnement. Nous ne savons donc pas encore si cette demande vient bien de vous. Nous ne mettrons fin à votre abonnement qu'après votre confirmation : ouvrez ce lien et appuyez sur le bouton. Votre abonnement prendra alors fin avec la période déjà payée, et votre résiliation comptera à partir du moment où nous avons reçu le formulaire.",
    confirmLink: "Confirmer que c'est bien moi qui ai résilié",
    confirmUntil:
      "Le lien fonctionne jusqu'au {time}. Sans votre confirmation, nous ne mettons fin à rien et votre abonnement continue sans changement.",
    confirmOther:
      "Vous pouvez aussi répondre à cet e-mail depuis cette adresse, en laissant son texte dans la réponse, ou renvoyer le formulaire avec votre ID d'abonnement, et c'est alors immédiat : il commence par « sub_ » et figure dans l'e-mail reçu après l'achat, « {mail} ».",
    confirmIgnore:
      "Cette demande ne vient pas de vous ? Vous pouvez alors ignorer cet e-mail.",
    ask: "Nous n'avons pas trouvé votre abonnement avec ces informations. Répondez à cet e-mail en indiquant l'adresse e-mail utilisée pour l'achat et votre ID d'abonnement, et laissez le texte de cet e-mail dans la réponse.",
    askId:
      "L'ID commence par « sub_ ». Il figure dans l'e-mail reçu après l'achat, dont l'objet est « {mail} ».",
    askPaypalId:
      "Votre ID commence par « I- » : il correspond donc à un abonnement PayPal. Vérifiez qu'il ne contient pas d'erreur et indiquez-nous l'adresse e-mail de votre compte PayPal au moment de l'achat.",
    noId: "Vous n'avez pas indiqué d'ID d'abonnement : nous ne savons donc pas encore si la demande vient bien de vous. Répondez à cet e-mail depuis cette adresse en indiquant votre ID d'abonnement, et laissez le texte de cet e-mail dans la réponse. Ou renvoyez le formulaire avec l'ID.",
    onlyThen:
      "Nous ne mettrons fin à votre abonnement qu'une fois que vous nous aurez ainsi confirmé que la demande vient de vous. Sans votre confirmation, nous ne mettons fin à rien et votre abonnement continue sans changement. Une fois confirmée, votre résiliation compte à partir du moment où nous avons reçu le formulaire.",
    checkId:
      "Nous vérifions d'abord que votre ID d'abonnement correspond à cette adresse e-mail. Ce n'est qu'ensuite que nous mettrons fin à votre abonnement et vous enverrons la date de fin par e-mail. Si quelque chose ne correspond pas, nous vous poserons la question.",
    checkReasonLater:
      "Nous examinerons votre motif dès qu'il sera établi que la résiliation vient de vous. Nous vous dirons alors par e-mail si le contrat prend fin plus tôt.",
    paypalLater:
      "Vous payez encore par PayPal ? Là aussi, nous n'arrêterons les paiements qu'une fois établi que la résiliation vient de vous. Vous pouvez aussi le faire vous-même : dans PayPal, sous Paramètres → Paiements → Paiements automatiques.",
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
    confirmSubject: "Confirme seu cancelamento - WhatsAnalyze",
    confirm:
      "Você não informou o ID da assinatura, então ainda não sabemos se o pedido foi mesmo seu. Só encerramos sua assinatura depois que você confirmar: abra este link e toque no botão. Sua assinatura termina então no fim do período já pago, e seu cancelamento conta desde o momento em que recebemos o formulário.",
    confirmLink: "Confirmar que fui eu que cancelei",
    confirmUntil:
      "O link funciona até {time}. Sem a sua confirmação, não encerramos nada e sua assinatura continua sem alterações.",
    confirmOther:
      "Você também pode responder a este e-mail a partir deste endereço, mantendo o texto dele na resposta, ou enviar o formulário de novo com o ID da sua assinatura, e aí é imediato: ele começa com “sub_” e está no e-mail que você recebeu depois da compra, “{mail}”.",
    confirmIgnore: "Não foi você que pediu? Então pode ignorar este e-mail.",
    ask: "Não encontramos sua assinatura com esses dados. Responda a este e-mail com o endereço de e-mail usado na compra e o ID da sua assinatura, e mantenha o texto deste e-mail na resposta.",
    askId:
      "O ID começa com “sub_”. Ele está no e-mail que você recebeu depois da compra, com o assunto “{mail}”.",
    askPaypalId:
      "Seu ID começa com “I-”, portanto é de uma assinatura do PayPal. Verifique se ele não tem erros e informe o endereço de e-mail que sua conta do PayPal tinha na época da compra.",
    noId: "Você não informou o ID da assinatura, então ainda não sabemos se o pedido foi mesmo seu. Responda a este e-mail a partir deste endereço com o ID da sua assinatura e mantenha o texto deste e-mail na resposta. Ou envie o formulário de novo com o ID.",
    onlyThen:
      "Só encerramos sua assinatura depois que você nos confirmar assim que o pedido foi seu. Sem a sua confirmação, não encerramos nada e sua assinatura continua sem alterações. Depois de confirmado, seu cancelamento conta desde o momento em que recebemos o formulário.",
    checkId:
      "Primeiro verificamos se o ID da sua assinatura pertence a este endereço de e-mail. Só então encerramos sua assinatura e enviamos a data de término por e-mail. Se algo não bater, perguntaremos a você.",
    checkReasonLater:
      "Vamos analisar seu motivo assim que estiver claro que o cancelamento foi pedido por você. Então avisaremos por e-mail se o contrato termina antes.",
    paypalLater:
      "Ainda paga pelo PayPal? Lá também só paramos os pagamentos quando estiver claro que o cancelamento foi pedido por você. Você também pode fazer isso: no PayPal, em Configurações → Pagamentos → Pagamentos automáticos.",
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
    confirmSubject: "Conferma la tua disdetta - WhatsAnalyze",
    confirm:
      "Non hai indicato un ID abbonamento, quindi non sappiamo ancora se la richiesta viene davvero da te. Terminiamo il tuo abbonamento solo dopo la tua conferma: apri questo link e tocca il pulsante. Il tuo abbonamento terminerà allora con il periodo già pagato e la tua disdetta conterà dal momento in cui abbiamo ricevuto il modulo.",
    confirmLink: "Conferma che ho disdetto io",
    confirmUntil:
      "Il link funziona fino al {time}. Senza la tua conferma non terminiamo nulla e il tuo abbonamento continua senza modifiche.",
    confirmOther:
      "Oppure rispondi a questa email da questo indirizzo, lasciando il suo testo nella risposta, o invia di nuovo il modulo con il tuo ID abbonamento, e sarà immediato: inizia con “sub_” e si trova nell'email ricevuta dopo l'acquisto, “{mail}”.",
    confirmIgnore: "Non l'hai chiesto tu? Allora puoi ignorare questa email.",
    ask: "Con questi dati non abbiamo trovato il tuo abbonamento. Rispondi a questa email indicando l'indirizzo email usato per l'acquisto e il tuo ID abbonamento, e lascia il testo di questa email nella risposta.",
    askId:
      "L'ID inizia con “sub_”. Si trova nell'email che hai ricevuto dopo l'acquisto, con oggetto “{mail}”.",
    askPaypalId:
      "Il tuo ID inizia con “I-”, quindi appartiene a un abbonamento PayPal. Controlla che non contenga errori e indicaci l'indirizzo email che aveva il tuo conto PayPal al momento dell'acquisto.",
    noId: "Non hai indicato un ID abbonamento, quindi non sappiamo ancora se la richiesta viene davvero da te. Rispondi a questa email da questo indirizzo indicando il tuo ID abbonamento e lascia il testo di questa email nella risposta. Oppure invia di nuovo il modulo con l'ID.",
    onlyThen:
      "Terminiamo il tuo abbonamento solo quando ci avrai confermato in questo modo che la richiesta viene da te. Senza la tua conferma non terminiamo nulla e il tuo abbonamento continua senza modifiche. Una volta confermata, la tua disdetta vale dal momento in cui abbiamo ricevuto il modulo.",
    checkId:
      "Prima verifichiamo se il tuo ID abbonamento corrisponde a questo indirizzo email. Solo allora terminiamo il tuo abbonamento e ti inviamo la data di fine via email. Se qualcosa non corrisponde, te lo chiederemo.",
    checkReasonLater:
      "Esamineremo il tuo motivo appena sarà chiaro che la disdetta viene da te. Allora ti diremo via email se il contratto termina prima.",
    paypalLater:
      "Paghi ancora con PayPal? Anche lì interrompiamo i pagamenti solo quando è chiaro che la disdetta viene da te. Puoi farlo anche tu: in PayPal, in Impostazioni → Pagamenti → Pagamenti automatici.",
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
    confirmSubject: "解約の確認をお願いします - WhatsAnalyze",
    confirm:
      "サブスクリプションIDのご入力がなかったため、ご本人からのお申し込みかどうかをまだ確認できていません。サブスクリプションを終了するのは、ご本人の確認をいただいてからです。このリンクを開き、ボタンをタップしてください。サブスクリプションはお支払い済みの期間の終わりに終了し、解約はフォームを受け付けた時点のものとして扱います。",
    confirmLink: "自分が解約したことを確認する",
    confirmUntil:
      "リンクは{time}まで有効です。確認がない場合、終了の手続きは行わず、サブスクリプションはそのまま継続します。",
    confirmOther:
      "または、このメールの本文を残したまま、このアドレスからご返信ください。サブスクリプションIDを入力してフォームをもう一度送信していただければ、すぐに手続きされます。IDは「sub_」で始まり、ご購入後のメール「{mail}」に記載されています。",
    confirmIgnore:
      "お心当たりがない場合は、このメールを無視していただいて構いません。",
    ask: "ご入力の内容ではサブスクリプションが見つかりませんでした。ご購入時のメールアドレスとサブスクリプションIDを、このメールの本文を残したまま、ご返信でお知らせください。",
    askId:
      "IDは「sub_」で始まります。ご購入後にお送りした件名「{mail}」のメールに記載されています。",
    askPaypalId:
      "入力されたIDは「I-」で始まるため、PayPalのサブスクリプションのものです。IDに誤りがないかご確認のうえ、ご購入時のPayPalアカウントのメールアドレスをお知らせください。",
    noId: "サブスクリプションIDが入力されていないため、ご本人からのお申し込みかどうかをまだ確認できていません。このメールの本文を残したまま、このアドレスからのご返信でサブスクリプションIDをお知らせください。または、IDを入力してフォームをもう一度送信してください。",
    onlyThen:
      "この方法でご本人からのお申し込みであることを確認できてから、はじめてサブスクリプションを終了します。確認がない場合、終了の手続きは行わず、サブスクリプションはそのまま継続します。確認後、解約はフォームを受け付けた時点から有効となります。",
    checkId:
      "まず、サブスクリプションIDがこのメールアドレスのものかどうかを確認します。確認できてからサブスクリプションを終了し、終了日をメールでお知らせします。一致しない点がある場合は、こちらからお尋ねします。",
    checkReasonLater:
      "理由は、解約がご本人によるものと確認できてから確認します。そのうえで、契約がより早く終了するかどうかをメールでお知らせします。",
    paypalLater:
      "まだPayPalでお支払いですか？その場合も、解約がご本人によるものと確認できてから支払いを停止します。ご自身で停止することもできます：PayPalの設定 → 支払い → 自動支払い。",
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
    confirmSubject: "계약 해지를 확인해 주세요 - WhatsAnalyze",
    confirm:
      "구독 ID를 입력하지 않으셔서 본인이 요청하신 것인지 아직 알 수 없어요. 본인 확인을 해주셔야 구독을 종료해요. 이 링크를 열고 버튼을 눌러 주세요. 그러면 구독은 이미 결제한 기간이 끝날 때 종료되고, 해지는 양식이 접수된 시점부터 인정돼요.",
    confirmLink: "본인이 해지했음을 확인하기",
    confirmUntil:
      "링크는 {time}까지 사용할 수 있어요. 확인해 주지 않으시면 아무것도 종료하지 않고 구독은 그대로 계속돼요.",
    confirmOther:
      "또는 이 주소에서 이 이메일에 답장하면서 본문을 그대로 남겨 주세요. 구독 ID를 넣어 양식을 다시 보내면 바로 처리돼요. ID는 “sub_”로 시작하고, 구매 후 받으신 “{mail}” 이메일에 있어요.",
    confirmIgnore:
      "요청하신 적이 없나요? 그렇다면 이 이메일은 무시하셔도 돼요.",
    ask: "입력하신 정보로는 구독을 찾지 못했어요. 구매할 때 사용한 이메일 주소와 구독 ID를 이 메일에 답장으로 알려주세요. 답장에 이 메일의 본문을 그대로 남겨 주세요.",
    askId:
      "ID는 “sub_”로 시작해요. 구매 후 받으신 “{mail}” 제목의 이메일에 있어요.",
    askPaypalId:
      "입력하신 ID는 “I-”로 시작하므로 PayPal 구독의 ID예요. ID에 오타가 없는지 확인하고, 구매 당시 PayPal 계정의 이메일 주소를 알려주세요.",
    noId: "구독 ID를 입력하지 않으셔서 본인이 요청하신 것인지 아직 알 수 없어요. 이 주소에서 이 메일에 답장하면서 구독 ID를 알려주시고, 본문은 그대로 남겨 주세요. 또는 ID를 넣어 양식을 다시 보내 주세요.",
    onlyThen:
      "이렇게 본인이 요청하신 것을 확인해 주셔야 구독을 종료해요. 확인해 주지 않으시면 아무것도 종료하지 않고 구독은 그대로 계속돼요. 확인해 주시면 해지는 양식이 접수된 시점부터 유효해요.",
    checkId:
      "먼저 구독 ID가 이 이메일 주소의 것인지 확인해요. 확인된 후에만 구독을 종료하고 종료일을 이메일로 보내드려요. 맞지 않는 점이 있으면 다시 여쭤볼게요.",
    checkReasonLater:
      "본인이 해지하신 것이 확인되면 사유를 살펴볼게요. 그런 다음 계약이 더 일찍 끝나는지 이메일로 알려드릴게요.",
    paypalLater:
      "아직 PayPal로 결제하시나요? 그 경우에도 본인이 해지하신 것이 확인되어야 결제를 중단해요. 직접 하실 수도 있어요: PayPal의 설정 → 결제 → 자동 결제.",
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
    confirmSubject: "請確認你的終止通知 - WhatsAnalyze",
    confirm:
      "你沒有填寫訂閱編號，因此我們還無法確定這項要求是否由你本人提出。我們會在你確認之後才終止訂閱：請開啟這個連結，然後點一下按鈕。你的訂閱會在已付款的期間結束時終止，而終止通知以我們收到表單的時間為準。",
    confirmLink: "確認是我本人要終止",
    confirmUntil:
      "連結在 {time} 之前有效。如果你沒有確認，我們不會終止任何項目，你的訂閱會照常繼續。",
    confirmOther:
      "你也可以用這個地址回覆這封郵件，並在回覆中保留原文；或填上訂閱編號再次送出表單，就會立即處理。編號以「sub_」開頭，可在購買後收到的郵件「{mail}」中找到。",
    confirmIgnore: "這不是你提出的要求嗎？那麼你可以忽略這封郵件。",
    ask: "我們用這些資料找不到你的訂閱。請回覆這封郵件，告訴我們你購買時使用的電子郵件地址和訂閱編號，並在回覆中保留這封郵件的原文。",
    askId:
      "編號以「sub_」開頭，可在你購買後收到的郵件中找到，主旨為「{mail}」。",
    askPaypalId:
      "你的編號以「I-」開頭，屬於 PayPal 訂閱。請檢查編號是否有誤，並告訴我們你購買時 PayPal 帳戶使用的電子郵件地址。",
    noId: "你沒有填寫訂閱編號，因此我們還無法確定這項申請是否由你本人提出。請用這個地址回覆這封郵件，告訴我們你的訂閱編號，並在回覆中保留這封郵件的原文。你也可以填上編號，再次送出表單。",
    onlyThen:
      "你以這種方式確認申請由你本人提出之後，我們才會終止你的訂閱。如果你沒有確認，我們不會終止任何項目，你的訂閱會照常繼續。確認之後，你的終止通知自我們收到表單時起算。",
    checkId:
      "我們會先確認你的訂閱編號是否屬於這個電子郵件地址。確認之後，我們才會終止你的訂閱，並以電子郵件告知結束日期。如有不符之處，我們會再向你詢問。",
    checkReasonLater:
      "確定終止通知由你本人送出之後，我們會審視你的原因，並以電子郵件告知合約是否會提早結束。",
    paypalLater:
      "你還在用 PayPal 付款嗎？同樣要在確定終止通知由你本人送出之後，我們才會在那裡停止付款。你也可以自己操作：PayPal 的設定 → 付款 → 自動付款。",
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
    confirmSubject: "कृपया अपने रद्दीकरण की पुष्टि करें - WhatsAnalyze",
    confirm:
      "आपने सब्सक्रिप्शन ID नहीं दी थी, इसलिए हम अभी नहीं जानते कि यह अनुरोध सच में आपने भेजा है या नहीं। आपकी पुष्टि के बाद ही हम आपका सब्सक्रिप्शन समाप्त करेंगे: यह लिंक खोलें और वहाँ बटन दबाएँ। तब आपका सब्सक्रिप्शन भुगतान की गई अवधि के अंत में समाप्त होगा, और आपका रद्दीकरण उस समय से गिना जाएगा जब फ़ॉर्म हमें मिला था।",
    confirmLink: "पुष्टि करें कि मैंने ही रद्द किया है",
    confirmUntil:
      "लिंक {time} तक काम करेगा। आपकी पुष्टि के बिना हम कुछ भी समाप्त नहीं करेंगे और आपका सब्सक्रिप्शन पहले की तरह चलता रहेगा।",
    confirmOther:
      "या इसी पते से इस ईमेल का जवाब दें और इसका मूल पाठ जवाब में रहने दें। या अपनी सब्सक्रिप्शन ID के साथ फ़ॉर्म फिर से भेजें, तब यह तुरंत हो जाएगा: ID “sub_” से शुरू होती है और खरीद के बाद मिले ईमेल “{mail}” में है।",
    confirmIgnore:
      "क्या यह अनुरोध आपने नहीं भेजा? तो आप इस ईमेल को अनदेखा कर सकते हैं।",
    ask: "इस जानकारी से हमें आपका सब्सक्रिप्शन नहीं मिला। कृपया इस ईमेल का जवाब देकर वह ईमेल पता बताएँ जिससे आपने खरीदा था, और अपनी सब्सक्रिप्शन ID। इस ईमेल का मूल पाठ जवाब में रहने दें।",
    askId:
      "ID “sub_” से शुरू होती है। यह खरीद के बाद मिले ईमेल में है, जिसका विषय “{mail}” है।",
    askPaypalId:
      "आपकी ID “I-” से शुरू होती है, यानी यह PayPal सब्सक्रिप्शन की है। कृपया जाँच लें कि इसमें कोई गलती न हो, और वह ईमेल पता बताएँ जो खरीदते समय आपके PayPal खाते में था।",
    noId: "आपने सब्सक्रिप्शन ID नहीं दी, इसलिए हम अभी नहीं जानते कि यह अनुरोध सच में आपने किया है या नहीं। कृपया इसी पते से इस ईमेल का जवाब देकर अपनी सब्सक्रिप्शन ID बताएँ और इस ईमेल का मूल पाठ जवाब में रहने दें। या ID के साथ फ़ॉर्म फिर से भेजें।",
    onlyThen:
      "हम आपका सब्सक्रिप्शन तभी समाप्त करेंगे जब आप इस तरह पुष्टि कर देंगे कि अनुरोध आपने किया है। आपकी पुष्टि के बिना हम कुछ भी समाप्त नहीं करेंगे और आपका सब्सक्रिप्शन पहले की तरह चलता रहेगा। पुष्टि के बाद आपका रद्दीकरण उस समय से गिना जाएगा जब फ़ॉर्म हमें मिला।",
    checkId:
      "पहले हम जाँचेंगे कि आपकी सब्सक्रिप्शन ID इसी ईमेल पते की है या नहीं। उसके बाद ही हम आपका सब्सक्रिप्शन समाप्त करेंगे और समाप्ति की तारीख ईमेल से भेजेंगे। कुछ मेल न खाने पर हम आपसे पूछेंगे।",
    checkReasonLater:
      "यह स्पष्ट होने पर कि रद्दीकरण आपने ही भेजा है, हम आपका कारण देखेंगे। फिर हम ईमेल से बताएँगे कि अनुबंध पहले समाप्त होगा या नहीं।",
    paypalLater:
      "क्या आप अब भी PayPal से भुगतान करते हैं? वहाँ भी हम भुगतान तभी रोकेंगे जब यह स्पष्ट हो कि रद्दीकरण आपने ही भेजा है। आप खुद भी कर सकते हैं: PayPal में सेटिंग्स → भुगतान → स्वचालित भुगतान।",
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
    confirmSubject: "נא לאשר את סיום המנוי - WhatsAnalyze",
    confirm:
      "לא ציינת מזהה מנוי, ולכן עדיין איננו יודעים אם הבקשה באמת הגיעה ממך. נסיים את המנוי רק אחרי האישור שלך: יש לפתוח את הקישור הזה וללחוץ על הכפתור. המנוי יסתיים אז בסוף התקופה ששולמה, והודעת הסיום תיחשב מהרגע שבו קיבלנו את הטופס.",
    confirmLink: "לאשר שזו הייתה הבקשה שלי",
    confirmUntil:
      "הקישור פועל עד {time}. בלי האישור שלך לא נסיים דבר, והמנוי ימשיך ללא שינוי.",
    confirmOther:
      "אפשר גם להשיב לאימייל הזה מהכתובת הזו ולהשאיר את הטקסט שלו בתשובה, או לשלוח את הטופס שוב עם מזהה המנוי, ואז זה מיידי: המזהה מתחיל ב-“sub_” ומופיע באימייל שקיבלת אחרי הרכישה, “{mail}”.",
    confirmIgnore: "הבקשה לא הגיעה ממך? אפשר להתעלם מהאימייל הזה.",
    ask: "לא מצאנו את המנוי שלך לפי הפרטים האלה. נא להשיב לאימייל הזה עם כתובת האימייל ששימשה לרכישה ועם מזהה המנוי, ולהשאיר את הטקסט של האימייל הזה בתשובה.",
    askId:
      "המזהה מתחיל ב-“sub_”. הוא מופיע באימייל שקיבלת אחרי הרכישה, בנושא “{mail}”.",
    askPaypalId:
      "המזהה שלך מתחיל ב-“I-”, ולכן הוא שייך למנוי PayPal. נא לבדוק שאין בו טעויות, ולציין את כתובת האימייל שהייתה לחשבון ה-PayPal שלך בזמן הרכישה.",
    noId: "לא צוין מזהה מנוי, ולכן אנחנו עדיין לא יודעים אם הבקשה באמת הגיעה ממך. נא להשיב לאימייל הזה מהכתובת הזו עם מזהה המנוי, ולהשאיר את הטקסט של האימייל הזה בתשובה. אפשר גם לשלוח את הטופס שוב עם המזהה.",
    onlyThen:
      "נסיים את המנוי רק אחרי אישור כזה שהבקשה הגיעה ממך. בלי האישור שלך לא נסיים דבר, והמנוי ימשיך ללא שינוי. אחרי האישור, הודעת הסיום תיחשב מהרגע שבו קיבלנו את הטופס.",
    checkId:
      "קודם נבדוק אם מזהה המנוי שייך לכתובת האימייל הזו. רק אז נסיים את המנוי ונשלח אליך את תאריך הסיום באימייל. אם משהו לא תואם, נפנה אליך בשאלה.",
    checkReasonLater:
      "נבדוק את הסיבה כשיהיה ברור שהודעת הסיום הגיעה ממך. אז נודיע באימייל אם החוזה מסתיים מוקדם יותר.",
    paypalLater:
      "התשלום עדיין דרך PayPal? גם שם נעצור את התשלומים רק כשיהיה ברור שהודעת הסיום הגיעה ממך. אפשר גם לבד: ב-PayPal תחת הגדרות ← תשלומים ← תשלומים אוטומטיים.",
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
 * What happened at Stripe or PayPal: the end date, or why nothing was changed.
 * `proven`: email and ID matched, or the link was used. Without it the team
 * may not end anything yet.
 */
export type Ending = { proven?: boolean } & (
  | { endsAt: Date; why?: undefined; ask?: undefined; link?: undefined }
  | {
      endsAt?: undefined;
      why: string;
      /** No subscription found: the customer is asked for the right details. */
      ask?: boolean;
      /** The one that fits, which the customer can end by link `until` then. */
      link?: { subscriptionId: string; until: Date };
    }
);

/**
 * Whether the confirmation asks the customer for the ID: nothing proves who
 * they are, and something would be left to do once it is proven.
 */
export const asksForId = (
  c: Cancellation,
  { endsAt, ask, link, proven }: Partial<Ending>,
) =>
  !proven &&
  !link &&
  (ask || !c.reference) &&
  (!endsAt || c.kind === "good_cause");

/** "Your contract ends on …", in the mail and on the page behind its link. */
export const endsText = (endsAt: Date, locale: string) =>
  fill(copyFor(locale).ends, { date: longDate(endsAt, locale) });

/**
 * Confirmation for the customer: what they declared, when it arrived and when
 * the contract ends. Without `endsAt`, when nothing was ended, the mail says
 * how Apple's and PayPal's payments end. The date follows by hand, but only if
 * the customer is `proven`: otherwise the mail promises no end, and first asks
 * for the ID, or with `link` for the tap at `confirmUrl`. `reference` tells
 * support that a reply belongs to it: nobody else knows it.
 */
export function cancellationReceipt(
  c: Cancellation,
  ending: Partial<Ending> = {},
  confirmUrl = "",
  reference = "",
): MailMessage {
  const copy = copyFor(c.locale);
  const shared = sharedCopyFor(c.locale);
  const { declaration, facts, via } = cancellationRecord({
    ...c,
    reason: withoutLinks(c.reason),
  });
  const { endsAt, ask, link, proven } = ending;
  const asks = asksForId(c, ending);
  const mail = `Subscription Confirmation - ${CONTRACT_NAMES[c.contract]}`;
  const before = [
    fill(shared.hello, { name: c.name }),
    fill(copy.received, { time: formatReceived(c.receivedAt, c.locale) }),
    ...(link
      ? [
          copy.confirm,
          confirmUrl,
          fill(copy.confirmOther, { mail }),
          fill(copy.confirmUntil, {
            time: formatReceived(link.until, c.locale),
          }),
          copy.confirmIgnore,
        ]
      : asks
        ? [
            ask ? copy.ask : copy.noId,
            // Without the plan: they may have bought the other one.
            providerOf(c) === "PayPal"
              ? copy.askPaypalId
              : fill(copy.askId, { mail: "Subscription Confirmation" }),
            ...(endsAt ? [] : [copy.onlyThen]),
            copy.confirmIgnore,
          ]
        : endsAt || proven
          ? []
          : [copy.checkId]),
  ];
  const after = [
    via,
    ...(endsAt
      ? [endsText(endsAt, c.locale)]
      : proven
        ? [
            c.endDate
              ? fill(copy.endsOn, { date: longDate(c.endDate, c.locale) })
              : copy.endsSoon,
          ]
        : []),
    ...(c.kind === "good_cause" && !link
      ? [proven ? copy.checkReason : copy.checkReasonLater]
      : []),
    ...(endsAt || link
      ? []
      : [
          fill(copy.apple, { link: APPLE_SUBSCRIPTIONS }),
          proven ? copy.paypal : copy.paypalLater,
        ]),
    ...(link || asks ? [] : [shared.reply]),
    `Ref: ${reference}`,
    "WhatsAnalyze",
  ];
  const p = (lines: string[]) =>
    lines
      .map((l) =>
        l && l === confirmUrl
          ? `<p><a href="${escapeHtml(l)}">${escapeHtml(copy.confirmLink)}</a></p>`
          : `<p>${escapeHtml(l)}</p>`,
      )
      .join("");
  return {
    subject: link || asks ? copy.confirmSubject : copy.subject,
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

/** A paid-up subscription found under the address alone. */
export type FoundSubscription = {
  subscriptionId: string;
  plan: Contract;
  expiresAt: Date;
};

/**
 * Note to the support inbox, for what is left to do by hand. Replying to it
 * writes to the customer. Our code can't delete it there, so it says itself
 * when it has to go. `confirmedAt`: the second note, once the link was used.
 */
export function cancellationNotice(
  c: Cancellation,
  ending: Ending,
  found?: FoundSubscription | null,
  {
    confirmedAt,
    reference = "",
  }: { confirmedAt?: Date; reference?: string } = {},
): MailMessage {
  const { declaration, facts } = cancellationRecord({ ...c, locale: "en" });
  const subject = `Cancellation (Kündigung): ${CONTRACT_NAMES[c.contract]}`;
  const lines = [
    `Cancellation: ${declaration}`,
    ...facts.map(([label, value]) => `${label}: ${value}`),
    `Language: ${c.locale}`,
    `Ref: ${reference}`,
  ];
  const { link, ask, proven } = ending;
  const goodCause = c.kind === "good_cause";
  const provider = providerOf(c);
  const answer = "Answer the customer with the end date (reply to this mail).";
  const known = found
    ? `Paid-up subscription under this address: ${found.subscriptionId} (${CONTRACT_NAMES[found.plan]}, paid until ${longDate(found.expiresAt, "en-GB")}). The address isn't verified.`
    : "No paid-up Stripe subscription under this address. Look for the name and the ID, too.";
  const proof = [
    `Proof is a reply that comes from ${c.email} and quotes our mail or "Ref: ${reference}": a sender address alone can be faked. It counts only for a subscription under that address. A subscription ID is proof, too, if it belongs to the email address the customer gives.`,
    ask
      ? "The customer was asked for the email address of the purchase and the subscription ID. The answer comes to this mailbox."
      : asksForId(c, ending)
        ? "The customer was asked for the subscription ID. The answer comes to this mailbox."
        : "Our mail didn't ask the customer for proof, so ask for it (reply to this mail).",
  ];
  const todo = ending.endsAt
    ? [
        ...(confirmedAt
          ? [
              `The customer confirmed this cancellation with the link on ${formatReceived(confirmedAt, "en")}.`,
            ]
          : []),
        `The renewal is off: the subscription ends on ${longDate(ending.endsAt, "en-GB")}, nothing more is charged.`,
        ...(proven
          ? []
          : [
              "Do not end it sooner or refund anything until the customer has proven it is them: no subscription ID was given.",
              ...proof,
              "Once that is proven:",
            ]),
        ...(goodCause
          ? [
              provider === "PayPal"
                ? "Check the reason. If it holds, refund the rest of the period in PayPal. The subscription is cancelled there already."
                : "Check the reason. If it holds, end the subscription right away in Stripe and refund the rest of the period.",
            ]
          : []),
        confirmedAt && !goodCause
          ? "Nothing is left to do: the customer got the end date by mail."
          : answer,
      ]
    : link
      ? [
          `Nothing unless the customer replies. Nothing was changed in Stripe: ${ending.why}, so we can't tell whether this came from the subscriber. The customer got a link to confirm it, which works until ${formatReceived(link.until, "en")}.`,
          `If they confirm, the subscription ends by itself and a second mail arrives here: "Confirmed: ${subject}".${goodCause ? " Check the reason then, not before." : ""}`,
          "Without an answer the subscription continues unchanged. Don't end it.",
          `If they reply instead, that is proof only if it comes from ${c.email} and quotes our mail or "Ref: ${reference}": a sender address alone can be faked. Then cancel it in Stripe "at the end of the period", refund a payment that went through after the day it was received, and answer with the end date.`,
          known,
        ]
      : [
          ...(proven
            ? [
                `Nothing was changed in ${provider}: ${ending.why}. End it by hand before the next payment.`,
                known,
              ]
            : [
                `Do not end it until the customer has proven it is them. Nothing was changed in ${provider}: ${ending.why}.`,
                ...(provider === "PayPal" && !ask
                  ? [
                      `Look up ${c.reference} in the PayPal account first: if it belongs to ${c.email}, that is the proof, and you don't have to ask for more.`,
                    ]
                  : []),
                ...proof,
                known,
                "Once it is proven:",
              ]),
          `Stripe: cancel it "at the end of the period"${c.endDate ? ", or on the day the customer wants if that is later" : ""}.`,
          'An ID that starts with "I-" is an old PayPal subscription: cancel it in the PayPal account, on the last day of the paid period. Their access ends at once with it.',
          "Bought in the iOS app: only the customer can end it. The confirmation says how.",
          ...(goodCause
            ? ["Check the reason: if it holds, the contract ends right away."]
            : []),
          ...(c.endDate
            ? []
            : [
                "The day it was received counts: refund a payment that went through after it.",
              ]),
          answer,
        ];
  const keep = `Keep this mail and your answers to the customer until ${lastDayKept(c.receivedAt)}, then delete them from the mailbox: that doesn't happen automatically.`;
  const list = (items: string[]) =>
    `<ul>${items.map((l) => `<li>${escapeHtml(l)}</li>`).join("")}</ul>`;
  return {
    subject: confirmedAt ? `Confirmed: ${subject}` : subject,
    text: `${lines.join("\n")}\n\nTo do:\n${todo.map((l) => `- ${l}`).join("\n")}\n\n${keep}`,
    html: `${list(lines)}<p>To do:</p>${list(todo)}<p>${escapeHtml(keep)}</p>`,
  };
}
