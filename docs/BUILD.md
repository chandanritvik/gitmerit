# Build and Verification

**Status:** V0.1 implemented and verified. There is no database, live AI, GitHub API, authentication or payment integration yet.

**Last verified code commit:** `49d65f7` (V0.1). The 2026-12-06 end-of-day checkpoint changes documentation only, so the successful build was intentionally not repeated.

## Prerequisites

- Node.js 26.x and npm 11.x
- Git 2.50.x
- macOS on Apple Silicon (reference environment)

Use Node.js 26.x and npm 11.x.

## Install

```sh
npm install
```

## Run locally

```sh
npm run dev
```

Open <http://localhost:3000>.

Production-style check:

```sh
npm run build
npm start
```

## Commands

| Command | Purpose | Status |
| --- | --- | --- |
| `npm run dev` | Local development server | Implemented |
| `npm run build` | Production build and type check | Implemented |
| `npm start` | Serve the production build | Implemented |
| `npm run typecheck` | Strict TypeScript check | Implemented |
| `npm test` | Pure domain tests via `node:test` | Implemented |
| `npm run lint` | ESLint | Not configured |

No lint dependency is installed in V0.1. Do not claim lint passed.

## Verification record — 2026-12-06

Environment: Node.js 26.13.0, npm 11.20.0, Next.js 16.5.0.

| Check | Command | Result |
| --- | --- | --- |
| Domain tests | `npm test` | **Pass** — 10 tests, 0 failures |
| TypeScript | `npm run typecheck` | **Pass** |
| Production build | `npm run build` | **Pass** — compiled, type checked and generated pages |
| Route availability | `npm start -- --port 3100`, then HTTP checks | **Pass** — all demo routes returned 200 |
| Missing routes | curl `/projects/does-not-exist`, `/evaluations/does-not-exist`, `/missing-page` | **Pass** — all returned 404 |
| Key content | curl landing and revenue pages | **Pass** — hero copy and default simulated values present |
| Revenue arithmetic | `calculateDistribution` unit tests | **Pass** — proportional, zero merit, zero revenue, negative/over-allocated inputs and deterministic remainders |
| Task filtering | `filterTasks` unit tests | **Pass** — project, category, difficulty, status and combined filters |
| Responsive overflow | Headless Chrome at 390px and 320px across 14 routes | **Pass** — no document-level horizontal overflow |
| Theme toggle | Headless Chrome interaction | **Pass** — `.dark` class and background changed on click |
| Task filters (browser) | Select changes | **Pass** — 13 open -> 19 completed -> 7 completed Lumen PDF |
| Zero revenue (browser) | Gross revenue set to 0 | **Pass** — distributable `$0.00` and zero-revenue warning |
| Zero merit (browser) | All eligible merit set to 0 | **Pass** — total merit 0, explicit no-division warning, zero earnings |

Routes checked: `/`, `/projects`, `/projects/gitmerit`, `/projects/lumen-pdf`, `/projects/cutline`, `/tasks`, `/tasks?project=gitmerit`, `/evaluations`, all five `/evaluations/[id]` routes, `/contributors`, `/revenue`, `/revenue?project=cutline`, `/beyond-software`, `/manifesto`.

The headless Chrome checks above were an ad hoc verification pass using the installed browser. No browser-testing dependency or committed regression suite was added.

### Not verified

- Committed cross-browser or visual-regression tests.
- Full screen-reader, keyboard and accessibility audit.
- Contrast certification or formal usability testing.
- Live GitHub or AI behavior (not implemented).
- Financial persistence across reloads (the simulator is intentionally ephemeral).

These are known limitations. The current smoke checks do not replace a maintained browser test suite.

## Verification protocol

Before committing:

1. Run the smallest relevant check once.
2. If it fails, diagnose and retry at most once.
3. If it still fails, stop and report the exact command, error summary and suspected cause.
4. Record what was run and the outcome.
5. Never claim a check passed unless it ran successfully.
6. Commit only after verification succeeds.

## Definition of done for a milestone

- Acceptance criteria in [ROADMAP.md](ROADMAP.md) are met.
- Relevant checks pass, or failures are documented and accepted.
- No secrets or generated files are staged.
- Known limitations are documented and accurate.
- Documentation distinguishes implemented, proposed and unverified behavior.
- A Git checkpoint exists.

## Future verification for V0.2+

- SQLite migrations run from a clean database and are repeatable.
- GitHub tokens remain server-side; API failures and rate limits are handled.
- AI output is schema-validated; malformed responses fail safely.
- Ledger writes are append-only and idempotent.
- A committed browser suite covers navigation, themes, filters and the revenue calculator at desktop and mobile widths.
- Accessibility checks cover keyboard navigation, focus order and contrast.

## Result log

| Date | Milestone | Checks | Result |
| --- | --- | --- | --- |
| 2026-12-06 | V0.0 | Documentation presence, relative links | Pass |
| 2026-12-06 | V0.1 | Tests, type check, production build, HTTP routes, headless browser smoke checks | Pass with documented gaps |
| 2026-12-06 | V0.1 end-of-day | Documentation-only checkpoint; build not repeated | Verified code remains `49d65f7` |