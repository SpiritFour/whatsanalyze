/**
 * "Write us": opened from the footer and the phone's menu, shown once by the header
 * (components/SiteHeader.vue), which is on every page.
 */
export function useFeedback() {
  const feedbackOpen = useState("feedback-open", () => false);
  return { feedbackOpen, openFeedback: () => (feedbackOpen.value = true) };
}
