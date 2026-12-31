<template>
  <div class="viewer-list">
    <!-- The day at the top of the screen, as in the messengers -->
    <div
      v-if="topDay && !dayInView"
      class="viewer-list__now"
      aria-hidden="true"
    >
      {{ topDay }}
    </div>
    <div
      ref="scroller"
      class="viewer-list__scroller"
      role="region"
      :aria-label="label"
      tabindex="0"
      data-testid="viewer-messages"
      @scroll.passive="onScroll"
      @wheel.passive="unpin"
      @touchstart.passive="onTouch"
      @touchend.passive="touching = false"
      @touchcancel.passive="touching = false"
      @pointerdown.passive="unpin"
      @keydown.passive="unpin"
    >
      <div class="viewer-list__space" :style="{ height: `${height}px` }">
        <div
          ref="windowEl"
          class="viewer-list__window"
          role="list"
          :style="{ top: `${windowTop}px` }"
        >
          <div
            v-for="row in rows"
            :key="row.index"
            class="viewer-list__row"
            role="listitem"
            :aria-setsize="count"
            :aria-posinset="row.position + 1"
            :data-message="row.index"
          >
            <h2 v-if="row.day" class="viewer-list__day">
              <time :datetime="row.dayValue">{{ row.day }}</time>
            </h2>
            <ChatViewerMessage
              :message="row.message"
              :attachments="attachments"
              :transcripts="transcripts"
              :named="row.named"
              :mine="row.message.author === me"
              :color="colors[row.message.author]"
              :current="row.index === current"
              :time="row.time"
              :query="query"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
/**
 * The chat as a list that only ever holds the messages around the screen, so
 * 40,000 of them scroll like forty. Heights are guessed first and measured
 * once a row is there (utils/chatViewer/heights.js). A wrong guess above the
 * screen would push what is being read: the window is shifted against it, and
 * the scroll position takes the shift over once scrolling rests (iOS stops a
 * swipe when a script moves the position under it).
 */
import {
  computed,
  nextTick,
  onBeforeUnmount,
  onMounted,
  ref,
  shallowRef,
  watch,
} from "vue";
import ChatViewerMessage from "~/components/chat-viewer/ChatViewerMessage.vue";
import {
  dayOf,
  inputOfDay,
  isSystem,
  lowerBound,
  messageBody,
} from "~/utils/chatViewer";
import { RowHeights } from "~/utils/chatViewer/heights";
import { messageAttachments } from "~/utils/messageAttachments";

const props = defineProps({
  messages: { type: Array, required: true },
  /** The shown messages as positions in the chat; null for all. */
  shown: { type: Array, default: null },
  attachments: { type: Array, default: () => [] },
  transcripts: { type: Object, default: () => ({}) },
  me: { type: String, default: "" },
  colors: { type: Object, default: () => ({}) },
  query: { type: String, default: "" },
  /** The search hit the reader is at, as a position in the chat. */
  current: { type: Number, default: -1 },
  label: { type: String, required: true },
});

const { locale } = useI18n();
const dayFormat = computed(
  () =>
    new Intl.DateTimeFormat(locale.value, {
      weekday: "short",
      day: "numeric",
      month: "long",
      year: "numeric",
    }),
);
const timeFormat = computed(
  () =>
    new Intl.DateTimeFormat(locale.value, {
      hour: "2-digit",
      minute: "2-digit",
    }),
);

const OVERSCAN = 700;
const REST_MS = 160;

const scroller = ref(null);
const windowEl = ref(null);
const heights = shallowRef(new RowHeights(0, () => 0));
const count = computed(() => props.shown?.length ?? props.messages.length);
const indexAt = (position) => props.shown?.[position] ?? position;

const messageAt = (position) => props.messages[indexAt(position)];
/** The first message of a day, which gets the day above it. */
const startsDay = (position) =>
  !position ||
  dayOf(messageAt(position - 1).date) !== dayOf(messageAt(position).date);
const newSender = (position) =>
  messageAt(position - 1).author !== messageAt(position).author;

/** The rows in the page: [first, last). */
const range = shallowRef([0, 0]);
const height = ref(0);
const windowTop = ref(0);
const topPosition = ref(0);
const dayInView = ref(true);
/** How far the rows are drawn from where the scroll position has them. */
let shift = 0;
let width = 0;
let viewHeight = 0;
/** A row to hold in place while the rows around it are being measured. */
let pinned = null;
let touching = false;
let restTimer;
let observer;

