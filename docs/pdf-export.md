# PDF export

Every PDF the site produces — the chat PDF (from the WhatsApp-to-PDF tool
and, in its default look, from the analyzer) and the court evidence
transcript — is laid out as HTML/CSS by the browser, then transcribed into a
vector PDF. This replaced the imperative jsPDF coordinate maths that used to
live in `utils/pdf.ts` and `utils/pdfCourt.ts`
([#391](https://github.com/SpiritFour/whatsanalyze/issues/391)).

## Why not the browser's print dialog

The original idea was to let the browser's own print engine produce the PDF,
ideally without the user noticing. Two findings ruled that out:

1. **`window.print()` always shows the dialog.** It takes no parameters and
   blocks while the dialog is open; suppressing it needs Chrome's
   `--kiosk-printing` flag or a headless browser server-side. Neither is
   available to a static site, and server-side rendering would break the
   no-upload promise outright.
2. **Printing would not have fixed emoji anyway.** PDF has no notion of the
   colour tables that colour emoji fonts live in — CBDT/CBLC (Noto), sbix
   (Apple), COLR/CPAL (Segoe), OT-SVG. Anything left as *text* comes out
   monochrome, and Chrome's print-to-PDF is reported to drop emoji to white
   outlines for exactly this reason.

So the emoji requirement forces emoji to be drawn as artwork no matter which
engine writes the file — which removes the main argument for the print dialog.

## The pipeline

`utils/pdf/` — the shared pipeline, then one file per document:

| File | Role |
| --- | --- |
| `builder.ts` | The pipeline: HTML in, laid out, measured, placed on pages. |
| `html.ts` | Markup conventions: blocks, per-word spans, pagination attributes. |
| `page.ts` | Page geometry and unit conversion. Each document picks its margins. |
| `document.ts` | The offscreen iframe the layout happens in, and the base stylesheet. |
| `measure.ts` | Reads the finished layout back as a flat list of draw instructions. |
| `emit.ts` | Replays those instructions as vector PDF operators, and paginates. |
| `emoji.ts` | Twemoji artwork: SVG for layout, rasterised PNG for the PDF. |
| `fonts.ts` | Registers one TTF with both jsPDF and the layout document. |
| `court.ts` | The court transcript: audit record, roster, numbered transcript, annexes. Its words are in `utils/courtDocument/`, one file per language of the document; which messages an excerpt holds is decided in `utils/courtPeriod.js`. |
| `chatStyles.ts`, `chatView.ts`, `chatPdf.ts` | The chat PDF: the chat as on a phone, in a chosen style. |
| `chatPages.ts`, `chatAnalysis.ts`, `chatLabels.ts` | Its cover, outro and analysis pages, and their words (shared by the tool and the analyzer). |
| `index.ts` | Public entry points: `renderCourtPdf`, `renderChatViewPdf`. |

### The court transcript's language and period

The document's language is chosen on the page and is not the page's own, so
its texts are not in `utils/translations`, which loads only the reader's
language. To add a language: a file in `utils/courtDocument/` with every key of
`en.js`, its entry in `index.js`, and a qualified person's review of the
declaration and the integrity section.

An excerpt is one unbroken run of the chat. Message numbers, exhibit labels
and the SHA-256 of the source file stay those of the complete chat, and it has
its own title, integrity section and declaration (the `…Excerpt` keys). The
purchase stays tied to the complete chat: `PdfDownloadPopup` always gets the
whole chat, and the period next to it.

### Pagination

The emitter keeps a block on one page unless told otherwise. Blocks opt into
more through data attributes (documented in `html.ts`):

- `data-break-before` starts a new page; a change of `data-chapter` does too.
- `data-keep-with-next` keeps a heading or table header off the bottom of a
  page on its own.
- `data-splittable` lets a block break across pages, always at a line
  boundary. Court transcript rows and long paragraphs use it; elements marked
  `data-continuation` (the "cont." marker) are drawn only on the continuation.
- `data-table-header` / `data-table` repeat a table's header on every page its
  rows continue on.

Running headers and footers ("Page X of Y", the court hash) are drawn by each
document's furniture callback once the page count is known.

The important property: **nothing computes a position.** The browser decides
where every word, bubble and image goes, and the measuring pass only transcribes
the result. Changing a padding is a CSS edit, not an offset recalculation.

### Things that are load-bearing

- **One font, two consumers.** `assets/pdf-fonts/Helvetica.js` is registered
  with jsPDF *and* declared as an `@font-face` in the layout frame. Two
  different files would make the measured x-positions drift against the glyphs
  actually drawn.
- **An iframe, not a hidden div.** Tailwind and any global
  stylesheet stop at the frame boundary, so a CSS change elsewhere on the site
  cannot alter a paid export. It is positioned offscreen rather than hidden —
  `display: none` subtrees have no boxes to measure.
- **One `.wa-w` span per word.** This is what gets a box per word straight from
  the browser's line breaker. Beware descendant selectors like `.wa-day span`:
  they match every word span individually.
- **No mutation during a measuring pass.** Reads against one settled layout are
  cheap; a single write between them forces a reflow per word.
- **Only paint the emitter can reproduce.** Solid backgrounds, solid borders,
  border radii, text, images and links (an `<a href>` becomes a clickable
  area). `text-transform` is applied when measuring; `letter-spacing` is not
  reproduced, so do not use it. Gradients, shadows and filters lay out fine and then go
  missing in the PDF.

- **`overflow: hidden` clips.** The browser lays out hidden lines too, so the
  measuring pass drops anything outside an `overflow: hidden` ancestor. That is
  how the court sender column stops at three lines.

### Other scripts

`scriptFonts.ts` loads fonts for the letters the default font lacks (built by
`scripts/build-pdf-script-fonts.mjs` into `static/pdf-fonts/`), only for a chat
that has such letters.

- **Shaping.** Thai, Hindi and Arabic are shaped by HarfBuzz (`shaper.ts`) and
  drawn glyph by glyph. A letter's joined forms map back to the letter, so the
  text can be copied; what no single letter stands for carries an ActualText.
- **Direction.** `bidi.js` runs the Unicode Bidirectional Algorithm (`bidi-js`,
  loaded only for a chat with right-to-left letters) over each paragraph, and
  `measure.ts` measures every stretch that runs one way on its own.
- **Bold.** The default font's bold weight lacks Cyrillic, Greek, many Latin
  letters and €. Those are drawn from the regular outlines with a stroke
  (`BOLD_FALLBACK`, the list is `boldGap.ts`).
- **Names.** A name no font can draw is printed in plain letters, without its
  ornaments, or as "Person 2" (`printedNames.js`). The preview, the charts and
  the court transcript use the same names, and the dialog lists them before
  anyone pays. The court transcript's roster also gives the code points of the
  name as exported.

### Emoji artwork

Emoji are substituted with `<img>` elements *before* layout, so the line breaker
reserves real space for them and the measured position is exactly where the
artwork belongs. twemoji's matcher handles ZWJ sequences, variation selectors
and skin-tone modifiers, so those arrive as one image rather than a pile of
components.

`scripts/build-twemoji-sprite.mjs` bundles all ~3,700 SVGs into a single
`static/twemoji-sprite.json` at build time (`build:before` hook in
`nuxt.config.js`; git-ignored). It has to be one file: fetching
`/twemoji/1f602.svg` the moment someone exports would let anyone reading the
access log infer which emoji that chat contains. One request for the whole set
leaks nothing. It costs ~1.4 MB gzipped, fetched only when a chat actually
contains emoji, and cached afterwards.

### Layout on the page, writing in a worker

Layout and measuring need the DOM, so they run on the page, in batches of 150
messages with a yield in between. Writing the PDF (pagination, drawing, and
assembling and compressing the file) runs in a Web Worker
(`writer.worker.ts`), which removed the multi-second freezes at the end of a
long export. What crosses over is data: measured blocks per batch, emoji
rasterised on the page (they need a canvas) once per icon, page backgrounds as
`ChapterValue` data instead of functions. Each document's header and footer
callback runs on the page against a `FurnitureRecorder` (`furniture.ts`) that
writes its drawing calls down and answers its measuring with a local jsPDF;
the worker replays them. Without Worker support the same writer runs on the
page.

The two sides overlap: while the worker draws one batch, the page lays out
the next (`PdfBuilder.add`), with at most one batch in flight. A text node
that sits on one line is measured with a single rect and drawn as one run;
only text over several lines is measured word by word, to learn where each
line breaks. A run whose jsPDF width differs from the browser's by more than
half a pixel gets character spacing that makes up the difference, inside a
graphics save/restore. The layout frame turns kerning and ligatures off,
because jsPDF draws neither.

## One chat PDF, from the analyzer and the tool

The analyzer used to make its own "visual story" PDF (charts as screenshots
of its canvases, dark bubbles). It now downloads the tool's document in the
default look (`PdfDownloadPopup.defaultView`), with a link to the tool for
another; the chat goes along in memory (`useSharedChat`), so it is not
uploaded twice.

Both include the analysis pages after the cover: the analyzer's own cards
(Chart.js timeline, donut, hourly bars and radars, text stats, highlights,
fun facts, word and emoji clouds). `components/pdf/AnalyticsCapture.vue`
renders them off screen with the same components, only while a PDF is made,
and captures them with html2canvas in one pass, cut into one JPEG per card
or row. Every chart there draws on a canvas, which html2canvas copies as it
is. That pass leaves everything outside the cards out of html2canvas's copy
of the document; a capture per card copied the analyzer's whole chat each
time and took a second per card on a long one. The tool captures the
messages its filters keep. On the page the rows are scaled to the page
width, never taller than a page, around them the page colour.

The word and emoji clouds are our own (`utils/wordCloud.js` lays them out,
`components/charts/CloudCanvas.vue` draws them): the most frequent word in
the middle, the others along a spiral to the first free spot, sized by
frequency, some on end. Synchronous and without animation, so there is
nothing to wait for; they replaced amCharts, whose SVG clouds html2canvas
could not copy and whose arrangement took seconds and did not always say
when it was done.

Chart.js still animates its charts in for half a second, so the capture is
warmed up ahead of time: the tool 1.5 s after the chat or its filters
change, the analyzer once its download section is near the screen
(`warm()`). A click then only takes the picture.

Weekday, month and hour names under the charts come from the browser's
`Intl` in the page's language (`utils/chartLabels.js`).

If the capture yields nothing, `chatAnalysis.ts` draws its own analysis pages
as vector boxes instead (headline numbers, per person, over time, by hour and
weekday, fun facts). The tool can turn the analysis off (`options.analysis`).

## The WhatsApp-to-PDF tool: one view, three outputs

`/tools/whatsapp-to-pdf` shows the chat the way it looks on a phone and lets the
visitor pick a style (iPhone or Android, light or dark, and an ink saver for
paper) and adjust it (text size, times, photos, names, whose messages go on the
right). `chatView.ts` writes that view as one piece of HTML and one stylesheet,
and three things use it unchanged:

1. **The live preview** (`components/tools/ChatPreview.vue`) puts it in a
   shadow root, so the site's styles cannot reach it.
2. **The browser's print dialog.** `chatViewCss` has `@media print` rules (no
   bubble or header split across sheets, a day label never alone at the bottom
   of a sheet, backgrounds kept with `print-color-adjust: exact`), and
   `chatPrintGlobalCss` adds a named `@page chat` (A4, 12 mm, the style's
   wallpaper) plus the rule that only `#cv-print-root` prints while
   `html.cv-printing` is set. The tool sets that class on `beforeprint` and
   clears it on `afterprint`, so Ctrl+P and the Print button both print just
   the chat. Fonts and `@page` only work from the document, which is why that
   part is injected into `<head>` rather than the shadow root.
3. **The PDF** (`chatPdf.ts`) lays the same markup out through the shared
   pipeline, with the style's wallpaper as the page background.

The PDF (not the preview or the browser printout) adds two pages around the
chat, from `chatPages.ts`: a cover with the logo, the chat's name, members,
period and counts, and, on a preview only, an outro that says how many messages
were left out, links to the tool with the price, and lists the other products.
Its links are clickable, carry `utm_source=chat_pdf` and are printed as plain
addresses as well, for paper.

### Pro designs

With full access (the one-time purchase for that chat, or a subscription) the
design can go further (`chatDesign.ts`, controls in
`components/tools/ChatPdfDesign.vue`):

- **Custom colours.** Four picks (background, their bubbles, your bubbles,
  accent) become a full palette in `deriveStyle`. No text colour is chosen by
  hand: `textOn`/`mutedOn` pick each one for at least 4.5:1 contrast against
  what it sits on, and a participant's name colour is only used where it
  reads on the bubble.
- **Background.** Six patterns drawn on a canvas in the palette's own
  colours (no image files to ship or license), or the buyer's own photo,
  cropped to A4 and faded towards the page colour. The PDF cannot draw
  transparency, so the fading is baked into the JPEG. The writer draws it on
  every chat page under one alias, so it is stored in the file once.
- **Cover.** Own title, a dedication, a cover colour and a cover photo, picked
  from the chat's photos or uploaded. The cover tab of the preview shows the
  PDF's cover from the same markup, scaled to fit.

- **Mood presets.** Romance, Vintage, Midnight, Pastel and High contrast
  (`pro: true` in `chatStyles.ts`). Every preset's text passes 4.5:1, the
  phone presets' timestamps included.
- **Fonts.** A book serif (Lora), a rounded one (Nunito) and a typewriter
  (Courier Prime), all SIL OFL TTFs from npm (`chatFonts.ts`). The engine
  registers any number of families: each is embedded in jsPDF and declared as
  an `@font-face` in the layout frame from the same bytes, the measuring pass
  records each word's family, and the emitter switches per word. A font is
  fetched only when picked (about 270 KB for both weights).
  A font is only offered when it has a glyph for every letter of the chat,
  its names and the cover text: `fontsFor` checks against each font's real
  character map (`chatFontCoverage.ts`, generated from the TTFs by
  `scripts/build-font-coverage.mjs`). Russian loses the typewriter; Greek,
  Arabic, Hebrew and CJK get the default font only. The renderer applies the
  same check, so a remembered choice can never print gaps.
- **Book layout.** Every month is its own chapter (`chat-YYYY-MM`): it opens a
  page with the month as a heading, and the footer names the month.

Free for everyone: paper size (A4, US Letter, A5, with wallpapers drawn at
the sheet's proportions), hiding WhatsApp's own notices, and a date range.
The filters go through `filterChatMessages`, so the preview, printout, PDF and
cover count the same messages, and a sample is the first 100 of what is left.

Everyone can try all of it in the preview. `designForAccess` decides what
prints: without full access the PDF, the Print button and the browser
printout fall back to the preset the custom palette started from, with no
background and the standard cover. The design is remembered so it survives
the trip through Stripe Checkout: colours and background choice in
`localStorage`, the cover's words in `sessionStorage`, the photos in
IndexedDB for the tab (`designStore.ts`, the same rule as the kept export).

The free preview, the printout without a purchase and the sample PDF all stop
at the first 100 messages. The style choice is remembered in `localStorage`, so
a buyer back from Stripe gets the PDF they configured.

Only paint the emitter can reproduce is allowed here too: the styles are solid
colours and uniform corner radii, without bubble tails or shadows.

### Voice messages as text (Pro)

A chat with voice messages whose audio is in the export gets a card in the
download section: the voice messages can be transcribed and what was said
printed under each one, in a quote line inside the bubble (`voiceHtml` in
`chatView.ts`). Everyone sees the card; without full access its button
opens the paywall. With full access, the first full download of such a chat
asks once whether to transcribe first (`requestFullDownload` in
`PdfDownloadPopup.vue`); the purchase-delivery path after checkout does not
ask, it uses what is already there.

It all runs on the device (`utils/transcribe/`):

- **Model.** Whisper base (`onnx-community/whisper-base`) by default, and
  Whisper small (`onnx-community/whisper-small`) as the opt-in "More
  accurate" choice next to the language, suggested for French (FLEURS word
  errors fr 28.5 % → 15.0 %, de 17.9 % → 10.2 %). Both speak English,
  Spanish, German and ~95 more. The choice is kept in the browser
  (`localStorage`), and each model's transcripts are kept apart, so one's
  are never taken for the other's. `utils/transcribe/models.js` has the
  models, their files and sizes.
- **Device.** Where WebGPU has an adapter (Chrome, Edge, Safari 26), the
  encoder runs on the GPU with 4-bit weights and the decoder stays 8-bit on
  the CPU: about three times as fast as all on the CPU, as accurate, and a
  smaller download (base 73 MB, small 223 MB). Elsewhere everything runs on
  the CPU, 8-bit (base 77 MB, small 249 MB), so it works wherever the PDF
  does. The card shows the size for this device before anything is
  fetched. If the GPU fails, to start or on a message, the run goes on in a
  new worker on the CPU (that message included), and the page stays on
  the CPU. The files come from Hugging Face once, then the browser's cache.
  In the browser the CPU runs one thread: GitHub Pages cannot send the
  headers for more.
- **Language.** transformers.js' Whisper does not detect the language (it
  assumes English), so the worker encodes the first 30 s once, asks the
  decoder for the language token (`pickLanguage`), and reuses that encoding
  for the transcript of a message that fits one window; longer ones go
  through the pipeline in 30 s chunks. The user can also pick the language.
