import ja from "./landing/ja.js";
import ko from "./landing/ko.js";
import zhHant from "./landing/zh-hant.js";
import hi from "./landing/hi.js";
import he from "./landing/he.js";

export const messengerLandingMessages = {
  en: {
    upload: "Drop your {messenger} chat export here",
    pdfTitle: "Save your {messenger} chat as a PDF",
    faqTitle: "FAQs about {messenger} chats",
    guideLink: "Detailed {messenger} export guide",
    wrappedAbout: "What is {messenger} Wrapped?",
    mediaQuestion: "How do I include photos and voice messages?",
    mediaAnswer:
      "Include media when you export. Open the ZIP with the original media folders so the analyzer can find the files.",
    encryptedNote:
      "If recent encrypted Messenger chats are missing, use Messenger’s separate secure-storage download. The guide explains where to find it.",
    stepTitles: [
      "Open the export settings",
      "Choose what to include",
      "Open your export",
    ],
    steps: {
      signal: [
        "In Signal, open Settings → Chats → Export chat history. On iPhone, look for Export Chats.",
        "Unlock the export and choose whether to include media. Signal exports all eligible conversations at once.",
        "Open main.jsonl for text, or zip the full folder to include audio and photos. Choose your conversation after importing.",
      ],
      telegram: [
        "Open the conversation in Telegram Desktop. Choose ⋮ → Export chat history.",
        "Select Machine-readable JSON. Include voice messages and photos in the media settings if you want them with the chat.",
        "Open result.json for text, or zip the full export folder with its media and open the ZIP.",
      ],
      meta: [
        "Open Accounts Center in {messenger}, then choose Your information and permissions → Export your information.",
        "Select your {messenger} profile, export to your device, and choose Messages. Set the date range and choose JSON.",
        "Open the downloaded ZIP and choose a conversation. Keep the ZIP and its folders to include photos and audio.",
      ],
      line: [
        "Open the chat in LINE and tap ≡ in the top corner, then Settings.",
        "Choose Export chat history. LINE saves the conversation as a text file. Photos and stickers are named in it but not included.",
        "Save the .txt file or send it to yourself, then open it here.",
      ],
      kakaotalk: [
        "Open the chat room in KakaoTalk, tap ≡ and then the ⚙ settings icon.",
        "Choose Export Messages. Text only gives a .txt file; saving all messages adds photos and videos in a ZIP.",
        "Open the .txt or ZIP here. KakaoTalk for Mac saves a .csv file, which opens too.",
      ],
    },
  },
  de: {
    upload: "Ziehe deinen {messenger}-Chat-Export hierher",
    pdfTitle: "Speichere deinen {messenger}-Chat als PDF",
    faqTitle: "FAQs zu {messenger}-Chats",
    guideLink: "Ausführliche Exportanleitung für {messenger}",
    wrappedAbout: "Was ist {messenger} Wrapped?",
    mediaQuestion: "Wie füge ich Fotos und Sprachnachrichten hinzu?",
    mediaAnswer:
      "Exportiere den Chat mit Medien. Öffne die ZIP mit den ursprünglichen Medienordnern, damit der Analyzer die Dateien findet.",
    encryptedNote:
      "Falls aktuelle verschlüsselte Messenger-Chats fehlen, lade sie separat aus dem sicheren Speicher herunter. Die Anleitung zeigt dir, wo das geht.",
    stepTitles: [
      "Exporteinstellungen öffnen",
      "Inhalte auswählen",
      "Export öffnen",
    ],
    steps: {
      signal: [
        "Öffne in Signal Einstellungen → Chats → Chatverlauf exportieren. Auf dem iPhone heißt die Option Chats exportieren.",
        "Entsperre den Export und wähle, ob Medien enthalten sein sollen. Signal exportiert alle verfügbaren Unterhaltungen auf einmal.",
        "Öffne main.jsonl für den Text oder packe den gesamten Ordner als ZIP für Fotos und Audio. Wähle nach dem Import einen Chat.",
      ],
      telegram: [
        "Öffne die Unterhaltung in Telegram Desktop. Wähle ⋮ → Chatverlauf exportieren.",
        "Wähle maschinenlesbares JSON. Aktiviere Sprachnachrichten und Fotos, falls du sie mit dem Chat öffnen möchtest.",
        "Öffne result.json für den Text oder packe den gesamten Exportordner mit den Medien als ZIP.",
      ],
      meta: [
        "Öffne die Kontenübersicht in {messenger} und wähle Deine Informationen und Berechtigungen → Deine Informationen exportieren.",
        "Wähle dein {messenger}-Profil, den Export auf dein Gerät und Nachrichten. Lege den Zeitraum fest und wähle JSON.",
        "Öffne die heruntergeladene ZIP und wähle einen Chat. Behalte die ZIP mit ihren Ordnern für Fotos und Audiodateien.",
      ],
      line: [
        "Öffne den Chat in LINE, tippe oben auf ≡ und dann auf Einstellungen.",
        "Wähle Chatverlauf exportieren. LINE speichert die Unterhaltung als Textdatei. Fotos und Sticker werden darin genannt, aber nicht mitgeliefert.",
        "Speichere die .txt-Datei oder schicke sie dir selbst und öffne sie hier.",
      ],
      kakaotalk: [
        "Öffne den Chatraum in KakaoTalk, tippe auf ≡ und dann auf das ⚙-Symbol.",
        "Wähle Nachrichten exportieren. Nur Text ergibt eine .txt-Datei; alle Nachrichten speichern packt Fotos und Videos in eine ZIP.",
        "Öffne die .txt oder ZIP hier. KakaoTalk für Mac speichert eine .csv-Datei, die ebenfalls funktioniert.",
      ],
    },
  },
  es: {
    upload: "Arrastra aquí tu exportación de {messenger}",
    pdfTitle: "Guarda tu chat de {messenger} en PDF",
    faqTitle: "Preguntas frecuentes sobre los chats de {messenger}",
    guideLink: "Guía detallada para exportar {messenger}",
    wrappedAbout: "¿Qué es {messenger} Wrapped?",
    mediaQuestion: "¿Cómo incluyo fotos y notas de voz?",
    mediaAnswer:
      "Incluye los archivos multimedia al exportar. Abre el ZIP con sus carpetas originales para que el analizador encuentre los archivos.",
    encryptedNote:
      "Si faltan chats cifrados recientes de Messenger, usa la descarga independiente del almacenamiento seguro. La guía indica dónde encontrarla.",
    stepTitles: [
      "Abre los ajustes de exportación",
      "Elige qué incluir",
      "Abre la exportación",
    ],
    steps: {
      signal: [
        "En Signal, abre Ajustes → Chats → Exportar historial de chats. En iPhone, busca Exportar chats.",
        "Desbloquea la exportación y elige si quieres incluir archivos multimedia. Signal exporta todas las conversaciones disponibles a la vez.",
        "Abre main.jsonl para el texto o comprime la carpeta completa para incluir fotos y audio. Después, elige una conversación.",
      ],
      telegram: [
        "Abre la conversación en Telegram Desktop. Elige ⋮ → Exportar historial del chat.",
        "Selecciona JSON legible por máquina. Activa las notas de voz y las fotos si quieres incluirlas.",
        "Abre result.json para el texto o comprime en ZIP toda la carpeta de exportación con sus archivos multimedia.",
      ],
      meta: [
        "Abre el Centro de cuentas en {messenger} y elige Tu información y permisos → Exportar tu información.",
        "Selecciona tu perfil de {messenger}, exporta al dispositivo e incluye Mensajes. Elige el periodo y el formato JSON.",
        "Abre el ZIP descargado y elige una conversación. Conserva el ZIP con sus carpetas para incluir fotos y audio.",
      ],
      line: [
        "Abre el chat en LINE, toca ≡ arriba y luego Ajustes.",
        "Elige Exportar historial de chat. LINE guarda la conversación como archivo de texto. Las fotos y los stickers aparecen mencionados, pero no se incluyen.",
        "Guarda el archivo .txt o envíatelo y ábrelo aquí.",
      ],
      kakaotalk: [
        "Abre la sala de chat en KakaoTalk, toca ≡ y luego el icono ⚙.",
        "Elige Exportar mensajes. Solo texto genera un archivo .txt; guardar todo añade fotos y vídeos en un ZIP.",
        "Abre el .txt o el ZIP aquí. KakaoTalk para Mac guarda un archivo .csv, que también funciona.",
      ],
    },
  },
  fr: {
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
        "Sélectionnez votre profil {messenger}, exportez sur votre appareil et choisissez Messages, les dates et le format JSON.",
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
  },
  it: {
    upload: "Trascina qui l’esportazione della tua chat {messenger}",
    pdfTitle: "Salva la chat di {messenger} come PDF",
    faqTitle: "Domande frequenti sulle chat di {messenger}",
    guideLink: "Guida completa all’esportazione di {messenger}",
    wrappedAbout: "Che cos’è {messenger} Wrapped?",
    mediaQuestion: "Come includo foto e messaggi vocali?",
    mediaAnswer:
      "Includi i file multimediali durante l’esportazione. Apri lo ZIP con le cartelle originali per permettere all’analizzatore di trovare i file.",
    encryptedNote:
      "Se mancano chat recenti di Messenger con crittografia, scaricale separatamente dall’archiviazione sicura. La guida spiega dove trovare l’opzione.",
    stepTitles: [
      "Apri le impostazioni di esportazione",
      "Scegli cosa includere",
      "Apri l’esportazione",
    ],
    steps: {
      signal: [
        "In Signal, apri Impostazioni → Chat → Esporta cronologia delle chat. Su iPhone, cerca Esporta chat.",
        "Sblocca l’esportazione e scegli se includere i file multimediali. Signal esporta tutte le chat disponibili insieme.",
        "Apri main.jsonl per il testo oppure comprimi l’intera cartella per includere foto e audio. Poi scegli la conversazione.",
      ],
      telegram: [
        "Apri la conversazione in Telegram Desktop. Scegli ⋮ → Esporta cronologia chat.",
        "Scegli JSON leggibile da macchina. Seleziona foto e messaggi vocali se vuoi includerli.",
        "Apri result.json per il testo oppure comprimi in ZIP l’intera cartella di esportazione con i media.",
      ],
      meta: [
        "Apri il Centro gestione account in {messenger}, quindi Le tue informazioni e autorizzazioni → Esporta le tue informazioni.",
        "Seleziona il profilo {messenger}, scegli di esportare sul dispositivo e includi Messaggi. Imposta le date e scegli JSON.",
        "Apri lo ZIP scaricato e scegli una conversazione. Conserva lo ZIP e le sue cartelle per includere foto e audio.",
      ],
      line: [
        "Apri la chat in LINE, tocca ≡ in alto e poi Impostazioni.",
        "Scegli Esporta cronologia chat. LINE salva la conversazione in un file di testo. Foto e sticker vengono citati, ma non inclusi.",
        "Salva il file .txt o invialo a te stesso, poi aprilo qui.",
      ],
      kakaotalk: [
        "Apri la chat in KakaoTalk, tocca ≡ e poi l’icona ⚙.",
        "Scegli Esporta messaggi. Solo testo crea un file .txt; salvare tutto aggiunge foto e video in uno ZIP.",
        "Apri il .txt o lo ZIP qui. KakaoTalk per Mac salva un file .csv, che funziona ugualmente.",
      ],
    },
  },
  pt: {
    upload: "Arraste a exportação da sua conversa do {messenger} para cá",
    pdfTitle: "Salve sua conversa do {messenger} em PDF",
    faqTitle: "Perguntas frequentes sobre conversas do {messenger}",
    guideLink: "Guia completo de exportação do {messenger}",
    wrappedAbout: "O que é a Retrospectiva do {messenger}?",
    mediaQuestion: "Como incluir fotos e mensagens de voz?",
    mediaAnswer:
      "Inclua os arquivos de mídia ao exportar. Abra o ZIP com as pastas originais para que o analisador encontre os arquivos.",
    encryptedNote:
      "Se conversas criptografadas recentes do Messenger estiverem faltando, use o download separado do armazenamento seguro. O guia mostra onde encontrar a opção.",
    stepTitles: [
      "Abra as configurações de exportação",
      "Escolha o que incluir",
      "Abra a exportação",
    ],
    steps: {
      signal: [
        "No Signal, abra Configurações → Conversas → Exportar histórico de conversas. No iPhone, procure Exportar conversas.",
        "Desbloqueie a exportação e escolha se quer incluir arquivos de mídia. O Signal exporta todas as conversas disponíveis de uma vez.",
        "Abra main.jsonl para ler o texto ou compacte a pasta completa para incluir fotos e áudio. Depois escolha uma conversa.",
      ],
      telegram: [
        "Abra a conversa no Telegram Desktop. Escolha ⋮ → Exportar histórico da conversa.",
        "Selecione JSON legível por máquina. Marque mensagens de voz e fotos se quiser incluí-las.",
        "Abra result.json para o texto ou compacte em ZIP a pasta completa da exportação com os arquivos de mídia.",
      ],
      meta: [
        "Abra a Central de Contas no {messenger} e escolha Suas informações e permissões → Exportar suas informações.",
        "Escolha seu perfil do {messenger}, exporte para seu dispositivo e inclua Mensagens. Escolha o período e o formato JSON.",
        "Abra o ZIP baixado e escolha uma conversa. Mantenha o ZIP com suas pastas para incluir fotos e áudio.",
      ],
      line: [
        "Abre a conversa no LINE, toca em ≡ no topo e depois em Definições.",
        "Escolhe Exportar histórico de conversa. O LINE guarda a conversa num ficheiro de texto. Fotos e stickers são mencionados, mas não incluídos.",
        "Guarda o ficheiro .txt ou envia-o para ti e abre-o aqui.",
      ],
      kakaotalk: [
        "Abre a sala de conversa no KakaoTalk, toca em ≡ e depois no ícone ⚙.",
        "Escolhe Exportar mensagens. Só texto gera um ficheiro .txt; guardar tudo junta fotos e vídeos num ZIP.",
        "Abre o .txt ou o ZIP aqui. O KakaoTalk para Mac guarda um ficheiro .csv, que também funciona.",
      ],
    },
  },
  ja,
  ko,
  "zh-hant": zhHant,
  hi,
  he,
};
