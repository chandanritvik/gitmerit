import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Circle,
  CircleDot,
  ListChecks,
  ScanSearch,
  ShieldCheck,
} from "lucide-react";

import { ActivityChart } from "@/components/activity-chart";
import { Avatar } from "@/components/avatar";
import { TaskStatusBadge } from "@/components/badges";
import { Badge, Container, ProgressBar, SectionHeading } from "@/components/ui";
import {
  getProject,
  getProjectActivity,
  getProjectContributors,
  getProjectDistribution,
  getProjectMerit,
  getProjectOpenTasks,
  getProjectProgress,
  isProjectSlug,
  projects,
} from "@/lib/data";
import {
  DIFFICULTY_LABELS,
  ROADMAP_STATUS_LABELS,
  TASK_CATEGORY_LABELS,
} from "@/lib/labels";
import { formatCents, formatDate, formatInteger } from "@/lib/format";
import type { RoadmapStatus } from "@/lib/types";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  if (!isProjectSlug(slug)) return { title: "Project not found" };
  const project = getProject(slug);
  return {
    title: project.name,
    description: project.description,
  };
}

const roadmapVariants: Record<RoadmapStatus, "accent" | "info" | "neutral"> = {
  complete: "accent",
  active: "info",
  planned: "neutral",
};

