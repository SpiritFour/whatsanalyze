---
title: "Signal Chat Analyzer"
description: "Open your Signal export and see who writes the most, when you talk, your top words and emojis. Ask the AI about it or make a PDF. Free statistics in your browser. Cloud AI is optional."
---

WhatsAnalyze started with WhatsApp. Now that Signal can export your chats, it opens those too: the same statistics, the same AI reading, the same PDFs, for any one-on-one chat or group on your phone.

## [What you see]{#what}

- **Who writes the most**: messages and words per person, and who starts the conversation.
- **When you talk**: by hour, by weekday and over the months, as a heatmap of your whole chat.
- **What you say**: your most used words and emojis, and how long your messages are.
- **What you send**: photos, videos, voice notes, stickers and GIFs, counted per person.
- **Who answers how fast**, and the longest silences.

For a group, every member gets their own numbers.

## [More than statistics]{#tools}

You can use these tools with a Signal export.

- **[AI reading](/tools/ai-chat-analyzer/?messenger=signal)**: ask a question about the chat, like who makes more effort or what you keep arguing about. On your device, or anonymized in the cloud.
- **[Chat as PDF](/tools/whatsapp-to-pdf/)**: the whole conversation to print or keep, with the photos if your export has them.
- **[Court evidence PDF](/tools/court-evidence/)**: numbered lines, exact timestamps and a SHA-256 fingerprint of the export and of every attachment.
- **[Chat heatmap](/tools/chat-heatmap/)**, **[message counter](/tools/message-counter/)**, **[word counter](/tools/word-counter/)** and the other tools.
- **[Wrapped](/wrapped/?messenger=signal)**: your year in the chat, as a story to share.

To transcribe voice messages, include media when exporting from Signal and open a ZIP of the whole export folder. See the [voice transcription guide](/tools/voice-message-transcription/) for how to generate transcripts in the chat PDF tool.

## [How it works]{#how}

1. **Export your chats in Signal**: go to Settings › Chats and choose the export option. The [export guide](/how-to-export-your-signal-chat/) shows the steps for iPhone, Android and Desktop.
2. **Open the export on this device**: use `main.jsonl` for text or a local ZIP if you also need media. Both can contain all exported conversations. Don’t share the original file or the full ZIP.
3. **Pick the chat**: WhatsAnalyze analyzes the conversation you choose. It does not remove other chats from the original archive.

## [Private by design]{#privacy}

You chose Signal so your messages stay yours. WhatsAnalyze keeps it that way: the export is read in your browser and never uploaded. The statistics, the PDFs and the on-device AI work without your messages leaving your phone or computer. Only if you pick the cloud AI is an excerpt sent, anonymized first: names of everyone in the chat replaced, phone numbers, emails and links removed.

## [What it reads from Signal]{#supported}

- One-on-one chats, groups and Note to Self.
- Text, photos, videos, voice notes, stickers, GIFs, files and shared contacts, with their captions.
- Edited messages (the last version, marked as edited), deletion notices and poll questions. Expired or unexported content is not included. Missing full text is marked in long messages.
- The photos and files themselves, when the export includes media. Signal names them after their fingerprint, and WhatsAnalyze matches each one to its message.

Group changes, calls and safety number notices are left out, as WhatsApp's export leaves them out too. Reactions aren't in the statistics yet.

## [Questions]{#faq}

**Can Signal Desktop export chats?** Yes. In an up-to-date version, open Settings › Chats › Export chat history.

**Can I export just one chat?** Signal’s built-in export can’t do that. Keep the original private. To share just the selected conversation, make a [chat PDF](/tools/whatsapp-to-pdf/) instead.

**Is it free?** The statistics are, and so is the AI on your device. The full PDF is a one-time purchase after a free preview.

**Can I compare a Signal chat with a WhatsApp chat?** Open each one: they get the same charts, so they read side by side.
