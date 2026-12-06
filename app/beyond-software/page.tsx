import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Archive,
  Bot,
  Coins,
  Cpu,
  Database,
  FlaskConical,
  GraduationCap,
  Languages,
  Map,
  Newspaper,
  Palette,
  ShieldCheck,
  UserCheck,
  Wrench,
} from "lucide-react";

import { Badge, Container, PageHeader, SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "Beyond software",
  description:
    "The GitMerit contribution model applies wherever shared work needs expert review, verifiable merit and proportional reward.",
};

const loop = [
  {
    step: "01",
    title: "Contribution",
    description: "Someone improves a shared body of work.",
    icon: Coins,
  },
  {
    step: "02",
    title: "AI evidence",
    description: "A structured review surfaces strengths, problems and sources.",
    icon: Bot,
  },
  {
    step: "03",
    title: "Human decision",
    description: "A domain expert accepts, rejects or requests changes.",
    icon: UserCheck,
  },
  {
    step: "04",
    title: "Merit",
    description: "Accepted work earns an auditable record of value.",
    icon: ShieldCheck,
  },
  {
    step: "05",
    title: "Revenue",
    description: "Distributable revenue follows verified merit.",
    icon: Coins,
  },
];

const fields = [
  {
    name: "Research & science",
    icon: FlaskConical,
    contributes: "Replications, datasets, methods, analysis code and peer review.",
    verifies: "Domain reviewers check methods, reproducibility and evidence.",
    earns: "Grants, lab services, sponsored research and support.",
    note: "Merit follows verified contribution, not citation count.",
  },
  {
    name: "Design & creative work",
    icon: Palette,
    contributes: "Design systems, accessibility audits, prototypes and documentation.",
    verifies: "Design review, usability testing and accessibility checks.",
    earns: "Sponsorship, hosted tools, training and support.",
    note: "Craft is reviewed by people who understand the work.",
  },
  {
    name: "Education & learning",
    icon: GraduationCap,
    contributes: "Lessons, exercises, translations, accessibility fixes and curricula.",
    verifies: "Educator review, learner testing and subject checks.",
    earns: "Hosted classrooms, training, institutional support and services.",
    note: "Open curriculum stays free; services fund the work.",
  },
  {
    name: "Data & public information",
    icon: Database,
    contributes: "Datasets, cleaning, documentation, validation and translations.",
    verifies: "Provenance checks, domain review and reproducibility.",
    earns: "Hosting, APIs, support contracts and stewardship.",
    note: "Audit trails make shared data trustworthy.",
  },
  {
    name: "Media & publishing",
    icon: Newspaper,
    contributes: "Investigations, fact-checks, translations, archives and editing.",
    verifies: "Editorial review, source checks and visible corrections.",
    earns: "Sponsorship, syndication, events and membership.",
    note: "Corrections are recorded, not silently rewritten.",
  },
  {
    name: "Hardware & engineering",
    icon: Cpu,
    contributes: "Designs, test fixtures, safety reviews, documentation and tooling.",
    verifies: "Engineering review, test results and certification.",
    earns: "Manufacturing services, support and certification.",
    note: "Open designs stay open; services sustain the work.",
  },
];

const alsoFits = [
  { label: "Translation", icon: Languages },
  { label: "Open standards", icon: ShieldCheck },
  { label: "Civic mapping", icon: Map },
  { label: "Public archives", icon: Archive },
  { label: "Community moderation", icon: UserCheck },
  { label: "Technical documentation", icon: Wrench },
];

