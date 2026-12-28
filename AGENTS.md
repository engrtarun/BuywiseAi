<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# BuyWise AI Agent Guide

Read this file before changing code. For setup, env vars, deployment, and route details see [docs/SETUP.md](docs/SETUP.md). For contributor workflow see [CONTRIBUTING.md](CONTRIBUTING.md) and [docs/GITHUB_ISSUES_WORKFLOW.md](docs/GITHUB_ISSUES_WORKFLOW.md).

- **Canonical repository:** https://github.com/engrtarun/BuywiseAi (default branch `main`). This repo has no Git submodules; vendored skills and examples are committed directly.
- **Public URL:** https://buywiseai.pages.dev (Cloudflare Pages proxy -> `buywiseai.engrtarun.workers.dev`).
- **Repo metadata:** `package.json` carries `repository`, `homepage`, `bugs`, `description`, and `license`; keep them pointing at this repo and live URL.

<!-- BEGIN:issue-first-workflow -->
## Issue-first workflow (mandatory)

> **STOP — mandatory GitHub Issues rule (no issue, no work):** Before editing
> any file, creating a branch, committing, opening a PR, or deploying, search
> the repository issues and create or reuse a tracked issue in
> [`engrtarun/BuywiseAi`](https://github.com/engrtarun/BuywiseAi/issues). Every
> issue and PR must carry valid orthogonal facet labels (`type/*`, `area/*`,
> optional `status/*`, `priority/*` or `severity:*`, and context labels), a
> milestone, and an issue type (`Bug`, `Feature`, or `Task`). PRs must reference
> an open issue in this repository (`Closes #N`, `Fixes #N`, `Resolves #N`, or
> `Refs #N`) and pass the required **Issue & label gate** check. This applies to
> **every** change — features, bug fixes, performance work, docs, chores,
> skills, CI, templates, and one-line emergency fixes. There are no exceptions
> and no bypasses.

### 1. Mandatory workflow

Follow this sequence in order. Full contract, examples, and CLI snippets live in
[`docs/GITHUB_ISSUES_WORKFLOW.md`](docs/GITHUB_ISSUES_WORKFLOW.md).

1. **Search first.** Resolve the repository with
   `gh repo view --json nameWithOwner -q .nameWithOwner`, then search both open
   and closed issues for the topic
   (`gh issue list --repo <owner>/<repo> --state all --search "<topic>"`). Reuse
   an existing issue or reopen a closed issue when the problem has returned.
   Never open a duplicate.
2. **Create or reuse one tracked issue before touching files.** Use the issue
   forms in `.github/ISSUE_TEMPLATE/` where possible. Include concrete context,
   scope, checkable acceptance criteria, and related issues. Apply the issue
   type, orthogonal labels, assignee if owned, and a milestone.
3. **Create a conventionally named branch.** Use
   `<type>/issue-<number>-<short-kebab-description>` (for example
   `feature/issue-12-add-oauth-login` or
   `chore/issue-11-workflow-templates`). Never work directly on `main` when you
   can open a PR.
4. **Implement in small, verifiable slices.** Keep the diff focused on the
   linked issue. Do not fold unrelated cleanup into the same change.
5. **Verify before claiming success.** Run the relevant tests, typecheck, lint,
   build, and browser/API checks for the touched surface. Record the exact
   commands and outcomes.
6. **Open a pull request.** Write a narrative description (why, what changed,
   how it was verified, risks/rollback), reference the issue in the PR
   **description** (`Closes #N` or `Refs #N`), assign the matching labels and
   milestone, and wait for `Issue & label gate` to pass. Draft PRs are skipped
   by the gate only until marked ready for review.
7. **Close only with evidence.** Post what changed, commit/PR/deploy reference,
   tests and checks run, browser or live verification when applicable, and any
   residual risk. An issue closed with only "done" is incomplete.

**No excuses, no bypasses.** Missing tools, plan mode, urgency, a tiny diff, or
a lack of an existing issue are not permission to skip the workflow. If you
cannot create or access the issue tracker, stop and tell the user what is
blocked; do not edit files and open a post-hoc issue later.

#### Pull request and branch rules

- Put the issue reference in the **PR description**, not only in the title or a
  commit message. GitHub only auto-closes issues for closing keywords targeting
  the default branch (`main`).
- Do not push directly to `main`. Use branches and PRs even if your credentials
  could bypass the ruleset.
- Do not weaken, disable, or bypass `.github/workflows/issue-label-gate.yml`,
  `.github/scripts/validate-pr-governance.mjs`, or the active repository
  ruleset. Changes to governance files require their own tracked issue and PR.
- Draft PRs are not exempt once marked ready for review. The required **Issue &
  label gate** check must pass before merge.

### 2. Naming and storytelling

Clear names and narrative context are part of the definition of done.

| Artifact | Convention | Example |
| --- | --- | --- |
| Issue title | `[Type] Imperative outcome`, 72 characters or less | `[Feature] Add OAuth login for workspace members` |
| Issue type | GitHub issue type `Bug`, `Feature`, or `Task` (not a replacement for `type/*` labels) | `Feature` + `type/feature` |
| Branch | `<type>/issue-<number>-<kebab-description>` | `feature/issue-12-add-oauth-login` |
| Commit subject | Conventional Commits, imperative, 72 characters or less | `feat(auth): add OAuth login for workspace members` |
| Commit body | Explain the problem, why the change was made, and trade-offs | before/after behavior and user impact |
| PR description | Summary, linked issue, changes, verification, risk/rollback | use `.github/pull_request_template.md` |

Use the repository skills in `.opencode/skill/` for detailed guidance:

| Skill | Use it for |
| --- | --- |
| [`github-issues`](.opencode/skill/github-issues/SKILL.md) | Searching, creating, triaging, labelling, milestone assignment, linking, and evidence-based closure |
| [`commit-message-storyteller`](.opencode/skill/commit-message-storyteller/SKILL.md) | Turning a diff into a why-focused Conventional Commit and clear PR narrative |
| [`conventional-branch`](.opencode/skill/conventional-branch/SKILL.md) | Creating and validating consistent branch names |

### 3. Label policy

Check the live labels before choosing one:
`gh api repos/<owner>/<repo>/labels --paginate`. Prefer existing labels.
Creating a new label requires a documented deep reason in the issue or PR:
name the near-match labels that were insufficient, the recurring scope it
covers, its orthogonal namespace, and a concise description with a
namespace-consistent color. Never create vague, joke, duplicate, or single-use
labels; never rename or delete labels without owner approval.

Use **orthogonal facets** on issues and PRs (target 3–6 labels, hard limit 8):

| Facet | Rule | Examples |
| --- | --- | --- |
| What it is | Exactly one `type/*` label (legacy `bug` / `enhancement` only as fallback when no `type/*` is present) | `type/feature`, `type/bug`, `type/perf`, `type/chore`, `type/docs` |
| Where it lives | 1–2 `area/*` labels | `area/api`, `area/ui`, `area/data`, `area/workflow` |
| Where it is | 0–1 `status/*` label | `status/in-progress`, `status/in-review`, `status/verified` |
| Urgency / severity | 0–1 combined `priority/*` or `severity:*` label | `priority/high`, `severity:critical` |
| Extra context | Only what is needed from `platform/*`, `provider/*`, `ci/*`, `needs:*` | `ci/actions`, `needs:verification` |

Examples:

- API performance: `type/perf`, `area/api`, `priority/high`,
  `status/in-review`, `needs:verification`.
- New login flow: `type/feature`, `area/ui`, `area/api`, `priority/high`,
  `status/in-review`, `needs:verification`.

Avoid combined mega-labels (for example `feature-ai-bridge-deepseek`),
contradictory pairs (`status/done` + `status/in-progress`, `type/bug` +
`type/feature`), and more than 8 labels total. `area/workflow` covers repository
governance: `AGENTS.md`, issue/PR workflow, skills, and contributor templates.

### 4. Milestones and issue types

- Every issue and PR belongs to a milestone. Use an existing open milestone
  when it matches; otherwise create a milestone for the shippable outcome
  before opening issues. Milestone titles are concise outcome names (for
  example `Workspace Authentication`).
- Every issue has a GitHub issue type: `Bug`, `Feature`, or `Task`. Issue forms
  do not set types automatically, so the maintainer or agent triaging the
  issue assigns it before work begins.
- The PR gate verifies the linked open issue, the issue type, a milestone on
  the linked issue or PR, valid label facets, and the 8-label limit. Keep
  issues and PRs updated when scope or verification changes.

### 5. Engineering guardrails

- Follow the project's own stack conventions, setup docs, and existing shared
  helpers. Read the managed agent section of this file (if any) before writing
  code.
- Use the repository's documented package manager, scripts, and test runner.
  Run the checks relevant to your change before claiming success: focused
  tests, the full test suite, typecheck, lint, and build for user-facing or
  build-affecting changes. For UI changes, verify in a browser and include
  evidence when possible.
- Work only on the linked issue. Leave unrelated dirty files, generated
  artifacts, and another contributor's changes untouched.
- Never paste secrets, API keys, tokens, cookies, `.env` values, or private
  user data into issues, PRs, commits, logs, or documentation. Redact evidence.
- When reporting to the user, be concise and include what changed, what was
  verified, and any remaining risk or follow-up.

### 6. References

- [`docs/GITHUB_ISSUES_WORKFLOW.md`](docs/GITHUB_ISSUES_WORKFLOW.md) — full issue, label, milestone, PR, and closure contract.
- [`CONTRIBUTING.md`](CONTRIBUTING.md) — contributor quick start.
- [`.opencode/skill/README.md`](.opencode/skill/README.md) — repo-local skills index and attribution.
- [`.github/workflows/issue-label-gate.yml`](.github/workflows/issue-label-gate.yml) and [`.github/scripts/validate-pr-governance.mjs`](.github/scripts/validate-pr-governance.mjs) — enforced PR gate.
- [`.github/ISSUE_TEMPLATE/`](.github/ISSUE_TEMPLATE/) and [`.github/pull_request_template.md`](.github/pull_request_template.md) — forms and PR checklist.
<!-- END:issue-first-workflow -->

## Project snapshot

- **Framework:** Next.js 16.5.3 App Router, React 19.2.4, TypeScript strict, Tailwind CSS v4.
- **Runtime target:** Cloudflare Workers via `@opennextjs/cloudflare`; public URL https://buywiseai.pages.dev through a Pages proxy Worker.
- **Database:** Cloudflare D1 binding `DB` only, accessed through `getDb()` (`src/lib/cloudflare.ts`) and Drizzle (`src/db/schema.ts`). No Supabase, no Prisma, no other DB.
- **LLM:** self-hosted Qwen 2.5 Coder via OpenAI-compatible endpoint (`src/lib/qwen.ts`). No Gemini/Groq runtime. Some old comments/log prefixes may still say Gemini; ignore stale naming.
- **Search:** Serper shopping + organic search (`src/lib/providers/serper.ts`, `src/lib/providers/test-serper.ts`). Keys come from env (`SERPER_API_KEY`, optional `SERPER_API_KEY_1..20`, legacy comma list). Never hardcode keys.
- **Auth:** custom Google OAuth with PKCE, HttpOnly `bw_session` cookie, D1 sessions (`src/lib/auth.ts`, `src/lib/google-oauth.ts`).
- **i18n:** client-side English/Hindi only (`src/contexts/I18nContext.tsx`, `src/i18n/en.ts`, `src/i18n/hi.ts`).

## Commands

| Task | Command |
| --- | --- |
| Dev server | `npm run dev` (guest Explore works; D1-backed flows need Worker runtime) |
| Experimental Go dev (self-host only) | `npm run dev:go` (sets `NEXT_ENABLE_GO_ROUTES=1`; needs Go 1.24+) |
| Local Cloudflare preview with D1 | `npm run preview` |
| Production build | `npm run build` |
| Experimental Go build/start (self-host only) | `npm run build:go`, then `npm run start:go` |
| Typecheck | `npx tsc --noEmit` |
| Lint | `npm run lint` (ESLint 9; `next lint` was removed in Next 16) |
| Tests | `npm test` (Node test runner; README language lint, issue-workflow governance/watcher, and webhook tests) |
| README lint | `npm test && node scripts/check-readmes.mjs` |
| Script syntax checks | `npm run check` |
| Generate Drizzle migration | `npm run db:generate` |
| Apply remote D1 migrations | `npm run cf:migrate` |
| Deploy Worker | `npm run deploy` (`--keep-vars`) |

CI (`.github/workflows/ci.yml`) runs `npm install`, `npx tsc --noEmit`, `npm run build`, `npx opennextjs-cloudflare build`, and `npm run build:go` (Go 1.24+ via `actions/setup-go`) plus checks the staged `route.go` was cleaned up. `.github/workflows/readme-lint.yml` runs `npm run check`, `npm test`, and `node scripts/check-readmes.mjs`. `.github/workflows/issue-label-gate.yml` runs the required **Issue & label gate** check on PRs. `.github/workflows/codeql.yml` runs CodeQL (`javascript-typescript`, `build-mode: none`) on PRs, pushes to `main`, and weekly. `.github/workflows/openset-upstream-watch.yml` runs daily and on manual dispatch (`dry_run` input): it compares `.github/openset-sync.json` with `engrtarun/OpenMySet@main` and creates or updates one rolling Task issue; it never pushes code or edits the baseline. Do not assume `npm run lint` is clean unless you actually run it; it is not part of default CI.

## Next.js 16 conventions

- Always read the matching guide under `node_modules/next/dist/docs/` before using an unfamiliar API. This repo targets Next 16, not older training-data APIs.
- App Router only: pages at `src/app/**/page.tsx`, route handlers at `src/app/api/**/route.ts`, server actions at `src/app/actions/*.ts` with `"use server"` at the top.
- Server Components are the default. Add `"use client"` only to interactive components. Existing providers/contexts are client components.
- Request APIs are async in this version: `await cookies()`, `await headers()`, and dynamic `params` / `searchParams` are Promises. In client components use `use()` if a page receives them.
- Keep simple redirects in `next.config.ts` (currently permanent `/chat` -> `/`). Do not create `middleware.ts`; Next 16 replaces it with `src/proxy.ts` if request interception is ever required.
- File conventions in use: `layout.tsx`, `loading.tsx`, `error.tsx`, `global-error.tsx`, `not-found.tsx`, plus metadata routes `robots.ts`, `sitemap.ts`, `manifest.ts`.
- Route handlers use `NextRequest` / `NextResponse`; validate JSON bodies and return consistent `{ error: string }` errors.
- Images are configured with `images.unoptimized: true` in `next.config.ts` because product images come from external CDNs.

### Experimental Go routes (self-host only)

- Next.js 16.5 supports experimental Go Route Handlers (`route.go`) and `proxy.go` via `experimental.goRoutes` + Turbopack. This repo keeps them **off by default**: production is Cloudflare Workers, and `@opennextjs/cloudflare` does not support Go route handlers (`opennextjs-cloudflare#1564`, no support planned).
- Opt in only for local/self-hosted Node+Go runs with `NEXT_ENABLE_GO_ROUTES=1` (wrapped by `npm run dev:go`, `npm run build:go`, `npm run start:go`). Requires Go 1.24+ on `PATH` for dev/build; compiled `next start` needs no Go toolchain.
- Demo source lives outside the app tree at `examples/go-routes/api/go/health/route.go` -> staged to `src/app/api/go/health/route.go`, serving `GET /api/go/health` with `{status,runtime,timestamp}` only when the flag is on. Staging is required because Next/Turbopack fails any build that sees a `route.go` in the app tree while `experimental.goRoutes` is off (`Error: Unable to compile route.go` / `route.go requires experimental.goRoutes: true`). The wrapper stages before spawning, cleans on exit/signals, and `predev`/`prebuild` clean stale staged files. `src/app/api/go` is reserved for staged Go routes.
- Never set `NEXT_ENABLE_GO_ROUTES` in Cloudflare deploy/CI build steps; it would break the Worker adapter path. Build steps must not contain a `route.go` file in the app tree unless using a `*:go` script.
- Go handlers use `package route` with top-level `GET`/`POST`/etc. functions taking `(http.ResponseWriter, *http.Request)`. They are always dynamic (no ISR/`generateStaticParams`/`output: 'export'`). `proxy.go` would require a Go module and cannot coexist with `proxy.ts`; not used here.

## Repository map

- `src/app/page.tsx` — main chat page (client) and SSE-like stream consumer.
- `src/app/layout.tsx` — root fonts, metadata, provider stack, global onboarding/modal.
- `src/app/api/chat/route.ts` — chat orchestrator for Explore and Deep Research.
- `src/lib/qwen.ts` — Qwen client, endpoint discovery/cache, busy retries, JSON extraction helpers.
- `src/lib/agents/writer.ts` — Qwen writer prompts, single-call JSON response, inline search retry, fallbacks.
- `src/lib/agents/search.ts` — product search normalization, dedupe, limit 6.
- `src/lib/guardrails/apiOrchestrator.ts` — generative orchestration + Zod schema validation.
- `src/lib/retrieval/*` — deep-research retrieval/reranking pipeline (optional Hugging Face cross-encoder, lexical fallback).
- `src/lib/auth.ts`, `src/lib/google-oauth.ts`, `src/lib/auth-client.ts` — auth server/client helpers.
- `src/app/actions/chat.ts` — D1 server actions for sessions, messages, pin/rename/delete, title generation.
- `src/db/schema.ts`, `migrations/` — Drizzle schema and D1 migrations.
- `src/config/modesConfig.ts` — mode access flags (`explore` public; `deep_research`, `quick_buy`, `food` require auth).
- `src/contexts/OnboardingContext.tsx` — tour state; auto-starts only on `/` with localStorage key `buywise_v3_tour_done`.
- `src/hooks/useQuickBuy.ts`, `src/components/quick-buy/*`, `src/app/api/quick-buy/*` — quick-buy flow (mock orders/saved items).
- `cloudflare/pages-proxy/_worker.js` — Pages proxy to `buywiseai.engrtarun.workers.dev`; rewrites `Origin` for Server Actions.
- `examples/go-routes/api/go/health/route.go` — opt-in experimental Go Route Handler source, staged to `src/app/api/go/health/route.go` only by Go scripts.
- `scripts/with-go-routes.mjs` — cross-platform wrapper staging `examples/go-routes/api/**` into `src/app/api/**`, setting `NEXT_ENABLE_GO_ROUTES=1`, and cleaning up on exit (`--clean` for `predev`/`prebuild`).
- `src/app/api/webhooks/github/route.ts`, `src/lib/github-webhook.ts`, `tests/github-webhook.test.mjs` — GitHub push webhook receiver, HMAC verification/issue formatting helpers, and tests. Receives GitHub `push` events, verifies `X-Hub-Signature-256` with `GITHUB_WEBHOOK_SECRET`, and creates a Task issue via the GitHub REST API with `GITHUB_AUTO_ISSUE_TOKEN` (milestone `2` "Repository updates"; labels `type/chore`, `area/ci`, `status/needs-triage`, `priority/low`). Skips deleted branches, tags, and empty pushes. Setup and rotation live in `docs/SETUP.md`.
- `.github/openset-sync.json`, `.github/workflows/openset-upstream-watch.yml`, `scripts/check-openset-upstream.mjs`, `tests/issue-workflow/openset-upstream-watch.test.mjs` — pinned OpenMySet upstream baseline, scheduled watcher, rolling upstream-update Task issue (labels `type/chore`, `area/workflow`, `area/ci`, `status/needs-triage`, `priority/medium`; milestone `Repository updates`; type `Task`; marker `<!-- openset-upstream-watch -->`), and tests. The watcher only opens/updates one issue; adopt via an issue-first PR that updates the baseline SHA.
- `.github/workflows/codeql.yml` — CodeQL JavaScript/TypeScript analysis (`build-mode: none`) on PRs, pushes to `main`, weekly schedule, and manual dispatch.
- `scripts/check-readmes.mjs`, `tests/readme-languages/*`, `config/languages.json` — README localization lint.
- `.github/workflows/issue-label-gate.yml`, `.github/scripts/validate-pr-governance.mjs`, `.github/ISSUE_TEMPLATE/*`, `.github/pull_request_template.md` — issue-first PR gate, issue forms, and PR template.
- `.github/copilot-instructions.md`, `CONTRIBUTING.md`, `SECURITY.md`, `docs/GITHUB_ISSUES_WORKFLOW.md`, `docs/TRANSLATIONS.md`, `docs/AI_USAGE_OPTIMIZATION.md` — contributor workflow, translation, security, and AI-stack docs.
- `config/labels.json`, `scripts/sync-labels.mjs`, `scripts/setup-ruleset.mjs`, `.opencode/skill/**`, `tests/issue-workflow/*` — label catalog, GitHub settings helpers, repo-local skills, and workflow governance tests.

## Data and auth rules

- Use `getDb()` and existing tables; never add a second database client or ORM.
- Schema changes require editing `src/db/schema.ts`, running `npm run db:generate`, and committing the generated SQL file in `migrations/`. Never edit already-applied migrations; add a new one.
- Session cookie is `bw_session` (`sessionId.secret`), secret stored hashed (SHA-256) in `user_sessions`, 30-day TTL. Do not log tokens, keys, cookies, or secrets.
- `NEXT_PUBLIC_SITE_URL` drives OAuth redirect origin (`${siteUrl}/api/auth/google/callback`). Keep production default `https://buywiseai.pages.dev`.
- Profile validation lives in `src/app/api/profile/route.ts`; keep server-side validation for any new fields.
- Production Worker secret sync: `.github/workflows/deploy.yml` syncs `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `QWEN_API_KEY`, optional `QWEN_BASE_URL`, `GITHUB_AUTO_ISSUE_TOKEN` (repo secret `AUTO_ISSUE_TOKEN`), and `GITHUB_WEBHOOK_SECRET` (repo secret `WEBHOOK_SECRET`). It does **not** sync `SERPER_API_KEY`, `HUGGINGFACE_API_KEY`, `QWEN_MODEL`, or `QWEN_ENDPOINT_URL`; set those manually or extend the workflow. Deploy fails if `AUTO_ISSUE_TOKEN` or `GITHUB_WEBHOOK_SECRET` is missing.
- GitHub push webhook is repository configuration, not tracked in git: `https://buywiseai.pages.dev/api/webhooks/github`, `application/json`, event `push` only, secret matching Worker secret `GITHUB_WEBHOOK_SECRET`. Creating the webhook sends a signed `ping`; expect HTTP 200. Never put webhook secrets or tokens in files, chat, or issues.

## Chat behaviour that must not regress

- Chat mode is chosen explicitly by the client; do not reintroduce automatic mode routing.
- `/api/chat` emits SSE-like lines: `data: { ... }\n\n`, ending with `data: [DONE]\n\n`. Keep fallback responses for writer failures.
- Explore and deep research call Qwen via `qwenChat` with JSON-only system prompts. Prompts are kept static to reduce re-prompt overhead/contention.
- Deep research search uses top 15 organic Serper results; product search slices to 6 results max with max 2 per store. Optional reranker has an 800ms timeout; lexical fallback must remain.
- Semantic cache (`src/lib/caching/semanticCache.ts`) is deliberately disabled/no-op. Do not rely on it.
- Daily token limits in `src/app/actions/chat.ts` are **not enforced** (`if (false && ...)`), and `useDailyMessageLimit` returns placeholder values. Do not document or test them as active limits.
- Checkout/orders are mock (`paymentMethod = "Quick Buy (Swipe)"`, no payment). Virtual wardrobe data is mock/local.
- `chat_data/` tracked files were removed. Chat route temp-file context writes are best effort and not durable on Workers.

## Frontend and docs conventions

- Keep UI copy in both `src/i18n/en.ts` and `src/i18n/hi.ts`; `useI18n().t()` requires keys present in English translations.
- Theme tokens use Tailwind classes like `bg-ink-deeper`, `text-text-ondark`, `bg-marigold`, `text-chili`.
- README changes: `config/languages.json` is the source of truth for all README languages (English, Hindi, plus 21 translations = 23 READMEs). `scripts/check-readmes.mjs` requires every listed README to share the exact language bar, equal `###` heading counts, equal code-fence counts, identical relative link sets with all links existing, the five social icons in order (instagram, x, linkedin, youtube, whatsapp), the README-lint badge, and no untranslated English footer markers. Keep the centered `BuyWise AI` text header and language-bar style; do not re-add an image logo or delete translations.
- Keep docs accurate to code: update `docs/SETUP.md` and this file if routes, env vars, schema, deployment, or Next.js conventions change.
- Never commit `.dev.vars`, `.env*`, real API keys, or tokens. If a secret is ever exposed in git history, rotate it at the provider.

## Known dead ends / avoid repeating

- Do not re-add `/welcome` or `src/app/chat/page.tsx` (removed as unused; `/chat` redirects to `/`).
- Do not restore `agent-skills-local/`, `supabase/`, `chat_data/`, Docker files, or dead agent/component modules removed in the cleanup. Use git history if you truly need old code.
- Legacy packages still in `package.json` (`@google/generative-ai`, `@upstash/vector`, `@floating-ui/*`, `shadcn`, `ts-node`, testing-library/Jest dev deps) have no runtime imports in `src/`. Removing them needs a lockfile regeneration in a remote environment.
- Hardcoded Serper fallback keys were removed from `src/lib/agents/keyManager.ts`; only env-provided keys are used now. Rotate any previously committed keys.
- GitHub push webhook only reacts to `push` to head branches with commits; tag pushes, branch deletes, and empty pushes are ignored. It hardcodes repo `engrtarun/BuywiseAi` and milestone number `2`; update the route if the repo or milestone numbering changes. No retry deduplication beyond the delivery id in the issue footer.
- Do not auto-apply upstream OpenMySet changes or push directly to `main`. The watcher only files/updates one rolling issue; adoption goes through an issue-first PR that updates `.github/openset-sync.json` (`sha` and `syncedAt`) and preserves BuyWise-specific docs and edits.

<!-- BEGIN:ai-usage-stack -->
## AI usage optimization stack

> Reduce token spend without cutting correctness. Full guide:
> [`docs/AI_USAGE_OPTIMIZATION.md`](docs/AI_USAGE_OPTIMIZATION.md).

- **CodeGraph first for code questions.** If this repo has `.codegraph/`, use
  the `codegraph_explore` MCP tool (or `codegraph explore "<symbols>"`) before
  grep/read loops. It returns verbatim source plus call paths from a local
  SQLite symbol graph. After installing globally (`npm i -g @colbymchenry/codegraph`,
  `codegraph install --target opencode --location global --yes`), index with
  `codegraph init` in the repo root.
- **RTK compresses terminal output.** If `rtk` is installed, route noisy commands
  through it (`rtk git status`, `rtk npm test`, `rtk gain` to see savings). The
  OpenCode plugin rewrites shell calls automatically after `rtk init -g --opencode`.
- **Caveman for terse output.** Load the `caveman` skill (or `/caveman`) when the
  user asks for short answers. Code, paths, numbers, and errors stay verbatim.
- **Ponytail for minimal code.** Apply the `ponytail` skill on coding tasks: the
  smallest complete change, no unrequested abstractions or features.
- **billion-context for long sessions.** Keep it enabled globally for multi-hour
  sessions; it summarizes history instead of re-reading it. Compacting the
  context window around 30-40% usage keeps recall strong.
- **Model per task.** Use the strongest model for planning and the cheapest
  capable model for implementation and mechanical edits.
<!-- END:ai-usage-stack -->
