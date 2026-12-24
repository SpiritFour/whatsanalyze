---
title: "So exportierst du einen Telegram-Chat"
description: "Lade Nachrichten aus Telegram als JSON herunter und öffne den Export für Statistiken oder ein Chat-PDF."
analyzerTitle: "Telegram Chat Analyzer"
analyzerDescription: "Analysiere einen Telegram-Chat aus einem JSON-Export direkt im Browser. Sieh Nachrichten, Aktivität, Wörter und Emojis oder speichere den Chat als PDF."
---

Der Telegram Chat Analyzer zeigt, wer am meisten schreibt, wann ein Chat besonders aktiv ist und welche Wörter und Emojis häufig vorkommen. Die Datei wird auf deinem Gerät gelesen.

## Telegram-Chat als JSON exportieren

1. Öffne den Chat in **Telegram Desktop** am Computer und wähle **⋮ → Chatverlauf exportieren**.
2. Wähle **Maschinenlesbares JSON**. Aktiviere Fotos und Sprachnachrichten, wenn du sie in WhatsAnalyze verwenden möchtest.

## [Öffne deinen Export]{#open}

Öffne **`result.json`** im [Chat Analyzer](#dropzone-slot). Für Medien zippe den gesamten Exportordner mit seinen Unterordnern und öffne die ZIP-Datei.

Ein Kontoexport ist unter **Einstellungen → Erweitert → Telegram-Daten exportieren** möglich. Enthält er mehrere Chats, wählst du einen aus. Behalte die ursprüngliche Datei privat.

[Offizielle Telegram-Anleitung zum Chat-Export](https://telegram.org/blog/export-and-more)

## Telegram-Sprachnachrichten abspielen und transkribieren

Wähle beim Export **Sprachnachrichten** aus. Zippe den gesamten Exportordner mit `result.json` und den Medien-Unterordnern wie `voice_messages/`. Die JSON-Datei enthält die Verweise auf die Audiodateien. Die Dateien selbst, meist im Format `.ogg`, müssen im ZIP enthalten sein. Du kannst sie dann im Chat Analyzer abspielen.

Wähle im [Chat-PDF-Tool](/de/tools/whatsapp-to-pdf/) **Sprachnachrichten als Text**. Die Transkription läuft mit Pro im Browser und lädt beim ersten Mal ein Sprachmodell von etwa 77 MB. Der Text erscheint unter der Sprachnachricht in der Chatvorschau und im heruntergeladenen PDF. Im selben Tab bleibt er nach einem Neuladen verfügbar. Mehr dazu im [Transkriptionsleitfaden](/de/tools/voice-message-transcription/).

## [Telegram-Chat als PDF speichern]{#pdf}

Telegram Desktop exportiert einen Chat als HTML oder JSON, nicht als PDF. WhatsAnalyze erstellt das PDF aus dem JSON-Export, mit Absender, Datum und Uhrzeit bei jeder Nachricht.

1. Exportiere den Chat als JSON, mit Fotos, wenn das PDF sie zeigen soll, und zippe den ganzen Ordner.
2. Öffne die Datei im [Chat-PDF-Tool](/de/tools/whatsapp-to-pdf/) und wähle die Unterhaltung aus.
3. Such dir ein Design aus und speichere oder drucke das PDF.

Die Vorschau mit den ersten 100 Nachrichten ist kostenlos, das vollständige PDF ein Einmalkauf. Es entsteht in deinem Browser, deine Nachrichten werden nicht hochgeladen. Für Anwälte und Gerichte gibt es das [Beweis-PDF](/de/tools/court-evidence/): nummerierte Zeilen, genaue Zeitstempel und ein Fingerabdruck deines Exports.

Für `messages.html` wiederhole den Export im JSON-Format. Bei öffentlichen Gruppen und Kanälen kann Telegram nur deine eigenen Nachrichten exportieren.
