/** The court transcript's own words, in German. See ./en.js. */
export default {
  fileName: "WhatsAnalyze Chat-Abschrift - {name}.pdf",
  fileNameExcerpt:
    "WhatsAnalyze Chat-Abschrift - Auszug {from} bis {to} - {name}.pdf",
  person: "Person",

  documentTitle: "Abschrift eines WhatsApp-Chats — {participants}",
  documentTitleExcerpt: "Auszug aus einem WhatsApp-Chat — {participants}",
  noParticipants: "WhatsApp-Chat",
  moreParticipants: "{names} und {count} weitere",
  headerHash: "SHA-256 {hash}…",
  headerHashExport: "SHA-256 des Exports {hash}…",
  headerHashExcerpt: "SHA-256 des Auszugs {hash}…",
  footer: "Im Browser erstellt mit whatsanalyze.com",
  footerPreview: "VORSCHAU — NICHT ZUR VORLAGE BESTIMMT · whatsanalyze.com",
  page: "Seite {page} von {total}",

  title: "ABSCHRIFT EINES WHATSAPP-CHATS",
  titleExcerpt: "AUSZUG AUS EINEM WHATSAPP-CHAT",
  rangeLine: "{from} bis {to} · Nachrichten {first} bis {last} von {total}",
  subtitle: "Wortgetreue Abschrift eines WhatsApp-Chat-Exports",
  subtitleExcerpt:
    "Wortgetreue Abschrift eines Teils eines WhatsApp-Chat-Exports, nicht des vollständigen Chats",
  note: "Im Browser mit whatsanalyze.com erstellt. Der Chat wurde nie auf einen Server hochgeladen.",
  previewTitle: "VORSCHAU — NICHT ZUR VORLAGE BESTIMMT",
  previewText:
    "Diese Vorschau enthält nur die ersten 100 Nachrichten und ist deshalb nicht vollständig. Laden Sie die vollständige Abschrift herunter, bevor Sie sie bei einem Gericht oder einer Behörde einreichen.",
  previewTextExcerpt:
    "Diese Vorschau enthält höchstens die ersten 100 Nachrichten des Auszugs. Der Abschnitt zur unveränderten Wiedergabe und die Erklärung beschreiben den ganzen Auszug und gelten nur für jenes Dokument. Laden Sie es herunter, bevor Sie es bei einem Gericht oder einer Behörde einreichen.",

  recordHeading: "1. Quelle",
  period: "Zeitraum",
  periodValue: "{from} bis {to}",
  messageRange: "Nachrichten",
  messageRangeValue: "{first} bis {last} von {total}",
  sourceFile: "Quelldatei",
  sourceFileMissing:
    "nicht erfasst (Chat aus dieser Browser-Sitzung wiederhergestellt)",
  sourceFileSize: "Größe der Quelldatei",
  hashSource: "SHA-256 (Quelldatei)",
  hashTranscript: "SHA-256 (Abschrift)",
  hashExport: "SHA-256 (gesamter Export)",
  hashExcerpt: "SHA-256 (dieser Auszug)",
  verification: "Überprüfung",
  verifySource: 'Nachrechnen mit: shasum -a 256 "{file}"',
  verifySourceFile: "Exportdatei",
  verifyTranscript:
    "Nachrechnen über den Text der Abschrift: Nummer, Datum und Uhrzeit, Absender und Nachricht jeder Zeile, getrennt durch Tabulatoren, die Zeilen getrennt durch Zeilenumbrüche.",
  extracted: "Erstellt (im Browser)",
  transcriptPeriod: "Zeitraum der Abschrift",
  transcriptPeriodExcerpt: "Erste und letzte Nachricht",
  timeRange: "{from}  bis  {to}",
  precision: "Genauigkeit der Uhrzeiten",
  precisionSeconds: "Sekunden (wie in der Quelldatei)",
  precisionMinutes: "Minuten (wie in der Quelldatei)",
  precisionMixed: "Sekunden, wo die Quelldatei sie enthält, sonst Minuten",
  messageCount: "Nachrichten in der Abschrift",
  messageCountExcerpt: "Nachrichten im Auszug",
  messageCountPreview: "Nachrichten in der Vorschau",
  messageCountValue: "{count} (davon {system} Systemhinweise)",
  messageCountValue_one: "{count} (davon {system} Systemhinweis)",
  mediaCount: "Erwähnte Mediendateien",
  deletedCount: "Gelöschte Nachrichten",
  participantCount: "Beteiligte",
  scopeExcerpt:
    "Soweit nicht anders angegeben, beziehen sich alle Zahlen in diesem Dokument auf diesen Auszug. Die Nummern der Nachrichten und der Dateien sind die des vollständigen Chats.",
  scopePreview:
    "Soweit nicht anders angegeben, beziehen sich alle Zahlen in diesem Dokument auf diese Vorschau. Die Nummern der Nachrichten und der Dateien sind die des vollständigen Chats.",

  rosterHeading: "2. Beteiligte",
  rosterCaption:
    "Namen und Nummern genau so, wie sie im WhatsApp-Export stehen.",
  rosterCaptionNames:
    "Namen und Nummern, wie sie im WhatsApp-Export stehen. Enthält ein Name Zeichen, die die Schrift dieses Dokuments nicht drucken kann, folgen seine genauen Unicode-Nummern.",
  rosterExcerpt:
    "Aufgeführt sind die Beteiligten mit Nachrichten in diesem Auszug; Anzahl und Zeiten beziehen sich auf ihn.",
  rosterPreview:
    "Aufgeführt sind die Beteiligten mit Nachrichten in dieser Vorschau; Anzahl und Zeiten beziehen sich auf sie.",
  rosterOthers:
    "{count} weitere Beteiligte des vollständigen Chats haben keine Nachricht in diesem Auszug.",
  rosterOthers_one:
    "1 weitere beteiligte Person des vollständigen Chats hat keine Nachricht in diesem Auszug.",
  rosterName: "Name / Nummer laut Export",
  rosterMessages: "Nachrichten",
  rosterFirst: "Erste Nachricht",
  rosterLast: "Letzte Nachricht",
  exportedAs: "exportiert als {codes}",

  integrityHeading: "3. Unveränderte Wiedergabe",
  integrity:
    "Dieses Dokument wurde unmittelbar aus dem oben bezeichneten WhatsApp-Chat-Export erzeugt, im Browser der Person, die ihn exportiert hat. Die Nachrichten sind vollständig, ungekürzt und in ihrer ursprünglichen Reihenfolge wiedergegeben, einschließlich der Systemhinweise und der Hinweise auf gelöschte Nachrichten. Es wurde keine Nachricht hinzugefügt, entfernt, gekürzt oder umformuliert und kein Inhalt übersetzt oder berichtigt. Die Uhrzeiten sind in der oben genannten Zeitzone angegeben, genau in der Genauigkeit der Quelldatei. {precision} Die SHA-256-Werte in diesem Dokument bezeichnen die Quelldatei und jeden Anhang; eine erneute Berechnung über dieselben Dateien ergibt dieselben Werte.",
  integrityExcerpt:
    "Dieses Dokument ist ein Auszug und nicht der vollständige Chat. Es wurde unmittelbar aus dem oben bezeichneten WhatsApp-Chat-Export erzeugt, im Browser der Person, die ihn exportiert hat. Es gibt die Nachrichten {first} bis {last} der insgesamt {total} Nachrichten dieses Exports wieder. Darin sind alle Nachrichten aus dem Zeitraum vom {from} bis zum {to} enthalten. Die übrigen Nachrichten des Chats ({omitted}) sind nicht Teil dieses Dokuments. Innerhalb des Auszugs sind die Nachrichten vollständig, ungekürzt und in ihrer ursprünglichen Reihenfolge wiedergegeben, einschließlich der Systemhinweise und der Hinweise auf gelöschte Nachrichten. Innerhalb des Auszugs wurde keine Nachricht hinzugefügt, entfernt, gekürzt oder umformuliert und kein Inhalt übersetzt oder berichtigt. Die Nummern der Nachrichten sind die des vollständigen Chats. Die Uhrzeiten sind in der oben genannten Zeitzone angegeben, genau in der Genauigkeit der Quelldatei. {precision} {hash}",
  integrityHashExport:
    "Der SHA-256-Wert auf dem Deckblatt bezeichnet die Quelldatei, also den gesamten Export und nicht nur diesen Auszug. Eine erneute Berechnung über dieselbe Datei ergibt denselben Wert.",
  integrityHashExcerpt:
    "Der SHA-256-Wert auf dem Deckblatt ist über den Text dieses Auszugs berechnet, weil die Quelldatei beim Erstellen dieses Dokuments nicht vorlag.",
  integrityHashFiles:
    "Die SHA-256-Werte in Anlage A bezeichnen auf dieselbe Weise die Anhänge.",
  integritySeconds: "Diese Datei enthält Stunden, Minuten und Sekunden.",
  integrityMinutes: "Diese Datei enthält Stunden und Minuten, keine Sekunden.",
  integrityMixed:
    "Einige Uhrzeiten in dieser Datei enthalten Sekunden, andere nur Stunden und Minuten.",

  transcriptHeading: "4. Abschrift",
  columnNumber: "Nr.",
  columnTime: "Datum und Uhrzeit",
  columnSender: "Absender",
  columnMessage: "Nachricht",
  continued: "Forts.",
  exhibitReference: "[Datei {label} — siehe Anlage A]",
  before: "{count} frühere Nachrichten sind nicht Teil dieses Auszugs.",
  before_one: "1 frühere Nachricht ist nicht Teil dieses Auszugs.",
  before_none:
    "Keine früheren Nachrichten: Dieser Auszug beginnt mit der ersten Nachricht des Chats.",
  after: "{count} spätere Nachrichten sind nicht Teil dieses Auszugs.",
  after_one: "1 spätere Nachricht ist nicht Teil dieses Auszugs.",
  after_none:
    "Keine späteren Nachrichten: Dieser Auszug endet mit der letzten Nachricht des Chats.",
  previewRest:
    "{count} weitere Nachrichten dieses Auszugs sind nicht Teil dieser Vorschau.",
  previewRest_one:
    "1 weitere Nachricht dieses Auszugs ist nicht Teil dieser Vorschau.",

  exhibitsHeading: "Anlage A — Verzeichnis der Dateien",
  exhibitsText:
    "Alle Dateien, auf die die Abschrift verweist, in der Reihenfolge ihres ersten Auftretens. Die SHA-256-Werte sind über die Dateien berechnet, wie sie im Export enthalten sind. „nicht im Export enthalten“ bedeutet, dass der Chat auf eine Datei verweist, die der Export nicht enthält, meist weil er ohne Medien erstellt wurde. „nicht geladen“ bedeutet, dass der Export die Datei enthält, sie beim Erstellen dieses Dokuments aber nicht vorlag und ihr Wert deshalb nicht berechnet werden konnte. JPEG- und PNG-Bilder sind nach dem Verzeichnis wiedergegeben; andere Medien sind nur aufgeführt.",
  exhibitsTextExcerpt:
    "Dateien, auf die nur Nachrichten außerhalb der obigen Abschrift verweisen, sind nicht aufgeführt. Die Dateien sind über den vollständigen Chat hinweg nummeriert; das Verzeichnis beginnt deshalb möglicherweise nicht mit A-01.",
  columnExhibit: "Datei",
  columnLine: "Nr.",
  columnFile: "Dateiname",
  unknownType: "unbekannter Typ",
  notLoaded: "im Export enthalten, nicht geladen · SHA-256 —",
  notContained: "nicht im Export enthalten · SHA-256 —",
  exhibitImagesHeading: "Anlage A — Bilder",
  exhibitImageCaption: "Nr. {line} · {time} · {sender} · {file}",

  monthsHeading: "Anlage B — Nachrichten pro Monat",
  monthsText:
    "Gesendete Nachrichten pro Kalendermonat, gezählt aus der obigen Abschrift. Systemhinweise sind nicht mitgezählt. Monate ohne Nachricht sind mit 0 aufgeführt.",
  monthsTextExcerpt:
    "Nachrichten außerhalb der obigen Abschrift sind nicht mitgezählt; der erste und der letzte Monat können deshalb unvollständig sein.",
  monthsPerPerson: "Die Anzahl je Person steht im Abschnitt „Beteiligte“.",
  columnMonth: "Monat",
  columnTotal: "Gesamt",

  declarationHeading: "Anlage C — Erklärung",
  declaration:
    "Ich erkläre, dass ich die Abschrift in diesem Dokument selbst aus dem auf dem Deckblatt bezeichneten WhatsApp-Chat-Export erstellt habe, mit whatsanalyze.com in meinem eigenen Browser. Die Exportdatei wurde vor, während und nach der Umwandlung nicht verändert, und die Abschrift gibt den Chat vollständig und unverändert wieder. Mir ist bekannt, dass eine falsche Erklärung rechtliche Folgen haben kann.",
  declarationExcerpt:
    "Ich erkläre, dass ich die Abschrift in diesem Dokument selbst aus dem auf dem Deckblatt bezeichneten WhatsApp-Chat-Export erstellt habe, mit whatsanalyze.com in meinem eigenen Browser. Die Exportdatei wurde vor, während und nach der Umwandlung nicht verändert. Die Abschrift ist ein Auszug und nicht der vollständige Chat. Sie gibt die Nachrichten {first} bis {last} von {total} vollständig und unverändert wieder. Darin sind alle Nachrichten aus dem Zeitraum vom {from} bis zum {to} enthalten. Die übrigen Nachrichten des Chats ({omitted}) sind nicht enthalten. Mir ist bekannt, dass eine falsche Erklärung rechtliche Folgen haben kann.",
  fingerprint: "Prüfsumme des Dokuments",
  fingerprintExport: "SHA-256 (gesamter Export)",
  fingerprintExcerpt: "SHA-256 (dieser Auszug)",
  signaturePlace: "Ort, Datum",
  signature: "Unterschrift",
  signatureName: "Name in Druckbuchstaben",

  previewEndTitle: "Dies ist eine Vorschau",
  previewEndText:
    "Nur die ersten 100 Nachrichten sind enthalten. Die vollständige Abschrift mit allen Nachrichten, dem ganzen Verzeichnis der Dateien und der Seite für die Unterschrift gibt es auf whatsanalyze.com.",
  previewEndTextExcerpt:
    "Höchstens die ersten 100 Nachrichten des Auszugs sind enthalten. Den ganzen Auszug mit allen seinen Nachrichten, dem Verzeichnis seiner Dateien und der Seite für die Unterschrift gibt es auf whatsanalyze.com.",
};
