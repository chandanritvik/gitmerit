import type { DecisionStatus, Recommendation } from "@/lib/types";

/**
 * A human override is a final decision that differs from the AI recommendation.
 * `needs_human_review` is an escalation, so any final decision resolves rather
 * than overrides it.
 */
export function isHumanOverride(
  recommendation: Recommendation,
  decision: DecisionStatus,
): boolean {
  if (recommendation === "needs_human_review") return false;
  if (recommendation === "accept") return decision !== "approved";
  if (recommendation === "request_changes") return decision !== "changes_requested";
  return decision !== "rejected";
}

export function decisionNeedsHumanReview(recommendation: Recommendation): boolean {
  return recommendation === "needs_human_review";
}