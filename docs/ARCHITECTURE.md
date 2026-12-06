# Architecture

**Status:** V0.1 is implemented as a local, read-only visual proof of concept. GitHub, AI, SQLite persistence and authentication remain proposed and are not present in the codebase.

Next.js 16 is version-sensitive. Consult the installed guides in `node_modules/next/dist/docs/` before changing framework conventions. 

## Design goals

- Small enough for one developer or AI agent to understand end to end.
- Modular boundaries for data, scoring, economics and future integrations.
- Deterministic financial calculations with auditable inputs and outputs.
- Local-first development with no unnecessary infrastructure.
- A polished interface without imitating GitHub.

## Implemented stack (V0.1)

| Layer | Choice | Purpose | Status |
| --- | --- | --- | --- |
| Web framework | Next.js 16.5.0 (App Router) | Pages and server rendering | Implemented |
| Language | TypeScript 5.9.3, strict mode | Type safety | Implemented |
| Styling | Tailwind CSS 4.3.5 | Design tokens, light/dark themes | Implemented |
| Icons | lucide-react 1.88.0 | Interface icons | Implemented |
| Data | Typed seed modules in `lib/data/` | Fictional demo dataset | Implemented |
| Domain logic | Pure TypeScript in `lib/domain/` | Scoring, filtering, distribution | Implemented |
| Tests | Node built-in `node:test` | Revenue and filter edge cases | Implemented |
| Database | SQLite | Persistence | Deferred to V0.2 |
| GitHub data | GitHub REST API | Repository, issue and PR data | Proposed |
| AI evaluation | OpenRouter API | Structured PR review | Proposed |
| Auth | None | Single-user local demo | Not in scope |
| Payments | None | Simulated values only | Not in scope |

## Current system context

```
Browser
  |
  v
Next.js App Router (server components by default)
  |
  +--> lib/data selectors (typed fictional seed data)
  |        |
  |        v
  |    lib/domain pure functions (scoring, filtering, distribution)
  |
  +--> Small client components
           - navigation and mobile menu
           - light/dark theme toggle
           - task filters
           - revenue simulator
```

There are no outbound network calls, no credentials, no database and no contributor code execution in V0.1.

## Implemented modules

| Module | Responsibility |
| --- | --- |
| `app/` | Routes, metadata, page composition, global tokens in `globals.css` |
| `components/ui.tsx` | Container, headings, badges, stats, progress, score bars, empty states |
| `components/` | Header, footer, project cards, activity chart, task explorer, revenue simulator |
| `lib/types.ts` | Shared project, contributor, task, evaluation and ledger model |
| `lib/data/` | Seed records plus selectors for merit, pools, leaderboard, balances and activity |
| `lib/domain/revenue.ts` | Pure deterministic distribution calculation |
| `lib/domain/scoring.ts` | Weighted rubric calculation and criterion lookup |
| `lib/domain/tasks.ts` | Pure task filtering |
| `lib/domain/evaluations.ts` | Human-override detection |
| `lib/config/scoring.ts` | Rubric labels, weights and confidence labels |
| `lib/labels.ts` | Shared display labels for data enums |
| `lib/format.ts` | Currency, number, percentage and UTC date formatting |

Dependency direction: `app → components/data/domain`. Domain modules are pure and do not read environment variables or perform I/O.

## Routes

| Route | Rendering | Notes |
| --- | --- | --- |
| `/` | Static | Landing, workflow, previews |
| `/projects` | Static | Project discovery |
| `/projects/[slug]` | Static params for 3 projects | Dashboard |
| `/tasks` | Dynamic (search params) | Client-side filtering |
| `/evaluations` | Static | Five scenarios |
| `/evaluations/[id]` | Static params for 5 evaluations | Full evidence |
| `/leaderboard` | Static | Derived rankings (redirects to `/contributors`) |
| `/ledger` | Static | Chronological derived balances (redirects to `/contributors`) |
| `/contributors` | Static | Rankings and ledger in one view |
| `/beyond-software` | Static | Cross-domain applications |
| `/revenue` | Dynamic (search params) | Client calculator |
| `/manifesto` | Static | Philosophy |
| Not found | Static | Clear 404 with navigation |

## Data model (V0.1)

The shared model lives in `lib/types.ts`:

| Entity | Key fields |
| --- | --- |
| `Project` | slug, name, tagline, description, stack, contributors, roadmap, revenue inputs |
| `Contributor` | id, name, handle, focus, reputation, reputation note |
| `Task` | id, project, category, difficulty, status, merit reward, criteria, competitors |
| `Evaluation` | scenario, PR metadata, revision, model, confidence, criteria, problems, recommendation, human decision |
| `LedgerEvent` | timestamp, type, contributor, project, explanation, merit delta, proposed delta, evidence, actor |
| `RevenueInputs` | gross, operating expenses, platform percent, reserve percent |

Balances are not stored separately. `getLedgerWithBalances()` replays events in timestamp order. Project merit, leaderboard rank, merit share, project pools and simulated earnings are derived from the same ledger and project records. This prevents page-specific figures from drifting.

### Scoring

`lib/config/scoring.ts` is the single source of rubric weights. `computeWeightedScore()` recomputes the overall score from validated 0–5 criterion scores; the application does not trust a model-supplied total. The demo evaluation data is authored, not generated by a live model.

### Distribution

`calculateDistribution()` in `lib/domain/revenue.ts`:

- Converts dollars to integer cents.
- Applies platform and reserve percentages to gross revenue.
- Clamps distributable revenue at zero.
- Returns zero earnings safely when total merit is zero.
- Uses floor plus largest-remainder allocation so line items sum exactly to distributable revenue.

Tests cover proportional splits, zero merit, zero revenue, over-allocated deductions, invalid inputs and deterministic remainder behavior.

## Client and server boundaries

Server components compose all read-only pages. Client components are limited to:

- Header navigation state and theme toggle.
- Task marketplace filters.
- Revenue simulator inputs.
- Small interactions such as the mobile menu.

The theme is stored in `localStorage`, applied before paint by a small inline script and expressed with a `.dark` class. Sun/moon icons use CSS visibility to avoid hydration mismatches. All demo data is server-rendered; the simulator recalculates locally in the browser with no persistence.

## Security boundaries

- No external content, credentials or personal data are processed in V0.1.
- No contributor code, scripts or package installs are executed.
- The app makes no GitHub, AI or payment calls.
- All people, projects, evaluations and financial values are fictional.
- Future integrations must keep tokens server-side, treat repository content as untrusted and validate AI output.

## Future integration seams

- **GitHub:** add `lib/github/` that normalizes REST responses into the existing `Project`, `Task` and PR types. Pages can continue reading selectors.
- **AI:** add `lib/ai/` behind a provider interface returning the existing `EvaluationCriterion` and `EvaluationProblem` shapes. Validate output before persisting.
- **SQLite:** add `db/` and repository functions that replace `lib/data/` seed selectors without changing page contracts. Preserve append-only ledger semantics and integer minor units.
- **Auth and decisions:** add server actions or routes only when multi-user review authority is designed and approved.

## Deliberately excluded

No Docker, Redis, PostgreSQL, custom Git server, blockchain, cryptocurrency, payment gateway or production deployment in V0.1.

## Open architecture decisions

Open decisions include the SQLite access layer and migrations, auth, the GitHub auth mechanism, AI model and retention, persistence of simulator rounds, and automated browser testing.