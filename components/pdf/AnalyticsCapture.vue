<template>
  <!-- The analysis page's own cards, drawn off screen for the PDF: the same
       components, so the PDF shows exactly what the analyzer shows. Only
       mounted while a PDF is being made. -->
  <Teleport to="body">
    <div v-if="chat" ref="root" class="pdf-capture" aria-hidden="true" inert>
      <div class="pdf-capture__page wa-scope">
        <div data-pdf-card="timeline">
          <ChartsCard
            :title="$t('chatTimeline')"
            :subtitle="$t('messagesPerDay')"
          >
            <div class="h-[300px]">
              <ChartsLineChart :chartdata="chat" />
            </div>
          </ChartsCard>
        </div>

        <div data-pdf-card="stats">
          <ChartsTextStats :chat="chat" />
        </div>

        <!-- Each highlight is a row of its own, like the other cards. -->
        <div data-pdf-split class="pdf-capture__column">
          <HighlightsSection :chat="chat" :exclude="['overview']" picture />
        </div>

        <div data-pdf-card="fun-facts">
          <ChartsCard title="Fun Facts">
            <ChartsFunFacts :chartdata="chat" />
          </ChartsCard>
        </div>

        <div data-pdf-card="person-hour" class="pdf-capture__row">
          <ChartsCard
            :title="$t('person')"
            :subtitle="`${$t('messagesPer')} ${$t('person')}`"
          >
            <div class="mx-auto max-w-[360px]">
              <ChartsDonughtChart
                :chartdata="chat"
                :center-label="$t('messages')"
              />
            </div>
          </ChartsCard>
          <ChartsCard
            :title="$t('timeOfDay')"
            :subtitle="`${$t('messagesPer')} ${$t('hour')}`"
          >
            <div class="h-[300px]">
              <ChartsBarChart :chartdata="chat" data-grouping="hourly" />
            </div>
          </ChartsCard>
        </div>

        <div data-pdf-card="month-weekday" class="pdf-capture__row">
          <ChartsCard
            :title="$t('month')"
            :subtitle="`${$t('messagesPer')} ${$t('month')}`"
          >
            <div class="mx-auto max-w-[420px]">
              <ChartsRadarChart :chartdata="chat" data-grouping="weekly" />
            </div>
          </ChartsCard>
          <ChartsCard
            :title="$t('weekday')"
            :subtitle="`${$t('messagesPer')} ${$t('weekday')}`"
          >
            <div class="mx-auto max-w-[420px]">
              <ChartsRadarChart :chartdata="chat" data-grouping="daily" />
            </div>
          </ChartsCard>
        </div>

        <div data-pdf-card="words">
          <ChartsCard :title="$t('wordCloud')">
            <ChartsWordCloud :chartdata="chat" class="h-[320px]" />
          </ChartsCard>
        </div>

        <div data-pdf-card="emojis">
          <ChartsCard title="Emojis">
            <ChartsEmojiCloud :chartdata="chat" class="h-[260px]" />
          </ChartsCard>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup>
import { nextTick, markRaw, shallowRef } from "vue";
import html2canvas from "html2canvas";

/**
 * capture({ chat, background }) draws the cards, waits for them to settle,
 * and returns one JPEG per card or row: [{ dataUrl, width, height }].
 * `background` fills around the cards' rounded corners, so it should be the
 * PDF page's colour. An empty list means the capture failed; the PDF then
 * falls back to its own analysis pages (utils/pdf/chatAnalysis.ts).
 *
 * Every chart here draws on a canvas (Chart.js, and the clouds through
 * CloudCanvas), which html2canvas copies as it is.
 */

const chat = shallowRef(null);
const root = shallowRef(null);

