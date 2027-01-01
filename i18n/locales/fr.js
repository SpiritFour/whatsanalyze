import messages from "../../utils/translations/fr.js";
import messengerLanding from "../../utils/messengers/landing/fr.js";
import wrapped from "./wrapped/fr.json";

export default {
  ...messages,
  messengerLanding,
  ...wrapped,
  tester: {
    until: "Essai Pro jusqu’au {date}",
    ended: "Votre essai Pro est terminé.",
    feedback: "Donner votre avis",
    deadline:
      "Facultatif jusqu’au {date}. Notez de 1 (pas du tout) à 5 (très).",
    useful: "Pro vous a-t-il été utile ?",
    easy: "Était-ce facile à utiliser ?",
    realChat: "Avez-vous importé une vraie discussion ?",
    whyNoChat: "Pourquoi ? (facultatif)",
    wouldPay: "Paieriez-vous pour cela ?",
    yes: "Oui",
    no: "Non",
    comment: "Que changeriez-vous ? (facultatif)",
    privacy:
      "Seule l’équipe verra vos réponses. Évitez les messages et les données personnelles.",
    send: "Envoyer mon avis",
    thanks: "Merci pour votre avis !",
    error: "Cela n’a pas fonctionné. Réessayez plus tard.",
    notTester:
      "Ce formulaire est réservé aux personnes qui testent Pro avec un accès fourni par nous. Si vous en avez un, connectez-vous d’abord.",
  },
};
