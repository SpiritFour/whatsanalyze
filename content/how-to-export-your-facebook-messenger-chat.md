---
title: "How to export Facebook Messenger chats"
description: "Download your Facebook Messenger messages as JSON and open the export to see your chat statistics or create a PDF."
analyzerTitle: "Facebook Messenger Chat Analyzer"
analyzerDescription: "Analyze a Facebook Messenger JSON or ZIP export in your browser. See chat activity, play voice messages, and save the conversation and transcripts as a PDF."
---

This guide covers chats from Facebook Messenger. The standard export starts in Facebook's Accounts Center. For encrypted messages that are missing from that export, use Messenger's separate secure storage download below.

## Export Facebook Messenger chats as JSON

1. In Facebook, open [Accounts Center](https://accountscenter.facebook.com/info_and_permissions/) → **Your information and permissions → Export your information**. Some accounts show **Download your information**.
2. Choose your **Facebook profile**, then **Export to device**. Select **Messages**, choose a date range and set the format to **JSON**.
3. Download the ZIP when it is ready.

## [Open your export]{#open}

Open it in the [Facebook Messenger analyzer](#dropzone-slot) and choose a conversation. For text-only analysis, you can also select all the numbered JSON files for that chat together, such as `message_1.json` and `message_2.json`.

In the downloaded ZIP, look for JSON files. If you see files such as `message_1.html`, request the export again in JSON.

[Facebook Help Center instructions for exporting your information](https://www.facebook.com/help/212802592074644)

## Download end-to-end encrypted Messenger chats

If a conversation or recent messages are missing, use a computer to open [Messenger on Facebook](https://www.facebook.com/messages/). In Messenger, go to **Settings → Privacy & safety → End-to-end encrypted chats → Message storage** and look for the option to download your secure storage data. Availability depends on your account and secure storage settings. If prompted, enter your secure storage PIN in Messenger.

Open each download separately in WhatsAnalyze. It can open the readable JSON, including JSON in a ZIP. If Messenger offers a format choice, choose **JSON**.

[Messenger Help Center instructions for downloading encrypted chat history](https://www.facebook.com/help/messenger-app/677912386869109)

## [Save a Messenger chat as a PDF]{#pdf}

Facebook's download contains JSON or HTML files, not a PDF. WhatsAnalyze turns one conversation from it into a PDF you can read, keep and print.

1. Export your messages as JSON. End-to-end encrypted chats come in their own download, so make their PDF from that file.
2. Open the file in the [chat PDF tool](/tools/whatsapp-to-pdf/) and choose the conversation.
3. Pick a look, then save the PDF or print it.

The preview with the first 100 messages is free, and the full PDF is a one-time purchase. It is made in your browser, so your messages aren't uploaded. For a lawyer or a court, use the [court evidence PDF](/tools/court-evidence/): numbered lines, exact timestamps and a fingerprint of your export.

## Include and transcribe Messenger audio

Upload the original ZIP with its media folders. If you rezip an extracted export, preserve the filenames and folder paths. A standalone JSON file contains attachment references and text. The audio player needs the audio files, which Messenger sometimes saves as audio-only `.mp4` files.

You can play supported recordings in the analyzer. In the [chat PDF tool](/tools/whatsapp-to-pdf/), use **Voice messages as text** with Pro. The first run downloads a speech model of about 77 MB and processes audio in your browser. Completed transcripts appear below the voice notes in the HTML preview and the downloaded PDF. You can also open the conversation in [Wrapped](/wrapped/?messenger=facebook-messenger).

[Voice transcription guide](/tools/voice-message-transcription/)
