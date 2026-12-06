---
title: "Telegram Chat Analyzer"
description: "Analysiere einen Telegram-Chat aus einem JSON-Export direkt im Browser. Sieh Nachrichten, Aktivität, Wörter und Emojis oder speichere den Chat als PDF."
---

Der Telegram Chat Analyzer zeigt, wer am meisten schreibt, wann ein Chat besonders aktiv ist und welche Wörter und Emojis häufig vorkommen. Die Datei wird auf deinem Gerät gelesen.

## Telegram-Chat als JSON exportieren

1. Öffne den Chat in **Telegram Desktop** am Computer und wähle **⋮ → Chatverlauf exportieren**.
2. Wähle **Maschinenlesbares JSON**. Aktiviere Fotos und Sprachnachrichten, wenn du sie in WhatsAnalyze verwenden möchtest.
3. Öffne **`result.json`** im [Chat Analyzer](/de/#dropzone-slot). Für Medien zippe den gesamten Exportordner mit seinen Unterordnern und öffne die ZIP-Datei.

Ein Kontoexport ist unter **Einstellungen → Erweitert → Telegram-Daten exportieren** möglich. Enthält er mehrere Chats, wählst du einen aus. Behalte die ursprüngliche Datei privat.

## Telegram-Chat als PDF speichern

Mit dem [Chat-PDF-Tool](/de/tools/whatsapp-to-pdf/) lässt sich ein Chat mit seinen verfügbaren Fotos speichern. [Sprachnachrichten lassen sich transkribieren](/de/tools/voice-message-transcription/), wenn die Audiodateien enthalten sind. Für `messages.html` wiederhole den Export im JSON-Format. Bei öffentlichen Gruppen und Kanälen kann Telegram nur deine eigenen Nachrichten exportieren.
