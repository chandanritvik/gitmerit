import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  Bot,
  FileCode2,
  Gauge,
  ShieldCheck,
  UserCheck,
} from "lucide-react";

import { Avatar } from "@/components/avatar";
import {
  DecisionBadge,
  LedgerTypeBadge,
  RecommendationBadge,
  ScenarioBadge,
} from "@/components/badges";
import {
  Badge,
  Container,
  ScoreBar,
  SectionHeading,
  Stat,
} from "@/components/ui";
import { CONFIDENCE_LABEL, SCORING_RUBRIC } from "@/lib/config/scoring";
import { isHumanOverride } from "@/lib/domain/evaluations";
import { computeWeightedScore, criterionFor } from "@/lib/domain/scoring";
import {
  evaluations,
  getContributor,
  getProject,
  getRelatedLedgerEvents,
} from "@/lib/data";
import { DECISION_LABELS, RECOMMENDATION_LABELS } from "@/lib/labels";
import { formatDateTime, formatInteger, formatPercent } from "@/lib/format";

export function generateStaticParams() {
  return evaluations.map((evaluation) => ({ id: evaluation.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const evaluation = evaluations.find((item) => item.id === id);
  if (!evaluation) return { title: "Evaluation not found" };
  return {
    title: evaluation.prTitle,
    description: evaluation.summary,
  };
}

const severityVariants = {
  critical: "danger",
  high: "danger",
  medium: "warn",
  low: "neutral",
} as const;

export default async function EvaluationPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const evaluation = evaluations.find((item) => item.id === id);
  if (!evaluation) notFound();

  const contributor = getContributor(evaluation.contributorId);
  const project = getProject(evaluation.projectSlug);
  const relatedEvents = getRelatedLedgerEvents(evaluation.relatedLedgerEventIds);
  const overall = computeWeightedScore(evaluation.dimensions);
  const override = isHumanOverride(
    evaluation.recommendation,
    evaluation.decision.status,
  );
  const escalation = evaluation.recommendation === "needs_human_review";

  return (
    <>
      <header className="border-b border-line">
        <Container className="py-8 sm:py-12">
          <Link
            href="/evaluations"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-muted hover:text-accent-ink"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            All evaluations
          </Link>

          <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-start">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <ScenarioBadge value={evaluation.scenario} label={evaluation.scenarioLabel} />
                <Badge variant="neutral">{project.name}</Badge>
                <span className="font-mono text-[10px] text-faint">
                  PR #{evaluation.prNumber}
                </span>
                {override ? <Badge variant="info">Human override</Badge> : null}
                {escalation ? <Badge variant="info">Escalated to human review</Badge> : null}
              </div>
              <h1 className="mt-4 max-w-4xl text-balance text-3xl font-semibold tracking-[-0.025em] text-ink sm:text-4xl">
                {evaluation.prTitle}
              </h1>
              <p className="mt-3 max-w-3xl text-sm leading-7 text-muted">
                {evaluation.prSummary}
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted">
                <span className="inline-flex items-center gap-2">
                  <Avatar
                    initials={contributor.initials}
                    name={contributor.name}
                    size="sm"
                  />
                  {contributor.name}
                </span>
                <span>Submitted {formatDateTime(evaluation.createdAt)}</span>
                <span className="inline-flex items-center gap-1.5">
                  <FileCode2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Revision {evaluation.revision}
                </span>
                <span>{evaluation.taskId ? `Task ${evaluation.taskId}` : "Unsolicited PR"}</span>
              </div>
            </div>

            <div className="w-full border border-line bg-panel p-5 lg:w-56">
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
                Weighted score
              </p>
              <p className="mt-1 font-mono text-4xl font-semibold tabular-nums tracking-tight text-ink">
                {overall}
                <span className="ml-1 text-base font-normal text-muted">/100</span>
              </p>
              <ScoreBar value={overall} className="mt-3" />
              <div className="mt-4 flex items-center justify-between text-[11px]">
                <span className="text-muted">Confidence</span>
                <span className="font-mono tabular-nums text-ink">
                  {formatPercent(evaluation.confidence * 100)}
                </span>
              </div>
              <p className="mt-1 text-[10px] text-faint">
                {CONFIDENCE_LABEL(evaluation.confidence)}
              </p>
              <div className="mt-3 border-t border-line pt-3">
                <p className="text-[10px] uppercase tracking-[0.1em] text-muted">Model</p>
                <p className="mt-1 font-mono text-[10px] leading-4 text-ink-soft">
                  {evaluation.model}
                </p>
              </div>
            </div>
          </div>

          <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-line pt-6 md:grid-cols-4">
            <Stat label="AI recommendation" value={RECOMMENDATION_LABELS[evaluation.recommendation]} hint="Advisory only" />
            <Stat label="Human decision" value={DECISION_LABELS[evaluation.decision.status]} hint="Final" />
            <Stat label="Criteria reviewed" value={SCORING_RUBRIC.length} hint="Weighted rubric" />
            <Stat
              label="Problems detected"
              value={evaluation.problems.length}
              hint={evaluation.problems.filter((problem) => problem.severity === "critical").length + " critical"}
            />
          </dl>
        </Container>
      </header>

      <Container className="py-10 sm:py-14">
        <div className="grid gap-5 lg:grid-cols-2">
          <section className="border border-info/30 bg-panel p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Bot className="h-4 w-4 text-info" aria-hidden="true" />
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-info">
                  AI recommendation · advisory
                </p>
              </div>
              <RecommendationBadge value={evaluation.recommendation} />
            </div>
            <p className="mt-4 text-sm leading-7 text-ink-soft">{evaluation.summary}</p>
            <div className="mt-4 grid grid-cols-2 gap-3 border-t border-line pt-3 text-[11px]">
              <div>
                <p className="text-muted">Confidence</p>
                <p className="mt-0.5 font-mono text-ink">{formatPercent(evaluation.confidence * 100)}</p>
              </div>
              <div>
                <p className="text-muted">Evaluation time</p>
                <p className="mt-0.5 text-ink">{formatDateTime(evaluation.createdAt)}</p>
              </div>
            </div>
            <p className="mt-4 border-t border-line pt-3 text-[11px] leading-5 text-muted">
              This recommendation cannot merge a PR, award merit or apply a penalty. It
              is one input to the human decision below.
            </p>
          </section>

          <section className="border border-accent/30 bg-panel p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <UserCheck className="h-4 w-4 text-accent" aria-hidden="true" />
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-accent">
                  Human decision · final
                </p>
              </div>
              <DecisionBadge value={evaluation.decision.status} />
            </div>
            <p className="mt-4 text-sm leading-7 text-ink-soft">
              {evaluation.decision.rationale}
            </p>
            <div className="mt-4 grid gap-3 border-t border-line pt-3 text-[11px] sm:grid-cols-2">
              <div>
                <p className="text-muted">Decided by</p>
                <p className="mt-0.5 text-ink">{evaluation.decision.decidedBy}</p>
              </div>
              <div>
                <p className="text-muted">Decided at</p>
                <p className="mt-0.5 text-ink">{formatDateTime(evaluation.decision.decidedAt)}</p>
              </div>
            </div>
            <div className="mt-4 border-t border-line pt-3">
              <p className="text-[10px] uppercase tracking-[0.13em] text-muted">Outcome</p>
              <p className="mt-1 text-xs font-medium leading-5 text-ink">
                {evaluation.decision.outcome}
              </p>
              {evaluation.decision.penaltyOutcome ? (
                <p className="mt-2 border-l-2 border-danger pl-2.5 text-xs leading-5 text-danger">
                  {evaluation.decision.penaltyOutcome}
                </p>
              ) : null}
            </div>
          </section>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.35fr_0.65fr] lg:items-start">
          <section>
            <SectionHeading
              eyebrow="Rubric"
              title="Criterion-by-criterion evidence."
              description="Weighted scores are recomputed by the application from the shared rubric. Reasoning and evidence remain visible."
            />
            <div className="mt-2">
              {SCORING_RUBRIC.map((dimension) => {
                const criterion = criterionFor(evaluation.dimensions, dimension.id);
                if (!criterion) return null;
                const weighted = (criterion.score / 5) * dimension.weight;

                return (
                  <div key={dimension.id} className="border-b border-line py-5">
                    <div className="grid gap-4 sm:grid-cols-[1fr_auto] sm:items-start">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-sm font-semibold text-ink">{dimension.label}</h3>
                          <span className="font-mono text-[10px] text-faint">
                            weight {dimension.weight}
                          </span>
                        </div>
                        <p className="mt-1.5 text-sm leading-6 text-muted">
                          {criterion.reasoning}
                        </p>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {criterion.evidence.map((evidence) => (
                            <span
                              key={evidence}
                              className="border border-line bg-panel px-1.5 py-0.5 font-mono text-[10px] text-muted"
                            >
                              {evidence}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="w-full shrink-0 sm:w-36">
                        <div className="flex items-baseline justify-between">
                          <span className="font-mono text-lg font-semibold tabular-nums text-ink">
                            {criterion.score}
                            <span className="text-xs font-normal text-muted">/5</span>
                          </span>
                          <span className="font-mono text-[10px] text-muted">
                            {weighted.toFixed(1)} pts
                          </span>
                        </div>
                        <ScoreBar value={criterion.score * 20} className="mt-1.5" />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          <aside className="space-y-6">
            <section className="border border-line bg-panel">
              <div className="flex items-center justify-between border-b border-line px-4 py-3">
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
                  Detected problems
                </p>
                <Gauge className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
              </div>
              <div className="divide-y divide-line">
                {evaluation.problems.map((problem) => (
                  <div key={`${problem.category}-${problem.description}`} className="p-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant={severityVariants[problem.severity]}>
                        {problem.severity}
                      </Badge>
                      <span className="text-[10px] uppercase tracking-[0.1em] text-muted">
                        {problem.category}
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-5 text-ink-soft">
                      {problem.description}
                    </p>
                    <p className="mt-1.5 font-mono text-[10px] leading-4 text-faint">
                      {problem.evidence}
                    </p>
                  </div>
                ))}
                {evaluation.problems.length === 0 ? (
                  <p className="p-4 text-xs text-muted">No problems detected.</p>
                ) : null}
              </div>
            </section>

            <section className="border border-line bg-panel p-4">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-accent" aria-hidden="true" />
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
                  Limitations and safeguards
                </p>
              </div>
              <ul className="mt-3 space-y-2 text-xs leading-5 text-muted">
                {evaluation.limitations.map((limitation) => (
                  <li key={limitation} className="border-l border-line pl-2.5">
                    {limitation}
                  </li>
                ))}
              </ul>
            </section>

            <section className="border border-line bg-panel">
              <div className="flex items-center justify-between border-b border-line px-4 py-3">
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
                  Ledger outcome
                </p>
                <Link
                  href="/contributors"
                  className="inline-flex items-center gap-1 text-[10px] font-semibold text-accent-ink hover:text-accent"
                >
                  View ledger
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </Link>
              </div>
              <div className="divide-y divide-line">
                {relatedEvents.map((event) => (
                  <div key={event.id} className="p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <LedgerTypeBadge value={event.type} />
                      <span
                        className={
                          event.meritDelta > 0
                            ? "font-mono text-xs font-semibold text-accent-ink"
                            : event.meritDelta < 0
                              ? "font-mono text-xs font-semibold text-danger"
                              : "font-mono text-xs text-muted"
                        }
                      >
                        {event.meritDelta > 0 ? "+" : ""}
                        {formatInteger(event.meritDelta)}
                      </span>
                    </div>
                    <p className="mt-2 text-xs font-medium text-ink">{event.title}</p>
                    <p className="mt-1 text-[11px] leading-5 text-muted">
                      {event.explanation}
                    </p>
                  </div>
                ))}
                {relatedEvents.length === 0 ? (
                  <p className="p-4 text-xs text-muted">
                    No ledger event linked to this evaluation.
                  </p>
                ) : null}
              </div>
            </section>
          </aside>
        </div>
      </Container>
    </>
  );
}