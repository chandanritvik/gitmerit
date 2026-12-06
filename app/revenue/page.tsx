import type { Metadata } from "next";
import { Calculator } from "lucide-react";

import { RevenueSimulator } from "@/components/revenue-simulator";
import type { RevenueScenario } from "@/components/revenue-simulator";
import { Container, PageHeader, Stat } from "@/components/ui";
import {
  getProject,
  getProjectContributors,
  getTotalDistributableCents,
  isProjectSlug,
  projects,
} from "@/lib/data";
import { formatCents } from "@/lib/format";

export const metadata: Metadata = {
  title: "Revenue simulator",
  description:
    "Adjust revenue, expenses, platform allocation, reserve and contributor merit to recompute proportional earnings.",
};

export default async function RevenuePage({
  searchParams,
}: {
  searchParams: Promise<{ project?: string }>;
}) {
  const { project } = await searchParams;
  const initialProject = project && isProjectSlug(project) ? project : "gitmerit";

  const scenarios: RevenueScenario[] = projects.map((item) => {
    const contributors = getProjectContributors(item.slug)
      .filter((contributor) => contributor.projectMerit > 0)
      .map((contributor) => ({
        id: contributor.id,
        name: contributor.name,
        handle: contributor.handle,
        initials: contributor.initials,
        points: contributor.projectMerit,
      }));

    return {
      slug: item.slug,
      name: item.name,
      revenue: getProject(item.slug).revenue,
      contributors,
    };
  });

  const totalPool = getTotalDistributableCents();

  return (
    <>
      <PageHeader
        eyebrow="Revenue simulator"
        title="Change the inputs. Watch the share recompute."
        description="A deterministic calculator for project economics. Adjust revenue, expenses, allocations and eligible merit to see how proportional distribution behaves, including zero-point and zero-revenue cases."
      >
        <dl className="grid grid-cols-2 gap-x-6 gap-y-5 md:grid-cols-2">
          <Stat label="Default pool" value={formatCents(totalPool)} hint="Across all projects" />
          <Stat label="Projects" value={scenarios.length} hint="Independent scenarios" />
        </dl>
      </PageHeader>

      <Container className="py-10 sm:py-14">
        <RevenueSimulator scenarios={scenarios} initialProject={initialProject} />

        <div className="mt-8 border border-line bg-panel p-5">
          <div className="flex items-center gap-2">
            <Calculator className="h-4 w-4 text-accent" aria-hidden="true" />
            <h2 className="text-sm font-semibold text-ink">How the calculation works</h2>
          </div>
          <div className="mt-3 grid gap-4 text-xs leading-6 text-muted md:grid-cols-2">
            <p>
              Distributable revenue starts with gross project revenue, subtracts fixed
              operating expenses, then subtracts platform and reserve percentages. The
              result is clamped to zero, never negative.
            </p>
            <p>
              Each contributor earns the pool multiplied by their eligible merit divided by
              total eligible merit. Amounts are integer cents using a deterministic
              largest-remainder rule, so earnings sum exactly to the distributable pool.
            </p>
          </div>
          <p className="mt-3 font-mono text-[11px] text-muted">
            earnings = distributable × contributor merit ÷ total eligible merit
          </p>
        </div>
      </Container>
    </>
  );
}
