import Link from "next/link";
import { ArrowUpRight, CircleDot, Users } from "lucide-react";

import { Avatar } from "@/components/avatar";
import { Badge, ProgressBar } from "@/components/ui";
import {
  getProjectContributors,
  getProjectDistribution,
  getProjectMerit,
  getProjectOpenTasks,
  getProjectProgress,
} from "@/lib/data";
import { formatCents, formatInteger } from "@/lib/format";
import type { Project } from "@/lib/types";

export function ProjectCard({ project }: { project: Project }) {
  const contributors = getProjectContributors(project.slug);
  const openTasks = getProjectOpenTasks(project.slug);
  const merit = getProjectMerit(project.slug);
  const distribution = getProjectDistribution(project.slug);
  const progress = getProjectProgress(project);

  return (
    <article className="group flex h-full flex-col border border-line bg-panel transition-colors hover:border-line-strong">
      <Link href={`/projects/${project.slug}`} className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-muted">
              {project.category}
            </p>
            <h3 className="mt-2 text-xl font-semibold tracking-tight text-ink">
              {project.name}
            </h3>
          </div>
          <ArrowUpRight
            className="h-4 w-4 shrink-0 text-muted transition-colors group-hover:text-accent"
            aria-hidden="true"
          />
        </div>

        <p className="mt-3 text-sm font-medium text-ink-soft">{project.tagline}</p>
        <p className="mt-2 flex-1 text-sm leading-6 text-muted">{project.description}</p>

        <div className="mt-5 flex items-center gap-2">
          <div className="flex -space-x-1.5">
            {contributors.slice(0, 4).map((contributor) => (
              <Avatar
                key={contributor.id}
                initials={contributor.initials}
                name={contributor.name}
                size="xs"
                className="ring-2 ring-panel"
              />
            ))}
          </div>
          <span className="text-xs text-muted">
            {contributors.length} contributors
          </span>
          <Badge variant="neutral" className="ml-auto">
            <CircleDot className="h-3 w-3" aria-hidden="true" />
            {openTasks.length} open
          </Badge>
        </div>

        <dl className="mt-5 grid grid-cols-2 gap-4 border-t border-line pt-4">
          <div>
            <dt className="text-[10px] uppercase tracking-[0.12em] text-muted">Total merit</dt>
            <dd className="mt-1 font-mono text-sm font-semibold tabular-nums text-ink">
              {formatInteger(merit)}
            </dd>
          </div>
          <div>
            <dt className="text-[10px] uppercase tracking-[0.12em] text-muted">
              Revenue pool
            </dt>
            <dd className="mt-1 font-mono text-sm font-semibold tabular-nums text-ink">
              {formatCents(distribution.distributableCents)}
            </dd>
          </div>
        </dl>

        <ProgressBar value={progress} label="Roadmap progress" className="mt-4" />

        <div className="mt-4 flex items-center gap-1.5 text-[11px] text-muted">
          <Users className="h-3.5 w-3.5" aria-hidden="true" />
          {project.statusNote}
        </div>
      </Link>
    </article>
  );
}