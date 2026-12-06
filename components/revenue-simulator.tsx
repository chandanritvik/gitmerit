"use client";

import { useMemo, useState } from "react";
import { AlertTriangle, Calculator, RotateCcw, ShieldCheck } from "lucide-react";

import { Badge } from "@/components/ui";
import { calculateDistribution } from "@/lib/domain/revenue";
import { formatCents, formatInteger, formatPercent } from "@/lib/format";
import type { RevenueInputs } from "@/lib/types";

export interface RevenueScenarioContributor {
  id: string;
  name: string;
  handle: string;
  initials: string;
  points: number;
}

export interface RevenueScenario {
  slug: string;
  name: string;
  revenue: RevenueInputs;
  contributors: RevenueScenarioContributor[];
}

type NumericInputs = RevenueInputs;

function safeNumber(value: string, maximum?: number): number {
  const parsed = Number(value);
  if (!Number.isFinite(parsed)) return 0;
  const positive = Math.max(0, parsed);
  return maximum === undefined ? positive : Math.min(positive, maximum);
}

export function RevenueSimulator({
  scenarios,
  initialProject,
}: {
  scenarios: RevenueScenario[];
  initialProject: string;
}) {
  const initialScenario =
    scenarios.find((scenario) => scenario.slug === initialProject) ?? scenarios[0];

  const [slug, setSlug] = useState(initialScenario.slug);
  const [inputs, setInputs] = useState<NumericInputs>({ ...initialScenario.revenue });
  const [points, setPoints] = useState<Record<string, number>>(() =>
    Object.fromEntries(
      initialScenario.contributors.map((contributor) => [
        contributor.id,
        contributor.points,
      ]),
    ),
  );

  const scenario =
    scenarios.find((item) => item.slug === slug) ?? initialScenario;

  const distribution = useMemo(
    () =>
      calculateDistribution({
        ...inputs,
        merit: scenario.contributors.map((contributor) => ({
          id: contributor.id,
          points: points[contributor.id] ?? 0,
        })),
      }),
    [inputs, points, scenario.contributors],
  );

  const earningsTotal = distribution.lines.reduce(
    (total, line) => total + line.earningsCents,
    0,
  );

  const switchScenario = (nextSlug: string) => {
    const next = scenarios.find((item) => item.slug === nextSlug);
    if (!next) return;
    setSlug(next.slug);
    setInputs({ ...next.revenue });
    setPoints(
      Object.fromEntries(
        next.contributors.map((contributor) => [contributor.id, contributor.points]),
      ),
    );
  };

  const reset = () => {
    setInputs({ ...scenario.revenue });
    setPoints(
      Object.fromEntries(
        scenario.contributors.map((contributor) => [
          contributor.id,
          contributor.points,
        ]),
      ),
    );
  };

  const deductions = [
    { label: "Operating", cents: distribution.operatingCents, color: "bg-muted" },
    { label: "Platform", cents: distribution.platformCents, color: "bg-info" },
    { label: "Reserve", cents: distribution.reserveCents, color: "bg-warn" },
    { label: "Distributable", cents: distribution.distributableCents, color: "bg-accent" },
  ];
  const grossForBar = Math.max(
    1,
    deductions.reduce((total, item) => total + item.cents, 0),
  );

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 border border-line bg-panel px-4 py-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[10px] font-semibold uppercase tracking-[0.13em] text-muted">
            Project
          </span>
          {scenarios.map((item) => (
            <button
              key={item.slug}
              type="button"
              onClick={() => switchScenario(item.slug)}
              className={
                item.slug === slug
                  ? "border border-accent bg-accent-soft px-2.5 py-1 text-xs font-semibold text-accent-ink"
                  : "border border-line bg-canvas px-2.5 py-1 text-xs font-medium text-muted hover:border-line-strong hover:text-ink"
              }
              aria-pressed={item.slug === slug}
            >
              {item.name}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-muted hover:text-ink"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          Reset scenario
        </button>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
        <section className="border border-line bg-panel">
          <div className="flex items-center gap-2 border-b border-line px-4 py-3">
            <Calculator className="h-4 w-4 text-accent" aria-hidden="true" />
            <h2 className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
              Inputs
            </h2>
          </div>

          <div className="grid gap-4 p-4 sm:grid-cols-2">
            <label className="grid gap-1.5">
              <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted">
                Gross project revenue
              </span>
              <span className="flex h-10 items-center border border-line bg-canvas focus-within:border-accent">
                <span className="pl-3 font-mono text-xs text-muted">$</span>
                <input
                  type="number"
                  min={0}
                  step={100}
                  value={inputs.gross}
                  onChange={(event) =>
                    setInputs((current) => ({
                      ...current,
                      gross: safeNumber(event.target.value),
                    }))
                  }
                  className="h-full w-full bg-transparent px-2 font-mono text-sm tabular-nums text-ink outline-none"
                  aria-label="Gross project revenue in dollars"
                />
              </span>
            </label>

            <label className="grid gap-1.5">
              <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted">
                Operating expenses
              </span>
              <span className="flex h-10 items-center border border-line bg-canvas focus-within:border-accent">
                <span className="pl-3 font-mono text-xs text-muted">$</span>
                <input
                  type="number"
                  min={0}
                  step={100}
                  value={inputs.operatingExpenses}
                  onChange={(event) =>
                    setInputs((current) => ({
                      ...current,
                      operatingExpenses: safeNumber(event.target.value),
                    }))
                  }
                  className="h-full w-full bg-transparent px-2 font-mono text-sm tabular-nums text-ink outline-none"
                  aria-label="Operating expenses in dollars"
                />
              </span>
            </label>

            <label className="grid gap-1.5">
              <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted">
                Platform allocation
              </span>
              <span className="flex h-10 items-center border border-line bg-canvas focus-within:border-accent">
                <input
                  type="number"
                  min={0}
                  max={100}
                  step={1}
                  value={inputs.platformPct}
                  onChange={(event) =>
                    setInputs((current) => ({
                      ...current,
                      platformPct: safeNumber(event.target.value, 100),
                    }))
                  }
                  className="h-full w-full bg-transparent px-2 font-mono text-sm tabular-nums text-ink outline-none"
                  aria-label="Platform allocation percentage of gross revenue"
                />
                <span className="pr-3 font-mono text-xs text-muted">%</span>
              </span>
              <span className="text-[10px] text-faint">
                ≈ {formatCents(distribution.platformCents, true)} of gross
              </span>
            </label>

            <label className="grid gap-1.5">
              <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted">
                Project reserve
              </span>
              <span className="flex h-10 items-center border border-line bg-canvas focus-within:border-accent">
                <input
                  type="number"
                  min={0}
                  max={100}
                  step={1}
                  value={inputs.reservePct}
                  onChange={(event) =>
                    setInputs((current) => ({
                      ...current,
                      reservePct: safeNumber(event.target.value, 100),
                    }))
                  }
                  className="h-full w-full bg-transparent px-2 font-mono text-sm tabular-nums text-ink outline-none"
                  aria-label="Project reserve percentage of gross revenue"
                />
                <span className="pr-3 font-mono text-xs text-muted">%</span>
              </span>
              <span className="text-[10px] text-faint">
                ≈ {formatCents(distribution.reserveCents, true)} of gross
              </span>
            </label>
          </div>

          <div className="border-t border-line px-4 py-3">
            <p className="text-[11px] leading-5 text-muted">
              Platform allocation and reserve are percentages of gross revenue.
              Operating expenses are a fixed amount. Inputs are clamped to non-negative
              values.
            </p>
          </div>
        </section>

        <section className="border border-accent/30 bg-panel" aria-live="polite">
          <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3">
            <h2 className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
              Calculated distribution
            </h2>
          </div>

          <div className="bg-accent-soft px-5 py-5">
            <p className="text-[10px] font-semibold uppercase tracking-[0.13em] text-accent-ink">
              Distributable revenue
            </p>
            <p className="mt-1 font-mono text-3xl font-semibold tabular-nums tracking-tight text-ink sm:text-4xl">
              {formatCents(distribution.distributableCents, true)}
            </p>
            <p className="mt-1 text-[11px] text-muted">
              Gross {formatCents(distribution.grossCents, true)} − expenses and
              allocations
            </p>
          </div>

          <div className="p-4">
            <div className="flex h-2.5 w-full overflow-hidden bg-panel-muted">
              {deductions.map((item) => (
                <div
                  key={item.label}
                  className={item.color}
                  style={{ width: `${(item.cents / grossForBar) * 100}%` }}
                  title={`${item.label}: ${formatCents(item.cents, true)}`}
                />
              ))}
            </div>

            <dl className="mt-4 divide-y divide-line text-xs">
              {deductions.map((item) => (
                <div key={item.label} className="flex items-center justify-between py-2">
                  <dt className="flex items-center gap-2 text-muted">
                    <span className={`h-2 w-2 ${item.color}`} aria-hidden="true" />
                    {item.label}
                  </dt>
                  <dd className="font-mono tabular-nums text-ink">
                    {formatCents(item.cents, true)}
                  </dd>
                </div>
              ))}
              <div className="flex items-center justify-between py-2">
                <dt className="text-muted">Total eligible merit</dt>
                <dd className="font-mono tabular-nums text-ink">
                  {formatInteger(distribution.totalMerit)}
                </dd>
              </div>
            </dl>

            {distribution.warnings.length > 0 ? (
              <div className="mt-3 border border-warn/30 bg-warn-soft p-3">
                <div className="flex items-start gap-2">
                  <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-warn" aria-hidden="true" />
                  <div className="space-y-1">
                    {distribution.warnings.map((warning) => (
                      <p key={warning} className="text-[11px] leading-5 text-warn">
                        {warning}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="mt-3 flex items-start gap-2 border border-line bg-panel-muted p-3">
                <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
                <p className="text-[11px] leading-5 text-muted">
                  Earnings sum exactly to distributable revenue. No negative balances.
                </p>
              </div>
            )}
          </div>
        </section>
      </div>

      <section className="mt-5 border border-line bg-panel">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3">
          <div>
            <h2 className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
              Contributor merit inputs
            </h2>
            <p className="mt-1 text-[11px] text-muted">
              Edit eligible merit points. Shares and earnings recompute immediately.
            </p>
          </div>
          <Badge variant="neutral">
            Earnings total {formatCents(earningsTotal, true)}
          </Badge>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] border-collapse text-left">
            <caption className="sr-only">
              Contributor distribution for the selected project
            </caption>
            <thead>
              <tr className="border-b border-line text-[10px] font-semibold uppercase tracking-[0.12em] text-muted">
                <th scope="col" className="px-4 py-3 font-medium">
                  Contributor
                </th>
                <th scope="col" className="px-4 py-3 font-medium">
                  Eligible merit
                </th>
                <th scope="col" className="px-4 py-3 font-medium">
                  Share
                </th>
                <th scope="col" className="px-4 py-3 text-right font-medium">
                  Earnings
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {scenario.contributors.map((contributor) => {
                const line = distribution.lines.find(
                  (item) => item.id === contributor.id,
                );
                return (
                  <tr key={contributor.id}>
                    <td className="px-4 py-3">
                      <p className="text-sm font-medium text-ink">{contributor.name}</p>
                      <p className="text-[10px] text-muted">@{contributor.handle}</p>
                    </td>
                    <td className="px-4 py-3">
                      <input
                        type="number"
                        min={0}
                        step={10}
                        value={points[contributor.id] ?? 0}
                        onChange={(event) =>
                          setPoints((current) => ({
                            ...current,
                            [contributor.id]: Math.floor(
                              safeNumber(event.target.value),
                            ),
                          }))
                        }
                        className="h-8 w-28 border border-line bg-canvas px-2 font-mono text-sm tabular-nums text-ink outline-none focus:border-accent"
                        aria-label={`Eligible merit points for ${contributor.name}`}
                      />
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <span className="w-14 font-mono text-xs tabular-nums text-ink-soft">
                          {formatPercent(line?.sharePct ?? 0, 1)}
                        </span>
                        <div className="h-1.5 w-24 overflow-hidden bg-panel-muted">
                          <div
                            className="h-full bg-accent"
                            style={{ width: `${line?.sharePct ?? 0}%` }}
                          />
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-right font-mono text-sm font-semibold tabular-nums text-ink">
                      {formatCents(line?.earningsCents ?? 0, true)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot>
              <tr className="border-t border-line bg-panel-muted">
                <td className="px-4 py-3 text-xs font-semibold text-ink">Total</td>
                <td className="px-4 py-3 font-mono text-sm font-semibold tabular-nums text-ink">
                  {formatInteger(distribution.totalMerit)}
                </td>
                <td className="px-4 py-3 font-mono text-xs tabular-nums text-muted">
                  {distribution.totalMerit === 0 ? "—" : "100.0%"}
                </td>
                <td className="px-4 py-3 text-right font-mono text-sm font-semibold tabular-nums text-accent-ink">
                  {formatCents(earningsTotal, true)}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>

        <div className="border-t border-line px-4 py-3">
          <p className="font-mono text-[10px] leading-5 text-muted">
            earnings = distributable × contributor merit ÷ total eligible merit · rounded
            to cents by floor + largest remainder · zero total merit returns $0 earnings
          </p>
        </div>
      </section>
    </div>
  );
}