- **Audio.** The page decodes the file with `OfflineAudioContext` at 16 kHz
  (workers have no audio decoding) and transfers the samples to the worker
  (`voice.worker.ts`). A file the browser cannot decode (old Safari and Ogg
  Opus) is counted as failed and stays a voice message.
- **Progress.** The model's download in percent, then "voice message *n* of
  *m*" with a percentage and a time left that go by seconds of audio, not by
  count. Stop ends the worker; what is done is kept. A message that fails is
  counted and skipped, and the next one goes to a new worker:
  transformers.js makes each run in a worker wait on the one before, so
  after a failed one every run in that worker fails.
- **Through checkout.** "Unlock with Pro" on the card notes for the tab
  that the voice messages are wanted (`rememberVoiceIntent`). Checkout is a
  full page load in the same tab; back with a subscription or a single
  purchase, the chat and its media come back from the export kept for the
  tab (the home page keeps it too, like the tools), the voice messages are
  transcribed with the usual progress (also in the status card), and the PDF
  is made after (`deliverPurchase`). If the audio did not come back (the
  browser refused to keep the export), the status card asks for the export
  to be dropped again and the delivery continues once it is. Paid for
  without asking for it, a chat with voice messages gets the prompt first.
- **Kept for the tab.** Transcripts are stored by model, then chat
  fingerprint, in `sessionStorage`, so the tool's preview, a second download
  and a print reuse them. They are only passed to the PDF with full access.
