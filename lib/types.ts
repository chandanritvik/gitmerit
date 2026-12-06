export type ProjectSlug = "gitmerit" | "lumen-pdf" | "cutline";

export type TaskCategory =
  | "bug"
  | "feature"
  | "improvement"
  | "security"
  | "documentation";

export type Difficulty = "beginner" | "intermediate" | "advanced" | "expert";

export type TaskStatus = "open" | "in_review" | "completed";

export type RoadmapStatus = "complete" | "active" | "planned";

export type DimensionId =
  | "task_relevance"
  | "functional_correctness"
  | "architecture_compatibility"
  | "maintainability"
  | "unnecessary_complexity"
  | "regression_risk"
  | "security"
  | "performance"
  | "test_coverage"
  | "documentation";

export type Recommendation =
  | "accept"
  | "request_changes"
  | "reject"
  | "needs_human_review";

export type DecisionStatus = "approved" | "rejected" | "changes_requested";

export type EvaluationScenario =
  | "excellent"
  | "minor"
  | "unsuccessful"
  | "unnecessary"
  | "abusive";

export type LedgerEventType =
  | "accepted"
  | "merit_award"
  | "rejected"
  | "penalty_proposed"
  | "penalty_approved"
  | "penalty_reversed";

export interface RevenueInputs {
  gross: number;
  operatingExpenses: number;
  platformPct: number;
  reservePct: number;
}

export interface ProjectContributor {
  contributorId: string;
  role: string;
}

export interface RoadmapPhase {
  id: string;
  title: string;
  window: string;
  status: RoadmapStatus;
  description: string;
  deliverables: string[];
}

export interface Project {
  slug: ProjectSlug;
  name: string;
  tagline: string;
  description: string;
  longDescription: string;
  category: string;
  statusNote: string;
  stack: string[];
  repository: string;
  contributors: ProjectContributor[];
  roadmap: RoadmapPhase[];
  revenue: RevenueInputs;
  launched: string;
}

export interface Contributor {
  id: string;
  name: string;
  handle: string;
  initials: string;
  focus: string;
  bio: string;
  joined: string;
  reputation: number;
  reputationNote: string;
}

export interface Task {
  id: string;
  projectSlug: ProjectSlug;
  title: string;
  description: string;
  category: TaskCategory;
  difficulty: Difficulty;
  meritReward: number;
  acceptanceCriteria: string[];
  competingContributors: number;
  status: TaskStatus;
  updatedAt: string;
}

export interface EvaluationCriterion {
  dimensionId: DimensionId;
  score: number;
  reasoning: string;
  evidence: string[];
}

export interface EvaluationProblem {
  severity: "low" | "medium" | "high" | "critical";
  category: string;
  description: string;
  evidence: string;
}

export interface HumanDecision {
  status: DecisionStatus;
  decidedBy: string;
  decidedAt: string;
  rationale: string;
  outcome: string;
  penaltyOutcome?: string;
}

export interface Evaluation {
  id: string;
  scenario: EvaluationScenario;
  scenarioLabel: string;
  projectSlug: ProjectSlug;
  contributorId: string;
  taskId?: string;
  prNumber: number;
  prTitle: string;
  prSummary: string;
  revision: string;
  model: string;
  createdAt: string;
  confidence: number;
  recommendation: Recommendation;
  summary: string;
  dimensions: EvaluationCriterion[];
  problems: EvaluationProblem[];
  limitations: string[];
  decision: HumanDecision;
  relatedLedgerEventIds: string[];
}

export interface LedgerEvent {
  id: string;
  at: string;
  type: LedgerEventType;
  projectSlug: ProjectSlug;
  contributorId: string;
  title: string;
  explanation: string;
  meritDelta: number;
  proposedDelta?: number;
  evidence: string;
  actor: string;
  taskId?: string;
  relatedEvaluationId?: string;
}

export interface LedgerEventWithBalance extends LedgerEvent {
  balanceAfter: number;
}

export interface RubricDimension {
  id: DimensionId;
  label: string;
  shortLabel: string;
  weight: number;
  description: string;
}

export interface FilterState {
  project: ProjectSlug | "all";
  category: TaskCategory | "all";
  difficulty: Difficulty | "all";
  status: TaskStatus | "all";
}