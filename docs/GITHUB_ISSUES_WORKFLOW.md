# GitHub Issues workflow — mandatory

> **No issue, no work.** Every change in this repository — feature, bug fix,
> performance work, docs, chore, CI, skill, template, deploy, research, or
> one-line emergency fix — must be tracked by a GitHub issue before any file is
> edited, committed, or pushed. Create or reuse the issue first; an issue opened
> after the work is a defect.

This guide is the implementation contract behind the top-level callout in
[`AGENTS.md`](../AGENTS.md) and the required `Issue & label gate` check. The
same rules are available to coding agents through the repo-local skills in
[`.opencode/skill/`](../.opencode/skill/README.md) and to GitHub Copilot via
[`.github/copilot-instructions.md`](../.github/copilot-instructions.md).

BuyWise AI adopts this workflow from the [OpenMySet](https://github.com/engrtarun/OpenMySet) kit. This repository keeps its own copy of the contract; upstream kit distribution scripts are not vendored here.

## 1. The workflow

1. **Search first.** Resolve the repository with
   `REPO="$(gh repo view --json nameWithOwner -q .nameWithOwner)"`, then search
   open and closed issues (`repo:$REPO is:issue <topic>`, or
   `gh issue list --repo "$REPO" --state all --search "<topic>"`). Reuse an
   existing issue; never open a duplicate. Reopen a closed issue if the problem
   returned.
2. **Create or reuse one issue before editing files.** Use the issue forms in
   [`.github/ISSUE_TEMPLATE/`](../.github/ISSUE_TEMPLATE/) (blank issues are
   disabled in the GitHub UI). Give it:
   - a specific title following `[Type] Imperative outcome` (about 72
     characters or less);
   - a concrete objective/problem, scope, and checkable acceptance criteria;
   - a GitHub issue type (`Task`, `Feature`, or `Bug`);
   - orthogonal facet labels from the policy below;
   - a milestone.
3. **Triage before work.** The author may set type/labels/milestone; otherwise
   the maintainer triaging the issue assigns them and removes
   `status/needs-triage`. Do not start implementation while the issue lacks a
   type or milestone.
4. **Create a conventionally named branch and implement.** Branch:
   `<type>/issue-<number>-<short-kebab-description>` (see section 2). Keep the
   diff focused on the linked issue.
5. **Verify and keep the issue updated.** Link related issues, add verification
   evidence as scope or results change, and never paste secrets into an issue.
6. **Open a pull request.** Use the
   [pull request template](../.github/pull_request_template.md). Put the issue
   reference in the **PR description**: `Closes #N` when the PR completes the
   issue, or `Refs #N` while work is in progress. Add matching labels and a
   milestone (on the issue or the PR).
7. **Pass the required gate and close only with evidence.** Wait for
   `Issue & label gate` to pass. Before closing, record what changed, the
   commit/PR/deployment reference, tests/checks run, browser/live evidence
   when applicable, and any remaining risk or follow-up issues.

Draft PRs are skipped by the gate until marked ready for review; once ready,
they must pass like any other PR.

### Automated issues from pushes

The repository push webhook (`POST /api/webhooks/github`) verifies GitHub's HMAC
signature and auto-creates a Task issue for each `push` to a head branch with
commits. Auto issues use milestone `2` "Repository updates" and labels
`type/chore`, `area/ci`, `status/needs-triage`, `priority/low`. They are update
notifications, not implementation approvals: triage, close, or link them from a
PR (`Closes #N`) when actual work is needed. Tag pushes, branch deletes, and
empty pushes are ignored. Webhook setup, secrets, and rotation live in
[`docs/SETUP.md`](SETUP.md); never paste webhook secrets or tokens into an issue
or PR.

### Automated issues from OpenMySet updates

The scheduled `OpenMySet upstream watcher` workflow
(`.github/workflows/openset-upstream-watch.yml`) compares
`.github/openset-sync.json` with `engrtarun/OpenMySet@main`. When upstream has
moved past the pinned `sha`, `scripts/check-openset-upstream.mjs` creates or
updates **one rolling open issue** marked with `<!-- openset-upstream-watch -->`:

- **Title:** `[Task] OpenMySet upstream update available`
- **Type / milestone:** Task, milestone `Repository updates`
- **Labels:** `type/chore`, `area/workflow`, `area/ci`, `status/needs-triage`,
  `priority/medium`
- **Body:** pinned baseline, latest upstream SHA, compare link, commit and
  changed-file summary, and adoption checklist.

When the baseline matches upstream, the watcher exits 0 without writing
anything. It never pushes code, edits the baseline, or opens duplicate rolling
issues. Review the compare link and adopt changes in a separate issue-first
branch/PR that updates `.github/openset-sync.json` (`sha` and `syncedAt`) and
preserves BuyWise-specific edits. Manual checks support the workflow dispatch
`dry_run` input or
`node scripts/check-openset-upstream.mjs --repo engrtarun/BuywiseAi --dry-run`.

## 2. Naming and storytelling

Clear names and a why-focused narrative are part of the definition of done.
Load the matching repo-local skill before doing this work.

| Artifact | Convention | Example |
| --- | --- | --- |
| Issue title | `[Type] Imperative outcome`, at most 72 characters | `[Feature] Add OAuth login for workspace members` |
| Issue type | GitHub issue type `Bug`, `Feature`, or `Task` (canonical; `type/*` label mirrors it for filtering) | `Feature` + `type/feature` |
| Branch | `<type>/issue-<number>-<kebab-description>` | `feature/issue-12-add-oauth-login` |
| Commit subject | Conventional Commits, imperative, at most 72 characters, no period | `feat(auth): add OAuth login for workspace members` |
| Commit body | Explain the problem, why this change was made, and trade-offs | before/after behavior and user impact |
| PR description | Summary, linked issue, changes, verification, risk/rollback | [`.github/pull_request_template.md`](../.github/pull_request_template.md) |

### Repo-local skills

| Skill | Source | Use for |
| --- | --- | --- |
| [`github-issues`](../.opencode/skill/github-issues/SKILL.md) | Adapted from `github/awesome-copilot` (MIT) | Issue search, creation, triage, labels, milestones, linking, closure |
| [`commit-message-storyteller`](../.opencode/skill/commit-message-storyteller/SKILL.md) | Vendored from `github/awesome-copilot` (MIT) | Turning diffs into narrative Conventional Commits and PR descriptions |
| [`conventional-branch`](../.opencode/skill/conventional-branch/SKILL.md) | Vendored from `github/awesome-copilot` (MIT) | Branch naming and validation |

### Branch naming

Use the `conventional-branch` skill with the repository issue prefix:

- `feature/issue-<n>-<description>` for features and enhancements;
- `bugfix/issue-<n>-<description>` for bug fixes;
- `chore/issue-<n>-<description>` for chores, docs, refactors, CI, workflow;
- `hotfix/` only for urgent production fixes;
- `release/vX.Y.Z` for release preparation.

Use lowercase kebab-case, no spaces or underscores, and include the linked
issue number in the description.

### Commit and PR storytelling

Use the `commit-message-storyteller` skill:

- Subject: `<type>(<scope>): <imperative summary>`, 72 characters or less.
- Body: explain **why** — the problem before, the user/contributor impact, and
  any trade-off. The diff already shows what changed.
- Footer: `Refs #<n>` while in progress, `Closes #<n>` when complete, plus
  `BREAKING CHANGE:` when applicable.
- Split logically separate changes into separate commits/issues instead of one
  mixed commit.

## 3. Label policy

Check the live labels before choosing one:
`gh api repos/$REPO/labels --paginate`. Prefer existing labels. Creating a new
label requires a documented deep reason in the issue/PR: name near-match labels
that were insufficient, the recurring scope, its orthogonal namespace, and a
description with a namespace-consistent color. Never create vague, joke,
duplicate, or single-use labels; never rename or delete labels without owner
approval.

Use **orthogonal facets** on issues and PRs (3–6 labels recommended, hard limit
8):

| Facet | Rule | Examples |
| --- | --- | --- |
| What it is | Exactly one `type/*` (legacy `bug` / `enhancement` accepted only as fallback when no `type/*` is present) | `type/feature`, `type/bug`, `type/perf`, `type/chore`, `type/docs`, `type/refactor` |
| Where it lives | 1–2 `area/*` labels | `area/api`, `area/ui`, `area/data`, `area/workflow` |
| Where it is | 0–1 `status/*` | `status/in-progress`, `status/in-review`, `status/verified` |
| Urgency / severity | 0–1 combined `priority/*` or `severity:*` | `priority/high`, `severity:critical` |
| Extra context | Minimal labels from `platform/*`, `provider/*`, `ci/*`, `needs:*` | `ci/actions`, `needs:verification` |

`area/workflow` covers repository governance: `AGENTS.md`, issue/PR workflow,
skills, and contributor templates. Avoid combined mega-labels (for example
`feature-ai-bridge-deepseek`) and contradictory pairs (`status/done` +
`status/in-progress`, `type/bug` + `type/feature`). Keep total labels at **8 or
fewer**.

Example facets:

- API performance: `type/perf`, `area/api`, `priority/high`,
  `status/in-review`, `needs:verification`.
- New login flow: `type/feature`, `area/ui`, `area/api`, `priority/high`,
  `status/in-review`, `needs:verification`.

The reusable generic label catalog lives in
[`config/labels.json`](../config/labels.json). Apply or update it with:

```bash
node scripts/sync-labels.mjs --repo "$REPO"
```

## 4. Milestones and issue types

- **Issue type required:** every issue gets one GitHub issue type — `Bug`,
  `Feature`, or `Task`. Issue forms do not set the type automatically, so
  triage or the agent creating the issue must assign it.
- **Milestone required:** every tracked issue and PR belongs to a milestone
  that names a shippable outcome (for example `Workspace Authentication`).
  Use an existing open milestone when it matches; create a new one before
  opening its issues if none fits.
- A PR may carry the milestone itself, but assigning it to the linked issue is
  preferred so backlog views stay accurate.
- GitHub REST expects the milestone **number** (`milestone: 3`), while `gh
  issue create`/`gh pr create` accept `--milestone "<title>"`.

## 5. CLI examples

```bash
# Resolve the current repository
REPO="$(gh repo view --json nameWithOwner -q .nameWithOwner)"

# Find an existing issue first
gh issue list --repo "$REPO" --state all --search "login"
gh api "repos/$REPO/labels" --paginate --jq '.[].name'
gh api "repos/$REPO/milestones?state=open&per_page=100" --jq '.[] | "#\(.number) \(.title)"'
gh api "repos/$REPO/issue-types" --jq '.[].name'

# Create a tracked issue with type, orthogonal facets, milestone, and owner
gh issue create --repo "$REPO" \
  --title "[Feature] Add OAuth login for workspace members" \
  --body-file path/to/issue-body.md \
  --type Feature \
  --label type/feature --label area/api --label area/ui \
  --label needs:verification \
  --milestone "Workspace Authentication" \
  --assignee "@me"

# Update metadata after triage
gh issue edit 12 --repo "$REPO" \
  --add-label area/ui --milestone "Workspace Authentication"

# Open a PR that links the issue and carries valid facets + milestone
gh pr create --repo "$REPO" \
  --title "feat(auth): add OAuth login for workspace members" \
  --body-file path/to/pr-body.md \
  --label type/feature --label area/api --label area/ui \
  --milestone "Workspace Authentication"
```

Long bodies should be written to a UTF-8 markdown file and passed with
`--body-file`.

## 6. The `Issue & label gate` check

Defined in [`.github/workflows/issue-label-gate.yml`](../.github/workflows/issue-label-gate.yml)
and [`.github/scripts/validate-pr-governance.mjs`](../.github/scripts/validate-pr-governance.mjs).
It runs on PR open, edit, reopen, sync, label/unlabel, and ready-for-review.

It fails when:

- the PR description has no same-repository issue reference
  (`Closes/Fixes/Resolves/Refs #N`) — cross-repo links do not count;
- none of the references resolves to an **open issue** (not a pull request);
- the linked issue has no GitHub issue type (`Bug`, `Feature`, or `Task`);
- neither the linked issue nor the PR has a milestone;
- the type facet is missing or duplicated, or legacy `bug`/`enhancement` labels
  are duplicated;
- the PR has zero or more than two `area/*` labels;
- the PR has more than one `status/*` label;
- the PR has more than one `priority/*` / `severity:*` label;
- the PR has more than 8 labels total.

Draft PRs are skipped until marked ready for review. The validator checks out
the trusted base commit, uses read-only permissions, and never prints secrets.
Unit tests for the validator live in
[`tests/issue-workflow/pr-governance.test.mjs`](../tests/issue-workflow/pr-governance.test.mjs).

### Branch protection / ruleset

Protect the default branch with an active ruleset named **Protect main: issue &
label gate**:

- required status check `Issue & label gate` (from GitHub Actions, integration
  ID `15368`);
- `non_fast_forward` (no force-pushes);
- `deletion` (the branch cannot be deleted).

From a project that has the synced kit scripts, create or update the ruleset
with:

```bash
node scripts/setup-ruleset.mjs --repo "$REPO"
```

Pass `--admin-bypass` only when a legacy automation genuinely needs direct
pushes to the default branch. Maintainers, contributors, and coding agents must
never use direct pushes, credential bypass, draft-PR tricks, or edits to the
gate workflow to avoid the issue/label/milestone workflow. All code, docs,
skills, templates, and CI changes go through a branch and PR. Any workflow that
writes to the default branch must use a PR or a documented mechanism that does
not weaken this gate.

## 7. Adopting and updating the workflow

This repository already carries the workflow files, issue forms, PR template,
label catalog, validator, gate workflow, and repo-local skills. The workflow was
adapted from the reusable [OpenMySet](https://github.com/engrtarun/OpenMySet)
kit (MIT).

After the rollout PR merges, sync labels and enable the branch ruleset
(maintainer/admin only; both scripts require `gh` authentication):

```bash
node scripts/sync-labels.mjs --repo engrtarun/BuywiseAi
node scripts/setup-ruleset.mjs --repo engrtarun/BuywiseAi
```

`sync-labels.mjs` upserts the catalog with `gh label create --force` and
deletes nothing. `setup-ruleset.mjs` creates or updates the active `main`
ruleset requiring the `Issue & label gate` check plus non-fast-forward and
deletion protection; pass `--admin-bypass` only if maintainers intentionally
need a bypass.

Upstream kit changes are not auto-synced. The scheduled OpenMySet upstream
watcher opens or updates one rolling issue when `engrtarun/OpenMySet@main` moves
past the pinned `.github/openset-sync.json`; review that issue and adopt changes
in a separate issue/PR while preserving the BuyWise-specific adaptations in
`AGENTS.md`, `CONTRIBUTING.md`, `SECURITY.md`, `docs/TRANSLATIONS.md`, and
`docs/SETUP.md`.

The `Issue & label gate` workflow runs the validator checked out from the base
branch (`main`), so a PR cannot weaken its own check. On the first rollout PR
the validator did not exist on `main` yet; the workflow fetched the PR head
validator for that one run only. Once the rollout PR merges, every later PR runs
the trusted base-branch copy. Enable the ruleset only after the rollout PR has
merged.

## 8. Sources

- [GitHub Docs — Linking a pull request to an issue](https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/linking-a-pull-request-to-an-issue)
- [GitHub Docs — About protected branches](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches)
- [GitHub Docs — Available rules for rulesets](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/available-rules-for-rulesets)
- [GitHub Docs — Managing labels](https://docs.github.com/en/issues/using-labels-and-milestones-to-track-work/managing-labels)
- [GitHub Docs — About milestones](https://docs.github.com/en/issues/using-labels-and-milestones-to-track-work/about-milestones)
- [Conventional Commits](https://www.conventionalcommits.org/)
- [Conventional Branch](https://conventionalbranch.org)
- [`github/awesome-copilot` skills](https://github.com/github/awesome-copilot/tree/main/skills) (MIT; vendored skills listed above)
