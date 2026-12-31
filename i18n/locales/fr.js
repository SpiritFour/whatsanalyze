import messages from "../../utils/translations/fr.js";
import messengerLanding from "../../utils/messengers/landing/fr.js";
import wrapped from "./wrapped/fr.json";

export default {
  ...messages,
  messengerLanding,
  ...wrapped,
  trial: {
    title: "Essayer WhatsAnalyze Pro",
    info: "Gratuit dans ce navigateur. Sans paiement ni renouvellement. Votre abonnement payant reste prioritaire.",
    email: "Adresse e-mail invitée",
    code: "Code à usage unique",
    start: "Commencer l’essai gratuit",
    until: "Essai Pro jusqu’au {date}",
    ended: "Votre essai Pro est terminé.",
    feedback: "Donner votre avis",
    deadline:
      "Facultatif jusqu’au {date}. Notez de 1 (pas du tout) à 5 (très).",
    useful: "Pro vous a-t-il été utile ?",
    easy: "Était-ce facile à utiliser ?",
    comment: "Que changeriez-vous ? (facultatif)",
    privacy:
      "Seule l’équipe verra vos réponses. Évitez les messages et les données personnelles.",
    send: "Envoyer mon avis",
    thanks: "Merci pour votre avis !",
    error:
      "Vérifiez vos informations ou réessayez plus tard. Les codes expirent et ne servent qu’une fois.",
  },
};
