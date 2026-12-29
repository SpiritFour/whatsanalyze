import { AI_FLOW_QUERY } from "~/composables/useAiFlow";

/**
 * Opening or closing the AI flow over the results (?ai=, useAiFlow.ts)
 * changes only the query, and must leave the page where it is. Nuxt's own
 * scroll behaviour would go to the URL's hash, e.g. #results, or to the top.
 */
export default defineNuxtPlugin(() => {
  const options = useRouter().options;
  const scrollBehavior = options.scrollBehavior;
  options.scrollBehavior = (to, from, savedPosition) =>
    to.path === from.path &&
    to.query[AI_FLOW_QUERY] !== from.query[AI_FLOW_QUERY]
      ? false
      : (scrollBehavior?.(to, from, savedPosition) ?? false);
});
