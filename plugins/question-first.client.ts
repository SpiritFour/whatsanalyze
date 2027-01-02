import { useQuestionFirst } from "~/composables/useQuestionFirst";
import {
  questionFirstArm,
  rememberQuestionFirst,
  showsQuestionFirst,
} from "~/utils/questionFirst";

// The query is read as the app starts, like wrapped-share-ref.client.js. The
// switch itself waits for the prerendered page to be taken over, which shows
// today's texts.
// shortcut: so the home page's heading changes just after it appears; an A/B
// test needs a script in the head for that, as utils/ai/filmTest.js has.
export default defineNuxtPlugin((nuxtApp) => {
  rememberQuestionFirst(window.location.search);
  if (!showsQuestionFirst(questionFirstArm())) return;
  const questionFirst = useQuestionFirst();
  questionFirst.restore();
  questionFirst.readFree();
  // A tab left open overnight, or a question asked in another one.
  document.addEventListener("visibilitychange", questionFirst.readFree);
  nuxtApp.hook("app:mounted", () => {
    questionFirst.on.value = true;
  });
});