/** Chart.js animates for 500 ms (utils/chartTheme.js); give it room. */
const CHART_SETTLE_MS = 900;
/** 2× on a ~1000 px wide layout: sharp on paper, a few hundred kB a row. */
const SCALE = 2;
const QUALITY = 0.85;

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * The rows to cut out, in page order: every [data-pdf-card], and every card
 * inside a [data-pdf-split], looking through wrappers that take no box of
 * their own (HighlightsSection's root is `display: contents`).
 */
function cardsIn(page) {
  const cards = [];
  const expand = (element) => {
    for (const child of element.children) {
      if (getComputedStyle(child).display === "contents") expand(child);
      else cards.push(child);
    }
  };
  for (const element of page.querySelectorAll(
    "[data-pdf-card], [data-pdf-split]",
  )) {
    if (element.hasAttribute("data-pdf-split")) expand(element);
    else cards.push(element);
  }
  return cards;
}

/**
 * One picture of all the cards, cut into one per card. html2canvas copies
 * the whole document for every capture, and on the analyzer that holds the
 * entire chat: a capture per card took a second each. Everything outside
 * the cards (and outside <head>, for the styles) is left out of that copy.
 */
async function captureAll(element, background) {
  const page = element.querySelector(".pdf-capture__page");
  const canvas = await html2canvas(page, {
    scale: SCALE,
    logging: false,
    useCORS: true,
    backgroundColor: background,
    ignoreElements: (node) =>
      !(
        node.contains(page) ||
        page.contains(node) ||
        node.ownerDocument.head.contains(node)
      ),
  });

  const origin = page.getBoundingClientRect();
  const images = [];
  for (const card of cardsIn(page)) {
    const box = card.getBoundingClientRect();
    // A card with nothing in it (no highlights for a tiny chat) takes no
    // slot in the PDF.
    if (!box.width || !box.height) continue;
    const cut = document.createElement("canvas");
    cut.width = Math.round(box.width * SCALE);
    cut.height = Math.round(box.height * SCALE);
    cut
      .getContext("2d")
      .drawImage(
        canvas,
        Math.round((box.left - origin.left) * SCALE),
        Math.round((box.top - origin.top) * SCALE),
        cut.width,
        cut.height,
        0,
        0,
        cut.width,
        cut.height,
      );
    images.push({
      dataUrl: cut.toDataURL("image/jpeg", QUALITY),
      width: box.width,
      height: box.height,
    });
  }
  return images;
}

/** The chat the cards were last drawn for, and when they settled. */
let drawnFor = null;
let settled = null;

/** Draw the cards for `source` and wait until they have settled. */
function draw(source) {
  if (drawnFor === source && settled) return settled;
  drawnFor = source;
  chat.value = source ? markRaw(source) : null;
  if (!source) return (settled = null);
  settled = (async () => {
    await nextTick();
    await wait(CHART_SETTLE_MS);
  })();
  return settled;
}

/**
 * Drawing the cards takes a moment (Chart.js animates them in), so a page
 * can start it ahead of time with `warm(chat)`: the tool when a chat is
 * loaded, the analyzer when its download comes into view. capture() then
 * only takes the picture. Without a warm-up it draws first.
 */
function warm(source) {
  void draw(source);
}

async function capture({ chat: source, background = "#ffffff" }) {
  const warmed = drawnFor === source;
  try {
    await draw(source);
    if (!root.value) return [];
    return await captureAll(root.value, background);
  } catch (error) {
    console.error("Could not capture the analysis for the PDF", error);
    return [];
  } finally {
    // Not warmed up for: no reason to keep the charts around.
    if (!warmed) draw(null);
  }
}

defineExpose({ capture, warm });
</script>

<style scoped>
/* Off screen, not hidden: hidden charts are never laid out or drawn. The
   width is the analysis page's own, so the cards look as they do there. */
.pdf-capture {
  position: fixed;
  top: 0;
  left: -20000px;
  pointer-events: none;
}

.pdf-capture__page {
  width: 1000px;
  display: flex;
  flex-direction: column;
  gap: 24px;
  background: transparent;
}

.pdf-capture__column {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.pdf-capture__row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
}
</style>
