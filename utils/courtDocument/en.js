/**
 * The court transcript's own words, in English. Every language of the
 * document is one such file with the same keys (utils/courtDocument). A key
 * with an `_one` or `_none` twin is the text for that count.
 *
 * The declaration and the integrity section are read by a qualified person
 * before a change to them goes live.
 */
export default {
  fileName: "WhatsAnalyze Court Transcript - {name}.pdf",
  fileNameExcerpt:
    "WhatsAnalyze Court Transcript - Excerpt {from} to {to} - {name}.pdf",
  person: "Person",

  // Running header and footer, and the file's title.
  documentTitle: "WhatsApp chat transcript — {participants}",
  documentTitleExcerpt: "Excerpt from a WhatsApp chat — {participants}",
  noParticipants: "WhatsApp chat",
  moreParticipants: "{names} and {count} more",
  headerHash: "SHA-256 {hash}…",
  headerHashExport: "SHA-256 of export {hash}…",
  headerHashExcerpt: "SHA-256 of excerpt {hash}…",
  footer: "Generated client-side with whatsanalyze.com",
  footerPreview: "PREVIEW COPY — NOT FOR SUBMISSION · whatsanalyze.com",
  page: "Page {page} of {total}",

  // Cover.
  title: "WHATSAPP CHAT TRANSCRIPT",
  titleExcerpt: "EXCERPT FROM A WHATSAPP CHAT",
  // Right under the title, so nobody has to look for it in the table.
  rangeLine: "{from} to {to} · messages {first} to {last} of {total}",
  subtitle: "Evidence copy — verbatim transcript of a WhatsApp chat export",
  subtitleExcerpt:
    "Evidence copy — verbatim transcript of part of a WhatsApp chat export, not the complete chat",
  note: "Produced in the browser with whatsanalyze.com. The chat was never uploaded to a server.",
  previewTitle: "PREVIEW COPY — NOT FOR SUBMISSION",
  previewText:
    "This preview contains the first 100 messages only and is therefore not a complete record. Download the full transcript before filing it with a court or authority.",
  previewTextExcerpt:
    "This preview contains at most the first 100 messages of the excerpt. The integrity section and the declaration describe the full excerpt and apply to that document only. Download it before filing it with a court or authority.",

  // 1. The record of the source file.
  recordHeading: "1. Document integrity & audit record",
  period: "Period",
  periodValue: "{from} to {to}",
  messageRange: "Messages",
  messageRangeValue: "{first} to {last} of {total}",
  sourceFile: "Source file",
  sourceFileMissing: "not recorded (chat restored from this browser session)",
  sourceFileSize: "Source file size",
  hashSource: "SHA-256 (source file)",
  hashTranscript: "SHA-256 (transcript)",
  hashExport: "SHA-256 (complete export)",
  hashExcerpt: "SHA-256 (this excerpt)",
  verification: "Verification",
  verifySource: 'Recompute with: shasum -a 256 "{file}"',
  verifySourceFile: "export file",
  verifyTranscript:
    "Recompute over the transcript text: line number, timestamp, sender and message of every row, separated by tabs, rows separated by newlines.",
  extracted: "Extracted (client-side)",
  transcriptPeriod: "Transcript period",
  transcriptPeriodExcerpt: "First and last message",
  timeRange: "{from}  to  {to}",
  precision: "Precision of times",
  precisionSeconds: "Seconds (as in the source file)",
  precisionMinutes: "Minutes (as in the source file)",
  precisionMixed: "Seconds where the source file has them, otherwise minutes",
  messageCount: "Messages in transcript",
  messageCountExcerpt: "Messages in this excerpt",
  messageCountPreview: "Messages in this preview",
  messageCountValue: "{count} (including {system} system notices)",
  messageCountValue_one: "{count} (including {system} system notice)",
  mediaCount: "Media files referenced",
  deletedCount: "Deleted messages",
  participantCount: "Participants",
  scopeExcerpt:
    "Unless stated otherwise, all counts in this document refer to this excerpt. Message numbers and exhibit labels are those of the complete chat.",
  scopePreview:
    "Unless stated otherwise, all counts in this document refer to this preview. Message numbers and exhibit labels are those of the complete chat.",

  // 2. Who writes in it.
  rosterHeading: "2. Participant roster",
  rosterCaption:
    "Names and numbers exactly as contained in the WhatsApp export.",
  rosterCaptionNames:
    "Names and numbers as contained in the WhatsApp export. A name with characters this document's font cannot print is followed by its exact Unicode code points.",
  rosterExcerpt:
    "Listed are the participants with messages in this excerpt; counts and times refer to it.",
  rosterPreview:
    "Listed are the participants with messages in this preview; counts and times refer to it.",
  rosterOthers:
    "{count} other participants of the complete chat have no message in this excerpt.",
  rosterOthers_one:
    "1 other participant of the complete chat has no message in this excerpt.",
  rosterName: "Name / number as exported",
  rosterMessages: "Messages",
  rosterFirst: "First message",
  rosterLast: "Last message",
  exportedAs: "exported as {codes}",

  // 3. Integrity. `{precision}` is one of the three sentences below it.
  integrityHeading: "3. Integrity declaration",
  integrity:
    "This document was generated directly from the WhatsApp chat export identified above, inside the browser of the person who exported it. Messages are reproduced in full, unabridged and in their original order, including system notices and notices about deleted messages. No message was added, removed, shortened or reworded, and no content was translated or corrected. Times are printed in the time zone stated above, exactly as precise as the source file has them. {precision} The SHA-256 values in this document identify the source file and every attachment; recomputing them over the same files reproduces the same values.",
  integrityExcerpt:
    "This document is an excerpt and not the complete chat. It was generated directly from the WhatsApp chat export identified above, inside the browser of the person who exported it. It reproduces messages {first} to {last} of the {total} messages in that export. These include all messages in the period from {from} to {to}. The remaining messages of the chat ({omitted}) are not part of this document. Within the excerpt, messages are reproduced in full, unabridged and in their original order, including system notices and notices about deleted messages. Within the excerpt, no message was added, removed, shortened or reworded, and no content was translated or corrected. Message numbers are those of the complete chat. Times are printed in the time zone stated above, exactly as precise as the source file has them. {precision} {hash}",
  integrityHashExport:
    "The SHA-256 on the cover page identifies the source file, which is the complete export and not only this excerpt. Recomputing it over the same file reproduces the same value.",
  integrityHashExcerpt:
    "The SHA-256 on the cover page is computed over the text of this excerpt, because the source file was not available when this document was generated.",
  integrityHashFiles:
    "The SHA-256 values in annex A identify the attachments in the same way.",
  integritySeconds: "This file has hours, minutes and seconds.",
  integrityMinutes: "This file has hours and minutes, no seconds.",
  integrityMixed:
    "Some times in this file have seconds, others only hours and minutes.",

  // 4. The messages.
  transcriptHeading: "4. Transcript",
  columnNumber: "No.",
  columnTime: "Date & time",
  columnSender: "Sender",
  columnMessage: "Message",
  continued: "cont.",
  exhibitReference: "[Exhibit {label} — see annex A]",
  before: "{count} earlier messages are not part of this excerpt.",
  before_one: "1 earlier message is not part of this excerpt.",
  before_none:
    "No earlier messages: this excerpt starts with the first message of the chat.",
  after: "{count} later messages are not part of this excerpt.",
  after_one: "1 later message is not part of this excerpt.",
  after_none:
    "No later messages: this excerpt ends with the last message of the chat.",
  previewRest:
    "{count} more messages of this excerpt are not part of this preview.",
  previewRest_one:
    "1 more message of this excerpt is not part of this preview.",

  // Annex A: the files.
  exhibitsHeading: "Annex A — index of media exhibits",
  exhibitsText:
    'Every file referenced in the transcript, in the order of its first appearance. Hashes are computed over the file as it is contained in the export. "not contained in the export" means the chat text refers to a file that the export did not include — most often because it was exported without media. "not loaded" means the export contains the file, but it was not available when this document was generated, so it could not be hashed. JPEG and PNG images are reproduced after the index; other media is listed only.',
  exhibitsTextExcerpt:
    "Files referenced only in messages outside the transcript above are not listed. The labels are numbered through the complete chat, so they may not start at A-01.",
  columnExhibit: "Exhibit",
  columnLine: "Line",
  columnFile: "File",
  unknownType: "unknown type",
  notLoaded: "contained in the export, not loaded · SHA-256 —",
  notContained: "not contained in the export · SHA-256 —",
  exhibitImagesHeading: "Annex A — exhibit images",
  exhibitImageCaption: "line {line} · {time} · {sender} · {file}",

  // Annex B: the months.
  monthsHeading: "Annex B — messages per month",
  monthsText:
    "Messages sent per calendar month, counted from the transcript above. System notices are not counted. Months without any message are listed with 0.",
  monthsTextExcerpt:
    "Messages outside the transcript above are not counted, so the first and the last month may be incomplete.",
  monthsPerPerson: "Per-person totals are in the participant roster.",
  columnMonth: "Month",
  columnTotal: "Total",

  // Annex C: what the person signs.
  declarationHeading: "Annex C — declaration of authenticity",
  declaration:
    "I declare that the transcript in this document was produced by me from the WhatsApp chat export identified on the cover page, using whatsanalyze.com in my own web browser. The export file was not altered before, during or after the conversion, and the transcript reproduces the chat completely and unchanged. I am aware that a false declaration may have legal consequences.",
  declarationExcerpt:
    "I declare that the transcript in this document was produced by me from the WhatsApp chat export identified on the cover page, using whatsanalyze.com in my own web browser. The export file was not altered before, during or after the conversion. The transcript is an excerpt and not the complete chat. It reproduces messages {first} to {last} of {total} completely and unchanged. These include all messages in the period from {from} to {to}. The remaining messages of the chat ({omitted}) are not part of it. I am aware that a false declaration may have legal consequences.",
  fingerprint: "Document fingerprint",
  fingerprintExport: "SHA-256 (complete export)",
  fingerprintExcerpt: "SHA-256 (this excerpt)",
  signaturePlace: "Place, date",
  signature: "Signature",
  signatureName: "Name in block letters",

  // The preview's last page.
  previewEndTitle: "This is a preview copy",
  previewEndText:
    "Only the first 100 messages are included. Get the complete court transcript, with every message, the full exhibit index and the signature page, at whatsanalyze.com.",
  previewEndTextExcerpt:
    "At most the first 100 messages of the excerpt are included. Get the full excerpt, with every message in it, its exhibit index and the signature page, at whatsanalyze.com.",
};
