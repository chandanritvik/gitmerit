# Roadmap

**Status:** V0.0 and V0.1 are complete. V0.2 and later are proposed and require explicit approval before work begins.

**End-of-day checkpoint (2026-12-06):** V0.1 remains at code commit `49d65f7`. No V0.2 implementation has started.

## Principles

- Ship small, verifiable milestones.
- Keep the app working at every checkpoint.
- Update documentation with each meaningful change.
- Do not start the next milestone without approval.
- Prefer deterministic logic; add AI only where it adds real value.
- Simulated financial data until explicitly changed.

## Milestones

| Milestone | Theme | Status |
| --- | --- | --- |
| V0.0 | Documentation and project foundation | Complete |
| V0.1 | Website with sample projects, contributors and tasks | Complete |
| V0.2 | GitHub repository and PR integration | Proposed |
| V0.3 | AI-assisted PR evaluation | Proposed |
| V0.4 | Merit points, reputation and penalty ledger | Proposed |
| V0.5 | Simulated revenue distribution and contributor dashboard | Proposed |
| V0.6 | Security, usability and documentation improvements | Proposed |
| V1.0 | Public open-source proof-of-concept release | Proposed |

## V0.0 — Documentation and project foundation

Deliverables:

- README, manifesto and agent rules.
- Product, architecture, economics, governance and AI evaluation docs.
- Environment, build, roadmap, progress, known issues and preferences docs.
- `.gitignore` protecting secrets and generated files.
- Initial Git checkpoint.

Exit criteria: an independent developer or agent can understand the project, constraints and next step without this conversation. **Met.**

## V0.1 — Sample website

Goal: a polished read-only website demonstrating the product concept with seeded data.

Delivered:

- Next.js 16 + TypeScript + Tailwind 4 scaffold.
- Modular typed seed data for projects, contributors, tasks, evaluations and ledger events. SQLite was deliberately deferred to V0.2.
- Pages: landing, project discovery, project dashboard, task marketplace, evaluation index/detail, contributors (rankings and ledger), revenue simulator and manifesto.
- Shared data model and derived selectors so merit, pools, balances and rankings stay consistent.
- Pure scoring, filtering and distribution logic with unit tests.
- Light and dark themes, responsive layouts and reusable components.
- Clearly labeled fictional and simulated data.
- No GitHub API, no live AI, no auth and no payments.

Exit criteria: local build succeeds; all routes load; filters and calculations are tested; documentation updated. **Met.** Browser-automation and accessibility checks remain documented limitations for V0.6.

## V0.2 — GitHub integration

Goal: connect one real repository read-only.

Scope:

- Server-side GitHub REST client with token from environment.
- Connect repository, fetch metadata, issues and pull requests.
- Normalize and cache records in SQLite.
- Sync/manual refresh with rate-limit handling.
- Error states for invalid tokens or missing repositories.

Exit criteria: a real repository's issues and PRs appear alongside sample data; secrets remain server-side; API failures are handled gracefully.

## V0.3 — AI-assisted evaluation

Goal: produce structured, advisory PR assessments.

Scope:

- Provider adapter (OpenRouter/DeepSeek initial).
- Prompt with untrusted-content boundaries and configurable rubric.
- Schema validation, weighted score computation and cost logging.
- Evaluation display: scores, reasoning, evidence, confidence, problems.
- Manual accept/reject/request-changes decision with rationale.
- Caching by revision; explicit re-evaluation.

Exit criteria: an evaluation can be requested for a PR, inspected, overridden and audited; malformed output fails safely; no contributor code executes.

## V0.4 — Merit, reputation and penalties

Goal: a transparent contribution ledger.

Scope:

- Task rewards and tested merit award rules.
- Append-only merit and penalty entries.
- Reputation and submission credits (simple initial policy).
- Penalty proposal, evidence, human approval, reversal.
- Contribution history and audit view.
- Idempotency and correction entries.

Exit criteria: accepted work earns traceable merit; legitimate rejections cause no penalty; penalties require evidence and approval; zero/edge cases tested.

## V0.5 — Simulated distribution and dashboard

Goal: demonstrate proportional economics.

Scope:

- Simulated revenue rounds.
- Eligible merit snapshot and deterministic distribution.
- Zero-total handling and rounding policy.
- Contributor rankings and simulated earnings.
- Project-level summary and transparent calculation breakdown.

Exit criteria: an observer can recompute every simulated payout from stored inputs; all amounts are labeled simulated.

## V0.6 — Hardening

Goal: improve security, usability and documentation before public release.

Scope:

- Security review of untrusted input handling, secrets and API boundaries.
- Accessibility and responsive improvements.
- Error handling, empty states and onboarding.
- Test coverage for economic calculations and critical flows.
- Documentation refresh and known-issues cleanup.

Exit criteria: no known critical issues; setup is reproducible; docs match behavior.

## V1.0 — Public proof-of-concept release

Goal: publish a coherent, honest reference implementation.

Scope:

- License decision and contribution terms (requires approval).
- Public README, screenshots and demo instructions.
- Release notes and explicit limitations.
- Reproducible setup on a clean machine.

Exit criteria: external users can run the demo, understand the model and identify what is simulated or unfinished.

## Approval gates

- Do not start V0.1 until the user approves.
- Each milestone ends with a report and a Git checkpoint.
- Scope changes, new dependencies and architecture changes need approval.
- Licensing must be resolved before accepting public contributions.

## Recommended next step

Obtain approval for **V0.2 — GitHub integration**. Recommended first slice: add SQLite persistence and a read-only GitHub adapter while preserving the existing demo data path.