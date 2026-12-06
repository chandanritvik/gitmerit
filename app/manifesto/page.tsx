import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, GitFork, ShieldCheck } from "lucide-react";

import { Badge, Container } from "@/components/ui";

export const metadata: Metadata = {
  title: "Manifesto",
  description:
    "The founding philosophy behind GitMerit: open-source software, verified contribution, human decisions and proportional reward.",
};

const beliefs = [
  {
    title: "Open source must remain open",
    body: "GitMerit exists to fund open-source work, not to enclose it. Code, contribution records and economic rules should be inspectable.",
  },
  {
    title: "Collaboration beats duplication",
    body: "Contributors should be able to improve one excellent product instead of maintaining thousands of mediocre alternatives.",
  },
  {
    title: "Contribution must be verified",
    body: "Rewards follow evidence: merged code, reviewed design, tests, documentation and other assessable work.",
  },
  {
    title: "AI should advise, not rule",
    body: "AI can read more, faster, and surface issues humans miss. It is also fallible, biased and manipulable. Final authority stays with accountable humans.",
  },
  {
    title: "Fairness requires transparency",
    body: "Scoring rules, merit balances, penalties and distributions must be explainable and reproducible.",
  },
  {
    title: "Failure is part of contribution",
    body: "A sincere attempt that does not succeed should not be punished. Only verified abuse, deliberate harm or clearly unnecessary submissions justify penalties.",
  },
  {
    title: "Earned rights are not confiscated by machines",
    body: "AI may flag abuse. It may never silently seize merit, revenue or standing.",
  },
  {
    title: "The economy is an experiment",
    body: "No formula is sacred. The community should be able to propose, test and adopt alternatives.",
  },
  {
    title: "Forkability is a feature",
    body: "Anyone may fork the code, the rules or the concept. Exit rights keep the system honest.",
  },
  {
    title: "Simplicity first",
    body: "A small, understandable reference implementation is more valuable than a platform-shaped illusion.",
  },
];

export default function ManifestoPage() {
  return (
    <>
      <header className="border-b border-line">
        <Container className="py-12 sm:py-16">
          <div className="max-w-4xl">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="accent">Founding philosophy</Badge>
              <Badge variant="neutral">V0.1 · documentation phase</Badge>
            </div>
            <h1 className="mt-5 text-balance text-4xl font-semibold leading-[1.05] tracking-[-0.03em] text-ink sm:text-6xl">
              Your contribution.
              <span className="block text-accent">Your share.</span>
            </h1>
            <p className="mt-6 max-w-3xl text-pretty text-base leading-8 text-muted sm:text-lg">
              GitMerit is an open-source project for a merit-based,
              AI-assisted software development economy. Contributors collaborate on
              shared products, AI helps evaluate the work, humans decide, and
              distributable revenue is shared proportionally among verified
              contributors.
            </p>
            <p className="mt-4 text-sm leading-7 text-muted">
              This is a manifesto, not a contract. It describes the principles we
              intend to test, not a guaranteed financial system.
            </p>
          </div>
        </Container>
      </header>

      <Container className="py-12 sm:py-16">
        <div className="grid gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:items-start">
          <aside className="lg:sticky lg:top-24">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">
              Why we are building this
            </p>
            <p className="mt-4 text-sm leading-7 text-muted">
              Open source is one of the most productive forms of human collaboration
              ever created. It is also structurally underfunded. The people who
              maintain critical infrastructure often receive little more than
              gratitude while companies built on their work capture most of the
              value.
            </p>
            <p className="mt-4 text-sm leading-7 text-muted">
              At the same time, enormous energy is spent rebuilding the same
              applications because contribution to someone else&apos;s project rarely
              leads to recognition or income.
            </p>
            <div className="mt-6 border-l-2 border-accent pl-4">
              <p className="text-sm font-medium leading-6 text-ink">
                What if the best way to earn from software was to make shared
                software better?
              </p>
            </div>
            <div className="mt-8 flex flex-col gap-2">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 text-sm font-medium text-accent-ink hover:text-accent"
              >
                Explore the projects
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/evaluations"
                className="inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-accent-ink"
              >
                See AI evidence and human decisions
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </aside>

          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              What we believe
            </h2>
            <div className="mt-6 grid gap-px border border-line bg-line sm:grid-cols-2">
              {beliefs.map((belief, index) => (
                <article key={belief.title} className="bg-panel p-5">
                  <span className="font-mono text-[10px] font-semibold text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-2 text-sm font-semibold text-ink">{belief.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-muted">{belief.body}</p>
                </article>
              ))}
            </div>

            <section className="mt-12">
              <h2 className="text-2xl font-semibold tracking-tight text-ink">
                The long-term vision
              </h2>
              <div className="mt-4 space-y-4 text-sm leading-7 text-muted">
                <p>
                  A contributor finds a project, claims an approved task and submits a
                  pull request. An AI reviewer examines the change against the task and
                  the codebase, producing structured scores, reasoning and evidence. A
                  maintainer reviews that assessment and makes the decision. Accepted
                  work earns merit. Merit determines standing, review priority and a
                  proportional share of distributable revenue.
                </p>
                <p>
                  Revenue comes from services around free software: managed hosting,
                  cloud infrastructure, sponsored development, paid computation,
                  support and training. The software remains free. The economy grows
                  around it.
                </p>
                <p>
                  Over time, the system could support many projects, portable
                  contribution histories, community governance, appeals and
                  independent implementations of the same economic protocol. None of
                  that is required today. The current product only needs to show that
                  the loop can work honestly.
                </p>
              </div>
            </section>

            <section className="mt-12 grid gap-5 sm:grid-cols-2">
              <div className="border border-line bg-panel p-5">
                <ShieldCheck className="h-5 w-5 text-accent" aria-hidden="true" />
                <h2 className="mt-3 text-base font-semibold text-ink">
                  What GitMerit is not
                </h2>
                <ul className="mt-3 space-y-2 text-sm leading-6 text-muted">
                  <li>Not a GitHub replacement.</li>
                  <li>Not a commercial platform or guaranteed income.</li>
                  <li>Not a blockchain, token or cryptocurrency project.</li>
                  <li>Not a payment processor or AI autocracy.</li>
                  <li>Not a claim that contribution can be measured perfectly.</li>
                </ul>
              </div>
              <div className="border border-line bg-panel p-5">
                <GitFork className="h-5 w-5 text-accent" aria-hidden="true" />
                <h2 className="mt-3 text-base font-semibold text-ink">
                  Forkable by design
                </h2>
                <p className="mt-3 text-sm leading-6 text-muted">
                  The community must be free to fork, improve or independently
                  implement this concept. A healthy ecosystem may contain multiple
                  implementations, competing scoring policies and different revenue
                  models. The protocol matters more than any single instance.
                </p>
              </div>
            </section>

            <section className="mt-12 border-t border-line pt-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
                The standard we hold ourselves to
              </p>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-ink-soft">
                Every feature should help people build better shared software, reward
                real contribution without punishing honest failure, and remain
                understandable enough to challenge. If it cannot do those things, it
                does not belong in the product.
              </p>
              <p className="mt-6 font-mono text-xs uppercase tracking-[0.16em] text-accent-ink">
                Your contribution. Your share.
              </p>
            </section>
          </div>
        </div>
      </Container>
    </>
  );
}