const realWorld = [
  {
    field: "Research & science",
    examples: ["arXiv", "OpenAlex", "SciPy"],
    reviewed: "Moderators, maintainers and domain peer reviewers.",
    funded: "Grants, institutions and sponsorships.",
  },
  {
    field: "Design & creative work",
    examples: ["GOV.UK Design System", "Material Design", "Carbon Design System"],
    reviewed: "Design system maintainers, accessibility specialists and user research.",
    funded: "Sponsorship, hosted tooling and support.",
  },
  {
    field: "Education & learning",
    examples: ["OpenStax", "Wikibooks", "Khan Academy"],
    reviewed: "Educators, subject experts and learner testing.",
    funded: "Foundations, institutional support and donations.",
  },
  {
    field: "Data & public information",
    examples: ["OpenStreetMap", "Wikidata", "Our World in Data"],
    reviewed: "Community validators, domain experts and provenance checks.",
    funded: "Grants, hosting, APIs and stewardship.",
  },
  {
    field: "Media & publishing",
    examples: ["Wikipedia", "ProPublica", "Internet Archive"],
    reviewed: "Editors, fact-checkers and source verification.",
    funded: "Membership, donations and syndication.",
  },
  {
    field: "Hardware & engineering",
    examples: ["Arduino", "RepRap", "BeagleBone"],
    reviewed: "Engineers, test results and safety reviews.",
    funded: "Manufacturing services, support and certification.",
  },
];

