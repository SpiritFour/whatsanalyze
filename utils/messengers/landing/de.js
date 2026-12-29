export default {
  aiTitle: "KI-Chat-Analyse für {messenger}",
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
      "Wähle dein {messenger}-Profil, den Export auf dein Gerät und Nachrichten. Lege den Zeitraum fest und wähle JSON, nicht HTML.",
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
};
