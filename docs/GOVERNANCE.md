# Governance: Verification, Fairness, Appeals and Decisions

**Status:** Proposed. Bootstrap governance is intentionally minimal for the prototype.

## Principles

- Decisions are transparent and recorded with reasons.
- Humans remain accountable for merit, penalties and payouts.
- AI output is evidence, not authority.
- Contributors can see, question and appeal decisions.
- Rules are public, versioned and changeable through a documented process.
- Forking is a legitimate check on governance.

## Roles (proposed)

| Role | Responsibilities |
| --- | --- |
| Contributor | Claims tasks, submits PRs, responds to review, may appeal |
| Reviewer / maintainer | Defines tasks, reviews AI assessments, approves merit and penalties |
| Project owner | Configures project, revenue assumptions and policy within approved bounds |
| Auditor | Inspects ledger, scoring inputs and distribution snapshots |
| Governance body | Approves policy changes and resolves escalated appeals (form TBD) |

One person may hold several roles in the prototype. Conflicts must be disclosed and, where practical, a second person should review high-impact decisions.

## Decision rights (proposed)

| Decision | Authority | AI role |
| --- | --- | --- |
| Task definition and reward | Maintainer | None |
| PR quality assessment | AI pipeline | Produces structured recommendation |
| PR acceptance / rejection | Human maintainer | Advisory only |
| Merit award | Human maintainer, using policy | May suggest an amount |
| Penalty | Human approver, with evidence | May flag for review only |
| Penalty reversal | Human approver | None |
| Scoring policy change | Governance process | None |
| Distribution round | Deterministic calculation from approved policy | None |
| License | Changes require owner approval | Apache-2.0 |

## Contribution verification workflow

1. A task is defined and approved with a merit reward.
2. A contributor submits a pull request referencing the task.
3. The system records the exact revision (commit SHA).
4. AI produces a structured evaluation with scores, evidence, confidence and recommended actions.
5. A maintainer inspects the PR, the evaluation and the evidence.
6. The maintainer accepts, rejects or requests changes, with a recorded rationale.
7. Acceptance creates a merit entry; rejection creates no penalty by default.
8. Every step is visible in the contribution history.

AI recommendations must never be treated as final. Maintainers may override in either direction, with a reason.

## Penalty workflow

1. A concern is raised by AI, a maintainer or a community member.
2. The specific policy category and evidence are attached.
3. The accused contributor is notified and may respond.
4. A human approver decides; a second reviewer is recommended for severe cases.
5. The decision is recorded with a reason and an expiry or reversal path.
6. The contributor may appeal.

No penalty is applied automatically. AI cannot confiscate merit, revenue or standing.

## Appeals

A contributor may appeal a rejected contribution, a merit amount or a penalty. Appeals should:

- Identify the decision and the disputed reasoning.
- Allow new evidence or clarification.
- Be reviewed by someone who did not make the original decision where feasible.
- Produce a recorded outcome, including reversal or correction.

The prototype should provide at least a simple appeal record and status. Response-time guarantees and formal panels are out of scope initially.

## Transparency

Publicly visible in the prototype:

- Task definitions and rewards.
- Evaluation scores, reasoning and evidence.
- Human decisions and rationales.
- Merit and penalty ledger entries.
- Distribution inputs and computed shares.
- Current policy version and configuration.

Private data such as API tokens, personal contact details and security-sensitive reports must not be exposed.

## Changes to rules

Proposed process:

1. Any participant may propose a change with rationale and expected effects.
2. The proposal is discussed and documented.
3. Approval requires the designated governance authority; bootstrap authority is the project owner/maintainer.
4. Changes are versioned and dated.
5. Existing decisions are not retroactively rewritten unless explicitly approved; corrections use ledger entries.

Scoring and economic parameters should be configurable so changes do not require code duplication.

## Conflict of interest

- Disclose financial, employment or personal interests in a decision.
- Avoid self-review of one's own contribution or penalty.
- High-impact or contested decisions should have an independent second reviewer.

## Forking and exit

The community may fork the code, rules or concept. Governance must not rely on lock-in. Exportable contribution and ledger data supports exit and independent verification. The project is licensed under the Apache License 2.0; changes require owner approval. See [LICENSE](../LICENSE).

## Bootstrap governance

For V0.1, the project owner acts as maintainer and final approver. This is a temporary convenience, not a permanent constitution. Formal governance, voting and multi-party review are future work and require approval before implementation.

## Open governance questions

- Who holds penalty approval authority at scale?
- What appeal response time is acceptable?
- Should merit be portable across projects?
- How are disputes between projects and contributors resolved?
- What legal entity, if any, holds real revenue in the future?
- How is the license chosen and changed?