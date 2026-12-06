import type { Metadata } from "next";

import { ContributorsView } from "@/components/contributors-view";
import { Container, PageHeader, Stat } from "@/components/ui";
import {
  contributors,
  getLeaderboard,
  getLedgerWithBalances,
  getTotalDistributableCents,
  getTotalMerit,
} from "@/lib/data";
import { formatCents, formatInteger } from "@/lib/format";

export const metadata: Metadata = {
  title: "Contributors",
  description:
    "Contributors ranked by verified merit, with separate reputation, earnings and the append-only contribution ledger.",
};

export default function ContributorsPage() {
  const rows = getLeaderboard();
  const events = getLedgerWithBalances();
  const totalMerit = getTotalMerit();
  const totalPool = getTotalDistributableCents();
  const top = rows[0];

  const people = Object.fromEntries(
    contributors.map((contributor) => [
      contributor.id,
      {
        name: contributor.name,
        handle: contributor.handle,
        initials: contributor.initials,
      },
    ]),
  );

  return (
    <>
      <PageHeader
        eyebrow="Contributors"
        title="Merit earns a share. Reputation earns trust."
        description="Verified contribution becomes merit. Merit determines a proportional share. Reputation is a separate trust signal and never converts directly into money."
      >
        <dl className="grid grid-cols-2 gap-x-6 gap-y-5 md:grid-cols-4">
          <Stat label="Contributors" value={contributors.length} hint="With verified merit" />
          <Stat label="Total merit" value={formatInteger(totalMerit)} hint="Net ledger balance" />
          <Stat label="Revenue pool" value={formatCents(totalPool)} hint="Across three projects" />
          <Stat label="Top merit" value={formatInteger(top.merit)} hint={top.contributor.name} />
        </dl>
      </PageHeader>

      <Container className="py-10 sm:py-14">
        <ContributorsView rows={rows} events={events} people={people} />
      </Container>
    </>
  );
}
