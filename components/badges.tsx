import { Badge } from "@/components/ui";
import {
  DECISION_LABELS,
  LEDGER_EVENT_LABELS,
  RECOMMENDATION_LABELS,
  SCENARIO_LABELS,
  TASK_STATUS_LABELS,
} from "@/lib/labels";
import type {
  DecisionStatus,
  EvaluationScenario,
  LedgerEventType,
  Recommendation,
  TaskStatus,
} from "@/lib/types";

const recommendationVariants = {
  accept: "accent",
  request_changes: "warn",
  reject: "danger",
  needs_human_review: "info",
} as const;

export function RecommendationBadge({ value }: { value: Recommendation }) {
  return (
    <Badge variant={recommendationVariants[value]}>
      AI: {RECOMMENDATION_LABELS[value]}
    </Badge>
  );
}

const decisionVariants = {
  approved: "accent",
  rejected: "danger",
  changes_requested: "warn",
} as const;

export function DecisionBadge({ value }: { value: DecisionStatus }) {
  return (
    <Badge variant={decisionVariants[value]}>
      Human: {DECISION_LABELS[value]}
    </Badge>
  );
}

const scenarioVariants = {
  excellent: "accent",
  minor: "info",
  unsuccessful: "neutral",
  unnecessary: "warn",
  abusive: "danger",
} as const;

export function ScenarioBadge({
  value,
  label,
}: {
  value: EvaluationScenario;
  label?: string;
}) {
  return (
    <Badge variant={scenarioVariants[value]}>
      {label ?? SCENARIO_LABELS[value]}
    </Badge>
  );
}

const taskStatusVariants = {
  open: "accent",
  in_review: "info",
  completed: "neutral",
} as const;

export function TaskStatusBadge({ value }: { value: TaskStatus }) {
  return <Badge variant={taskStatusVariants[value]}>{TASK_STATUS_LABELS[value]}</Badge>;
}

const ledgerVariants = {
  accepted: "accent",
  merit_award: "accent",
  rejected: "neutral",
  penalty_proposed: "warn",
  penalty_approved: "danger",
  penalty_reversed: "info",
} as const;

export function LedgerTypeBadge({ value }: { value: LedgerEventType }) {
  return <Badge variant={ledgerVariants[value]}>{LEDGER_EVENT_LABELS[value]}</Badge>;
}