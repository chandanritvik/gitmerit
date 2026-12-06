import type { Metadata } from "next";

import { TaskExplorer } from "@/components/task-explorer";
import { Container, PageHeader, Stat } from "@/components/ui";
import { isProjectSlug, projects, tasks } from "@/lib/data";
import { formatInteger } from "@/lib/format";

export const metadata: Metadata = {
  title: "Task marketplace",
  description:
    "Approved bugs, features, security work and documentation tasks with explicit merit rewards and acceptance criteria.",
};

export default async function TasksPage({
  searchParams,
}: {
  searchParams: Promise<{ project?: string }>;
}) {
  const { project } = await searchParams;
  const initialProject = project && isProjectSlug(project) ? project : "all";
  const openTasks = tasks.filter((task) => task.status !== "completed");
  const totalReward = openTasks.reduce((total, task) => total + task.meritReward, 0);

  return (
    <>
      <PageHeader
        eyebrow="Task marketplace"
        title="Approved work, explicit rewards."
        description="Every task is scoped before submission. Contributors know the acceptance criteria and merit reward; maintainers know what they are reviewing."
      >
        <dl className="grid grid-cols-2 gap-x-6 gap-y-5 md:grid-cols-2">
          <Stat label="Active tasks" value={openTasks.length} hint="Open or in review" />
          <Stat label="Merit available" value={formatInteger(totalReward)} hint="Active task rewards" />
        </dl>
      </PageHeader>

      <Container className="py-10 sm:py-14">
        <TaskExplorer
          tasks={tasks}
          projects={projects.map((project) => ({ slug: project.slug, name: project.name }))}
          initialProject={initialProject}
        />

        <p className="mt-8 text-xs leading-6 text-muted">
          Multiple contributors may attempt the same task. The first accepted contribution
          earns merit; unsuccessful attempts carry no penalty.
        </p>
      </Container>
    </>
  );
}