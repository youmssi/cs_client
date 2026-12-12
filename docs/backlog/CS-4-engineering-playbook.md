### CS-4 — One way of working for the website repository

**Type:** chore  ·  **Repos:** cs_client  ·  **Dependencies:** none  ·  **Size:** S

#### Why

Contributors (people and coding agents) had no written workflow: no branch
rules, no commit convention, no PR template, and a CI file left over from a
GitHub Pages sample that never matched this app.

#### Decision

Adopt the MRVIN100 engineering playbook for workflow, branch naming, commits,
pull requests and the no-authorship-trace rule. Its backend and frontend
guides are not adopted: the existing architecture stays the reference.

#### Behaviour

| Where | Before | After |
|---|---|---|
| Branches | ad-hoc names, PRs to `main` | `cs-<n>-<slug>` from `develop`, squash-merged |
| CI | GitHub Pages sample, push to `main` only | lint, type check and build on every PR to `develop` and `main` |
| Docs | README only | `AGENTS.md`, `CLAUDE.md`, `CONTRIBUTING.md`, PR template, story and ADR templates |

#### Acceptance criteria

- [ ] `pnpm lint`, `pnpm typecheck` and `pnpm build` pass locally and in CI
- [ ] The build succeeds without a reachable CMS
- [ ] No placeholder from the playbook is left in the copied files

#### Out of scope

- A test suite (added with the first story that needs one)
