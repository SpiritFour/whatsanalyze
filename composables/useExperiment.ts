import {
  computed,
  onMounted,
  ref,
  toValue,
  watch,
  type MaybeRefOrGetter,
} from "vue";
import { experiment, validExperimentLabel } from "~/utils/experiment";
import { analyticsExperiment } from "./useAnalytics";

interface Options {
  eligible?: MaybeRefOrGetter<boolean>;
  key?: string;
  excluded?: string[];
  initial?: () => string | null;
  onAssignment?: (_arm: string, _assigned: boolean) => void;
}

/** One exposure per mounted eligible surface. GA4 counts distinct users
 * across visits. Call convert with a fixed goal name at the action itself.
 */
export function useExperiment(
  id: string,
  weights: Record<string, number>,
  options: Options = {},
) {
  const groups = experiment(id, weights, options);
  const arm = ref<string | null>(null);
  const eligible = computed(() => toValue(options.eligible) ?? true);
  const variant = computed(() => (eligible.value ? arm.value : null));

  onMounted(() => {
    watch(
      eligible,
      (ready) => {
        if (!ready || arm.value) return;
        const result = groups.assign(options.initial?.());
        if (!result.arm) return;
        arm.value = result.arm;
        options.onAssignment?.(result.arm, result.assigned);
        if (groups.included(result.arm))
          analyticsExperiment.exposure(id, result.arm);
      },
      { immediate: true },
    );
  });

  function convert(goal: string) {
    const current = variant.value;
    if (current && groups.included(current) && validExperimentLabel(goal)) {
      analyticsExperiment.conversion(id, current, goal);
    }
  }
  return { variant, convert };
}
