---
title: "Signal-Chat exportieren"
description: "Signal kann deine Chats auf iPhone und Android als Datei speichern, mit oder ohne Fotos. So geht's Schritt für Schritt, und so öffnest du den Export gleich hier."
---

Seit 2026 kann Signal deinen Chatverlauf exportieren: alle Einzelchats und Gruppen auf deinem Handy in einem Ordner, auf Wunsch mit Fotos, Videos und Sprachnachrichten. So geht es auf jedem Handy, und so öffnest du den Export danach.

## [Auf dem iPhone]{#iphone}

1. Öffne Signal und tippe oben links auf dein Profilbild, dann auf **Einstellungen**.
2. Tippe auf **Chats**, dann auf **Chats exportieren**.
3. Bestätige mit Face ID, Touch ID oder deinem Code.
4. Wähle, ob du mit oder ohne Medien exportieren willst.
5. Wähle einen Ordner in der Dateien-App (zum Beispiel **Auf meinem iPhone**) und bestätige ihn.
6. Wenn Signal meldet, dass der Export fertig ist, öffne ihn in der Dateien-App.

Du hast jetzt einen Ordner namens `signal-export-` mit dem Datum dahinter. Um ihn hier zu öffnen, halte ihn in der Dateien-App gedrückt und tippe auf **Komprimieren**: Das macht eine ZIP-Datei daraus, die WhatsAnalyze direkt öffnet.

## [Auf Android]{#android}

1. Öffne Signal und tippe auf dein Profilbild, dann auf **Einstellungen**.
2. Tippe auf **Chats**, dann auf **Chat-Verlauf exportieren**.
3. Entsperre mit Fingerabdruck, Gesicht oder Displaysperre.
4. Wähle **Mit Medien exportieren** oder **Ohne Medien exportieren**.
5. Tippe auf **Ordner wählen**, such einen Ordner aus (zum Beispiel **Downloads**) und erlaube Signal, ihn zu nutzen.
6. Warte, bis der Export fertig ist.

Signal legt einen Ordner namens `signal-export-` mit dem Datum dahinter an. Pack ihn in deinem Dateimanager als ZIP (gedrückt halten › **Komprimieren**), oder öffne nur die Datei `main.jsonl` darin, wenn dir der Text reicht.

Signal schaltet den Export auf Android nach und nach frei. Wenn **Chat-Verlauf exportieren** noch nicht in deinen Einstellungen steht, aktualisiere Signal im Play Store und schau in ein paar Tagen wieder nach.

## Am Computer

Signal Desktop kann keine Chats exportieren. Exportiere auf dem Handy und kopier den Ordner oder die ZIP-Datei auf den Computer, wenn du ihn dort öffnen willst.

## [Den Export hier öffnen]{#open}

Zieh die ZIP-Datei des Ordners oder nur seine `main.jsonl` in das Feld unten. Signal exportiert alle Chats auf einmal, deshalb fragt WhatsAnalyze, welchen du öffnen willst: Einzelchats und Gruppen, die größten zuerst.

- **Mit der ZIP-Datei** kommen Fotos, Videos, Sprachnachrichten und Sticker mit, sodass ein PDF sie zeigen und das Beweis-PDF jede Datei mit einem Fingerabdruck versehen kann.
- **Mit der main.jsonl allein** bekommst du alles andere: die Statistiken, die KI-Auswertung und ein PDF des Textes.

Der Export wird in deinem Browser gelesen. Nichts wird hochgeladen.

## Was im Export steckt

- `main.jsonl`: jeder Chat, jede Nachricht, wer sie geschrieben hat und wann genau, jeweils eine Zeile.
- `metadata.json`: wann und wie der Export gemacht wurde.
- `files/`: die Medien, wenn du mit Medien exportiert hast. Signal benennt jede Datei nach ihrem Fingerabdruck, nicht nach ihrem ursprünglichen Namen.

Der Export ist eine Kopie, kein Backup: Signal kann ihn nicht wieder einlesen. Um Signal auf ein neues Handy umzuziehen, nutze Signals eigene Übertragung oder Sicherung.

## Wenn es nicht klappt

- **In den Einstellungen gibt es keinen Export**: Aktualisiere Signal. Auf Android wird er noch freigeschaltet.
- **WhatsAnalyze findet keinen Chat**: Zieh die ZIP-Datei des ganzen Ordners oder die `main.jsonl` darin hierher, nicht die `metadata.json` oder ein einzelnes Foto.
- **Ein Chat fehlt in der Liste**: Chats ohne Nachrichten, Signals eigene Mitteilungen und Storys werden nicht angeboten.
- **Einige Fotos fehlen**: Signal exportiert nur Medien, die auf dein Handy geladen wurden. Öffne den Chat, lass die Fotos laden und exportiere noch einmal.
