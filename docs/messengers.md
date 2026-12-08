# Messengers beyond WhatsApp

Which other apps give people a file the site could open, what that file looks
like, and what supporting each one would take. Researched December 2026.
Signal, Telegram, Facebook Messenger, Instagram, LINE and KakaoTalk are
supported. Signal's
format was checked against its source code, Telegram's against its published
schema, and Meta's against its documented export flow and sample file layouts.

Everything below keeps the site's one rule: the export is read in the
browser and never uploaded.

## How support is wired

`parseChatFile` / `parseSharedFiles` in `composables/useChatTool.ts` stay the
only way into the site. A new messenger is:

1. a parser in `utils/messengers/<app>.js` that turns the export into the
   messages whatsapp-chat-parser gives (`{ date, author, message,
attachment?: { fileName } }`), with media, deletions and edits written the
   way a WhatsApp export writes them, so `utils/wrapped/patterns.js` and every
   chart read them unchanged (see the top of `utils/messengers/signal.js`);
2. a check that recognises the export from its content (`isSignalExport`),
   called in `parseChatText` before falling back to WhatsApp;
3. the file name it comes in added to the zip/loose-file pickers and the
   inputs' `accept` lists;
4. when the export holds several chats, `chooseChat` from
   `composables/useChatChooser.ts`, which asks through
   `components/ChatChooser.vue` (mounted by `SiteHeader`).

Tests run on made-up fixtures in `tests/fixtures/<app>/`. Never a real chat.

## Signal (supported)

- **Where:** Settings → Chats → Export chat history. Android since 8.7 (April
  2026); iOS has "Export chats" with the same output. All chats at once, with
  or without media. Disappearing and view-once messages are left out.
- **What:** a folder `metadata.json`, `main.jsonl`, `files/ab/<sha256>.<ext>`.
  `main.jsonl` is Signal's backup format (`Backup.proto` in
  signalapp/libsignal) as protobuf JSON, one frame per line: a `BackupInfo`
  line (`version`, `backupTimeMs`), then `account`, `recipient`, `chat`,
  `chatItem`, … Sources: `LocalArchiver.exportPlaintext` in Signal-Android,
  `BackupJsonExporter` in libsignal.
- **How people get it to us:** on a phone the folder has to be zipped (Files
  app → compress) or `main.jsonl` picked on its own (no media then). On a
  computer the folder's files can be dropped together.
- **Not yet:** reactions, quotes and calls are read by nobody yet, though the
  export has them (`standardMessage.reactions`, `quote`, `updateMessage.
individualCall`). Long messages use the full body from `longText` when the
  file is present, and explicitly mark missing full text otherwise.
- **Older routes**, for people on old versions: signal-export / sigexport
  (Signal Desktop → Markdown/HTML), sigtop (Desktop → text/JSON),
  signalbackup-tools (Android `.backup` → HTML/CSV). Not worth a parser each;
  the official export replaces them.

## Telegram (supported)

- **Where:** Telegram Desktop only. A chat's ⋮ → Export chat history, format
  "Machine-readable JSON". One chat, optionally with media in folders beside
  it.
- **What:** `result.json`, one chat object: `name`, `type`
  (`personal_chat`, `private_group`, …), `messages: [{ id, type: "message" |
"service", date, date_unixtime, from, from_id, text, text_entities,
media_type, file, photo, sticker_emoji, edited, reply_to_message_id,
reactions }]`. `text` is a string or an array of strings and entity
  objects; `text_entities` is always the array form. `media_type` is one of
  `sticker`, `animation`, `voice_message`, `video_message`, `video_file`,
  `audio_file`; photos have `photo` instead. Media paths are relative to
  `result.json`. Schema: core.telegram.org/import-export.
- **Account export:** Settings → Advanced → Export Telegram data produces
  `chats.list`. The importer asks which conversation to open when several
  are present and keeps media only from the chosen chat. Unix timestamps
  take precedence over local wall-clock dates when both are supplied.
- **Media:** ZIP the original folder to preserve relative attachment paths.
  The standalone JSON works for statistics. Voice files can be transcribed
  when the browser decodes their audio format.
- **Limits:** use Telegram Desktop and select machine-readable JSON. HTML
  exports show instructions for exporting again. Telegram can include only
  the exporting user's messages in public groups and channels.

## Facebook Messenger (supported)

- **Accounts Center in Facebook:** select the Facebook profile and export
  Messages as JSON. The importer groups numbered files by conversation,
  repairs Meta's byte-escaped Unicode, and sorts messages oldest first.
- **Secure storage in Messenger:** if messages are missing from the standard
  export, use Messenger's own settings on a computer to download encrypted
  chat history. The importer reads JSON already exported by Messenger,
  including the camelCase conversation format.
- **ZIP and media:** read chat files from ZIP slices, then open the selected
  conversation and its referenced local media. Audio in MP4 containers uses
  the voice player and on-device transcription when the browser can decode it.
- **Limits:** import account and secure-storage exports separately. HTML needs
  re-exporting as JSON.

## Instagram DMs (supported)

- **Where:** in Instagram, open Accounts Center → Your information and
  permissions → Export your information. Select the Instagram profile,
  export to device, choose Messages and select JSON.
