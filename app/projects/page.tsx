import type { Metadata } from "next";

import { ProjectCard } from "@/components/project-card";
import { Container, PageHeader } from "@/components/ui";
import { projects } from "@/lib/data";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Three open-source projects demonstrating shared tasks, verified merit and proportional revenue.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Project discovery"
        title="Shared products, not competing clones."
        description="Three projects demonstrate the same contribution model at different scales. Each has a public roadmap, approved tasks, verified contributors and a revenue pool."
      >
        <div className="flex flex-wrap gap-2 text-xs text-muted">
          <span className="border border-line bg-panel px-2 py-1">Shared products</span>
          <span className="border border-line bg-panel px-2 py-1">One shared ledger model</span>
          <span className="border border-line bg-panel px-2 py-1">Transparent revenue</span>
        </div>
      </PageHeader>

      <Container className="py-10 sm:py-14">
        <div className="grid gap-5 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </Container>
    </>
  );
}
