export default {
  aiTitle: "Analyse de conversations {messenger} avec l’IA",
  upload: "Déposez ici votre export de chat {messenger}",
  pdfTitle: "Enregistrez votre chat {messenger} en PDF",
  faqTitle: "FAQ sur les chats {messenger}",
  guideLink: "Guide détaillé d’export {messenger}",
  wrappedAbout: "Qu’est-ce que {messenger} Wrapped ?",
  mediaQuestion: "Comment inclure les photos et les messages vocaux ?",
  mediaAnswer:
    "Incluez les médias dans l’export. Ouvrez le ZIP avec ses dossiers d’origine pour que l’analyseur retrouve les fichiers.",
  encryptedNote:
    "Si des chats Messenger chiffrés récents manquent, téléchargez-les séparément depuis le stockage sécurisé. Le guide indique où trouver l’option.",
  stepTitles: [
    "Ouvrez les paramètres d’export",
    "Choisissez le contenu",
    "Ouvrez votre export",
  ],
  steps: {
    signal: [
      "Dans Signal, ouvrez Paramètres → Conversations → Exporter l’historique. Sur iPhone, cherchez Exporter les chats.",
      "Déverrouillez l’export et décidez si vous souhaitez inclure les médias. Signal exporte toutes les conversations disponibles à la fois.",
      "Ouvrez main.jsonl pour le texte ou compressez le dossier entier pour les photos et l’audio. Choisissez ensuite une conversation.",
    ],
    telegram: [
      "Ouvrez la conversation dans Telegram Desktop. Choisissez ⋮ → Exporter l’historique de la discussion.",
      "Sélectionnez le format JSON lisible par machine. Cochez les messages vocaux et les photos pour les inclure.",
      "Ouvrez result.json pour le texte, ou compressez en ZIP le dossier complet avec les médias.",
    ],
    meta: [
      "Ouvrez l’Espace Comptes dans {messenger}, puis Vos informations et autorisations → Exporter vos informations.",
      "Sélectionnez votre profil {messenger}, exportez sur votre appareil et choisissez Messages, les dates et le format JSON, pas HTML.",
      "Ouvrez le ZIP téléchargé et choisissez une conversation. Conservez le ZIP et ses dossiers pour les photos et l’audio.",
    ],
    line: [
      "Ouvre la conversation dans LINE, touche ≡ en haut, puis Paramètres.",
      "Choisis Exporter l’historique de discussion. LINE enregistre la conversation dans un fichier texte. Les photos et stickers y sont mentionnés, mais pas inclus.",
      "Enregistre le fichier .txt ou envoie-le-toi, puis ouvre-le ici.",
    ],
    kakaotalk: [
      "Ouvre la discussion dans KakaoTalk, touche ≡ puis l’icône ⚙.",
      "Choisis Exporter les messages. Texte seul donne un fichier .txt ; tout enregistrer ajoute les photos et vidéos dans un ZIP.",
      "Ouvre le .txt ou le ZIP ici. KakaoTalk pour Mac enregistre un fichier .csv, qui fonctionne aussi.",
    ],
  },
};