- **What:** numbered conversation files under
  `your_instagram_activity/messages/inbox/<thread>/`, using the same
  schema as Facebook Messenger's Accounts Center export.
- **Media:** keep the ZIP and its original media paths. The analyzer opens
  media from the chosen conversation, and the PDF tool can transcribe
  supported voice messages on-device.
- **Limits:** standalone JSON contains messages and attachment references.
  Instagram can only export messages and files still available in the account.

## LINE (supported)

- **Audience:** widely used in Japan, Taiwan and Thailand for chats with
  friends and family, work groups and following businesses.
- **Where:** in a chat, ≡ → Settings → Export chat history. One chat, text
  only, `.txt`.
- **What:** a header (`[LINE] Chat history with Emma`, `[LINE] Emmaとの
トーク履歴`), a "Saved on" line, then days as `2026/03/14(Sat)` (or `Sat,
03/14/2026`) followed by `HH:MM<TAB>Name<TAB>Text`, CRLF line endings. A
  message over several lines is quoted (`"first … last"`, inner quotes
  doubled); notices leave the name empty. Media lines read `[Photo]`,
  `[Sticker]`, `[写真]`, `[スタンプ]`, …; unsent messages read "Emma unsent a
  message." The header, date format and those words follow the phone's
  language. Layout confirmed against the sample export in jyu0414/linelog2py.
- **Parser:** `utils/messengers/line.js`. Recognised by the `[LINE]` header.
  Reads 24-hour and 12-hour times (`9:05 PM`, `午後9:05`), year-first and
  year-last day lines (month first unless a day over 12 or a Thai header
  says otherwise), Thai Buddhist-era years. Media words in English, Japanese,
  Traditional Chinese, Thai and Korean become WhatsApp's `<… omitted>`;
  unsent messages become "This message was deleted".
- **Limits:** no media files, edits, reactions or replies in the export.
  Exports in other phone languages read, but their media words count as text.

## KakaoTalk (supported)

- **Audience:** used mainly in South Korea and by Korean communities abroad
  for everyday chats with friends, family and coworkers.
- **Where:** chat room → ≡ → ⚙ → Export Messages. Text only (`.txt`), or
  with media as a zip. KakaoTalk for Windows saves `.txt`, for Mac `.csv`.
- **What:** a header (`Emma 님과 카카오톡 대화`, `KakaoTalk Chats with Emma`)
  and a `저장한 날짜 :` / `Date Saved :` line, then by app:
  Android `2026년 3월 14일 오후 7:12, Name : text`, iOS `2026. 3. 14. 오후
7:12, Name : text`, English `March 14, 2026 at 7:12 PM, Name : text`, older
  phones `오후 7:12, 2026년 3월 14일, Name : text`, Windows `[Name] [오후
7:12] text` under `---- 2026년 3월 14일 토요일 ----`, Mac
  `Date,User,Message` CSV. Notices are timestamped lines without ` : `.
  Layouts cross-checked with the KakaoTalk adapter in NotYuSheng/Doppelganger
  and sample exports on GitHub.
- **Parser:** `utils/messengers/kakaotalk.js`. Media words (`사진`, `사진
3장`, `Photo`, `이모티콘`, …) become `<… omitted>`, deleted messages "This
  message was deleted", a bare file name (`*.jpg`) `<attached: …>` so a
  zip's media can be found. A zipped export keeps all of its media.
- **Limits:** minute precision only. Which media file belongs to which
  message is only known when the export names the file.

## Threema

- **Where:** in a chat, ⋮ → Export chat. An encrypted zip (a password the
  user sets) with `messages.txt` and optionally the media.
- **What:** localised human-readable lines, no published spec.
- **Catch:** the zip is AES-encrypted. JSZip can't open it, and the user
  would have to type their password into the site. Small audience (strong in
  Switzerland and Germany, which the site does speak).
- **Effort:** medium; needs a zip decryption library. Low priority.

## No usable export

- **WeChat:** no export at all. Only chat migration between phones, or a
  backup to the desktop app that's encrypted. Tools that read it decrypt the
  local database (`EnMicroMsg.db`), which we can't ask people to do.
- **iMessage:** no export on iPhone. On a Mac the chats sit in
  `~/Library/Messages/chat.db` (SQLite); tools like imessage-exporter turn it
  into text or HTML. A path for enthusiasts at most.
- **Viber:** sources disagree on whether the old "email message history" (a
  zipped CSV per chat, text only) is still in the app; check a current
  version before planning anything. A GDPR request gets your data, slowly.
- **Discord:** the data package has only the messages *you* sent, one side
  of every conversation. Not a chat.
- **Snapchat:** "My Data" has `chat_history.json`, but only the chats that
  were saved, since snaps and unsaved chats vanish. Thin for analysis.
- **Microsoft Teams, Slack, Google Chat:** work tools. Exports exist (Slack's
  workspace export, Google Takeout) but are an admin's job and off-topic for
  the site.

## Suggested order

1. **Signal**: done.
2. **Telegram**: done.
3. **Facebook Messenger** and **Instagram**: done.
4. **LINE** and **KakaoTalk**: done. The site speaks Japanese, Korean and
   Traditional Chinese (with Hindi and Hebrew); Thai is still to come.
