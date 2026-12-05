---
title: "How to export a Signal chat"
description: "Signal can save your chats as a file on iPhone and Android, with or without photos. Here is how, step by step, and how to open the export right here."
---

Since 2026, Signal can export your chat history: every one-on-one chat and group on your phone, in one folder, with the photos, videos and voice notes if you want them. Here is how on each phone, and how to open the export afterwards.

## [On iPhone]{#iphone}

1. Open Signal and tap your profile picture in the top left, then **Settings**.
2. Tap **Chats**, then **Export Chats**.
3. Confirm with Face ID, Touch ID or your passcode.
4. Choose **Export With Media** or **Export Without Media**.
5. Tap **Choose Folder**, pick a place in the Files app (for example **On My iPhone**) and confirm it.
6. When Signal says **Chat Export Complete**, tap **View in Files**.

You now have a folder called `signal-export-` followed by the date. To open it here, keep your finger on the folder in the Files app and tap **Compress**: that makes a ZIP of it, which WhatsAnalyze opens as it is.

## [On Android]{#android}

1. Open Signal and tap your profile picture, then **Settings**.
2. Tap **Chats**, then **Export chat history**.
3. Unlock with your fingerprint, face or screen lock.
4. Choose **Export with media** or **Export without media**.
5. Tap **Choose folder**, pick a folder (for example **Downloads**) and allow Signal to use it.
6. Wait for **Chat export complete**.

Signal writes a folder called `signal-export-` followed by the date. Zip it in your file manager (long press › **Compress**), or open just the `main.jsonl` file inside it if you only need the text.

Signal is rolling the export out on Android. If **Export chat history** isn't in your settings yet, update Signal from the Play Store and check again in a few days.

## On a computer

Signal Desktop can't export chats. Export on your phone, then move the folder or ZIP to your computer if you want to open it there.

## [Open the export here]{#open}

Drop the ZIP of the folder, or just its `main.jsonl`, into the box below. Signal exports every chat at once, so WhatsAnalyze asks which one you want to open: one-on-one chats and groups, biggest first.

- **With the ZIP** the photos, videos, voice notes and stickers come along, so a PDF can show them and the court evidence PDF can fingerprint each one.
- **With main.jsonl alone** you get everything else: the statistics, the AI reading and a PDF of the text.

The export is read in your browser. Nothing is uploaded.

## What's in the export

- `main.jsonl`: every chat, every message, its sender and the exact time, one line each.
- `metadata.json`: when and how the export was made.
- `files/`: the media, if you exported with it. Signal names each file after its fingerprint, not its original name.

It is a copy, not a backup: Signal can't import it again. To move Signal to a new phone, use Signal's own transfer or backup.

## Troubleshooting

- **There is no export in the settings**: update Signal. On Android it is still rolling out.
- **WhatsAnalyze says it found no chat**: drop the ZIP of the whole folder, or the `main.jsonl` inside it, not `metadata.json` or a single photo.
- **A chat is missing from the list**: chats with no messages, Signal's own announcements and stories aren't offered.
- **Some photos are missing**: Signal only exports media that was downloaded to your phone. Open the chat, let the photos load, then export again.
