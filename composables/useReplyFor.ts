import { ref } from "vue";
import type { ReplyFor } from "~/functions/src/ai/insights";

/**
 * Who the message is from, as the reader picked under a reply on What
 * should I reply? (ReplyAnswer.vue): one for the visit, both modes, sent
 * with every later reply. Set in the browser only.
 */
const replyFor = ref<ReplyFor | null>(null);
export const useReplyFor = () => replyFor;
