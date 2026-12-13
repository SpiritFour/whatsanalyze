---
title: "So exportierst du Chats aus Facebook Messenger"
description: "Lade Nachrichten aus Facebook Messenger als JSON herunter und öffne den Export für Statistiken oder ein Chat-PDF."
analyzerTitle: "Facebook Messenger Chat Analyzer"
analyzerDescription: "Analysiere einen Facebook-Messenger-Chat aus JSON oder ZIP. Sieh die Chataktivität, spiele Sprachnachrichten ab und speichere Transkripte im PDF."
---

Diese Anleitung gilt für Chats aus Facebook Messenger. Den regulären Export startest du in der Kontenübersicht von Facebook. Fehlende verschlüsselte Nachrichten kannst du separat in Messenger herunterladen.

## Facebook-Messenger-Chats als JSON exportieren

1. Öffne in Facebook die [Kontenübersicht](https://accountscenter.facebook.com/info_and_permissions/) → **Deine Informationen und Berechtigungen → Deine Informationen exportieren**.
2. Wähle dein **Facebook-Profil** und den Export auf dein Gerät. Wähle **Nachrichten**, den Zeitraum und das Format **JSON**.
3. Lade die fertige ZIP-Datei herunter.

## [Öffne deinen Export]{#open}

Öffne die ZIP-Datei im [Facebook-Messenger-Analyzer](#dropzone-slot) und wähle eine Unterhaltung. Für eine reine Textanalyse kannst du alle nummerierten JSON-Dateien dieses Chats zusammen öffnen, etwa `message_1.json` und `message_2.json`.

Prüfe, ob die ZIP-Datei JSON-Dateien enthält. Wenn du Dateien wie `message_1.html` siehst, fordere den Export erneut im JSON-Format an.

[Facebook-Hilfe zum Export deiner Informationen](https://www.facebook.com/help/212802592074644)

## Ende-zu-Ende-verschlüsselte Messenger-Chats herunterladen

Fehlen Nachrichten oder ganze Unterhaltungen, öffne [Messenger auf Facebook am Computer](https://www.facebook.com/messages/). Suche unter **Einstellungen → Privatsphäre und Sicherheit → Ende-zu-Ende-verschlüsselte Chats → Nachrichtenspeicher** nach dem Download des sicheren Speichers. Gib deine Speicher-PIN bei Bedarf in Messenger ein.

Öffne jeden Download separat in WhatsAnalyze. Wenn Messenger die Formatauswahl anbietet, wähle **JSON**.

[Messenger-Hilfe zum Download verschlüsselter Chats](https://www.facebook.com/help/messenger-app/677912386869109)

## Sprachnachrichten abspielen und transkribieren

Lade die ZIP mit ihren ursprünglichen Medienordnern hoch. Eine JSON-Datei allein enthält nur Text und Verweise auf die Audiodateien. Der Analyzer spielt verfügbare Audiodateien ab, auch wenn Messenger sie als `.mp4` gespeichert hat.

Öffne im [Chat-PDF-Tool](/de/tools/whatsapp-to-pdf/) **Sprachnachrichten als Text**. Die Transkription läuft mit Pro lokal im Browser. Beim ersten Mal lädt er etwa 77 MB für das Modell. Der Text erscheint in der HTML-Vorschau und im heruntergeladenen PDF.
