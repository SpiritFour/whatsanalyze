import { AI_FLOW_QUERY } from "~/composables/useAiFlow";
import { UPLOAD_QUERY } from "~/utils/questionFirst";

/**
 * Opening or closing the AI flow over the results (?ai=, useAiFlow.ts), or
 * a step of the upload flow (?upload=, UploadFlow.vue), changes only the query, and must leave the page where it is. Nuxt's own
 * scroll behaviour would go to the URL's hash, e.g. #results, or to the top.
 */
export default defineNuxtPlugin(() => {
  const options = useRouter().options;
  const scrollBehavior = options.scrollBehavior;
  options.scrollBehavior = (to, from, savedPosition) =>
    to.path === from.path &&
    [AI_FLOW_QUERY, UPLOAD_QUERY].some(
      (key) => to.query[key] !== from.query[key],
    )
      ? false
      : (scrollBehavior?.(to, from, savedPosition) ?? false);
});
