---
title: "Telegram Chat Analyzer"
description: "Analyze a Telegram Desktop JSON export in your browser. See message counts, activity, words and emoji, or save a chat as a PDF with its photos."
---

Telegram Chat Analyzer reads a chat exported from Telegram Desktop. It shows who writes most, when the conversation is most active, and which words and emoji each person uses. The analyzer reads the export on your device.

## How to export a Telegram chat as JSON

1. Open the conversation in **Telegram Desktop** on your computer. Choose **⋮ → Export chat history**.
2. Under **Format**, choose **Machine-readable JSON**. Include photos and voice messages if you want to use them in WhatsAnalyze. Export the chat.
3. Open **`result.json`** in the [chat analyzer](/#dropzone-slot) for text statistics. To include attachments, zip the entire export folder with its original subfolders and open the ZIP instead.

For an account export, choose **Settings → Advanced → Export Telegram data**, include the chats you want, and use the same JSON format. WhatsAnalyze asks which conversation to open when the export contains several. Keep that original file private because it still contains the other conversations.

## What you can do with the export

- Compare message counts, activity over time, words, and emoji in the analyzer.
- Open the [chat PDF tool](/tools/whatsapp-to-pdf/) to preview and save the selected conversation. Include the media files to see available photos and use [voice transcription](/tools/voice-message-transcription/).
- Use [Wrapped](/wrapped/) to look back at your year in the conversation.

The export feature is in Telegram Desktop. HTML exports such as `messages.html` need to be exported again as JSON. Telegram may limit exports from public groups and channels to messages you sent, which limits the statistics to those messages.