const rows = computed(() => {
  const [first, last] = range.value;
  const list = [];
  for (
    let position = first;
    position < Math.min(last, count.value);
    position++
  ) {
    const index = indexAt(position);
    const message = props.messages[index];
    const newDay = startsDay(position);
    list.push({
      position,
      index,
      message,
      day: newDay ? dayFormat.value.format(message.date) : "",
      dayValue: inputOfDay(dayOf(message.date)),
      named: newDay || newSender(position),
      time: timeFormat.value.format(message.date),
    });
  }
  return list;
});

const topDay = computed(() => {
  const message = messageAt(topPosition.value);
  return message ? dayFormat.value.format(message.date) : "";
});

/** A row's height before it was ever drawn. */
function estimate(position) {
  const message = messageAt(position);
  const newDay = startsDay(position);
  const perLine = Math.max(12, Math.min(width * 0.82, 576) / 7.6);
  const files = messageAttachments(message);
  const text = files.length ? messageBody(message) : (message.message ?? "");
  let lines = 0;
  let start = 0;
  while (start <= text.length) {
    const end = text.indexOf("\n", start);
    const length = (end === -1 ? text.length : end) - start;
    lines += Math.max(1, Math.ceil(length / perLine));
    if (end === -1) break;
    start = end + 1;
  }
  if (files.length && !text) lines = 0;
  const own = isSystem(message) ? 13 + lines * 18 : 27 + lines * 21;
  const named = !isSystem(message) && (newDay || newSender(position));
  return 6 + own + (named ? 19 : 0) + (newDay ? 50 : 0) + files.length * 60;
}

/** Take over new messages, or a new width: every height is a guess again. */
function rebuild(anchorIndex, align = "start") {
  heights.value = new RowHeights(count.value, estimate);
  shift = 0;
  const position = props.shown
    ? Math.min(lowerBound(props.shown, anchorIndex), count.value - 1)
    : anchorIndex;
  scrollToPosition(Math.max(0, position), align);
}

function place() {
  height.value = heights.value.total + shift;
  windowTop.value = heights.value.offset(range.value[0]) + shift;
}

/** Draw the rows around the scroll position. */
function draw() {
  const element = scroller.value;
  if (!element || !count.value) {
    range.value = [0, 0];
    height.value = 0;
    return;
  }
  const y = element.scrollTop - shift;
  const top = heights.value.rowAt(Math.max(0, y + 8));
  topPosition.value = top;
  // Its own day line is still in view: no second one over it.
  dayInView.value = y - heights.value.offset(top) < 36 && startsDay(top);
  const first = heights.value.rowAt(Math.max(0, y - OVERSCAN));
  const last = heights.value.rowAt(y + viewHeight + OVERSCAN) + 1;
  if (first !== range.value[0] || last !== range.value[1]) {
    range.value = [first, last];
    void nextTick(measure);
  }
  place();
}

/** Put the real heights of the drawn rows in, keeping what is read still. */
function measure() {
  const element = scroller.value;
  if (!element || !windowEl.value) return;
  const [first] = range.value;
  const anchor = heights.value.rowAt(Math.max(0, element.scrollTop - shift));
  const before = heights.value.offset(anchor);
  let changed = false;
  Array.from(windowEl.value.children).forEach((row, at) => {
    const measured = row.getBoundingClientRect().height;
    if (!measured || first + at >= count.value) return;
    if (Math.abs(measured - heights.value.heights[first + at]) < 0.1) return;
    heights.value.set(first + at, measured);
    changed = true;
  });
  if (pinned) {
    shift = 0;
    place();
    void nextTick(() => {
      if (!pinned) return;
      setScroll(targetOf(pinned));
      draw();
    });
    return;
  }
  if (!changed) return;
  shift -= heights.value.offset(anchor) - before;
  place();
  // Close to the start there is no room for a shift.
  if (element.scrollTop < viewHeight / 2) settle();
  else rest();
  draw();
}

