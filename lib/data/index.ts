import { calculateDistribution } from "@/lib/domain/revenue";
import { formatShortDate } from "@/lib/format";
import type {
  Contributor,
  Evaluation,
  LedgerEventWithBalance,
  Project,
  ProjectSlug,
  Task,
} from "@/lib/types";

import { contributors } from "./contributors";
import { evaluations } from "./evaluations";
import { ledgerEvents } from "./ledger";
import { projects } from "./projects";
import { tasks } from "./tasks";

export { contributors, evaluations, ledgerEvents, projects, tasks };

export const DEMO_AS_OF = "2026-12-06T23:59:59Z";

export interface ProjectContributorDetail extends Contributor {
  role: string;
  projectMerit: number;
  contributions: number;
}

export interface LeaderboardRow {
  rank: number;
  contributor: Contributor;
  merit: number;
  contributions: number;
  reputation: number;
  sharePct: number;
  earningsCents: number;
}

export function isProjectSlug(value: string): value is ProjectSlug {
  return projects.some((project) => project.slug === value);
}

export function getProject(slug: ProjectSlug): Project {
  const project = projects.find((item) => item.slug === slug);
  if (!project) throw new Error(`Unknown project: ${slug}`);
  return project;
}

export function getContributor(id: string): Contributor {
  const contributor = contributors.find((item) => item.id === id);
  if (!contributor) throw new Error(`Unknown contributor: ${id}`);
  return contributor;
}

export function getTask(id: string): Task {
  const task = tasks.find((item) => item.id === id);
  if (!task) throw new Error(`Unknown task: ${id}`);
  return task;
}

export function getEvaluation(id: string): Evaluation {
  const evaluation = evaluations.find((item) => item.id === id);
  if (!evaluation) throw new Error(`Unknown evaluation: ${id}`);
  return evaluation;
}

export function getProjectTasks(projectSlug: ProjectSlug): Task[] {
  return tasks
    .filter((task) => task.projectSlug === projectSlug)
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}

export function getProjectOpenTasks(projectSlug: ProjectSlug): Task[] {
  return getProjectTasks(projectSlug).filter((task) => task.status !== "completed");
}

