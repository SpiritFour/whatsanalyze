# Importer fixtures

Exports from every app the site opens, and what each must come out as.
`tests/importers/importers.spec.js` runs each one through the importer
(`utils/messengers`) in every shape an export reaches the site:

- the chat file alone (a `.txt` export, a picked `main.jsonl`);
- a zip of the export's files (WhatsApp's export with media);
- a zip with the export in a folder (`"folder": true`: Signal's folder, zipped
  on a phone);
- the loose files (the share target, a multi-file drop).

Each test imports one selected chat in one upload shape, then checks the
chooser order, who wrote how many messages, the first and last time, which
media Wrapped counts (`stuff`, from `utils/wrapped/moments.js`), which attachments
the chat view and the PDF will find, and a few messages word for word. The suite
runs in Berlin time (`tests/jest.globalSetup.js`).

Everything here is made up. **Never add a real person's chat**, not even
with the names changed.

## Layout

```
<app>/<case>/
  export/          the export exactly as the app writes it
  expected.json    what it must come out as
```

Media files in `export/` are a few bytes each: the importer only needs their
names. Leave a file out on purpose to test a missing one (WhatsApp drops media
it no longer has; Signal has attachments that were never downloaded).

## Cases

| Case                                     | What it covers                                                                                              |
| ---------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| `whatsapp/ios-en-couple-with-media`      | iOS `<attached: …>` for photo, video, voice, sticker, GIF, document, contact; deletions, edit, location, missed call, a missing photo |
| `whatsapp/ios-en-group-without-media`    | iOS `… omitted` for every kind, including `name • pages document omitted`; poll; a group of three          |
| `whatsapp/ios-de-group-without-media`    | German iOS: `… weggelassen`, German deletion and edit notices, `dd.mm.yy` dates                             |
| `whatsapp/android-en-group-with-media`   | Android `IMG-/VID-/PTT-/STK-… (file attached)`, a caption, authorless group notices, a missing photo        |
| `whatsapp/android-us-couple-without-media` | Android US: 12-hour, month-first dates around midnight, `<Media omitted>`                                 |
| `whatsapp/android-th-couple-without-media` | Android, Thai messages: no spaces between words, stacked tone marks; the PDF shapes them                  |
| `whatsapp/ios-hi-group-without-media`    | iPhone, Hindi messages in a group of three: conjuncts, vowel signs before their consonant, a typed nukta; the PDF shapes them |
| `whatsapp/ios-pt-couple-pasted-messages` | iPhone, Portuguese: messages copied from other chats and pasted in, which look like the export's own lines  |
| `whatsapp/android-pt-couple-pasted-messages` | Android, Portuguese: pasted messages in brackets, and a line starting with an appointment's date       |
| `line/ios-ja-couple`                     | LINE, Japanese: tab-separated lines, CRLF, a quoted message over two lines, `[写真]`/`[スタンプ]`/…, an unsent message |
| `line/android-en-group`                  | LINE, English (US): `Sat, 03/14/2026` day lines, 12-hour times, authorless notices, every bracketed media word |
| `kakaotalk/ios-ko-group`                 | KakaoTalk iPhone, Korean: `2026. 3. 14. 오후 7:12, Name : text`, a notice, `사진 3장`, a deleted message      |
| `kakaotalk/windows-en-couple`            | KakaoTalk for Windows, English: dashed day lines, `[Name] [9:00 AM] text`, CRLF                              |
| `signal/android-all-chats`               | Signal's export: a 1:1 chat with every message type, a group of four, a number-only contact, Note to Self, release notes and an empty chat (offered to nobody), an undownloaded GIF |

## expected.json

```jsonc
{
  "description": "What this export is and what it covers.",
  "messenger": "whatsapp",            // or "signal", "line", "kakaotalk"
  "folder": true,                     // also test the zip-in-a-folder shape
  "offered": ["Emma Kessler", "…"],   // chats the "which chat?" dialog lists,
                                      // biggest first; leave out for one chat
  "chats": [
    {
      "summary": {
        "title": "Emma Kessler",      // only for apps that name their chats
        "isGroup": false,             // likewise
        "participants": ["…"],        // sorted
        "messages": 17,               // not counting notices
        "systemMessages": 1,
        "byAuthor": { "…": 9 },
        "first": "2026-03-01 09:00:00",  // first and last message, notices too
        "last": "2026-03-02 21:45:00",
        "stuff": { "photo": 2, "voice": 1, "…": 0 },  // Wrapped's counts
        "attachments": 8,             // messages naming a file
        "attachmentsFound": 7         // …whose file is in the export
      },
      "samples": [{ "author": "…", "message": "…" }]  // must appear exactly
    }
  ]
}
```

Write the numbers by counting the export yourself, not by copying what the
importer says: a fixture that records a bug keeps it.

## Adding an app

1. Write its parser in `utils/messengers/<app>.js` and add it to
   `importChatText` and `pickChatFile` in `utils/messengers/index.js`.
2. Make an export by hand, or with a script beside it like
   `signal/generate.mjs` when the format is machine-written. Cover what the
   app can send: text over several lines, photo, video, voice note, sticker,
   GIF, document, contact, deleted and edited messages, a group, and a file
   missing from the export.
3. Write `expected.json` and run `pnpm test tests/importers`.
4. Add it to `utils/messengers/supported.js`: the home page then names it in
   its title and shows its logo, linking to its export guide
   (`/how-to-export-your-<app>-chat`, a page like
   `pages/how-to-export-your-signal-chat.vue`).
