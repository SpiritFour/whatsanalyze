<template>
  <!-- Every hit as one line; only the lines on screen are in the page. -->
  <div
    ref="scroller"
    class="viewer-results"
    role="region"
    :aria-label="label"
    data-testid="viewer-results"
    @scroll.passive="onScroll"
  >
    <ol
      class="viewer-results__space"
      :style="{ height: `${hits.length * ROW}px` }"
    >
      <li
        v-for="row in rows"
        :key="row.index"
        class="viewer-results__row"
        :style="{ transform: `translateY(${row.at * ROW}px)` }"
        :aria-setsize="hits.length"
        :aria-posinset="row.at + 1"
      >
        <button
          type="button"
          class="viewer-results__button"
          :class="{ 'is-current': row.at === at }"
          :aria-current="row.at === at ? 'true' : undefined"
          @click="$emit('pick', row.at)"
        >
          <span class="viewer-results__head">
            <span class="viewer-results__name" dir="auto">{{ row.name }}</span>
            <span class="viewer-results__date">{{ row.date }}</span>
          </span>
          <span class="viewer-results__line" dir="auto"
            ><template v-for="(bit, key) in row.bits" :key="key"
              ><mark v-if="bit.mark">{{ bit.text }}</mark
              ><template v-else>{{ bit.text }}</template></template
            ></span
          >
        </button>
      </li>
    </ol>
  </div>
</template>

<script setup>
import { computed, onMounted, onBeforeUnmount, ref, watch } from "vue";
import { isSystem, searchableText } from "~/utils/chatViewer";
import { snippet, textPieces } from "~/utils/chatViewer/text";

/** One line's height in px, as in the style below. */
const ROW = 64;

const props = defineProps({
  messages: { type: Array, required: true },
  /** The hits as positions in the chat. */
  hits: { type: Array, required: true },
  /** Which of them the reader is at. */
  at: { type: Number, default: 0 },
  query: { type: String, required: true },
  transcripts: { type: Object, default: () => ({}) },
  label: { type: String, required: true },
});
defineEmits(["pick"]);

const { locale } = useI18n();
const format = computed(
  () => new Intl.DateTimeFormat(locale.value, { dateStyle: "medium" }),
);

const scroller = ref(null);
const top = ref(0);
const height = ref(600);
const onScroll = () => (top.value = scroller.value.scrollTop);

const rows = computed(() => {
  const first = Math.max(0, Math.floor(top.value / ROW) - 4);
  const last = Math.ceil((top.value + height.value) / ROW) + 4;
  return props.hits.slice(first, last).map((index, offset) => {
    const message = props.messages[index];
    const line = snippet(
      searchableText(message, props.transcripts),
      props.query,
    );
    return {
      index,
      at: first + offset,
      name: isSystem(message) ? "" : message.author,
      date: format.value.format(message.date),
      bits: textPieces(line, props.query).flatMap(({ bits }) => bits),
    };
  });
});

/** Keep the current hit's line in view when stepping through them. */
function follow() {
  const element = scroller.value;
  if (!element) return;
  const from = props.at * ROW;
  if (from < element.scrollTop) element.scrollTop = from;
  else if (from + ROW > element.scrollTop + element.clientHeight) {
    element.scrollTop = from + ROW - element.clientHeight;
  }
}
watch(() => [props.at, props.hits], follow, { flush: "post" });

let observer;
onMounted(() => {
  observer = new ResizeObserver(() => {
    if (scroller.value) height.value = scroller.value.clientHeight;
  });
  observer.observe(scroller.value);
  follow();
});
onBeforeUnmount(() => observer?.disconnect());
</script>

<style scoped>
.viewer-results {
  height: 100%;
  overflow-y: auto;
  background: #fff;
  color: #1d1d1f;
}

.viewer-results__space {
  position: relative;
  margin: 0;
  padding: 0;
  list-style: none;
}

.viewer-results__row {
  position: absolute;
  inset: 0 0 auto;
  height: 64px;
}

.viewer-results__button {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 2px;
  width: 100%;
  height: 100%;
  padding: 0 1rem;
  overflow: hidden;
  border: 0;
  border-bottom: 1px solid rgba(29, 29, 31, 0.12);
  background: none;
  color: inherit;
  font: inherit;
  text-align: start;
  cursor: pointer;
}

.viewer-results__button:hover {
  background: #f5f5f7;
}

.viewer-results__button.is-current {
  background: #e4f4f1;
  box-shadow: inset 4px 0 0 #227373;
}

.viewer-results__button:focus-visible {
  outline: 3px solid #227373;
  outline-offset: -3px;
}

.viewer-results__head {
  display: flex;
  justify-content: space-between;
  gap: 0.75rem;
  font-size: 0.78rem;
  line-height: 1.4;
}

.viewer-results__name,
.viewer-results__line {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.viewer-results__name {
  font-weight: 700;
}

.viewer-results__date {
  flex: none;
  color: #55555a;
}

.viewer-results__line {
  font-size: 0.9rem;
  line-height: 1.4;
}

mark {
  border-radius: 3px;
  background: #ffd54a;
  color: #1d1d1f;
}
</style>
