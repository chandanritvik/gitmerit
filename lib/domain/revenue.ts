export interface MeritInput {
  id: string;
  points: number;
}

export interface DistributionInput {
  gross: number;
  operatingExpenses: number;
  platformPct: number;
  reservePct: number;
  merit: readonly MeritInput[];
}

export interface DistributionLine {
  id: string;
  points: number;
  sharePct: number;
  earningsCents: number;
}

export interface DistributionResult {
  grossCents: number;
  operatingCents: number;
  platformCents: number;
  reserveCents: number;
  distributableCents: number;
  totalMerit: number;
  lines: DistributionLine[];
  warnings: string[];
  hasEligibleMerit: boolean;
}

const toCents = (dollars: number): number => {
  if (!Number.isFinite(dollars)) return 0;
  return Math.max(0, Math.round(dollars * 100));
};

const toPercent = (value: number): number => {
  if (!Number.isFinite(value)) return 0;
  return Math.min(Math.max(value, 0), 100);
};

const toPoints = (value: number): number => {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.floor(value));
};

/**
 * Deterministic revenue distribution.
 *
 * - Dollars are converted to integer cents.
 * - Platform allocation and reserve are percentages of gross revenue.
 * - Distributable revenue can never be negative.
 * - Earnings use floor + largest-remainder so the lines sum exactly.
 * - Zero total merit returns zero earnings without dividing.
 */
export function calculateDistribution(input: DistributionInput): DistributionResult {
  const grossCents = toCents(input.gross);
  const operatingCents = toCents(input.operatingExpenses);
  const platformCents = Math.round((grossCents * toPercent(input.platformPct)) / 100);
  const reserveCents = Math.round((grossCents * toPercent(input.reservePct)) / 100);
  const distributableCents = Math.max(
    0,
    grossCents - operatingCents - platformCents - reserveCents,
  );

  const merit = input.merit.map((entry) => ({
    id: entry.id,
    points: toPoints(entry.points),
  }));
  const totalMerit = merit.reduce((sum, entry) => sum + entry.points, 0);
  const warnings: string[] = [];

  if (grossCents === 0) {
    warnings.push("Gross revenue is zero, so there is nothing to distribute.");
  }

  if (operatingCents + platformCents + reserveCents > grossCents) {
    warnings.push(
      "Expenses and allocations exceed gross revenue. Distributable revenue is clamped to $0.",
    );
  }

  if (totalMerit === 0) {
    warnings.push(
      "Total eligible merit is zero. No division is performed and every earning is $0.",
    );
  }

  if (distributableCents === 0) {
    return {
      grossCents,
      operatingCents,
      platformCents,
      reserveCents,
      distributableCents: 0,
      totalMerit,
      lines: merit.map((entry) => ({
        id: entry.id,
        points: entry.points,
        sharePct: totalMerit === 0 ? 0 : (entry.points / totalMerit) * 100,
        earningsCents: 0,
      })),
      warnings,
      hasEligibleMerit: totalMerit > 0,
    };
  }

  if (totalMerit === 0) {
    return {
      grossCents,
      operatingCents,
      platformCents,
      reserveCents,
      distributableCents,
      totalMerit: 0,
      lines: merit.map((entry) => ({
        id: entry.id,
        points: entry.points,
        sharePct: 0,
        earningsCents: 0,
      })),
      warnings,
      hasEligibleMerit: false,
    };
  }

  const exact = merit.map((entry, index) => {
    const numerator = distributableCents * entry.points;
    return {
      ...entry,
      index,
      floor: Math.floor(numerator / totalMerit),
      remainder: numerator % totalMerit,
    };
  });

  const allocated = exact.reduce((sum, entry) => sum + entry.floor, 0);
  const centsLeft = distributableCents - allocated;
  const byRemainder = [...exact].sort((a, b) => {
    if (b.remainder !== a.remainder) return b.remainder - a.remainder;
    return a.index - b.index;
  });
  const bonus = new Set(byRemainder.slice(0, centsLeft).map((entry) => entry.index));

  const lines = exact.map((entry) => ({
    id: entry.id,
    points: entry.points,
    sharePct: (entry.points / totalMerit) * 100,
    earningsCents: entry.floor + (bonus.has(entry.index) ? 1 : 0),
  }));

  return {
    grossCents,
    operatingCents,
    platformCents,
    reserveCents,
    distributableCents,
    totalMerit,
    lines,
    warnings,
    hasEligibleMerit: true,
  };
}