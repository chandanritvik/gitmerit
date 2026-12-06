# Project Requirements, Scope and Non-Goals

**Status:** Confirmed vision. V0.1 implements a visual demo with fictional data; live integrations and persistence remain proposed.

## Purpose

GitMerit is a proof of concept for a merit-based, AI-assisted open-source software economy. It rewards verified contributions to shared open-source products with transparent merit points and a simulated share of distributable revenue.

Tagline: **Your contribution. Your share.**

## Problem statement

- Open-source work creates enormous value but is difficult to fund fairly.
- Maintainers face burnout and unclear prioritization.
- Contributors lack portable, verifiable recognition for sustained work.
- Effort is duplicated across competing implementations of the same idea.
- Sponsorship rewards visibility more reliably than contribution quality.

## Target users (proposed)

| User | Need |
| --- | --- |
| Contributor | Find approved work, submit PRs, understand scoring, build merit |
| Maintainer | Define tasks, review assessments, approve merit and penalties |
| Project owner | Connect a repository, configure rewards, view distribution |
| Observer / sponsor | Inspect contribution history and simulated economics |
| Auditor / researcher | Reproduce scores, merit and distribution calculations |

## Confirmed principles

These are project commitments, not implementation proposals:

1. Open-source software remains freely available.
2. Contributors compete and collaborate to improve shared products.
3. AI evaluates pull requests for usefulness, correctness, security, relevance, performance and maintainability.
4. Valuable, accepted contributions earn merit points.
5. Verified harmful, deliberately unnecessary or abusive submissions may receive penalties.
6. Legitimate unsuccessful attempts are not penalized.
7. Distributable revenue is shared proportionally among eligible contributors.
8. Financial calculations, contribution history and governance are transparent.
9. AI recommendations are advisory; humans make final decisions in the prototype.
10. The community may fork, improve or independently implement the concept.
11. Simulated financial data is used initially; no actual payments or guaranteed entitlements.
12. Scoring rules and economic parameters are configurable and modular.

## V0.1–V0.5 functional requirements

These requirements describe the initial prototype. The V0.1 visual demo covers requirement surfaces with fictional data only; functional integrations remain proposed.

**V0.1 status:** demo UI for FR-02, FR-03, FR-05, FR-09, FR-10 and FR-11 exists. FR-01, FR-04, FR-06, FR-07 and FR-08 are represented by static demo content or calculations, not working workflows. Nothing is connected to GitHub or a live AI provider.

| ID | Requirement | Milestone | Status |
| --- | --- | --- | --- |
| FR-01 | Connect an existing GitHub repository | V0.2 | Proposed |
| FR-02 | Display project information, issues and pull requests | V0.1–V0.2 | Proposed |
| FR-03 | Define approved tasks and their merit rewards | V0.1 | Proposed |
| FR-04 | Evaluate pull requests using AI | V0.3 | Proposed |
| FR-05 | Display evaluation scores, reasoning and detected problems | V0.3 | Proposed |
| FR-06 | Manually approve or reject AI recommendations | V0.3–V0.4 | Proposed |
| FR-07 | Award merit points for accepted contributions | V0.4 | Proposed |
| FR-08 | Demonstrate justified penalties for verified abuse | V0.4 | Proposed |
| FR-09 | Maintain an auditable contribution history | V0.4 | Proposed |
| FR-10 | Simulate proportional revenue distribution | V0.5 | Proposed |
| FR-11 | Display contributor rankings and simulated earnings | V0.5 | Proposed |

## Scope boundaries

**In scope for the proof of concept**

- A small, local-first web application.
- One or a few sample projects, plus one connected GitHub repository.
- Task definitions, AI review, human decisions, merit ledger, penalties, simulated distribution.
- Clear explanation of every score and payout.
- Light and dark themes.

**Explicit non-goals for V0.1**

- Replacing GitHub or hosting Git repositories.
- Real payments, payouts, invoices, taxes or contracts.
- Production-grade authentication, multi-tenancy or high availability.
- Mobile apps, public API guarantees or plugin marketplaces.
- Automated merging or fully autonomous governance.
- Cryptocurrency, tokens, blockchain or NFTs.
- Docker, Redis, PostgreSQL, custom Git servers or payment gateways.

## Success criteria

The proof of concept succeeds if an independent observer can:

1. Connect a repository and see its issues and pull requests.
2. Define a task with a merit reward.
3. Run an AI evaluation and inspect structured scores, evidence and concerns.
4. Override the AI recommendation and record why.
5. Trace awarded merit and any penalty to evidence and an approver.
6. Recompute the distribution formula from published inputs and get the same result.
7. See legitimate failed attempts remain unpenalized.

## Constraints

- Local development on an Apple Silicon Mac.
- Small dependency footprint and low operating cost.
- AI calls must be economical and optional for deterministic paths.
- Untrusted contributor content must never be executed.
- Simulated money only.

## Glossary

| Term | Meaning |
| --- | --- |
| PR quality score | Evaluation of one submission, not a contributor's standing |
| Merit points | Verified contribution value recorded in the ledger |
| Reputation | Trustworthiness signal, separate from merit and money |
| Submission credits | Rate limit protecting reviewers from excessive submissions |
| Financial entitlement | Future contractual right; out of scope for the prototype |
| Distributable revenue | Revenue pool available for a distribution round |
| Eligible merit | Merit that qualifies for a given distribution round |

## Related documents

- Scope and architecture: [ARCHITECTURE.md](ARCHITECTURE.md)
- Economics: [ECONOMICS.md](ECONOMICS.md)
- Governance: [GOVERNANCE.md](GOVERNANCE.md)
- AI review: [AI_EVALUATION.md](AI_EVALUATION.md)
- Open decisions: see [ROADMAP.md](ROADMAP.md) and [GOVERNANCE.md](GOVERNANCE.md).