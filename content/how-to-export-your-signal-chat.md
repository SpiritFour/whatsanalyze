---
title: "How to export a Signal chat"
description: "Signal can save your chats as a file on iPhone and Android, with or without photos. Here is how, step by step, and how to open the export right here."
---

Signal exports all eligible chats on the device at once, with or without media. It does not offer a one-chat export.

**Before you zip or share anything:** The export is unencrypted. Its `main.jsonl` can contain messages from multiple conversations, even if you exported without media. Zipping the folder or removing `files/` does not remove the other chats. If you need a ZIP that contains only one chat, zip only a copy you have already filtered and verified, including only that chat’s media. Signal and WhatsAnalyze do not create that one-chat ZIP for you. If you can’t verify the contents, don’t share the archive.

## [On iPhone]{#iphone}

1. Open Signal and tap your profile picture in the top left, then **Settings**.
2. Tap **Chats**, then **Export Chats**.
3. Confirm with Face ID, Touch ID or your passcode.
4. Choose **Export With Media** or **Export Without Media**.
5. Tap **Choose Folder**, pick a place in the Files app (for example **On My iPhone**) and confirm it.
6. When Signal says **Chat Export Complete**, tap **View in Files**.

You now have a folder called `signal-export-` followed by the date. Keep it on your device and follow the steps below to open a chat.

## [On Android]{#android}

1. Open Signal and tap your profile picture, then **Settings**.
2. Tap **Chats**, then **Export chat history**.
3. Unlock with your fingerprint, face or screen lock.
4. Choose **Export with media** or **Export without media**.
5. Tap **Choose folder**, pick a folder (for example **Downloads**) and allow Signal to use it.
6. Wait for **Chat export complete**.

Signal writes a folder called `signal-export-` followed by the date. If **Export chat history** is missing, update Signal from the Play Store.

## On a computer

In Signal Desktop, go to **Settings › Chats › Export chat history**. Choose whether to include media and save the export to a local folder. It includes the chats available on that computer.

## [Open the export here]{#open}

For analysis on this device, open `main.jsonl` in the box below. To include media, you can open a local ZIP instead. To make one, use **Compress** in your Files app or file manager. If you zip the full folder, keep the ZIP private: it still holds all the exported chats.

When the export has several chats, select the one you want to analyze. That choice limits the analysis, not what’s in the original file. If you want to share just that conversation, make a [chat PDF](/tools/whatsapp-to-pdf/) from the selected chat instead of sharing the Signal export.

- **With the ZIP** the photos, videos, voice notes and stickers come along, so a PDF can show them and the court evidence PDF can fingerprint each one.
- **With main.jsonl alone** you get everything else: the statistics, the AI reading and a PDF of the text.

The original export is read in your browser, not uploaded. To restore a PDF after a reload, your browser keeps only the selected chat, its media and the original file’s fingerprint. If you choose cloud AI, an anonymized excerpt of the selected chat is sent.

To include voice messages in the PDF as text, export with media and zip the complete Signal export folder. In the chat PDF tool, choose **Voice messages as text** with Pro. The first run downloads a model of about 77 MB, then your browser transcribes the audio locally. [Voice transcription guide](/tools/voice-message-transcription/)

## [Save a Signal chat as a PDF]{#pdf}

Signal's export is a data file with all your chats in it. A PDF holds only the conversation you choose, so it is also the better way to pass a single chat on.

1. Export from Signal, with media if the PDF should show the photos. Then zip the whole folder, or use `main.jsonl` for the text alone.
2. Open the file in the [chat PDF tool](/tools/whatsapp-to-pdf/) and choose the conversation.
3. Pick a look, then save the PDF or print it.

The preview with the first 100 messages is free, and the full PDF is a one-time purchase. It is made in your browser, so your messages aren't uploaded. For a lawyer or a court, use the [court evidence PDF](/tools/court-evidence/): numbered lines, exact timestamps and a fingerprint of your export.

## What's in the export

- `main.jsonl`: the chats Signal exported, with messages, senders and timestamps. Some content, such as expired messages, is not included.
- `metadata.json`: when and how the export was made.
- `files/`: the media, if you exported with it. Signal names each file after its fingerprint, not its original name.

It is a copy, not a backup: Signal can't import it again. To move Signal to a new phone, use Signal's own transfer or backup.

## Troubleshooting

- **There is no export in the settings**: update Signal and check **Settings › Chats** again.
- **WhatsAnalyze says it found no chat**: drop the ZIP of the whole folder, or the `main.jsonl` inside it, not `metadata.json` or a single photo.
- **A chat is missing from the list**: chats with no messages, Signal's own announcements and stories aren't offered.
- **Some photos are missing**: Signal only exports media that was downloaded to your phone. Open the chat, let the photos load, then export again.
