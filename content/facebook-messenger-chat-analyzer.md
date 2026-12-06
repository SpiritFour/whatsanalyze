---
title: "Facebook Messenger Chat Analyzer"
description: "Analyze a Facebook Messenger JSON or ZIP export in your browser. See chat activity, play voice messages, and save the conversation and transcripts as a PDF."
---

Find out who writes most, when your Messenger chat is most active, and which words and emoji appear most often. Open a Messenger export to analyze it on your device.

## Export Messenger chats from Accounts Center

1. Open **Accounts Center → Your information and permissions → Export your information**. Some accounts show **Download your information**.
2. Choose your Facebook profile, export to your device, and select **Messages**. Choose the date range you want and set **Format** to **JSON**.
3. Open the downloaded ZIP in the [analyzer](/#dropzone-slot) and choose a conversation. A single conversation may be split across files such as `message_1.json` and `message_2.json`. Keep the ZIP or select all parts of that conversation to read the entire export.

[Meta’s Facebook export instructions](https://www.facebook.com/help/212802592074644)

## Download end-to-end encrypted Messenger chats

If recent messages are missing from the Accounts Center export, try Messenger’s separate **message storage** download on a computer. In Messenger, go to **Privacy & safety → End-to-end encrypted chats → Message storage** and look for **Download message storage data**. Availability depends on your account and secure storage settings. If you have a format choice, select **JSON**. Enter any secure-storage PIN only in Messenger.

Open the readable JSON or ZIP in WhatsAnalyze. Import each download separately. If the download contains HTML files such as `message_1.html`, request the JSON version.

[Meta’s instructions for encrypted chats](https://www.facebook.com/help/messenger-app/677912386869109)

## Include and transcribe Messenger audio

Upload the original ZIP with its media folders. If you rezip an extracted export, preserve the filenames and folder paths. A standalone JSON file contains attachment references and text. The audio player needs the audio files, which Messenger sometimes saves as audio-only `.mp4` files.

You can play supported recordings in the analyzer. In the [chat PDF tool](/tools/whatsapp-to-pdf/), use **Voice messages as text** with Pro. The first run downloads a speech model of about 77 MB and processes audio in your browser. Completed transcripts appear below the voice notes in the HTML preview and the downloaded PDF. You can also open the conversation in [Wrapped](/wrapped/).

[Voice transcription guide](/tools/voice-message-transcription/)
