# GitMerit

[![CI](https://github.com/chandanritvik/gitmerit/actions/workflows/ci.yml/badge.svg)](https://github.com/chandanritvik/gitmerit/actions/workflows/ci.yml)

**Your contribution. Your share.**

GitMerit is an open-source proof of concept for a merit-based, AI-assisted software development economy. Contributors collaborate on shared, high-quality open-source products instead of rebuilding the same applications independently. AI-assisted review helps assess pull requests, verified contributions earn merit points, and distributable revenue is shared proportionally among eligible contributors.

> **Status: V0.1 — visual proof of concept.** A working Next.js demo is implemented with fictional, typed seed data. GitHub and live AI integrations are not yet built. All financial values are simulated.

**Live demo:** <https://gitmerit-deploy.vercel.app>

![GitMerit landing page](docs/screenshots/home.png)

## Screenshots

| Project dashboard | Task marketplace |
| --- | --- |
| ![Project dashboard](docs/screenshots/projects.png) | ![Task marketplace](docs/screenshots/tasks.png) |

| AI evaluation | Revenue simulator |
| --- | --- |
| ![AI evaluation](docs/screenshots/evaluation.png) | ![Revenue simulator](docs/screenshots/revenue.png) |

| Beyond software | Contributors |
| --- | --- |
| ![Beyond software](docs/screenshots/beyond-software.png) | ![Contributors](docs/screenshots/contributors.png) |

## What V0.1 includes

- A landing page explaining the contribution loop in under 30 seconds.
- Project discovery with three fictional projects: GitMerit, Lumen PDF and Cutline.
- Project dashboards with roadmaps, tasks, contributors, activity, merit and simulated revenue.
- A filterable task marketplace with acceptance criteria, difficulty and merit rewards.
- Five authored AI evaluation scenarios, from excellent to verified abuse, with rubric scores, evidence and separate human decisions.
- A contributor page that keeps merit, reputation, simulated earnings and the append-only contribution ledger distinct.
- A [beyond-software page](https://gitmerit-deploy.vercel.app/beyond-software) mapping the same model to research, design, education, data, media and hardware, with real-world analogues.
- An interactive, deterministic revenue simulator with editable merit, zero-point and zero-revenue handling.
- Light and dark themes, responsive layouts and reusable UI components.

No live AI, GitHub API, authentication, payments or real financial data are involved.

## Beyond software

The model is not limited to code. The demo maps the same loop — contribution, AI
evidence, human decision, merit, revenue — onto research, design, education, data,
media and hardware.

That is not hypothetical: the first half of the loop already runs at scale.

| Field | Real examples | Reviewed by | Typically funded by |
| --- | --- | --- | --- |
| Research & science | arXiv, OpenAlex, SciPy | moderators and peer reviewers | grants, institutions |
| Design & creative | GOV.UK Design System, Material Design, Carbon | design-system maintainers, accessibility specialists | sponsorship, hosted tooling |
| Education | OpenStax, Wikibooks, Khan Academy | educators and subject experts | foundations, institutions |
| Data & public information | OpenStreetMap, Wikidata, Our World in Data | community validators and domain experts | grants, hosting, APIs |
| Media & publishing | Wikipedia, ProPublica, Internet Archive | editors and fact-checkers | membership, donations |
| Hardware & engineering | Arduino, RepRap, BeagleBone | engineers and safety reviewers | manufacturing, support |

These projects are cited as examples, not as demo participants, and are not
affiliated with GitMerit. Most are funded by grants or donations rather than
proportional revenue sharing — GitMerit proposes adding auditable merit and
distribution on top of a loop that already works.

![Real-world analogues](docs/screenshots/beyond-software-examples.png)

## The idea

1. People collaborate on shared open-source products rather than competing clones.
2. AI reviews pull requests for relevance, correctness, security, performance and maintainability.
3. Humans approve or reject AI recommendations.
4. Accepted contributions earn transparent merit points.
5. Distributable revenue from hosting, support, sponsorship and paid computation is shared proportionally to eligible merit.
6. Contribution history, scoring and financial calculations remain auditable.

AI is an advisor, not an authority. It cannot confiscate earned rights or make final decisions in the prototype. Submitted code and prose are treated as untrusted input and are never executed by the evaluation system.

## Principles

- Open-source software stays freely available.
- Contribution is verified, not assumed.
- Financial calculations are transparent and reproducible.
- AI advises; humans decide.
- Penalties require evidence, justification and approval.
- Legitimate failed attempts are not punished.
- The concept is modular and forkable.
- The economic model is an experiment, not a settled doctrine.

Read the full philosophy in [MANIFESTO.md](MANIFESTO.md).

## Run locally

Requirements: Node.js 26.x and npm 11.x.

```sh
npm install
npm run dev
```

Open <http://localhost:3000>.

Verification:

```sh
npm test
npm run typecheck
npm run build
npm start
```

Detailed procedures and results are in [docs/BUILD.md](docs/BUILD.md).

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Landing page and contribution loop |
| `/projects` | Project discovery |
| `/projects/[slug]` | Project dashboard |
| `/tasks` | Filterable task marketplace |
| `/evaluations` | Five AI evaluation scenarios |
| `/evaluations/[id]` | Full rubric, evidence, problems and human decision |
| `/contributors` | Merit, reputation, simulated earnings and contribution ledger |
| `/revenue` | Interactive revenue distribution simulator |
| `/beyond-software` | The same contribution model applied to other fields |
| `/manifesto` | Founding philosophy |

`/leaderboard` and `/ledger` permanently redirect to `/contributors`.

## Repository map

| Path | Purpose |
| --- | --- |
| `app/` | Next.js App Router pages and global styles |
| `components/` | Reusable server and client UI components |
| `lib/data/` | Typed fictional seed data and selectors |
| `lib/domain/` | Pure scoring, filtering and distribution logic |
| `lib/config/` | Scoring rubric configuration |
| `lib/types.ts` | Shared data model |
| [MANIFESTO.md](MANIFESTO.md) | Founding philosophy and long-term vision |
| [docs/PROJECT.md](docs/PROJECT.md) | Product requirements, scope and non-goals |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | Implemented architecture and future seams |
| [docs/ECONOMICS.md](docs/ECONOMICS.md) | Merit, rewards, penalties and distribution |
| [docs/GOVERNANCE.md](docs/GOVERNANCE.md) | Verification, fairness, appeals and decisions |
| [docs/AI_EVALUATION.md](docs/AI_EVALUATION.md) | Review pipeline, scoring and security |
| [docs/BUILD.md](docs/BUILD.md) | Build and verification procedures |
| [docs/ROADMAP.md](docs/ROADMAP.md) | Incremental milestones |

## Data and architecture notes

V0.1 uses modular TypeScript seed data rather than SQLite. This keeps the visual milestone small and avoids native-module risk; persistence and migrations are deferred to the GitHub integration milestone. Ledger balances, project totals, leaderboard shares and project pools are derived from the shared data and pure domain functions rather than duplicated page constants.

## Limitations

This is a V0.1 proof of concept, not a production service.

- All projects, people, evaluations and financial figures are fictional and simulated.
- GitHub integration, live AI evaluation, persistence and authentication are not implemented.
- Scoring weights, merit formulas and distribution rules are proposals, not calibrated policy.
- Verification is limited to unit tests, typecheck, build and smoke checks; there is no cross-browser, visual-regression or accessibility suite.
- Nothing here is financial, legal or tax advice.

## Contributing

GitMerit is licensed under the [Apache License 2.0](LICENSE). See [docs/GOVERNANCE.md](docs/GOVERNANCE.md) for decision-making and appeals. Do not begin a milestone without approval.

## License

**Apache License 2.0** — see [LICENSE](LICENSE).

## Disclaimer

GitMerit is an experimental research prototype. All projects, people, evaluations and financial figures in the demo are fictional. Simulated earnings are not money, securities, wages or promises of future payment. Nothing here is financial, legal or tax advice.