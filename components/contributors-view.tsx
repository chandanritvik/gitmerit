"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Avatar } from "@/components/avatar";
import { LedgerTypeBadge } from "@/components/badges";
import { Badge, ProgressBar } from "@/components/ui";
import { cn } from "@/lib/cn";
import type { LeaderboardRow } from "@/lib/data";
import { formatCents, formatDateTime, formatInteger, formatPercent } from "@/lib/format";
import type { LedgerEventWithBalance } from "@/lib/types";

type Tab = "leaderboard" | "ledger";

interface Person {
  name: string;
  handle: string;
  initials: string;
}

export function ContributorsView({
  rows,
  events,
  people,
}: {
  rows: LeaderboardRow[];
  events: LedgerEventWithBalance[];
  people: Record<string, Person>;
}) {
  const [tab, setTab] = useState<Tab>("leaderboard");
  const proposed = events.filter((event) => event.type === "penalty_proposed").length;

  return (
    <div>
      <div className="flex items-center gap-1 border-b border-line">
        {(
          [
            { id: "leaderboard", label: "Leaderboard" },
            { id: "ledger", label: "Contribution ledger" },
          ] as const
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            aria-pressed={tab === item.id}
            className={cn(
              "-mb-px border-b-2 px-4 py-2.5 text-sm font-medium",
              tab === item.id
                ? "border-accent text-ink"
                : "border-transparent text-muted hover:text-ink",
            )}
          >
            {item.label}
          </button>
        ))}
      </div>

      {tab === "leaderboard" ? (
        <div>
          <div className="mt-5 overflow-x-auto border border-line bg-panel">
            <table className="w-full min-w-[760px] border-collapse text-left">
              <caption className="sr-only">
                Contributor leaderboard with merit, reputation, merit share and earnings
              </caption>
              <thead>
                <tr className="border-b border-line text-[10px] font-semibold uppercase tracking-[0.12em] text-muted">
                  <th scope="col" className="px-4 py-3 font-medium">
                    Rank
                  </th>
                  <th scope="col" className="px-4 py-3 font-medium">
                    Contributor
                  </th>
                  <th scope="col" className="px-4 py-3 text-right font-medium">
                    Verified
                  </th>
                  <th scope="col" className="px-4 py-3 text-right font-medium">
                    Merit
                  </th>
                  <th scope="col" className="px-4 py-3 font-medium">
                    Reputation
                  </th>
                  <th scope="col" className="px-4 py-3 text-right font-medium">
                    Merit share
                  </th>
                  <th scope="col" className="px-4 py-3 text-right font-medium">
                    Earnings
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {rows.map((row) => (
                  <tr key={row.contributor.id} className="hover:bg-panel-muted/60">
                    <td className="px-4 py-4">
                      <span
                        className={
                          row.rank <= 3
                            ? "inline-grid h-6 w-6 place-items-center border border-accent/30 bg-accent-soft font-mono text-[10px] font-semibold text-accent-ink"
                            : "inline-grid h-6 w-6 place-items-center border border-line font-mono text-[10px] text-muted"
                        }
                      >
                        {String(row.rank).padStart(2, "0")}
                      </span>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-3">
                        <Avatar
                          initials={row.contributor.initials}
                          name={row.contributor.name}
                          size="md"
                        />
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-ink">
                            {row.contributor.name}
                          </p>
                          <p className="text-[11px] text-muted">
                            @{row.contributor.handle} · {row.contributor.focus}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-right font-mono text-xs tabular-nums text-ink-soft">
                      {row.contributions}
                    </td>
                    <td className="px-4 py-4 text-right font-mono text-sm font-semibold tabular-nums text-ink">
                      {formatInteger(row.merit)}
                    </td>
                    <td className="px-4 py-4">
                      <div className="w-28">
                        <div className="flex items-baseline justify-between">
                          <span className="font-mono text-xs tabular-nums text-ink-soft">
                            {row.reputation}
                          </span>
                          <span className="text-[9px] uppercase tracking-[0.1em] text-faint">
                            / 100
                          </span>
                        </div>
                        <ProgressBar value={row.reputation} className="mt-1.5" />
                        <p
                          className="mt-1 truncate text-[9px] text-faint"
                          title={row.contributor.reputationNote}
                        >
                          {row.contributor.reputationNote}
                        </p>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-right font-mono text-xs tabular-nums text-ink-soft">
                      {formatPercent(row.sharePct, 1)}
                    </td>
                    <td className="px-4 py-4 text-right">
                      <p className="font-mono text-sm font-semibold tabular-nums text-ink">
                        {formatCents(row.earningsCents)}
                      </p>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-4 flex flex-col gap-2 border border-line bg-panel px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-mono text-[11px] text-muted">
              project earnings = project pool × project merit ÷ total project merit
            </p>
            <Link
              href="/revenue"
              className="inline-flex items-center gap-1 text-xs font-semibold text-accent-ink hover:text-accent"
            >
              Test the formula
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      ) : (
        <div>
          <div className="mt-5 flex flex-wrap items-center gap-2">
            <Badge variant="neutral">Chronological · oldest first</Badge>
            <Badge variant="neutral">{events.length} events</Badge>
            <Badge variant="warn">{proposed} proposed</Badge>
            <p className="text-[11px] text-muted">
              Balance = previous balance + change. Rejected attempts show a 0 change.
            </p>
          </div>

          <div className="mt-3 overflow-x-auto border border-line bg-panel">
            <table className="w-full min-w-[1000px] border-collapse text-left">
              <caption className="sr-only">
                Chronological contribution ledger with changes and contributor balances
              </caption>
              <thead>
                <tr className="border-b border-line text-[10px] font-semibold uppercase tracking-[0.12em] text-muted">
                  <th scope="col" className="px-4 py-3 font-medium">
                    Timestamp
                  </th>
                  <th scope="col" className="px-4 py-3 font-medium">
                    Event
                  </th>
                  <th scope="col" className="px-4 py-3 font-medium">
                    Contributor
                  </th>
                  <th scope="col" className="px-4 py-3 font-medium">
                    Explanation and evidence
                  </th>
                  <th scope="col" className="px-4 py-3 text-right font-medium">
                    Change
                  </th>
                  <th scope="col" className="px-4 py-3 text-right font-medium">
                    Balance
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {events.map((event) => {
                  const person = people[event.contributorId];
                  const isNegative = event.meritDelta < 0;
                  const isPositive = event.meritDelta > 0;

                  return (
                    <tr
                      key={event.id}
                      className={
                        event.type === "penalty_approved"
                          ? "bg-danger-soft/20 align-top"
                          : event.type === "penalty_proposed"
                            ? "bg-warn-soft/20 align-top"
                            : "align-top"
                      }
                    >
                      <td className="whitespace-nowrap px-4 py-4 font-mono text-[10px] tabular-nums text-muted">
                        {formatDateTime(event.at)}
                      </td>
                      <td className="px-4 py-4">
                        <LedgerTypeBadge value={event.type} />
                        <p className="mt-1.5 max-w-52 text-xs font-medium leading-5 text-ink">
                          {event.title}
                        </p>
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-2">
                          <Avatar
                            initials={person.initials}
                            name={person.name}
                            size="xs"
                          />
                          <div>
                            <p className="whitespace-nowrap text-xs font-medium text-ink">
                              {person.name}
                            </p>
                            <p className="text-[10px] text-muted">@{person.handle}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <p className="max-w-md text-xs leading-5 text-ink-soft">
                          {event.explanation}
                        </p>
                        <p className="mt-1 font-mono text-[10px] leading-4 text-faint">
                          {event.evidence}
                        </p>
                        <p className="mt-1 text-[10px] text-muted">
                          Recorded by {event.actor}
                        </p>
                      </td>
                      <td className="whitespace-nowrap px-4 py-4 text-right">
                        {isPositive || isNegative ? (
                          <span
                            className={
                              isPositive
                                ? "font-mono text-sm font-semibold tabular-nums text-accent-ink"
                                : "font-mono text-sm font-semibold tabular-nums text-danger"
                            }
                          >
                            {isPositive ? "+" : ""}
                            {formatInteger(event.meritDelta)}
                          </span>
                        ) : event.proposedDelta ? (
                          <div>
                            <span className="font-mono text-sm font-semibold tabular-nums text-warn">
                              −{formatInteger(event.proposedDelta)}
                            </span>
                            <p className="text-[9px] uppercase tracking-[0.1em] text-muted">
                              proposed
                            </p>
                          </div>
                        ) : (
                          <span className="font-mono text-sm tabular-nums text-muted">0</span>
                        )}
                      </td>
                      <td className="whitespace-nowrap px-4 py-4 text-right">
                        <span className="font-mono text-sm font-semibold tabular-nums text-ink">
                          {formatInteger(event.balanceAfter)}
                        </span>
                        <p className="text-[9px] uppercase tracking-[0.1em] text-muted">
                          after event
                        </p>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <p className="mt-4 text-xs leading-5 text-muted">
            Rejection is not punishment. Rejected submissions carry a 0 change; only
            verified abuse proceeds to a separately approved, reversible penalty.
          </p>
        </div>
      )}
    </div>
  );
}