/** Let the scroll position take over what the rows were shifted by. */
function settle() {
  if (!shift || !scroller.value) return;
  const top = scroller.value.scrollTop - shift;
  shift = 0;
  place();
  void nextTick(() => setScroll(top));
}

function rest() {
  clearTimeout(restTimer);
  restTimer = setTimeout(() => (touching ? rest() : settle()), REST_MS);
}

function setScroll(top) {
  if (scroller.value) scroller.value.scrollTop = Math.max(0, top);
}

function targetOf({ position, align }) {
  const top = heights.value.offset(position);
  if (align === "start") return top;
  // Never so close to the top that the day floating there covers it.
  const room = (viewHeight - heights.value.heights[position]) / 3;
  return top - Math.max(52, room);
}

let frame = 0;
function onScroll() {
  if (shift) rest();
  if (frame) return;
  frame = requestAnimationFrame(() => {
    frame = 0;
    draw();
  });
}

function unpin() {
  pinned = null;
}

function onTouch() {
  touching = true;
  unpin();
}

/** Bring a row on screen: at the top ("start") or a third down ("middle"). */
function scrollToPosition(position, align = "middle") {
  if (!count.value) return draw();
  const pin = { position: Math.min(position, count.value - 1), align };
  pinned = pin;
  shift = 0;
  height.value = heights.value.total;
  void nextTick(() => {
    setScroll(targetOf(pin));
    draw();
    void nextTick(measure);
  });
  // Photos arrive a moment after their row; the reader's own scroll ends it.
  setTimeout(() => {
    if (pinned === pin) pinned = null;
  }, 1500);
}

watch(
  () => [props.messages, props.shown],
  ([messages], [oldMessages, oldShown]) => {
    const old = oldShown?.[topPosition.value] ?? topPosition.value;
    rebuild(messages === oldMessages ? old : 0);
  },
);

onMounted(() => {
  const element = scroller.value;
  width = element.clientWidth;
  viewHeight = element.clientHeight;
  rebuild(0);
  observer = new ResizeObserver((entries) => {
    const resized = entries.some(({ target }) => target === element);
    // In the next frame: what follows changes the sizes observed here.
    requestAnimationFrame(() => {
      if (!scroller.value) return;
      if (resized) {
        viewHeight = element.clientHeight;
        if (element.clientWidth !== width) {
          width = element.clientWidth;
          rebuild(indexAt(topPosition.value));
          return;
        }
        draw();
      }
      // A photo that loaded, or a transcript that came in.
      measure();
    });
  });
  observer.observe(element);
  observer.observe(windowEl.value);
});
onBeforeUnmount(() => {
  observer?.disconnect();
  clearTimeout(restTimer);
  cancelAnimationFrame(frame);
});

defineExpose({
  scrollToPosition,
  /** Bring a message on screen, by its position in the chat. */
  scrollToMessage(index, align) {
    scrollToPosition(
      props.shown ? lowerBound(props.shown, index) : index,
      align,
    );
  },
  /** The message at the top of the screen, as a position in the chat. */
  topMessage: () => indexAt(topPosition.value),
  focus: () => scroller.value?.focus({ preventScroll: true }),
});
</script>

<style scoped>
.viewer-list {
  position: relative;
  min-height: 0;
  height: 100%;
}

.viewer-list__scroller {
  height: 100%;
  overflow-x: hidden;
  overflow-y: scroll;
  /* The rows are held in place by the script above, not by the browser. */
  overflow-anchor: none;
  background: #0d1418 url("/dark-bg.jpg");
}

.viewer-list__scroller:focus-visible {
  outline: 3px solid #60d8bd;
  outline-offset: -3px;
}

.viewer-list__space {
  position: relative;
  overflow: hidden;
}

.viewer-list__window {
  position: absolute;
  right: 0;
  left: 0;
}

.viewer-list__row {
  padding: 3px 0.75rem;
  overflow: hidden;
}

.viewer-list__day,
.viewer-list__now {
  width: fit-content;
  margin: 0.6rem auto;
  padding: 0.25rem 0.75rem;
  border-radius: 8px;
  background: #1f2a30;
  color: #e9edef;
  font-size: 0.78rem;
  font-weight: 600;
  line-height: 1.4;
}

.viewer-list__now {
  position: absolute;
  z-index: 1;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.4);
  pointer-events: none;
}
</style>
