import type { RubricDimension } from "@/lib/types";

/**
 * The scoring rubric is configuration, not UI logic. Weights must total 100.
 * See docs/AI_EVALUATION.md for the policy behind these defaults.
 */
export const SCORING_RUBRIC: readonly RubricDimension[] = [
  {
    id: "task_relevance",
    label: "Task relevance",
    shortLabel: "Relevance",
    weight: 15,
    description: "Does the change address the approved task without unrelated scope?",
  },
  {
    id: "functional_correctness",
    label: "Functional correctness",
    shortLabel: "Correctness",
    weight: 20,
    description: "Does the logic work, including edge cases and failure paths?",
  },
  {
    id: "architecture_compatibility",
    label: "Architecture compatibility",
    shortLabel: "Architecture",
    weight: 10,
    description: "Does it respect existing module boundaries and patterns?",
  },
  {
    id: "maintainability",
    label: "Maintainability",
    shortLabel: "Maintainability",
    weight: 10,
    description: "Is the code readable, cohesive and reasonably coupled?",
  },
  {
    id: "unnecessary_complexity",
    label: "Unnecessary complexity",
    shortLabel: "Simplicity",
    weight: 5,
    description: "Does it avoid avoidable abstraction, duplication or scope?",
  },
  {
    id: "regression_risk",
    label: "Regression risk",
    shortLabel: "Regression risk",
    weight: 10,
    description: "How likely is the change to break existing behavior?",
  },
  {
    id: "security",
    label: "Security",
    shortLabel: "Security",
    weight: 15,
    description: "Does it introduce injection, auth, secret or data-flow risks?",
  },
  {
    id: "performance",
    label: "Performance",
    shortLabel: "Performance",
    weight: 5,
    description: "Does it avoid avoidable hot-path or resource problems?",
  },
  {
    id: "test_coverage",
    label: "Test coverage",
    shortLabel: "Tests",
    weight: 5,
    description: "Are meaningful tests included for new behavior and edge cases?",
  },
  {
    id: "documentation",
    label: "Documentation",
    shortLabel: "Docs",
    weight: 5,
    description: "Are docs, comments and the PR description clear and current?",
  },
];

export const RUBRIC_TOTAL_WEIGHT = SCORING_RUBRIC.reduce(
  (total, dimension) => total + dimension.weight,
  0,
);

export const CONFIDENCE_LABEL = (confidence: number): string => {
  if (confidence >= 0.85) return "High confidence";
  if (confidence >= 0.65) return "Moderate confidence";
  return "Low confidence";
};