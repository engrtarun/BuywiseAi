# Contributing

Thanks for helping improve BuyWise AI! Every contribution — code, docs, tests,
workflow, or a one-line fix — follows the same issue-first workflow (adapted
from the [OpenMySet](https://github.com/engrtarun/OpenMySet) kit) in
[engrtarun/BuywiseAi](https://github.com/engrtarun/BuywiseAi).

## Quick start

1. **Find or open an issue first.**
   Search open and closed issues in this repository before starting
   (`gh issue list --repo engrtarun/BuywiseAi --state all --search "<topic>"`).
   If none matches, open one using the Feature, Bug, or Task/Chore form.
   Blank issues are disabled. A maintainer will triage the issue type, labels,
   milestone, and priority; the issue must have a GitHub issue type and a
   milestone before implementation starts.
2. **Read the workflow contract:**
   [`docs/GITHUB_ISSUES_WORKFLOW.md`](docs/GITHUB_ISSUES_WORKFLOW.md).
   Coding agents should start with [`AGENTS.md`](AGENTS.md) and the
   repo-local skills in [`.opencode/skill/`](.opencode/skill/README.md).
3. **Create a branch** using the Conventional Branch convention with the issue
   number:
   ```bash
   git checkout main
   git pull origin main
   git checkout -b feature/issue-<n>-short-description
   ```
   Use `feature/`, `bugfix/`, `chore/`, or `hotfix/` as appropriate.
4. **Set up and run locally** (Node.js 22+ and npm required; full environment,
   D1, OAuth, and deployment details are in [`docs/SETUP.md`](docs/SETUP.md)):
   ```bash
   npm install
   npm run dev        # UI and guest Explore work without Cloudflare bindings
   npm run preview    # OpenNext Cloudflare preview with local D1 bindings
   ```
5. **Make a focused change** that solves only the linked issue. Do not include
   unrelated work-in-progress files.
6. **Verify your change** with the checks that fit the change:
   - `npx tsc --noEmit` for type safety.
   - `npm test` and `npm run check` for governance, README, and script checks.
   - `npm run build` and, for Worker/deploy changes,
     `npx opennextjs-cloudflare build`.
   - `npm run build:go` only when touching the experimental Go Route Handler
     (requires Go 1.24+; self-host only, not Cloudflare production).
   - `npm run lint` when relevant; it is not part of default CI, so do not claim
     it is clean without actually running it.
   - For UI changes, check in a browser and include a clear verification note in
     the PR.
7. **Commit with storytelling:** use Conventional Commits and explain **why**
   in the body, then reference the issue:
   ```text
   fix(chat): keep fallback when writer JSON fails

   Writer parse failures could leave the stream empty for Explore users.
   Return the deterministic fallback response instead and cover the path.

   Refs #13
   ```
8. **Open a pull request** using the PR template. Put `Closes #<n>` or
   `Refs #<n>` in the **description**, add valid labels (3–6 orthogonal
   facets, maximum 8), and assign the milestone if it is not already on the
   linked issue. Wait for the required **Issue & label gate** check to pass.
9. **Close issues with evidence.** Include the PR/commit/deployment reference,
   checks run, live/browser verification when relevant, and remaining risk.

## Labels, milestones, and issue types

- Issue types: `Bug`, `Feature`, or `Task`.
- Required label facets: exactly one `type/*`, 1–2 `area/*`, optional one
  `status/*`, optional one `priority/*` or `severity:*`, and minimal context
  labels (`needs:verification`, `ci/actions`, etc.); 8 labels maximum.
- The catalog lives in [`config/labels.json`](config/labels.json). Sync it with
  `node scripts/sync-labels.mjs --repo engrtarun/BuywiseAi` (requires `gh`
  authentication; existing labels are upserted, nothing is deleted).
- Check the live label list before proposing a new one:
  `gh api repos/engrtarun/BuywiseAi/labels --paginate`. New labels require a
  documented reason (see the workflow guide).
- Every issue and PR belongs to a milestone naming a shippable outcome.

## Repo-local skills for agents

The repository ships skills adapted/vendored from `github/awesome-copilot`,
Ponytail, Caveman, and OpenMySet:

- [`.opencode/skill/github-issues`](.opencode/skill/github-issues/SKILL.md) —
  issue search, creation, triage, labels, milestones, closure.
- [`.opencode/skill/commit-message-storyteller`](.opencode/skill/commit-message-storyteller/SKILL.md) —
  Conventional Commit and PR narratives.
- [`.opencode/skill/conventional-branch`](.opencode/skill/conventional-branch/SKILL.md) —
  branch naming.
- [`.opencode/skill/ai-usage-stack`](.opencode/skill/ai-usage-stack/SKILL.md) —
  token-saving order of operations for coding agents.
- [`.opencode/skill/ponytail`](.opencode/skill/ponytail/SKILL.md) — smallest
  complete code change, no unrequested abstractions.
- [`.opencode/skill/caveman`](.opencode/skill/caveman/SKILL.md) — terse replies
  with code, paths, numbers, and errors kept verbatim.

See [`AGENTS.md`](AGENTS.md) and [`.opencode/skill/README.md`](.opencode/skill/README.md)
for how agents must pair them with the issue-first rule.

## Translations

The README ships in 23 languages. If you add or edit a translation, follow
[`docs/TRANSLATIONS.md`](docs/TRANSLATIONS.md): `config/languages.json` is the
single source of truth for the language bar, and the `README multi-language
lint` workflow validates every README on each PR. Keep the centered `BuyWise AI`
text header and do not add an image logo.

## Security and hygiene

- Never paste API keys, tokens, cookies, `.env` / `.dev.vars` values, or private
  user data into issues, PRs, commits, logs, or screenshots. Use Cloudflare
  Worker secrets or GitHub repository secrets instead.
- Do not weaken or bypass the PR governance gate, branch ruleset, or issue
  requirement.
- Leave unrelated dirty files and generated artifacts untouched.
- Report vulnerabilities privately as described in [`SECURITY.md`](SECURITY.md).

Questions about the workflow? Open a Task/Chore issue or ask in an existing
related issue.
