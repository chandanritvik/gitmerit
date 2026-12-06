import type {
  DecisionStatus,
  Difficulty,
  DimensionId,
  EvaluationScenario,
  LedgerEventType,
  Recommendation,
  RoadmapStatus,
  TaskCategory,
  TaskStatus,
} from "./types";

export const TASK_CATEGORY_LABELS: Record<TaskCategory, string> = {
  bug: "Bug",
  feature: "Feature",
  improvement: "Improvement",
  security: "Security",
  documentation: "Documentation",
};

export const DIFFICULTY_LABELS: Record<Difficulty, string> = {
  beginner: "Beginner",
  intermediate: "Intermediate",
  advanced: "Advanced",
  expert: "Expert",
};

export const TASK_STATUS_LABELS: Record<TaskStatus, string> = {
  open: "Open",
  in_review: "In review",
  completed: "Completed",
};

export const ROADMAP_STATUS_LABELS: Record<RoadmapStatus, string> = {
  complete: "Complete",
  active: "In progress",
  planned: "Planned",
};

export const RECOMMENDATION_LABELS: Record<Recommendation, string> = {
  accept: "Accept",
  request_changes: "Request changes",
  reject: "Reject",
  needs_human_review: "Needs human review",
};

export const DECISION_LABELS: Record<DecisionStatus, string> = {
  approved: "Approved",
  rejected: "Rejected",
  changes_requested: "Changes requested",
};

export const SCENARIO_LABELS: Record<EvaluationScenario, string> = {
  excellent: "Excellent contribution",
  minor: "Useful minor fix",
  unsuccessful: "Legitimate unsuccessful attempt",
  unnecessary: "Unnecessary feature",
  abusive: "Verified abuse",
};

export const LEDGER_EVENT_LABELS: Record<LedgerEventType, string> = {
  accepted: "Accepted contribution",
  merit_award: "Merit award",
  rejected: "Rejected submission",
  penalty_proposed: "Penalty proposed",
  penalty_approved: "Penalty approved",
  penalty_reversed: "Penalty reversed",
};

export const DIMENSION_SHORT_LABELS: Record<DimensionId, string> = {
  task_relevance: "Relevance",
  functional_correctness: "Correctness",
  architecture_compatibility: "Architecture",
  maintainability: "Maintainability",
  unnecessary_complexity: "Simplicity",
  regression_risk: "Regression risk",
  security: "Security",
  performance: "Performance",
  test_coverage: "Tests",
  documentation: "Docs",
};