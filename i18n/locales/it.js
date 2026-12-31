import messages from "../../utils/translations/it.js";
import messengerLanding from "../../utils/messengers/landing/it.js";
import wrapped from "./wrapped/it.json";

export default {
  ...messages,
  messengerLanding,
  ...wrapped,
  tester: {
    until: "Prova Pro fino al {date}",
    ended: "La prova Pro è terminata.",
    feedback: "Lascia un commento",
    deadline:
      "Facoltativo fino al {date}. Valuta da 1 (per niente) a 5 (molto).",
    useful: "Quanto è stato utile Pro?",
    easy: "Quanto è stato facile usarlo?",
    realChat: "Hai caricato una chat vera?",
    whyNoChat: "Perché no? (facoltativo)",
    wouldPay: "Pagheresti per usarlo?",
    yes: "Sì",
    no: "No",
    comment: "Cosa cambieresti? (facoltativo)",
    privacy:
      "Solo il team vedrà le risposte. Evita messaggi della chat e dati personali.",
    send: "Invia commento",
    thanks: "Grazie per il tuo parere!",
    error: "Non ha funzionato. Riprova più tardi.",
    notTester:
      "Questo modulo è per chi prova Pro con un accesso ricevuto da noi. Se ne hai uno, accedi prima.",
  },
};
