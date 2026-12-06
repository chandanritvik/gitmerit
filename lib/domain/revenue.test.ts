import assert from "node:assert/strict";
import test from "node:test";

import { calculateDistribution } from "./revenue.ts";

test("distributes revenue proportionally and preserves every cent", () => {
  const result = calculateDistribution({
    gross: 1000,
    operatingExpenses: 0,
    platformPct: 0,
    reservePct: 0,
    merit: [
      { id: "alice", points: 600 },
      { id: "bob", points: 300 },
      { id: "carol", points: 100 },
    ],
  });

  assert.equal(result.distributableCents, 100000);
  assert.equal(result.totalMerit, 1000);
  assert.deepEqual(
    result.lines.map((line) => line.earningsCents),
    [60000, 30000, 10000],
  );
  assert.equal(
    result.lines.reduce((sum, line) => sum + line.earningsCents, 0),
    result.distributableCents,
  );
});

test("handles zero total merit without dividing", () => {
  const result = calculateDistribution({
    gross: 5000,
    operatingExpenses: 1000,
    platformPct: 10,
    reservePct: 5,
    merit: [
      { id: "alice", points: 0 },
      { id: "bob", points: 0 },
    ],
  });

  assert.equal(result.hasEligibleMerit, false);
  assert.equal(result.totalMerit, 0);
  assert.ok(result.warnings.some((warning) => warning.includes("zero")));
  assert.deepEqual(
    result.lines.map((line) => line.earningsCents),
    [0, 0],
  );
  assert.ok(result.lines.every((line) => line.sharePct === 0));
});

test("handles zero revenue and zero points safely", () => {
  const result = calculateDistribution({
    gross: 0,
    operatingExpenses: 0,
    platformPct: 10,
    reservePct: 5,
    merit: [{ id: "alice", points: 100 }],
  });

  assert.equal(result.distributableCents, 0);
  assert.equal(result.lines[0].earningsCents, 0);
  assert.ok(result.warnings.length > 0);
});

test("clamps deductions that exceed gross revenue", () => {
  const result = calculateDistribution({
    gross: 1000,
    operatingExpenses: 1500,
    platformPct: 10,
    reservePct: 10,
    merit: [{ id: "alice", points: 100 }],
  });

  assert.equal(result.distributableCents, 0);
  assert.equal(result.lines[0].earningsCents, 0);
  assert.ok(result.warnings.some((warning) => warning.includes("clamped")));
});

test("clamps negative and invalid inputs", () => {
  const result = calculateDistribution({
    gross: -100,
    operatingExpenses: Number.NaN,
    platformPct: 500,
    reservePct: -20,
    merit: [
      { id: "alice", points: -50 },
      { id: "bob", points: 12.8 },
    ],
  });

  assert.equal(result.grossCents, 0);
  assert.equal(result.distributableCents, 0);
  assert.equal(result.totalMerit, 12);
  assert.deepEqual(result.lines.map((line) => line.points), [0, 12]);
});

test("largest remainder is deterministic", () => {
  const input = {
    gross: 100,
    operatingExpenses: 0,
    platformPct: 0,
    reservePct: 0,
    merit: [
      { id: "a", points: 1 },
      { id: "b", points: 1 },
      { id: "c", points: 1 },
    ],
  };

  const first = calculateDistribution(input);
  const second = calculateDistribution(input);

  assert.deepEqual(first.lines, second.lines);
  assert.deepEqual(
    first.lines.map((line) => line.earningsCents),
    [3334, 3333, 3333],
  );
  assert.equal(
    first.lines.reduce((sum, line) => sum + line.earningsCents, 0),
    10000,
  );
});

test("platform and reserve percentages are applied to gross revenue", () => {
  const result = calculateDistribution({
    gross: 10000,
    operatingExpenses: 2000,
    platformPct: 10,
    reservePct: 5,
    merit: [{ id: "alice", points: 100 }],
  });

  assert.equal(result.grossCents, 1000000);
  assert.equal(result.operatingCents, 200000);
  assert.equal(result.platformCents, 100000);
  assert.equal(result.reserveCents, 50000);
  assert.equal(result.distributableCents, 650000);
});