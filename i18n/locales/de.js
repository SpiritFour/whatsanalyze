import messages from "../../utils/translations/de.js";
import messengerLanding from "../../utils/messengers/landing/de.js";
import wrapped from "./wrapped/de.json";

export default {
  ...messages,
  messengerLanding,
  ...wrapped,
  tester: {
    until: "Pro-Test bis {date}",
    ended: "Dein Pro-Test ist abgelaufen.",
    feedback: "Feedback geben",
    deadline: "Freiwillig bis {date}. Bewerte von 1 (gar nicht) bis 5 (sehr).",
    useful: "Wie nützlich war Pro?",
    easy: "Wie einfach war die Bedienung?",
    realChat: "Hast du einen echten Chat hochgeladen?",
    whyNoChat: "Warum nicht? (optional)",
    wouldPay: "Würdest du dafür bezahlen?",
    yes: "Ja",
    no: "Nein",
    comment: "Was würdest du ändern? (optional)",
    privacy:
      "Nur das Team sieht deine Antworten. Bitte keine Chatnachrichten oder persönlichen Daten eingeben.",
    send: "Feedback senden",
    thanks: "Danke für dein Feedback!",
    error: "Das hat nicht geklappt. Bitte versuche es später erneut.",
    notTester:
      "Dieses Formular ist für alle, die Pro mit einem Login von uns testen. Wenn du einen hast, melde dich zuerst an.",
  },
};