export function getProjectEvaluations(projectSlug: ProjectSlug): Evaluation[] {
  return evaluations
    .filter((evaluation) => evaluation.projectSlug === projectSlug)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export function getContributorMerit(contributorId: string): number {
  return ledgerEvents
    .filter((event) => event.contributorId === contributorId)
    .reduce((total, event) => total + event.meritDelta, 0);
}

export function getContributorProjectMerit(
  contributorId: string,
  projectSlug: ProjectSlug,
): number {
  return ledgerEvents
    .filter(
      (event) =>
        event.contributorId === contributorId && event.projectSlug === projectSlug,
    )
    .reduce((total, event) => total + event.meritDelta, 0);
}

export function getProjectMerit(projectSlug: ProjectSlug): number {
  return ledgerEvents
    .filter((event) => event.projectSlug === projectSlug)
    .reduce((total, event) => total + event.meritDelta, 0);
}

export function getTotalMerit(): number {
  return ledgerEvents.reduce((total, event) => total + event.meritDelta, 0);
}

export function getContributorContributionCount(contributorId: string): number {
  return ledgerEvents.filter(
    (event) => event.contributorId === contributorId && event.type === "merit_award",
  ).length;
}

export function getProjectContributors(projectSlug: ProjectSlug): ProjectContributorDetail[] {
  const project = getProject(projectSlug);

  return project.contributors
    .map((membership) => {
      const contributor = getContributor(membership.contributorId);
      return {
        ...contributor,
        role: membership.role,
        projectMerit: getContributorProjectMerit(contributor.id, projectSlug),
        contributions: ledgerEvents.filter(
          (event) =>
            event.contributorId === contributor.id &&
            event.projectSlug === projectSlug &&
            event.type === "merit_award",
        ).length,
      };
    })
    .sort((a, b) => b.projectMerit - a.projectMerit);
}

export function getProjectDistribution(projectSlug: ProjectSlug) {
  const project = getProject(projectSlug);
  const merit = project.contributors.map((membership) => ({
    id: membership.contributorId,
    points: getContributorProjectMerit(membership.contributorId, projectSlug),
  }));

  return calculateDistribution({ ...project.revenue, merit });
}

export function getTotalDistributableCents(): number {
  return projects.reduce(
    (total, project) => total + getProjectDistribution(project.slug).distributableCents,
    0,
  );
}

export function getLeaderboard(): LeaderboardRow[] {
  const totalMerit = getTotalMerit();
  const earnings = new Map<string, number>();

  for (const project of projects) {
    const distribution = getProjectDistribution(project.slug);
    for (const line of distribution.lines) {
      earnings.set(line.id, (earnings.get(line.id) ?? 0) + line.earningsCents);
    }
  }

  return contributors
    .map((contributor) => {
      const merit = getContributorMerit(contributor.id);
      return {
        rank: 0,
        contributor,
        merit,
        contributions: getContributorContributionCount(contributor.id),
        reputation: contributor.reputation,
        sharePct: totalMerit === 0 ? 0 : (merit / totalMerit) * 100,
        earningsCents: earnings.get(contributor.id) ?? 0,
      };
    })
    .sort((a, b) => b.merit - a.merit || b.reputation - a.reputation)
    .map((row, index) => ({ ...row, rank: index + 1 }));
}

export function getLedgerWithBalances(): LedgerEventWithBalance[] {
  const balances = new Map<string, number>();

  return [...ledgerEvents]
    .sort((a, b) => a.at.localeCompare(b.at) || a.id.localeCompare(b.id))
    .map((event) => {
      const balanceAfter = (balances.get(event.contributorId) ?? 0) + event.meritDelta;
      balances.set(event.contributorId, balanceAfter);
      return { ...event, balanceAfter };
    });
}

export function getRecentLedgerEvents(limit = 6): LedgerEventWithBalance[] {
  return getLedgerWithBalances().slice(-limit).reverse();
}

export function getRelatedLedgerEvents(ids: readonly string[]): LedgerEventWithBalance[] {
  const all = getLedgerWithBalances();
  return ids
    .map((id) => all.find((event) => event.id === id))
    .filter((event): event is LedgerEventWithBalance => Boolean(event));
}

export function getProjectProgress(project: Project): number {
  if (project.roadmap.length === 0) return 0;
  const points = project.roadmap.reduce((total, phase) => {
    if (phase.status === "complete") return total + 1;
    if (phase.status === "active") return total + 0.5;
    return total;
  }, 0);

  return Math.round((points / project.roadmap.length) * 100);
}

export interface ActivityWeek {
  weekStart: string;
  label: string;
  merit: number;
}

export function getProjectActivity(
  projectSlug: ProjectSlug,
  weeks = 8,
): ActivityWeek[] {
  const anchor = new Date(`${DEMO_AS_OF}`);
  const mondayOffset = (anchor.getUTCDay() + 6) % 7;
  anchor.setUTCDate(anchor.getUTCDate() - mondayOffset);
  anchor.setUTCHours(0, 0, 0, 0);

  const result: ActivityWeek[] = [];

  for (let index = weeks - 1; index >= 0; index -= 1) {
    const start = new Date(anchor);
    start.setUTCDate(start.getUTCDate() - index * 7);
    const end = new Date(start);
    end.setUTCDate(end.getUTCDate() + 7);

    const merit = ledgerEvents
      .filter(
        (event) =>
          event.projectSlug === projectSlug &&
          event.meritDelta > 0 &&
          new Date(event.at) >= start &&
          new Date(event.at) < end,
      )
      .reduce((total, event) => total + event.meritDelta, 0);

    result.push({
      weekStart: start.toISOString(),
      label: formatShortDate(start.toISOString()),
      merit,
    });
  }

  return result;
}

export function getTaskProject(task: Task): Project {
  return getProject(task.projectSlug);
}