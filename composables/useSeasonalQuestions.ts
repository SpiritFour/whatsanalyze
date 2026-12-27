import { seasonalQuestionIds } from "~/utils/ai/questions";

/**
 * The seasonal questions offered now (utils/ai/questions.js), decided once
 * when the page is rendered and kept in the payload: the prerendered page
 * and the browser then agree, and nothing on it changes as it hydrates.
 * Pages are rendered with every release, so the season follows them.
 */
export const useSeasonalQuestions = () =>
  useState<string[]>("seasonal-questions", () => seasonalQuestionIds());
