import messages from "../../utils/translations/it.js";
import messengerLanding from "../../utils/messengers/landing/it.js";
import wrapped from "./wrapped/it.json";

export default {
  ...messages,
  messengerLanding,
  ...wrapped,
  trial: {
    title: "Prova WhatsAnalyze Pro",
    info: "Gratis in questo browser. Nessun pagamento o rinnovo. Il piano a pagamento ha la precedenza.",
    email: "Email dell’invito",
    code: "Codice monouso",
    start: "Inizia la prova gratuita",
    until: "Prova Pro fino al {date}",
    ended: "La prova Pro è terminata.",
    feedback: "Lascia un commento",
    deadline:
      "Facoltativo fino al {date}. Valuta da 1 (per niente) a 5 (molto).",
    useful: "Quanto è stato utile Pro?",
    easy: "Quanto è stato facile usarlo?",
    comment: "Cosa cambieresti? (facoltativo)",
    privacy:
      "Solo il team vedrà le risposte. Evita messaggi della chat e dati personali.",
    send: "Invia commento",
    thanks: "Grazie per il tuo parere!",
    error:
      "Controlla i dati o riprova più tardi. I codici scadono e si usano una volta sola.",
  },
};
