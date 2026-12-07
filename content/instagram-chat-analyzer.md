---
title: "Instagram DM Analyzer"
description: "Analyze Instagram direct messages from an Accounts Center JSON or ZIP export. See chat activity, play voice notes, and save transcripts in a chat PDF."
---

See who sends the most messages, when your Instagram DMs are most active, and which words and emoji you use most. WhatsAnalyze reads the export in your browser.

## Export your Instagram DMs as JSON

1. In Instagram, open **Accounts Center → Your information and permissions → Export your information**. Some accounts show **Download your information**.
2. Select your **Instagram profile**, choose **Export to device**, and include **Messages**. Set the date range and choose **JSON** as the format.
3. Open the downloaded ZIP in the [analyzer](/#dropzone-slot) and choose a conversation. Long chats may span `message_1.json`, `message_2.json` and other numbered parts. Open the ZIP to include all parts, or select those JSON files together for text-only analysis.

[Instagram Help Center instructions for downloading your information](https://help.instagram.com/181231772500920)

## Include and transcribe Instagram voice messages

Keep the original ZIP so the analyzer can find the photos, videos and audio files. If you rezip an extracted export, keep the original paths and filenames. A standalone JSON file contains message text and attachment references. The voice player needs the audio files.

To generate transcripts, open the [chat PDF tool](/tools/whatsapp-to-pdf/) and choose **Voice messages as text** with Pro. The first run downloads a speech model of about 77 MB. Your browser processes the audio, and the text appears below each voice note in the HTML preview and downloaded PDF.

If your export contains files such as `message_1.html`, request the export in JSON. The analyzer can only show messages and media included in the download.

[Voice transcription guide](/tools/voice-message-transcription/)
