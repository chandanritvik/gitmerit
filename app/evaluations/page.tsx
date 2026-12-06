import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, ShieldAlert } from "lucide-react";

import { Avatar } from "@/components/avatar";
import {
  DecisionBadge,
  RecommendationBadge,
  ScenarioBadge,
} from "@/components/badges";
import {
  Badge,
  Container,
  PageHeader,
  ScoreBar,
  SectionHeading,
  Stat,
} from "@/components/ui";
import { isHumanOverride } from "@/lib/domain/evaluations";
import { computeWeightedScore } from "@/lib/domain/scoring";
import {
  evaluations,
  getContributor,
  getProject,
} from "@/lib/data";
import { formatDate } from "@/lib/format";

export const metadata: Metadata = {
  title: "Evaluations",
  description:
    "Five AI pull request evaluations compared with the human decisions that followed them.",
};

export default function EvaluationsPage() {
  const scores = evaluations.map((evaluation) =>
    computeWeightedScore(evaluation.dimensions),
  );
  const averageScore = Math.round(
    scores.reduce((total, score) => total + score, 0) / scores.length,
  );
  const overrides = evaluations.filter((evaluation) =>
    isHumanOverride(evaluation.recommendation, evaluation.decision.status),
  ).length;

  return (
    <>
      <PageHeader
        eyebrow="AI evaluations"
        title="AI evidence. Human decision."
        description="These five evaluations show how GitMerit separates an advisory assessment from the final decision."
      >
        <dl className="grid grid-cols-2 gap-x-6 gap-y-5 md:grid-cols-3">
          <Stat label="Scenarios" value={evaluations.length} hint="From excellent to abusive" />
          <Stat label="Average AI score" value={`${averageScore}/100`} hint="Weighted rubric" />
          <Stat label="Human overrides" value={overrides} hint="Different from AI advice" />
        </dl>
      </PageHeader>

      <Container className="py-10 sm:py-14">
        <SectionHeading
          eyebrow="Five scenarios"
          title="The same pipeline, different outcomes."
          description="AI scores and findings are advisory. A maintainer records the final decision and rationale. Select an evaluation to inspect every criterion, the cited evidence and detected problems."
        />

        <div className="mt-5 grid gap-4">
          {evaluations.map((evaluation) => {
            const score = computeWeightedScore(evaluation.dimensions);
            const contributor = getContributor(evaluation.contributorId);
            const project = getProject(evaluation.projectSlug);
            const override = isHumanOverride(
              evaluation.recommendation,
              evaluation.decision.status,
            );

            return (
              <Link
                key={evaluation.id}
                href={`/evaluations/${evaluation.id}`}
                className="group border border-line bg-panel p-5 hover:border-line-strong"
              >
                <div className="grid gap-5 lg:grid-cols-[1fr_auto] lg:items-start">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <ScenarioBadge
                        value={evaluation.scenario}
                        label={evaluation.scenarioLabel}
                      />
                      <span className="text-[10px] uppercase tracking-[0.13em] text-muted">
                        {project.name}
                      </span>
                      <span className="font-mono text-[10px] text-faint">
                        PR #{evaluation.prNumber}
                      </span>
                      {override ? <Badge variant="info">Human override</Badge> : null}
                    </div>

                    <h2 className="mt-3 text-lg font-semibold tracking-tight text-ink group-hover:text-accent-ink">
                      {evaluation.prTitle}
                    </h2>
                    <p className="mt-1.5 max-w-3xl text-sm leading-6 text-muted">
                      {evaluation.summary}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center gap-2">
                      <RecommendationBadge value={evaluation.recommendation} />
                      <DecisionBadge value={evaluation.decision.status} />
                      {evaluation.problems.length > 0 ? (
                        <span className="inline-flex items-center gap-1.5 text-[11px] text-muted">
                          <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
                          {evaluation.problems.length} problem
                          {evaluation.problems.length === 1 ? "" : "s"}
                        </span>
                      ) : null}
                    </div>

                    <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-line pt-3 text-[11px] text-muted">
                      <span className="inline-flex items-center gap-2">
                        <Avatar
                          initials={contributor.initials}
                          name={contributor.name}
                          size="xs"
                        />
                        {contributor.name}
                      </span>
                      <span>{formatDate(evaluation.createdAt)}</span>
                      <span>{evaluation.taskId ? `Task ${evaluation.taskId}` : "Unsolicited PR"}</span>
                      <span className="inline-flex items-center gap-1 font-medium text-accent-ink">
                        Full evaluation
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </div>

                  <div className="w-full border border-line bg-canvas p-4 lg:w-44">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted">
                      Weighted score
                    </p>
                    <p className="mt-1 font-mono text-3xl font-semibold tabular-nums tracking-tight text-ink">
                      {score}
                      <span className="ml-0.5 text-sm font-normal text-muted">/100</span>
                    </p>
                    <ScoreBar value={score} className="mt-3" />
                    <div className="mt-3 flex justify-between text-[10px] text-muted">
                      <span>Confidence</span>
                      <span className="font-mono tabular-nums">
                        {Math.round(evaluation.confidence * 100)}%
                      </span>
                    </div>
                    <div className="mt-1 flex justify-between text-[10px] text-muted">
                      <span>Merit outcome</span>
                      <span className="text-right text-ink-soft">
                        {evaluation.decision.outcome.includes("+")
                          ? evaluation.decision.outcome.split(" · ")[0]
                          : "0 merit"}
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </Container>
    </>
  );
}