function RoadmapIcon({ status }: { status: RoadmapStatus }) {
  if (status === "complete") {
    return <CheckCircle2 className="h-4 w-4 text-accent" aria-hidden="true" />;
  }
  if (status === "active") {
    return <CircleDot className="h-4 w-4 text-info" aria-hidden="true" />;
  }
  return <Circle className="h-4 w-4 text-faint" aria-hidden="true" />;
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!isProjectSlug(slug)) notFound();

  const project = getProject(slug);
  const merit = getProjectMerit(slug);
  const distribution = getProjectDistribution(slug);
  const projectContributors = getProjectContributors(slug);
  const openTasks = getProjectOpenTasks(slug);
  const activity = getProjectActivity(slug);
  const progress = getProjectProgress(project);

  return (
    <>
      <header className="border-b border-line">
        <Container className="py-8 sm:py-12">
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-muted hover:text-accent-ink"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            All projects
          </Link>

          <div className="mt-6 grid gap-8 lg:grid-cols-[1.35fr_0.65fr] lg:items-end">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="accent">{project.category}</Badge>
                <Badge variant="neutral">{project.statusNote}</Badge>
              </div>
              <h1 className="mt-4 text-balance text-4xl font-semibold tracking-[-0.03em] text-ink sm:text-5xl">
                {project.name}
              </h1>
              <p className="mt-3 text-lg font-medium text-ink-soft">{project.tagline}</p>
              <p className="mt-3 max-w-3xl text-sm leading-7 text-muted">
                {project.description}
              </p>
              <div className="mt-5 flex flex-wrap gap-1.5">
                {project.stack.map((item) => (
                  <span
                    key={item}
                    className="border border-line bg-panel px-2 py-1 font-mono text-[10px] text-muted"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="border border-line bg-panel p-5">
              <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-muted">
                Repository
              </p>
              <p className="mt-1.5 font-mono text-xs text-ink-soft">{project.repository}</p>
              <ProgressBar value={progress} label="Roadmap progress" className="mt-5" />
              <dl className="mt-4 grid grid-cols-2 gap-4 border-t border-line pt-4">
                <div>
                  <dt className="text-[10px] uppercase tracking-[0.12em] text-muted">
                    Total merit
                  </dt>
                  <dd className="mt-1 font-mono text-sm font-semibold tabular-nums text-ink">
                    {formatInteger(merit)}
                  </dd>
                </div>
                <div>
                  <dt className="text-[10px] uppercase tracking-[0.12em] text-muted">
                    Distributable
                  </dt>
                  <dd className="mt-1 font-mono text-sm font-semibold tabular-nums text-ink">
                    {formatCents(distribution.distributableCents)}
                  </dd>
                </div>
              </dl>
              <div className="mt-4 flex flex-wrap gap-2">
                <Link
                  href={`/tasks?project=${project.slug}`}
                  className="inline-flex items-center gap-1.5 bg-accent px-3 py-2 text-xs font-semibold text-canvas hover:bg-accent-strong"
                >
                  View tasks
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <Link
                  href={`/revenue?project=${project.slug}`}
                  className="inline-flex items-center gap-1.5 border border-line-strong px-3 py-2 text-xs font-semibold text-ink hover:border-accent hover:text-accent-ink"
                >
                  Revenue model
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </header>

      <Container className="py-10 sm:py-14">
        <div className="grid gap-12 lg:grid-cols-[1.35fr_0.65fr] lg:items-start">
          <div className="space-y-12">
            <section>
              <SectionHeading eyebrow="Project overview" title="What the project is building." />
              <p className="mt-5 max-w-3xl text-sm leading-7 text-muted">
                {project.longDescription}
              </p>
              <p className="mt-4 text-xs text-muted">
                Launched {formatDate(project.launched)} · {openTasks.length} active{" "}
                {openTasks.length === 1 ? "task" : "tasks"}
              </p>
            </section>

            <section>
              <SectionHeading
                eyebrow="Roadmap"
                title="Public milestones, explicit progress."
                description="Progress is derived from completed and active phases, not from optimistic status copy."
              />
              <div className="mt-2">
                {project.roadmap.map((phase) => (
                  <div
                    key={phase.id}
                    className="grid gap-3 border-b border-line py-5 sm:grid-cols-[auto_1fr_auto] sm:items-start sm:gap-4"
                  >
                    <div className="pt-0.5">
                      <RoadmapIcon status={phase.status} />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-sm font-semibold text-ink">{phase.title}</h3>
                        <span className="font-mono text-[10px] text-faint">{phase.window}</span>
                      </div>
                      <p className="mt-1.5 text-sm leading-6 text-muted">{phase.description}</p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {phase.deliverables.map((deliverable) => (
                          <span
                            key={deliverable}
                            className="border border-line bg-panel px-1.5 py-0.5 text-[10px] text-muted"
                          >
                            {deliverable}
                          </span>
                        ))}
                      </div>
                    </div>
                    <Badge variant={roadmapVariants[phase.status]}>
                      {ROADMAP_STATUS_LABELS[phase.status]}
                    </Badge>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <SectionHeading
                eyebrow="Open tasks"
                title="Approved work with explicit rewards."
                action={{ href: `/tasks?project=${project.slug}`, label: "Open task marketplace" }}
              />
              <div className="mt-4 divide-y divide-line border border-line bg-panel">
                {openTasks.slice(0, 3).map((task) => (
                  <Link
                    key={task.id}
                    href={`/tasks?project=${project.slug}`}
                    className="group grid gap-3 p-4 hover:bg-panel-muted sm:grid-cols-[1fr_auto] sm:items-center"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-[10px] text-faint">{task.id}</span>
                        <TaskStatusBadge value={task.status} />
                        <span className="text-[10px] uppercase tracking-[0.1em] text-muted">
                          {TASK_CATEGORY_LABELS[task.category]} · {DIFFICULTY_LABELS[task.difficulty]}
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm font-medium text-ink group-hover:text-accent-ink">
                        {task.title}
                      </p>
                    </div>
                    <div className="text-left sm:text-right">
                      <p className="font-mono text-sm font-semibold tabular-nums text-ink">
                        +{formatInteger(task.meritReward)}
                      </p>
                      <p className="text-[10px] uppercase tracking-[0.12em] text-muted">merit reward</p>
                    </div>
                  </Link>
                ))}
                {openTasks.length === 0 ? (
                  <p className="p-5 text-sm text-muted">No active tasks right now.</p>
                ) : null}
              </div>
            </section>
          </div>

          <aside className="space-y-6">
            <section className="border border-line bg-panel">
              <div className="border-b border-line px-4 py-3">
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
                  Project economics
                </p>
              </div>
              <dl className="divide-y divide-line text-sm">
                <div className="flex items-center justify-between px-4 py-2.5">
                  <dt className="text-muted">Gross revenue</dt>
                  <dd className="font-mono text-xs tabular-nums text-ink">
                    {formatCents(distribution.grossCents)}
                  </dd>
                </div>
                <div className="flex items-center justify-between bg-panel-muted px-4 py-3">
                  <dt className="text-xs font-semibold text-ink">Distributable</dt>
                  <dd className="font-mono text-sm font-semibold tabular-nums text-accent-ink">
                    {formatCents(distribution.distributableCents)}
                  </dd>
                </div>
              </dl>
              <div className="border-t border-line px-4 py-3">
                <Link
                  href={`/revenue?project=${project.slug}`}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-accent-ink hover:text-accent"
                >
                  Adjust the model
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </section>

            <section className="border border-line bg-panel">
              <div className="flex items-center justify-between border-b border-line px-4 py-3">
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
                  Contributors
                </p>
                <ShieldCheck className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              </div>
              <div className="divide-y divide-line">
                {projectContributors.slice(0, 5).map((contributor) => (
                  <div key={contributor.id} className="flex items-center gap-3 px-4 py-3">
                    <Avatar
                      initials={contributor.initials}
                      name={contributor.name}
                      size="sm"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-medium text-ink">
                        {contributor.name}
                      </p>
                      <p className="truncate text-[10px] text-muted">{contributor.role}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-mono text-xs tabular-nums text-ink">
                        {formatInteger(contributor.projectMerit)}
                      </p>
                      <p className="text-[9px] uppercase tracking-[0.1em] text-muted">
                        rep {contributor.reputation}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="border-t border-line px-4 py-3">
                <Link
                  href="/contributors"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-accent-ink hover:text-accent"
                >
                  Full contributor view
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </section>

            <section className="border border-line bg-panel p-4">
              <div className="flex items-center justify-between">
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
                  Contribution activity
                </p>
                <ListChecks className="h-3.5 w-3.5 text-muted" aria-hidden="true" />
              </div>
              <div className="mt-4">
                <ActivityChart weeks={activity} />
              </div>
            </section>

            <Link
              href="/evaluations"
              className="group flex items-start gap-3 border border-line bg-panel p-4 hover:border-line-strong"
            >
              <ScanSearch className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold text-ink group-hover:text-accent-ink">
                  AI evaluations
                </p>
                <p className="mt-1 text-[11px] leading-5 text-muted">
                  See the evidence behind submissions and the human decisions that
                  followed.
                </p>
              </div>
            </Link>
          </aside>
        </div>
      </Container>
    </>
  );
}
