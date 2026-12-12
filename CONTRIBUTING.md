# Contributing to the MRVIN100 website

This guide is the workflow every change follows, from picking a story to shipping
it. The engineering rules live in `AGENTS.md`; read it before your first change.

## 1. Branches

| Branch | Role | Who writes to it |
|---|---|---|
| `main` | What runs in production | Release PRs only (`develop` → `main`) |
| `develop` | The next release, always green | Squash-merged story PRs only |
| `cs-<n>-<slug>` | One story | Its author |

Nothing is committed directly to `main` or `develop`.

## 2. One story, one branch, merged before the next

1. Take the next story from `docs/backlog/` and its number `CS-<n>`.
2. Branch from an up-to-date `develop`:

   ```bash
   git fetch origin develop
   git checkout -b cs-<n>-<slug> origin/develop
   ```

3. Build the story, its tests and its documentation on that branch.
4. Open a **draft** pull request against `develop` early.
5. **Merge the story into `develop` before starting the next one.** A story is
   finished only when its PR is squash-merged.

**Never stack a story on another unmerged story.** Stacked branches drift apart,
every squash-merge below turns into a conflict above, and nobody can review one
story in isolation. If a story depends on unmerged work, finish and merge that
work first.

**A story that spans repositories** has one branch per repository with the
same name. The producer of a contract (content schema, API) merges first; the
consumer follows once the contract is on `develop`.

## 3. What a story contains

Stories live in `docs/backlog/` and use `docs/templates/story.md`:

- **Why** — the user problem, in two or three sentences.
- **Decision(s)** — what was chosen and when, when the story needed a choice.
- **Screens / behaviour** — a short table of what changes where.
- **Acceptance criteria** — testable bullets, including edge cases.
- **Out of scope** — what this story deliberately does not do.

A choice with lasting consequences (data model, module split, pricing, a
provider) gets an ADR in `docs/adr/` (template: `docs/templates/adr.md`).

## 4. Before opening (or marking ready) the pull request

Every check below passes locally; CI runs the same ones and blocks the merge.

```bash
pnpm lint
pnpm typecheck
pnpm build
```

And:

- Every acceptance criterion is covered by a test, or verified by hand and
  listed in the PR while the repository has no test suite.
- Every new environment variable is in `env.example`, with a safe local default
  where possible.
- Database migrations are additive; a merged migration is never edited.
- Every user-facing string exists in French and English.
- UI changes: screenshots before/after, desktop and phone, attached to the PR.
- Dead code left behind by the change is removed.

## 5. Commits and pull requests

- **Commits:** Conventional Commits, `<type>(<scope>): <description>`, a body
  that explains *what changed and why*, and a `Refs: CS-<n>` trailer.
  Types: `feat`, `fix`, `refactor`, `test`, `docs`, `chore`, `perf`, `build`.
- **PR title** = the squash commit title.
- **PR body** follows `.github/pull_request_template.md`.
- **No AI authorship trace** in commits, PRs, comments or file headers.
- Keep PRs reviewable in one sitting. When a story is too big, split it by layer
  (schema → service → API → UI) or by feature slice, each part mergeable alone.

## 6. Review and merge

1. CI is green on the latest commit.
2. Every review thread is answered: fixed (name the commit) or explained.
3. Mark the PR ready and **squash-merge** into `develop`; delete the branch.
4. Only then start the next story from the updated `develop`.

A failing check is fixed at its root cause. Never skip, disable or quarantine a
test to get green; never push an empty commit to re-trigger CI.

## 7. Releasing

1. Open a release PR `develop` → `main` listing the stories it ships, the
   migrations and the new variables.
2. When CI is green, merge it with a **merge commit**.
3. Confirm the production deploy succeeded before announcing the release.
4. If production breaks, roll back first, then fix forward through the normal
   workflow.

## 8. Definition of done

- [ ] Acceptance criteria met and tested
- [ ] Checks green locally and in CI
- [ ] Docs updated (story, ADR, README, `.env.example`) when behaviour changed
- [ ] Screenshots for visual changes
- [ ] Squash-merged into `develop`, branch deleted
