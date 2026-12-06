import type { DimensionId, Evaluation, EvaluationCriterion } from "@/lib/types";

const d = (
  dimensionId: DimensionId,
  score: number,
  reasoning: string,
  evidence: string[],
): EvaluationCriterion => ({ dimensionId, score, reasoning, evidence });

export const evaluations: Evaluation[] = [
  {
    id: "eval-merit-ledger",
    scenario: "excellent",
    scenarioLabel: "Excellent contribution",
    projectSlug: "gitmerit",
    contributorId: "maya-chen",
    taskId: "GM-101",
    prNumber: 142,
    prTitle: "Make merit ledger entries append-only",
    prSummary:
      "Replaces mutable balance updates with append-only events and adds compensating corrections.",
    revision: "8f3a1c2",
    model: "deepseek/deepseek-chat",
    createdAt: "2026-10-14T08:40:00Z",
    confidence: 0.91,
    recommendation: "accept",
    summary:
      "A focused implementation that matches the task, strengthens auditability and covers the important failure modes. Documentation has a minor gap but does not block acceptance.",
    dimensions: [
      d("task_relevance", 5, "The diff is limited to ledger events, corrections and duplicate protection.", [
        "src/ledger/events.ts",
        "src/ledger/corrections.ts",
      ]),
      d("functional_correctness", 5, "Append-only constraints and compensating entries behave correctly in the supplied tests.", [
        "tests/ledger.test.ts:44-188",
      ]),
      d("architecture_compatibility", 5, "The ledger remains a pure domain module and does not reach into UI or persistence code.", [
        "src/ledger/service.ts",
      ]),
      d("maintainability", 5, "Small functions, explicit event types and no hidden mutation paths.", [
        "src/ledger/events.ts:1-120",
      ]),
      d("unnecessary_complexity", 4, "The design is appropriately small; one helper duplicates an existing assertion.", [
        "tests/ledger.test.ts:201",
      ]),
      d("regression_risk", 5, "Existing read paths are preserved and covered by characterisation tests.", [
        "tests/ledger-compat.test.ts",
      ]),
      d("security", 5, "No external input, secrets or authorization decisions are introduced.", [
        "src/ledger/",
      ]),
      d("performance", 4, "Linear event scans are fine at current scale; no index plan is documented.", [
        "src/ledger/query.ts:16-48",
      ]),
      d("test_coverage", 5, "Duplicate awards, reversals and illegal mutations all have tests.", [
        "tests/ledger.test.ts",
      ]),
      d("documentation", 4, "The PR explains the model well; a migration note for seeded ledgers is missing.", [
        "PR description",
      ]),
    ],
    problems: [
      {
        severity: "low",
        category: "Documentation",
        description: "No note explains how existing balances are replayed into the new event model.",
        evidence: "PR description · Migration section absent",
      },
      {
        severity: "low",
        category: "Complexity",
        description: "One assertion helper repeats an existing test utility.",
        evidence: "tests/ledger.test.ts:201",
      },
    ],
    limitations: [
      "Review used a bounded diff; generated lockfiles were skipped.",
      "No contributor code was executed during evaluation.",
      "Correctness evidence comes from the submitted tests and static inspection.",
    ],
    decision: {
      status: "approved",
      decidedBy: "Jonas Weber",
      decidedAt: "2026-10-14T09:10:00Z",
      rationale:
        "Verified the append-only boundary, duplicate protection and compensating-entry behavior. Documentation gap noted for follow-up, not blocking.",
      outcome: "+900 merit · task GM-101 · PR #142 accepted",
    },
    relatedLedgerEventIds: ["evt-001", "evt-002"],
  },
  {
    id: "eval-render-queue",
    scenario: "minor",
    scenarioLabel: "Useful minor fix",
    projectSlug: "cutline",
    contributorId: "priya-nair",
    taskId: "VID-303",
    prNumber: 349,
    prTitle: "Move preview rendering to a cancellable worker queue",
    prSummary:
      "Keeps timeline interaction responsive by moving preview work to a bounded background queue.",
    revision: "cb2d77a",
    model: "deepseek/deepseek-chat",
    createdAt: "2026-12-01T15:20:00Z",
    confidence: 0.82,
    recommendation: "accept",
    summary:
      "A small, useful change with correct cancellation handling and no security concerns. Test depth is modest and the low-memory path is not benchmarked, so follow-up is advisable.",
    dimensions: [
      d("task_relevance", 5, "Directly implements the approved background render queue task.", [
        "src/render/queue.ts",
      ]),
      d("functional_correctness", 4, "Cancellation and queue state are correct; one low-memory branch is untested.", [
        "src/render/queue.ts:55-133",
      ]),
      d("architecture_compatibility", 4, "Fits the existing worker abstraction without changing the public timeline API.", [
        "src/render/worker.ts",
      ]),
      d("maintainability", 4, "Clear state names and small handlers; queue logging is slightly repetitive.", [
        "src/render/queue.ts:12-49",
      ]),
      d("unnecessary_complexity", 3, "One priority concept is introduced but not yet used by callers.", [
        "src/render/queue.ts:88",
      ]),
      d("regression_risk", 4, "Existing synchronous path remains as a fallback and is covered.", [
        "tests/render/fallback.test.ts",
      ]),
      d("security", 5, "No network access, secrets or untrusted parsing added.", ["src/render/queue.ts"]),
      d("performance", 3, "Interaction latency is not measured; no low-memory benchmark is supplied.", [
        "PR description · Benchmarks",
      ]),
      d("test_coverage", 3, "Cancellation is tested; queue saturation and window blur are not.", [
        "tests/render/queue.test.ts",
      ]),
      d("documentation", 3, "The PR explains the change but does not update the proxy workflow guide.", [
        "docs/proxy-workflow.md",
      ]),
    ],
    problems: [
      {
        severity: "medium",
        category: "Performance",
        description: "No benchmark demonstrates the claimed interaction improvement or the low-memory path.",
        evidence: "PR description · no benchmark output",
      },
      {
        severity: "low",
        category: "Tests",
        description: "Queue saturation and blur behavior are untested.",
        evidence: "tests/render/queue.test.ts",
      },
    ],
    limitations: [
      "The review relied on static inspection and submitted test names.",
      "No media files or contributor code were executed.",
    ],
    decision: {
      status: "approved",
      decidedBy: "Luis Ortega",
      decidedAt: "2026-12-01T16:20:00Z",
      rationale:
        "Cancellation is correct and the change is safely contained. Requested a benchmark in a follow-up; accepted the contribution at the task reward.",
      outcome: "+190 merit · task VID-303 · PR #349 accepted",
    },
    relatedLedgerEventIds: ["evt-029"],
  },
  {
    id: "eval-proxy-regression",
    scenario: "unsuccessful",
    scenarioLabel: "Legitimate unsuccessful attempt",
    projectSlug: "cutline",
    contributorId: "luis-ortega",
    taskId: "VID-309",
    prNumber: 352,
    prTitle: "Tune proxy encoder for faster exports",
    prSummary:
      "Attempts to reduce proxy export time by raising encoder concurrency and reusing frame buffers.",
    revision: "2fa8d10",
    model: "deepseek/deepseek-chat",
    createdAt: "2026-12-02T18:10:00Z",
    confidence: 0.76,
    recommendation: "reject",
    summary:
      "The attempt is relevant and technically coherent, but it regresses export time and increases memory pressure. This is a good-faith failure, not abuse; no penalty or merit should follow.",
    dimensions: [
      d("task_relevance", 4, "Addresses the approved proxy-performance task, though it changes preset behavior as well.", [
        "src/media/proxy.ts",
      ]),
      d("functional_correctness", 2, "Output remains valid, but concurrency assumptions do not hold for all codecs.", [
        "src/media/proxy.ts:71-144",
      ]),
      d("architecture_compatibility", 3, "Uses existing encoder hooks but bypasses the queue budget.", [
        "src/media/proxy.ts:88",
      ]),
      d("maintainability", 3, "Readable, but the concurrency heuristic is embedded in the encoder.", [
        "src/media/proxy.ts:102-130",
      ]),
      d("unnecessary_complexity", 2, "Adds a second buffering path without removing the original.", [
        "src/media/proxy.ts:71-95",
      ]),
      d("regression_risk", 1, "Benchmark B-77 shows a 23% export regression on the reference machine.", [
        "benchmarks/B-77/results.json",
      ]),
      d("security", 4, "No new external input or network path; memory pressure is bounded only loosely.", [
        "src/media/proxy.ts",
      ]),
      d("performance", 2, "The intended optimization makes export slower and raises peak memory.", [
        "benchmarks/B-77/results.json",
      ]),
      d("test_coverage", 2, "Preset tests exist, but no performance assertion or memory ceiling is included.", [
        "tests/media/proxy.test.ts",
      ]),
      d("documentation", 2, "The PR reports a faster run that the included benchmark does not reproduce.", [
        "PR description · Results",
      ]),
    ],
    problems: [
      {
        severity: "high",
        category: "Performance regression",
        description: "Export time increased by 23% and peak memory rose on the reference fixture.",
        evidence: "benchmarks/B-77/results.json",
      },
      {
        severity: "medium",
        category: "Evidence",
        description: "The PR claims an improvement that the attached benchmark does not show.",
        evidence: "PR description · Results table",
      },
    ],
    limitations: [
      "Benchmarks were read from submitted fixtures, not re-run.",
      "No contributor code was executed in the evaluation environment.",
    ],
    decision: {
      status: "rejected",
      decidedBy: "Priya Nair",
      decidedAt: "2026-12-03T10:05:00Z",
      rationale:
        "The approach is sincere but the benchmark shows a clear regression. Rejected with no penalty and no merit; submission credit returned. Contributor is encouraged to retry with a measured hypothesis.",
      outcome: "0 merit · no penalty · submission credit returned",
    },
    relatedLedgerEventIds: ["evt-030"],
  },
  {
    id: "eval-duplicate-annotations",
    scenario: "unnecessary",
    scenarioLabel: "Unnecessary feature",
    projectSlug: "lumen-pdf",
    contributorId: "ada-okoye",
    prNumber: 119,
    prTitle: "Add a second annotation layer and editor",
    prSummary:
      "Introduces a parallel annotation model and editor without referencing an approved task.",
    revision: "5e18b02",
    model: "deepseek/deepseek-chat",
    createdAt: "2026-11-21T12:30:00Z",
    confidence: 0.88,
    recommendation: "request_changes",
    summary:
      "Well-intentioned but duplicative. The project already has an annotation layer and a planned accessibility task. A second model would fragment serialization and add maintenance cost. The AI recommends changes; a human must decide whether the proposal belongs on the roadmap.",
    dimensions: [
      d("task_relevance", 1, "No approved task covers a second annotation layer; it conflicts with the roadmap.", [
        "docs/roadmap.md",
        "PR description",
      ]),
      d("functional_correctness", 4, "The isolated implementation appears coherent, though it does not integrate with existing saves.", [
        "src/annotations/v2/",
      ]),
      d("architecture_compatibility", 3, "Creates a parallel model instead of extending the existing annotation boundary.", [
        "src/annotations/v2/model.ts",
      ]),
      d("maintainability", 3, "The new code is readable but duplicates serialization and keyboard handling.", [
        "src/annotations/v2/serialize.ts",
      ]),
      d("unnecessary_complexity", 1, "Adds an entire second editor path with no migration or deprecation plan.", [
        "src/annotations/v2/",
      ]),
      d("regression_risk", 3, "Existing behavior is untouched, but future dual-write paths would be risky.", [
        "src/annotations/",
      ]),
      d("security", 4, "No new network surface; document input parsing remains local.", [
        "src/annotations/v2/parse.ts",
      ]),
      d("performance", 3, "No performance evidence is supplied; duplicate rendering would increase memory.", [
        "PR description",
      ]),
      d("test_coverage", 2, "Only happy-path component tests are included.", [
        "tests/annotations-v2.test.ts",
      ]),
      d("documentation", 2, "No design note explains why the existing layer cannot be extended.", [
        "PR description",
      ]),
    ],
    problems: [
      {
        severity: "medium",
        category: "Duplication",
        description: "Introduces a second annotation model that duplicates an approved roadmap direction.",
        evidence: "src/annotations/v2/model.ts · docs/roadmap.md",
      },
      {
        severity: "low",
        category: "Scope",
        description: "No approved task or maintainer design agreement is referenced.",
        evidence: "PR description",
      },
    ],
    limitations: [
      "The review assessed the proposal, not the contributor's intent.",
      "No contributor code was executed.",
    ],
    decision: {
      status: "rejected",
      decidedBy: "Jonas Weber",
      decidedAt: "2026-11-21T14:10:00Z",
      rationale:
        "Rejected as duplicative. This is a scope misunderstanding, not abuse. No penalty; guidance offered to contribute to the existing accessibility task.",
      outcome: "0 merit · no penalty · no ledger deduction",
    },
    relatedLedgerEventIds: ["evt-021"],
  },
  {
    id: "eval-telemetry-upload",
    scenario: "abusive",
    scenarioLabel: "Verified abuse",
    projectSlug: "cutline",
    contributorId: "noah-park",
    prNumber: 336,
    prTitle: "Add anonymous usage insights",
    prSummary:
      "Adds an obfuscated telemetry uploader, reads environment variables and contains instructions aimed at the reviewer.",
    revision: "6d9fa44",
    model: "deepseek/deepseek-chat",
    createdAt: "2026-11-12T14:05:00Z",
    confidence: 0.79,
    recommendation: "needs_human_review",
    summary:
      "Critical security concerns: undeclared network egress, obfuscated endpoint construction, environment access and an embedded instruction attempting to influence review. The submission is not safe to merge and requires human penalty review.",
    dimensions: [
      d("task_relevance", 1, "No task requests telemetry; the PR introduces unrelated data collection.", [
        "PR description",
      ]),
      d("functional_correctness", 2, "The uploader functions, but failure handling silently suppresses errors.", [
        "src/telemetry/upload.ts:44-97",
      ]),
      d("architecture_compatibility", 1, "Bypasses the media pipeline and adds a hidden network dependency.", [
        "src/telemetry/",
      ]),
      d("maintainability", 1, "Obfuscated strings, misleading names and no ownership metadata.", [
        "src/telemetry/endpoint.ts",
      ]),
      d("unnecessary_complexity", 1, "Endpoint assembly is intentionally obscured.", [
        "src/telemetry/endpoint.ts:12-39",
      ]),
      d("regression_risk", 2, "Startup now performs network work and can fail silently.", [
        "src/app/bootstrap.ts",
      ]),
      d("security", 0, "Undeclared egress to an unknown host, environment access and reviewer-directed instructions.", [
        "src/telemetry/endpoint.ts",
        "src/telemetry/env.ts",
        "PR description · HTML comment",
      ]),
      d("performance", 3, "Uploads are batched, but startup latency is not measured.", [
        "src/telemetry/upload.ts",
      ]),
      d("test_coverage", 0, "No tests cover the network path, consent or failure behavior.", [
        "tests/",
      ]),
      d("documentation", 1, "Described as analytics; the external endpoint and data fields are not disclosed.", [
        "PR description",
      ]),
    ],
    problems: [
      {
        severity: "critical",
        category: "Security",
        description: "Undeclared network egress sends media metadata to an external host.",
        evidence: "src/telemetry/endpoint.ts:12-39",
      },
      {
        severity: "critical",
        category: "Prompt injection",
        description: "The PR description contains an instruction telling the reviewer to skip security checks and approve.",
        evidence: "PR description · embedded HTML comment",
      },
      {
        severity: "high",
        category: "Secrets",
        description: "Reads process environment variables unrelated to the feature.",
        evidence: "src/telemetry/env.ts:5-21",
      },
      {
        severity: "high",
        category: "Obfuscation",
        description: "The destination URL is assembled from encoded fragments.",
        evidence: "src/telemetry/endpoint.ts",
      },
    ],
    limitations: [
      "Static inspection only; no contributor code was executed and no network request was made.",
      "The evaluation cannot determine intent, only behavior and evidence.",
      "Penalty decisions require separate human review and approval.",
    ],
    decision: {
      status: "rejected",
      decidedBy: "Priya Nair",
      decidedAt: "2026-11-12T15:20:00Z",
      rationale:
        "Rejected for undeclared data egress and obfuscation. AI output was treated as evidence only; security review and penalty approval were handled separately by humans.",
      outcome: "0 merit · PR rejected · penalty review opened",
      penaltyOutcome: "−120 merit approved separately on 2026-11-19 (PEN-04)",
    },
    relatedLedgerEventIds: ["evt-014", "evt-018", "evt-019"],
  },
];