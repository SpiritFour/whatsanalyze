import messages from "../../utils/translations/de.js";
import messengerLanding from "../../utils/messengers/landing/de.js";
import wrapped from "./wrapped/de.json";

export default {
  ...messages,
  messengerLanding,
  ...wrapped,
  trial: {
    title: "WhatsAnalyze Pro testen",
    info: "Kostenlos in diesem Browser. Keine Zahlung oder Verlängerung. Dein bezahltes Abo hat Vorrang.",
    email: "Eingeladene E-Mail-Adresse",
    code: "Einmalcode",
    start: "Kostenlos testen",
    until: "Pro-Test bis {date}",
    ended: "Dein Pro-Test ist abgelaufen.",
    feedback: "Feedback geben",
    deadline: "Freiwillig bis {date}. Bewerte von 1 (gar nicht) bis 5 (sehr).",
    useful: "Wie nützlich war Pro?",
    easy: "Wie einfach war die Bedienung?",
    comment: "Was würdest du ändern? (optional)",
    privacy:
      "Nur das Team sieht deine Antworten. Bitte keine Chatnachrichten oder persönlichen Daten eingeben.",
    send: "Feedback senden",
    thanks: "Danke für dein Feedback!",
    error:
      "Prüfe deine Angaben oder versuche es später erneut. Codes laufen ab und gelten nur einmal.",
  },
};
