# On-device AI eval

Runs the site's own on-device reading (`parseChatFile` → `buildDigest` →
`analyzeLocally` → `llm.worker.ts`, bundled by esbuild exactly as the page
uses them) in a real browser with WebGPU, on test chats, and scores what
comes out.

**Real chats never enter git.** Keep them in `~/whatsanalyze-test-chats/`
(`.txt` or `.zip` exports). Results, the anonymized corpus they're checked
against and the issues file go to `~/whatsanalyze-ai-eval/`. Only the
scorecard is safe to paste anywhere: it names chats by language, size and
span, never by file or content. Committed fixtures are synthetic
(`tests/fixtures/ai-eval/`, `tests/fixtures/`, `static/sample/chat.txt`).

## Run

Use Node 22, and don't use port 4173 (Playwright's). The first run downloads
the model (1.1 GB) into `~/.cache/whatsanalyze-ai-eval/chrome`; later runs
load it from there.

```bash
node scripts/ai-eval/run.mjs --name after --models desktop --presets none,effort
node scripts/ai-eval/score.mjs before after
```

- `--chats dir,file,…`: where the chats are (default `~/whatsanalyze-test-chats`).
- `--models desktop,mobile`: Qwen3.5-2B, Llama-3.2-1B (the phone model, run on
  this computer's GPU: right for quality, not for phone speed or memory).
- `--presets none,into,arguments,worried,gift,effort,better`: the page's
  questions, asked in the reading's language.
- `--lang auto`: the chat's own language (default), or one of en/de/es/fr/pt/it.
- `--only id,id`, `--timeout 900`, `--headed`, `--port 4390`.

`replay.mjs <run> --chats …` re-runs a finished run's readings with the
current code but the model answers recorded in that run: a change to the
checks or the composition is re-scored in seconds, without a GPU (a change
to the prompts or the slices needs a real run).

`dry-run.mjs <chat> [lang] [preset]` prints the slices and the reading the
templates make with no model at all, in well under a second.

## Scores (rubric.js)

Each 0-100, averaged over finished runs:

- **Completion**: runs that ended in a reading. A crashed or killed page
  counts as failed (`page_lost`), as does a run past `--timeout`.
- **Format**: summary, vibe, ≥2 topics and dynamics, a highlight, everyone
  named by their placeholder, no leftover JSON or tags, the question answered.
- **Grounding**: every quote is in the chat, no invented first names, no
  "Person F" in a chat of two, no date no message was sent on.
- **Language**: prose in the language asked for, and in its script (quotes
  aside): an English reading with a Japanese line in it fails.
- **Usefulness** (proxy): items with a concrete detail from the chat (a real
  quote, a number, a distinctive word), minus stock phrases and repeats.
- **Judged** (1-5, optional): a human or strong-model read of each reading
  against the chat (and its cloud reading where one exists), kept in
  `~/whatsanalyze-ai-eval/judged.json` as `{ "<run>/<job>": 4 }`.

## The phone path

The page works in any browser that can reach this computer: queue jobs, then
open `http://<this computer>:4390/?queue=<name>` on a phone or in the iOS
Simulator. Each job reloads the page, so a tab iOS kills for memory shows up
as `page_lost` on the next one.

```bash
node scripts/ai-eval/server.mjs   # serves, keeps results
curl -X POST localhost:4390/api/queue -d '{"name":"phone","jobs":[{"chat":"<id>","model":"mobile","lang":"auto","preset":null}]}'
```

A job can also name the reader, `"me": "<name>"` (or `null` for no one),
instead of the most active person, and a job with `"coach": { "kind",
"prompt", "me", "context" }` answers one coach turn on the device instead of
a reading. `scripts/sample-chat/local-readings.mjs` uses both to make the
sample chat's private-mode readings.

The iOS Simulator's Safari had no WebGPU adapter on iOS 26.5 when this was
written, so phone numbers need a real iPhone on the same Wi-Fi (or the
simulator runner in `scripts/ios-sim/` once it exists).
