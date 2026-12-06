import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Coins,
  GitPullRequest,
  ListChecks,
  PieChart,
  ScanSearch,
  ShieldCheck,
  UserCheck,
} from "lucide-react";

import { Badge, Container, SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "Your contribution. Your share.",
};

const loop = [
  {
    step: "01",
    title: "Approved task",
    description: "Maintainers scope the work and set an explicit merit reward.",
    icon: ListChecks,
  },
  {
    step: "02",
    title: "Pull request",
    description: "A contributor submits a revision tied to the task.",
    icon: GitPullRequest,
  },
  {
    step: "03",
    title: "AI evidence",
    description: "Scores, reasoning and concerns are produced as advice.",
    icon: Bot,
  },
  {
    step: "04",
    title: "Human decision",
    description: "A maintainer accepts, rejects or requests changes.",
    icon: UserCheck,
  },
  {
    step: "05",
    title: "Merit and share",
    description: "Accepted work earns merit and a proportional payout.",
    icon: PieChart,
  },
];

const explore = [
  {
    href: "/projects",
    title: "Projects",
    description: "Three products with roadmaps, tasks and economics.",
    icon: Coins,
  },
  {
    href: "/tasks",
    title: "Tasks",
    description: "Approved work with acceptance criteria and merit rewards.",
    icon: ListChecks,
  },
  {
    href: "/evaluations",
    title: "Evaluations",
    description: "Five AI assessments beside the human decisions that followed.",
    icon: ScanSearch,
  },
  {
    href: "/contributors",
    title: "Contributors",
    description: "Merit, reputation, earnings and the full ledger.",
    icon: UserCheck,
  },
  {
    href: "/revenue",
    title: "Revenue",
    description: "Change the inputs and watch the distribution recompute.",
    icon: PieChart,
  },
];

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-line">
        <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <Container className="relative">
          <div className="grid gap-12 py-14 sm:py-18 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:py-24">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="accent">Open-source economy · V0.1</Badge>
                <span className="text-[11px] uppercase tracking-[0.14em] text-muted">
                  Verified contribution
                </span>
              </div>
              <h1 className="mt-5 max-w-3xl text-balance text-4xl font-semibold leading-[1.04] tracking-[-0.035em] text-ink sm:text-6xl">
                Build one excellent product.
                <span className="block text-accent">Share the value you create.</span>
              </h1>
              <p className="mt-6 max-w-2xl text-pretty text-base leading-7 text-muted sm:text-lg sm:leading-8">
                GitMerit is an open-source economy for merit-based software development.
                Contributors improve shared products, AI helps verify the work, humans
                make the decision, and revenue is shared by verified contribution.
              </p>
              <p className="mt-3 font-mono text-xs uppercase tracking-[0.16em] text-accent-ink">
                Your contribution. Your share.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/projects"
                  className="inline-flex items-center justify-center gap-2 bg-accent px-5 py-3 text-sm font-semibold text-canvas hover:bg-accent-strong"
                >
                  Explore projects
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/manifesto"
                  className="inline-flex items-center justify-center gap-2 border border-line-strong bg-panel px-5 py-3 text-sm font-semibold text-ink hover:border-accent hover:text-accent-ink"
                >
                  Read the manifesto
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="border border-line bg-panel">
              <div className="flex items-center justify-between border-b border-line px-5 py-4">
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">
                  The contribution loop
                </p>
                <Badge variant="neutral">5 steps</Badge>
              </div>
              <ol className="divide-y divide-line">
                {loop.map((item) => {
                  const Icon = item.icon;
                  return (
                    <li key={item.step} className="flex gap-3 px-5 py-3.5">
                      <span className="mt-0.5 font-mono text-[10px] font-semibold text-accent">
                        {item.step}
                      </span>
                      <Icon className="mt-0.5 h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
                      <div>
                        <p className="text-sm font-semibold text-ink">{item.title}</p>
                        <p className="mt-0.5 text-xs leading-5 text-muted">
                          {item.description}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ol>
              <div className="flex items-start gap-2 border-t border-line bg-panel-muted px-5 py-3.5">
                <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
                <p className="text-[11px] leading-5 text-muted">
                  AI provides evidence and a recommendation. People make the final
                  decision. No contributor code is executed.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-b border-line py-10 sm:py-12">
        <Container>
          <div className="border border-accent/30 bg-accent-soft p-6 sm:p-8">
            <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">
                  Beyond software
                </p>
                <h2 className="mt-2 text-balance text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                  The same model works beyond code.
                </h2>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-ink-soft">
                  Research, design, education, data, media and hardware share the same
                  problem: valuable contribution is real but hard to value. GitMerit&apos;s
                  loop applies wherever work is shared, reviewed and funded.
                </p>
              </div>
              <Link
                href="/beyond-software"
                className="inline-flex items-center justify-center gap-2 bg-accent px-5 py-3 text-sm font-semibold text-canvas hover:bg-accent-strong"
              >
                See how it applies
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              {["Research", "Design", "Education", "Data", "Media", "Hardware"].map(
                (field) => (
                  <span
                    key={field}
                    className="border border-accent/20 bg-panel/70 px-2 py-1 text-[11px] font-medium text-accent-ink"
                  >
                    {field}
                  </span>
                ),
              )}
            </div>
          </div>
        </Container>
      </section>

      <section className="border-b border-line py-14 sm:py-18">
        <Container>
          <SectionHeading
            eyebrow="Explore GitMerit"
            title="Follow one contribution from task to share."
            description="Each area is a different view of the same shared ledger, so the numbers reconcile across the site."
          />
          <div className="mt-8 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {explore.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group bg-panel p-5 hover:bg-panel-muted"
                >
                  <div className="flex items-start justify-between gap-3">
                    <Icon className="h-5 w-5 text-accent" aria-hidden="true" />
                    <ArrowUpRight
                      className="h-4 w-4 text-muted group-hover:text-accent"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-ink">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-6 text-muted">{item.description}</p>
                </Link>
              );
            })}
          </div>
        </Container>
      </section>
    </>
  );
}