- **Analytics.** `voice_transcribe_started`, `_finished`, `_stopped` and
  `_failed` carry `voice_model` (`base` or `small`) and `voice_device`
  (`webgpu` or `wasm`: where it ran, the CPU if the GPU failed).

ONNX Runtime's wasm (26 MB, with its WebGPU backend) is served from this
site next to the worker, not from a CDN, and both are left out of the
service worker's precache.

## Cost

Roughly 2 ms per message on a desktop browser — 5,000 messages export in about
10 seconds, so the progress bar matters. Streams are Flate-compressed
(`compress: true`): drawing a word at a time produces very repetitive content,
and the same 5,000-message chat is 23 MB uncompressed against 3.2 MB
compressed.

## Known limitations

- **Emoji are not in the text layer.** They are images, so a text search for 😂
  finds nothing. Emitting invisible text behind them was considered and dropped:
  the embedded font has no emoji glyphs, so the extracted characters would be
  wrong, and corrupt search results are worse than absent ones.
- **Font coverage.** Letters neither the default font nor the script fonts
  have (Ethiopic, Tamil, Cherokee, …) can't be printed. `scriptGap.js` finds a
  chat with too many of them, and the PDF isn't offered for it.
- **Copying Arabic.** PDF readers put right-to-left text back in reading order
  themselves, and not all of them do it well.
- **Charts are raster.** They are snapshots of `<canvas>` elements, so they
  cannot be anything else.

## Example pictures

The pages of a PDF shown on the site (the landing pages, the tool, the PDF
dialog, the export guide, the home page's PDF card and the tool's link
preview) are printed by the site itself, from its sample chat. After changing
the PDF's look, make them again:

```bash
pnpm build:e2e && pnpm serve:e2e        # in one terminal
node scripts/pdf-example/generate.mjs   # needs pdftoppm (poppler)
```

## Testing

`tests/e2e/pdf.spec.js` exports both documents. The analyzer's export test uses a chat covering every emoji shape in the
acceptance criteria and asserts on the produced bytes: an embedded font program
plus text operators (the transcript is real, searchable text), image XObjects
(the emoji artwork is there), a single same-origin request for the sprite, and
no request carrying chat content. It also runs on the mobile project.

To look at the output rather than assert on it, save the download to disk and
render it:

```bash
pdftoppm -png -r 80 -f 1 -l 4 out.pdf page   # visual check
pdftotext out.pdf -                          # text layer
```
