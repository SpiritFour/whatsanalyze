---
title: "Signal-Chat exportieren"
description: "Signal kann deine Chats auf iPhone und Android als Datei speichern, mit oder ohne Fotos. So geht's Schritt für Schritt, und so öffnest du den Export gleich hier."
---

Signal exportiert alle exportierbaren Chats auf dem Gerät auf einmal, mit oder ohne Medien. Einzelne Chats lassen sich in Signal nicht separat exportieren.

**Bevor du etwas als ZIP packst oder teilst:** Der Export ist unverschlüsselt. Die Datei `main.jsonl` kann Nachrichten aus mehreren Unterhaltungen enthalten, auch wenn du ohne Medien exportiert hast. Weder das Komprimieren des Ordners noch das Entfernen von `files/` entfernt die anderen Chats. Wenn du eine ZIP-Datei mit nur einem Chat brauchst, packe nur eine bereits gefilterte und geprüfte Kopie samt den Medien dieses Chats. Weder Signal noch WhatsAnalyze erstellen diese ZIP-Datei für dich. Teile das Archiv nicht, wenn du den Inhalt nicht prüfen kannst.

## [Auf dem iPhone]{#iphone}

1. Öffne Signal und tippe oben links auf dein Profilbild, dann auf **Einstellungen**.
2. Tippe auf **Chats**, dann auf **Chats exportieren**.
3. Bestätige mit Face ID, Touch ID oder deinem Code.
4. Wähle, ob du mit oder ohne Medien exportieren willst.
5. Wähle einen Ordner in der Dateien-App (zum Beispiel **Auf meinem iPhone**) und bestätige ihn.
6. Wenn Signal meldet, dass der Export fertig ist, öffne ihn in der Dateien-App.

Du hast jetzt einen Ordner namens `signal-export-` mit dem Datum dahinter. Behalte ihn auf deinem Gerät und öffne den gewünschten Chat wie unten beschrieben.

## [Auf Android]{#android}

1. Öffne Signal und tippe auf dein Profilbild, dann auf **Einstellungen**.
2. Tippe auf **Chats**, dann auf **Chat-Verlauf exportieren**.
3. Entsperre mit Fingerabdruck, Gesicht oder Displaysperre.
4. Wähle **Mit Medien exportieren** oder **Ohne Medien exportieren**.
5. Tippe auf **Ordner wählen**, such einen Ordner aus (zum Beispiel **Downloads**) und erlaube Signal, ihn zu nutzen.
6. Warte, bis der Export fertig ist.

Signal legt einen Ordner namens `signal-export-` mit dem Datum dahinter an. Wenn **Chat-Verlauf exportieren** fehlt, aktualisiere Signal im Play Store.

## Am Computer

Öffne in Signal Desktop **Einstellungen › Chats › Chat-Verlauf exportieren**. Wähle, ob du Medien einschließen möchtest, und speichere den Export in einem lokalen Ordner. Er enthält die Chats, die auf diesem Computer verfügbar sind.

## [Den Export hier öffnen]{#open}

Für die Analyse auf diesem Gerät öffnest du `main.jsonl` im Feld unten. Wenn du Medien einbeziehen willst, kannst du stattdessen eine lokale ZIP-Datei öffnen. Erstelle sie über **Komprimieren** in der Dateien-App oder im Dateimanager. Wenn du den gesamten Ordner komprimierst, teile die ZIP-Datei nicht: Sie enthält weiterhin alle exportierten Chats.

Wenn der Export mehrere Chats enthält, wähle den Chat für die Analyse aus. Die Auswahl beschränkt die Analyse, ändert aber die Originaldatei nicht. Wenn du nur dieses Gespräch teilen willst, erstelle aus dem ausgewählten Chat ein [Chat-PDF](/de/tools/whatsapp-to-pdf/), statt den Signal-Export zu teilen.

- **Mit der ZIP-Datei** kommen Fotos, Videos, Sprachnachrichten und Sticker mit, sodass ein PDF sie zeigen und das Beweis-PDF jede Datei mit einem Fingerabdruck versehen kann.
- **Mit der main.jsonl allein** bekommst du alles andere: die Statistiken, die KI-Auswertung und ein PDF des Textes.

Der Originalexport wird in deinem Browser gelesen und nicht hochgeladen. Für die Rückkehr zum PDF nach einem Neuladen speichert der Browser nur den ausgewählten Chat, die zugehörigen Medien und den Fingerabdruck des Originals. Wenn du die Cloud-KI wählst, wird ein anonymisierter Auszug aus dem ausgewählten Chat gesendet.

Wenn Sprachnachrichten als Text im PDF erscheinen sollen, exportiere mit Medien und packe den gesamten Exportordner als ZIP. Wähle mit Pro im Chat-PDF-Tool **Sprachnachrichten als Text**. Beim ersten Mal lädt der Browser ein Modell von etwa 77 MB und transkribiert die Aufnahmen lokal. [Anleitung zur Transkription](/de/tools/voice-message-transcription/)

## [Signal-Chat als PDF speichern]{#pdf}

Der Export von Signal ist eine Datendatei mit allen deinen Chats. Im PDF steht nur die Unterhaltung, die du auswählst. So gibst du auch einen einzelnen Chat besser weiter.

1. Exportiere aus Signal, mit Medien, wenn das PDF die Fotos zeigen soll. Zippe dann den ganzen Ordner oder nimm für den reinen Text nur `main.jsonl`.
2. Öffne die Datei im [Chat-PDF-Tool](/de/tools/whatsapp-to-pdf/) und wähle die Unterhaltung aus.
3. Such dir ein Design aus und speichere oder drucke das PDF.

Die Vorschau mit den ersten 100 Nachrichten ist kostenlos, das vollständige PDF ein Einmalkauf. Es entsteht in deinem Browser, deine Nachrichten werden nicht hochgeladen. Für Anwälte und Gerichte gibt es das [Beweis-PDF](/de/tools/court-evidence/): nummerierte Zeilen, genaue Zeitstempel und ein Fingerabdruck deines Exports.

## Was im Export steckt

- `main.jsonl`: die exportierten Chats mit Nachrichten, Absendern und Zeitstempeln. Nicht alle Inhalte werden exportiert; abgelaufene Nachrichten fehlen beispielsweise.
- `metadata.json`: wann und wie der Export gemacht wurde.
- `files/`: die Medien, wenn du mit Medien exportiert hast. Signal benennt jede Datei nach ihrem Fingerabdruck, nicht nach ihrem ursprünglichen Namen.

Der Export ist eine Kopie, kein Backup: Signal kann ihn nicht wieder einlesen. Um Signal auf ein neues Handy umzuziehen, nutze Signals eigene Übertragung oder Sicherung.

## Wenn es nicht klappt

- **In den Einstellungen gibt es keinen Export**: Aktualisiere Signal und schau erneut unter **Einstellungen › Chats** nach.
- **WhatsAnalyze findet keinen Chat**: Zieh die ZIP-Datei des ganzen Ordners oder die `main.jsonl` darin hierher, nicht die `metadata.json` oder ein einzelnes Foto.
- **Ein Chat fehlt in der Liste**: Chats ohne Nachrichten, Signals eigene Mitteilungen und Storys werden nicht angeboten.
- **Einige Fotos fehlen**: Signal exportiert nur Medien, die auf dein Handy geladen wurden. Öffne den Chat, lass die Fotos laden und exportiere noch einmal.
