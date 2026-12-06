"use client";

import { useMemo, useState } from "react";
import { Check, FilterX, Users } from "lucide-react";

import { TaskStatusBadge } from "@/components/badges";
import { Badge, EmptyState } from "@/components/ui";
import { filterTasks } from "@/lib/domain/tasks";
import { formatInteger, formatShortDate } from "@/lib/format";
import {
  DIFFICULTY_LABELS,
  TASK_CATEGORY_LABELS,
  TASK_STATUS_LABELS,
} from "@/lib/labels";
import type {
  Difficulty,
  FilterState,
  ProjectSlug,
  Task,
  TaskCategory,
  TaskStatus,
} from "@/lib/types";

type ProjectOption = { slug: ProjectSlug; name: string };

const categoryVariants = {
  feature: "accent",
  bug: "danger",
  improvement: "info",
  security: "warn",
  documentation: "neutral",
} as const;

const initialFilters = (project: ProjectSlug | "all"): FilterState => ({
  project,
  category: "all",
  difficulty: "all",
  status: "open",
});

export function TaskExplorer({
  tasks,
  projects,
  initialProject,
}: {
  tasks: Task[];
  projects: ProjectOption[];
  initialProject: ProjectSlug | "all";
}) {
  const [filters, setFilters] = useState<FilterState>(() => initialFilters(initialProject));

  const filtered = useMemo(() => filterTasks(tasks, filters), [tasks, filters]);

  const update = <Key extends keyof FilterState>(key: Key, value: FilterState[Key]) => {
    setFilters((current) => ({ ...current, [key]: value }));
  };

  return (
    <div>
      <div className="border border-line bg-panel p-4">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr_1fr_auto] lg:items-end">
          <label className="grid gap-1.5">
            <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted">
              Project
            </span>
            <select
              value={filters.project}
              onChange={(event) =>
                update("project", event.target.value as FilterState["project"])
              }
              className="h-9 w-full border border-line bg-canvas px-2.5 text-sm text-ink"
            >
              <option value="all">All projects</option>
              {projects.map((project) => (
                <option key={project.slug} value={project.slug}>
                  {project.name}
                </option>
              ))}
            </select>
          </label>

          <label className="grid gap-1.5">
            <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted">
              Category
            </span>
            <select
              value={filters.category}
              onChange={(event) =>
                update("category", event.target.value as TaskCategory | "all")
              }
              className="h-9 w-full border border-line bg-canvas px-2.5 text-sm text-ink"
            >
              <option value="all">All categories</option>
              {Object.entries(TASK_CATEGORY_LABELS).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </label>

          <label className="grid gap-1.5">
            <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted">
              Difficulty
            </span>
            <select
              value={filters.difficulty}
              onChange={(event) =>
                update("difficulty", event.target.value as Difficulty | "all")
              }
              className="h-9 w-full border border-line bg-canvas px-2.5 text-sm text-ink"
            >
              <option value="all">All levels</option>
              {Object.entries(DIFFICULTY_LABELS).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </label>

          <label className="grid gap-1.5">
            <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted">
              Status
            </span>
            <select
              value={filters.status}
              onChange={(event) =>
                update("status", event.target.value as TaskStatus | "all")
              }
              className="h-9 w-full border border-line bg-canvas px-2.5 text-sm text-ink"
            >
              <option value="all">All statuses</option>
              {Object.entries(TASK_STATUS_LABELS).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </label>

          <button
            type="button"
            onClick={() => setFilters(initialFilters(initialProject))}
            className="inline-flex h-9 items-center justify-center gap-1.5 border border-line px-3 text-xs font-medium text-muted hover:border-line-strong hover:text-ink"
          >
            <FilterX className="h-3.5 w-3.5" aria-hidden="true" />
            Reset
          </button>
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between gap-3">
        <p className="text-xs text-muted" aria-live="polite">
          <span className="font-mono font-semibold text-ink">{filtered.length}</span>{" "}
          {filtered.length === 1 ? "task" : "tasks"} matching
        </p>
        <p className="hidden text-[11px] text-faint sm:block">
          Default view: open work · All tasks are maintainer-approved
        </p>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-5">
          <EmptyState
            title="No tasks match these filters."
            description="Try a different project, category, difficulty or status. Completed tasks remain visible under the Completed status."
          />
        </div>
      ) : (
        <div className="mt-5 grid gap-4 lg:grid-cols-2">
          {filtered.map((task) => (
            <article
              key={task.id}
              className="flex flex-col border border-line bg-panel p-5"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[10px] text-faint">{task.id}</span>
                  <Badge variant={categoryVariants[task.category]}>
                    {TASK_CATEGORY_LABELS[task.category]}
                  </Badge>
                  <span className="border border-line px-1.5 py-0.5 text-[10px] text-muted">
                    {DIFFICULTY_LABELS[task.difficulty]}
                  </span>
                </div>
                <TaskStatusBadge value={task.status} />
              </div>

              <p className="mt-3 text-base font-semibold tracking-tight text-ink">
                {task.title}
              </p>
              <p className="mt-1.5 text-sm leading-6 text-muted">{task.description}</p>

              <div className="mt-4">
                <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted">
                  Acceptance criteria
                </p>
                <ul className="mt-2 space-y-1.5">
                  {task.acceptanceCriteria.map((criterion) => (
                    <li key={criterion} className="flex gap-2 text-xs leading-5 text-ink-soft">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
                      <span>{criterion}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-auto flex flex-wrap items-end justify-between gap-3 border-t border-line pt-4">
                <div>
                  <p className="font-mono text-lg font-semibold tabular-nums text-ink">
                    +{formatInteger(task.meritReward)}
                  </p>
                  <p className="text-[10px] uppercase tracking-[0.12em] text-muted">
                    merit reward
                  </p>
                </div>
                <div className="text-right">
                  <p className="inline-flex items-center gap-1.5 text-xs text-muted">
                    <Users className="h-3.5 w-3.5" aria-hidden="true" />
                    {task.competingContributors} competing
                  </p>
                  <p className="mt-1 text-[10px] text-faint">
                    Updated {formatShortDate(task.updatedAt)}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}