export default function BeyondSoftwarePage() {
  return (
    <>
      <PageHeader
        eyebrow="Beyond software"
        title="The same contribution loop works wherever shared work creates value."
        description="GitMerit is not limited to code. Any field with shared work, expert review and distributable value can use the same model: verified contribution, human decisions, auditable merit and proportional reward."
      >
        <div className="flex flex-wrap gap-2 text-xs text-muted">
          <span className="border border-line bg-panel px-2 py-1">Research</span>
          <span className="border border-line bg-panel px-2 py-1">Design</span>
          <span className="border border-line bg-panel px-2 py-1">Education</span>
          <span className="border border-line bg-panel px-2 py-1">Data</span>
          <span className="border border-line bg-panel px-2 py-1">Media</span>
          <span className="border border-line bg-panel px-2 py-1">Hardware</span>
        </div>
      </PageHeader>

      <Container className="py-10 sm:py-14">
        <section>
          <SectionHeading
            eyebrow="The loop is domain-agnostic"
            title="One model. Different kinds of work."
            description="Only the subject matter changes. The structure stays the same, so contribution records and payouts remain comparable across fields."
          />
          <div className="mt-8 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
            {loop.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.step} className="bg-panel p-5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] font-semibold text-accent">
                      {item.step}
                    </span>
                    <Icon className="h-4 w-4 text-muted" aria-hidden="true" />
                  </div>
                  <h3 className="mt-3 text-sm font-semibold text-ink">{item.title}</h3>
                  <p className="mt-1.5 text-xs leading-5 text-muted">{item.description}</p>
                </div>
              );
            })}
          </div>
        </section>

        <section className="mt-14">
          <SectionHeading
            eyebrow="Applied to other fields"
            title="The same questions, asked in different domains."
            description="What counts as a valuable contribution, who is qualified to review it, and which services can fund the shared work."
          />
          <div className="mt-8 grid gap-5 lg:grid-cols-2">
            {fields.map((field) => {
              const Icon = field.icon;
              return (
                <article key={field.name} className="border border-line bg-panel p-5 sm:p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span className="grid h-9 w-9 place-items-center border border-accent/25 bg-accent-soft text-accent-ink">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <h3 className="text-lg font-semibold tracking-tight text-ink">
                        {field.name}
                      </h3>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
                  </div>

                  <dl className="mt-5 space-y-3 text-sm leading-6">
                    <div>
                      <dt className="text-[10px] font-semibold uppercase tracking-[0.13em] text-muted">
                        Contribute
                      </dt>
                      <dd className="mt-0.5 text-ink-soft">{field.contributes}</dd>
                    </div>
                    <div>
                      <dt className="text-[10px] font-semibold uppercase tracking-[0.13em] text-muted">
                        Verified by
                      </dt>
                      <dd className="mt-0.5 text-ink-soft">{field.verifies}</dd>
                    </div>
                    <div>
                      <dt className="text-[10px] font-semibold uppercase tracking-[0.13em] text-muted">
                        Earns from
                      </dt>
                      <dd className="mt-0.5 text-ink-soft">{field.earns}</dd>
                    </div>
                  </dl>

                  <p className="mt-5 border-t border-line pt-3 text-xs leading-5 text-accent-ink">
                    {field.note}
                  </p>
                </article>
              );
            })}
          </div>
        </section>

        <section className="mt-14">
          <SectionHeading
            eyebrow="Real-world analogues"
            title="Not hypothetical: the contribution loop already runs at scale."
            description="Real initiatives already coordinate community contribution and expert review across every field below. Most are funded by grants, donations or sponsorship rather than proportional revenue — GitMerit proposes adding auditable merit and distribution on top."
          />
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {realWorld.map((item) => (
              <article key={item.field} className="border border-line bg-panel p-5">
                <h3 className="text-sm font-semibold tracking-tight text-ink">
                  {item.field}
                </h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {item.examples.map((example) => (
                    <li
                      key={example}
                      className="border border-line bg-canvas px-2 py-1 text-xs font-medium text-ink-soft"
                    >
                      {example}
                    </li>
                  ))}
                </ul>
                <dl className="mt-4 space-y-2 text-xs leading-5">
                  <div>
                    <dt className="text-[10px] font-semibold uppercase tracking-[0.13em] text-muted">
                      Reviewed by
                    </dt>
                    <dd className="text-ink-soft">{item.reviewed}</dd>
                  </div>
                  <div>
                    <dt className="text-[10px] font-semibold uppercase tracking-[0.13em] text-muted">
                      Funded by
                    </dt>
                    <dd className="text-ink-soft">{item.funded}</dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
          <p className="mt-4 text-xs leading-5 text-muted">
            These are real projects with real review processes. They are cited as
            examples, not as participants in this demo, and are not affiliated with
            GitMerit.
          </p>
        </section>

        <section className="mt-14">
          <SectionHeading
            eyebrow="Also a strong fit"
            title="Anywhere contribution is real but hard to value."
            description="The model is not tied to a single industry. These are natural next domains."
          />
          <div className="mt-6 flex flex-wrap gap-2">
            {alsoFits.map((item) => {
              const Icon = item.icon;
              return (
                <span
                  key={item.label}
                  className="inline-flex items-center gap-2 border border-line bg-panel px-3 py-2 text-xs font-medium text-ink-soft"
                >
                  <Icon className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  {item.label}
                </span>
              );
            })}
          </div>
        </section>

        <section className="mt-14 grid gap-px border border-line bg-line lg:grid-cols-2">
          <div className="bg-panel p-6">
            <Badge variant="accent">What stays the same</Badge>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-muted">
              <li>Shared work stays openly available.</li>
              <li>AI provides evidence, not authority.</li>
              <li>Domain experts make the final decision.</li>
              <li>Merit is append-only and auditable.</li>
              <li>Revenue follows verified contribution.</li>
            </ul>
          </div>
          <div className="bg-panel p-6">
            <Badge variant="neutral">What changes by field</Badge>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-muted">
              <li>What counts as a valuable contribution.</li>
              <li>Who is qualified to review the work.</li>
              <li>Which evidence is credible.</li>
              <li>Where sustainable revenue comes from.</li>
              <li>Which risks and regulations apply.</li>
            </ul>
          </div>
        </section>

        <section className="mt-14 border border-line bg-panel p-6 sm:p-8">
          <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-accent">
                Start with software
              </p>
              <h2 className="mt-2 text-balance text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                The first proof is code. The model is bigger.
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
                Software is simply the first domain with enough public contribution data
                to test the loop end to end. The same structure can extend to any field
                where people create shared value.
              </p>
            </div>
            <div className="flex flex-col gap-2 sm:flex-row">
              <Link
                href="/projects"
                className="inline-flex items-center justify-center gap-2 bg-accent px-4 py-2.5 text-sm font-semibold text-canvas hover:bg-accent-strong"
              >
                Explore projects
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/manifesto"
                className="inline-flex items-center justify-center gap-2 border border-line-strong bg-canvas px-4 py-2.5 text-sm font-semibold text-ink hover:border-accent hover:text-accent-ink"
              >
                Read the manifesto
              </Link>
            </div>
          </div>
        </section>
      </Container>
    </>
  );
}
