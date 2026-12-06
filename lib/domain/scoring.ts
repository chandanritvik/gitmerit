import { SCORING_RUBRIC } from "@/lib/config/scoring";
import type { DimensionId, EvaluationCriterion } from "@/lib/types";

export function computeWeightedScore(
  criteria: readonly Pick<EvaluationCriterion, "dimensionId" | "score">[],
): number {
  let total = 0;

  for (const dimension of SCORING_RUBRIC) {
    const criterion = criteria.find((item) => item.dimensionId === dimension.id);
    const score = criterion ? clamp(Number(criterion.score), 0, 5) : 0;
    total += (score / 5) * dimension.weight;
  }

  return Math.round(total);
}

export function criterionFor(
  criteria: readonly EvaluationCriterion[],
  dimensionId: DimensionId,
): EvaluationCriterion | undefined {
  return criteria.find((criterion) => criterion.dimensionId === dimensionId);
}

export function clamp(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.min(Math.max(value, min), max);
}