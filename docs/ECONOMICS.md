# Economics: Merit, Rewards, Penalties and Distribution

**Status:** Experimental. V0.1 implements a deterministic simulated distribution calculator and a derived demo ledger; no real financial functionality or payments exist. All amounts are simulated.

## Core separation of concepts

These must never be collapsed into one number:

| Concept | Question it answers | Source |
| --- | --- | --- |
| PR quality score | How good is this submission? | AI evaluation plus human review |
| Merit points | How much verified contribution value was delivered? | Accepted decisions and task rewards |
| Reputation | How trustworthy is this contributor? | Contribution history and conduct |
| Submission credits | How many reviews may this contributor request? | Rate-limit policy |
| Financial entitlement | What contractual right exists to future revenue? | Out of scope for the prototype |

A high quality score does not automatically create merit. Merit requires an accepted contribution. Reputation is not money. Submission credits are not merit.

## Merit points

Proposed rules:

- Merit is awarded only after a human-approved decision.
- Awards reference a task, a pull request revision and a decision record.
- Each task has a configurable reward. Partial awards and bonuses are policy options, not hardcoded behavior.
- Duplicate awards for the same task and revision are prevented (idempotency).
- Corrections are compensating ledger entries with a reason; history is never silently edited.
- Merit is project-scoped in the prototype; cross-project aggregation is a later concern.

Merit is a record of verified contribution value, not a token, security or transferable asset.

## Distribution formula

```
Contributor earnings =
  Distributable revenue
  × Contributor eligible merit points
  ÷ Total eligible merit points
```

Rules:

- If total eligible merit is zero, distribution is skipped, recorded as zero, and no division occurs. The UI must show an explicit "no eligible merit" state.
- Use integer minor units and a documented rounding rule. Remainder handling must be deterministic and disclosed.
- Eligibility (which merit counts, for which period, vesting or caps) is a configurable policy.
- Every distribution round stores an immutable snapshot of inputs so it can be recomputed exactly.
- Simulated revenue only; no payment rails.

### Worked example (illustrative)

Distributable revenue: 1,000 simulated USD.
Eligible merit: Alice 600, Bob 300, Carol 100; total 1,000.

- Alice: 1,000 × 600 / 1,000 = 600
- Bob: 1,000 × 300 / 1,000 = 300
- Carol: 1,000 × 100 / 1,000 = 100

If total eligible merit were 0, the round would produce no payouts and an explanatory status.

## Revenue sources (proposed)

Revenue may come from managed hosting, cloud services, sponsored development, paid computation and support. The open-source software itself remains free. The prototype simulates a revenue pool and does not collect money.

## Penalties

Penalties exist to deter abuse, not to punish honest failure.

**May justify a penalty (after verification and approval):**

- Deliberately malicious code or security harm.
- Fraudulent submissions or fabricated evidence.
- Repeated spam or clearly unnecessary submissions after warning.
- Circumventing review limits or sybil behavior.
- Harassment or deliberate disruption.

**Must not justify a penalty:**

- A correct attempt that fails tests.
- A PR rejected for scope, style or design disagreement.
- Inexperience, incomplete work or slow response.
- AI uncertainty or a low quality score alone.

**Required safeguards:**

- Evidence attached and visible to the contributor.
- Human approval before any penalty is applied.
- Transparent, bounded point deduction defined by policy.
- Reversible: penalties can be voided with a recorded reason.
- AI may recommend a penalty review but may never apply or finalize one.
- Penalties must not erase earned financial rights automatically. If policy ever links penalties to distribution, that requires explicit governance approval and is out of initial scope.

## Ledger and auditability

- Append-only event history for merit, penalties and distributions.
- Every entry has actor, timestamp, reason, evidence link and related decision.
- Calculations are pure, deterministic functions over stored inputs.
- Published snapshots allow an outside observer to recompute results.
- Corrections and reversals are additive entries, not mutations.

## Simulation model

For the prototype:

- Revenue rounds use seeded or manually entered simulated amounts.
- Contributor balances, rankings and earnings are labeled **simulated** wherever displayed.
- No wallet, payout, invoice, tax or contract functionality.
- Scenario tools may show how alternative weights or eligibility rules change outcomes.

### V0.1 implementation

- `lib/domain/revenue.ts` implements the deterministic calculator used by `/revenue`.
- Calculations use integer cents, clamp distributable revenue at zero, and use floor plus largest-remainder allocation.
- Zero total merit returns zero earnings without dividing.
- Demo ledger balances are derived by replaying events; penalties and reversals are separate entries.
- Simulator inputs are ephemeral and do not create persisted distribution rounds or ledger events. Audit snapshots remain future work.

## Modularity and configurability

The economic model is experimental. Keep these configurable:

- Task reward amounts.
- Quality thresholds for full, partial or zero merit.
- Penalty categories and caps.
- Eligibility, vesting and distribution period.
- Rounding and remainder policy.
- Revenue pool assumptions.

Communities should be able to propose alternative policies without rewriting the application. See [GOVERNANCE.md](GOVERNANCE.md) for how changes are approved.

## Non-claims

Simulated earnings are not money, securities, wages or enforceable entitlements. Nothing in this document constitutes financial, legal or tax advice. Regulatory questions remain unresolved.