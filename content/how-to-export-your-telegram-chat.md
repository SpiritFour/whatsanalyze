---
title: "How to export a Telegram chat"
description: "Download your Telegram messages as JSON and open the export to see your chat statistics or create a PDF."
analyzerTitle: "Telegram Chat Analyzer"
analyzerDescription: "Analyze a Telegram Desktop JSON export in your browser. See message counts, activity, words and emoji, or save a chat as a PDF with its photos."
---

Telegram Chat Analyzer reads a chat exported from Telegram Desktop. It shows who writes most, when the conversation is most active, and which words and emoji each person uses. The analyzer reads the export on your device.

## How to export a Telegram chat as JSON

1. Open the conversation in **Telegram Desktop** on your computer. Choose **⋮ → Export chat history**.
2. Under **Format**, choose **Machine-readable JSON**. Under **Media**, select **Voice messages**. Select **Photos** too if you want them in the chat or PDF. Export the chat.

## [Open your export]{#open}

Zip the entire export folder, including **`result.json`** and its original media subfolders such as **`voice_messages/`**. Open the ZIP in the [chat analyzer](#dropzone-slot). For text statistics only, you can open `result.json` by itself.

For an account export, choose **Settings → Advanced → Export Telegram data**, include the chats you want, and use the same JSON format. WhatsAnalyze asks which conversation to open when the export contains several. Keep that original file private because it still contains the other conversations.

[Telegram’s instructions for exporting chats](https://telegram.org/blog/export-and-more)

## [Save a Telegram chat as a PDF]{#pdf}

Telegram Desktop exports a chat as HTML or JSON, not as a PDF. WhatsAnalyze makes the PDF from the JSON export, with sender, date and time on every message.

1. Export the chat as JSON, with **Photos** selected if the PDF should show them, and zip the whole folder.
2. Open the file in the [chat PDF tool](/tools/whatsapp-to-pdf/) and choose the conversation.
3. Pick a look, then save the PDF or print it.

The preview with the first 100 messages is free, and the full PDF is a one-time purchase. It is made in your browser, so your messages aren't uploaded. For a lawyer or a court, use the [court evidence PDF](/tools/court-evidence/): numbered lines, exact timestamps and a fingerprint of your export.

## Play and transcribe Telegram voice messages

Play included voice notes in the analyzer chat window. Telegram Desktop commonly exports them as `.ogg` files. The JSON records where those files belong, so the ZIP needs to contain the audio itself.

To turn voice notes into text, open the [chat PDF tool](/tools/whatsapp-to-pdf/) and choose **Voice messages as text**. Transcription requires Pro and runs in your browser. The first run downloads a speech model of about 77 MB. Completed transcripts appear below their voice notes in the HTML chat preview and in the downloaded PDF. The same tab can reuse them after a reload. See the [voice transcription guide](/tools/voice-message-transcription/) for details.

## What you can do with the export

- Compare message counts, activity over time, words, and emoji in the analyzer.
- Open the [chat PDF tool](/tools/whatsapp-to-pdf/) to preview and save the selected conversation.
- Use [Wrapped](/wrapped/?messenger=telegram) to look back at your year in the conversation.

The export feature is in Telegram Desktop. HTML exports such as `messages.html` need to be exported again as JSON. Telegram may limit exports from public groups and channels to messages you sent, which limits the statistics to those messages.
