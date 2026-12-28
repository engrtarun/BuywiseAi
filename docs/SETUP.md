# BuyWise AI Setup Guide

Last verified: 2026-12-28 against `main` (`8f5a6ccae33ec096b5e5694215ee3ee3e40c231d`).

- **Repository:** https://github.com/engrtarun/BuywiseAi (default branch `main`). No Git submodules; vendored skills and examples are committed directly.
- **Live site:** https://buywiseai.pages.dev (Cloudflare Pages proxy -> `buywiseai.engrtarun.workers.dev`).

BuyWise AI is a Next.js 16.5.3 App Router application deployed to Cloudflare Workers through OpenNext, with Cloudflare D1 as its only database. Google OAuth is custom (PKCE + server-side sessions in D1). The LLM runtime is a self-hosted Qwen 2.5 Coder endpoint; product search uses Serper.

## Stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 16.5.3 (App Router, React 19.2.4, TypeScript strict) |
| Styling | Tailwind CSS v4, Radix UI, Framer Motion |
| LLM | Qwen via OpenAI-compatible `/chat/completions` (`src/lib/qwen.ts`) |
| Search | Serper shopping + organic search (`src/lib/providers/serper.ts`, `src/lib/providers/test-serper.ts`) |
| Database | Cloudflare D1 binding `DB`, Drizzle ORM (`drizzle-orm`), schema in `src/db/schema.ts` |
| Auth | Google OAuth 2.0 with PKCE, HttpOnly `bw_session` cookie, D1 `users` + `user_sessions` |
| Deploy | `@opennextjs/cloudflare` Worker + Cloudflare Pages proxy Worker (`cloudflare/pages-proxy/_worker.js`) |
| Tests | Node built-in test runner (`tests/**/*.test.mjs`), README language lint, workflow governance/watcher tests |

There is no Supabase dependency, no NextAuth, no Gemini, and no Groq runtime. Old comments or log prefixes may still mention Gemini/Groq, but no code imports `@google/generative-ai`.

## Requirements

- Node.js 22 or newer (CI runs Node 22)
- npm
- A Cloudflare account with Workers, D1, and Pages (for preview/deploy)
- A Google OAuth Web client
- A Serper API key
- A Qwen endpoint + API key
- Go 1.24+ on `PATH` only if working with the experimental Go Route Handler (`dev:go`/`build:go`); Cloudflare production does not use it

## Local development

```bash
npm install
npm run dev
```

`npm run dev` starts the plain Next.js server. Good for UI work and guest Explore mode.

Some flows need Cloudflare bindings (`env.DB`, Worker env). Local Next dev has no D1 binding, so `/login`, profiles, saved chats, and quick-buy auth calls fail with `D1 binding DB is not configured`. Use the OpenNext Cloudflare preview or deployed Worker to exercise those flows:

```bash
npm run preview
```

Other scripts:

| Command | What it does |
| --- | --- |
| `npm run build` | Standard Next.js production build |
| `npm run dev:go` | Dev server with experimental Go Route Handlers enabled (`NEXT_ENABLE_GO_ROUTES=1`); needs Go 1.24+; self-host only |
| `npm run build:go` | Build with experimental Go Route Handlers enabled; needs Go 1.24+; self-host only |
| `npm run start:go` | Start a `build:go` build with Go Route Handlers enabled |
| `npm run deploy` | `opennextjs-cloudflare build && opennextjs-cloudflare deploy -- --keep-vars` |
| `npm run preview` | `opennextjs-cloudflare build && opennextjs-cloudflare preview` |
| `npm run cf:migrate` | `wrangler d1 migrations apply buywiseai --remote` |
| `npm run db:generate` | `drizzle-kit generate` after editing `src/db/schema.ts` |
| `npm run lint` | ESLint 9 flat config (`eslint`). Next 16 removed `next lint`. |
| `npm test` | Node test runner for `tests/**/*.test.mjs` |
| `npx tsc --noEmit` | TypeScript check |
| `npm run check` | Syntax check for repository scripts (`check-readmes`, `with-go-routes`, `check-openset-upstream`, PR validator, label and ruleset helpers) |

For local Cloudflare preview, put local secrets in `.dev.vars` (never commit it). Do not use `.env.local` for Worker preview secrets.

## Issue-first workflow and contributor docs

BuyWise AI follows the issue-first workflow adapted from OpenMySet: every change
needs an open issue (issue type, milestone, and facet labels) before branching,
a Conventional Branch name, a PR referencing `Closes #N`, and a passing
**Issue & label gate** check. Contracts and guides:

- [GITHUB_ISSUES_WORKFLOW.md](GITHUB_ISSUES_WORKFLOW.md) — full workflow, label policy, milestones, CLI examples, and ruleset.
- [CONTRIBUTING.md](../CONTRIBUTING.md), [SECURITY.md](../SECURITY.md), [TRANSLATIONS.md](TRANSLATIONS.md), [AI_USAGE_OPTIMIZATION.md](AI_USAGE_OPTIMIZATION.md).
- [AGENTS.md](../AGENTS.md) and repo-local skills in [.opencode/skill/README.md](../.opencode/skill/README.md).

Maintainer commands (require `gh` authentication; the scripts do not store secrets):

| Command | What it does |
| --- | --- |
| `node scripts/sync-labels.mjs --repo engrtarun/BuywiseAi` | Upsert the 56 labels from `config/labels.json`; never deletes existing labels. |
| `node scripts/setup-ruleset.mjs --repo engrtarun/BuywiseAi` | Create/update the active `main` ruleset requiring `Issue & label gate` plus non-fast-forward and deletion protection. Run after the rollout PR merges; add `--admin-bypass` only if intended. |
| `node scripts/check-readmes.mjs` | Validate all README translations against `config/languages.json`. |
| `node scripts/check-openset-upstream.mjs --repo engrtarun/BuywiseAi --dry-run` | Report whether upstream OpenMySet moved past `.github/openset-sync.json` without creating or updating an issue. Needs `GITHUB_TOKEN` or `GH_TOKEN` (read upstream + read issues). Without `--dry-run`, creates/updates one rolling Task issue; the scheduled workflow runs it daily with the built-in `GITHUB_TOKEN`. |
| `npm test` | Run README language lint, issue-workflow governance/watcher, and webhook tests. |
| `npm run check` | Syntax-check repository scripts. |

### OpenMySet upstream watcher

- `.github/openset-sync.json` pins the last reviewed upstream commit (`upstream`, `ref`, `sha`, `syncedAt`). Upstream is `engrtarun/OpenMySet@main` (public).
- `.github/workflows/openset-upstream-watch.yml` runs daily at 06:17 UTC and on `workflow_dispatch` (input `dry_run`). It compares the pinned `sha` with upstream and, when upstream moved, creates or updates one rolling open issue titled `[Task] OpenMySet upstream update available`: type `Task`, milestone `Repository updates`, labels `type/chore`, `area/workflow`, `area/ci`, `status/needs-triage`, `priority/medium`, marker `<!-- openset-upstream-watch -->`. The body includes the compare link and commit/file summary. Up to date exits 0 with no issue writes; it never edits code or the baseline.
- Implementation lives in `scripts/check-openset-upstream.mjs`; tests live in `tests/issue-workflow/openset-upstream-watch.test.mjs`. To adopt upstream changes, use an issue-first branch/PR, update `sha` and `syncedAt` in `.github/openset-sync.json`, and preserve BuyWise-specific adaptations.
- Manual check: `node scripts/check-openset-upstream.mjs --repo engrtarun/BuywiseAi --dry-run` (needs `GITHUB_TOKEN` or `GH_TOKEN`; `--baseline path` overrides the JSON path). Set `GITHUB_API_URL` only for GitHub Enterprise API endpoints.

## Experimental Go Route Handlers (Next.js 16.5)

Next.js 16.5 added experimental native Go support: `route.go` API endpoints and `proxy.go` request interception under `experimental.goRoutes` (Turbopack only). This repo includes one opt-in demo endpoint:

- `examples/go-routes/api/go/health/route.go` is the source; Go scripts stage it to `src/app/api/go/health/route.go`, where `GET /api/go/health` returns `{"status":"ok","runtime":"go","timestamp":"..."}`.
- `next.config.ts` enables `experimental.goRoutes` only when `NEXT_ENABLE_GO_ROUTES=1`.
- `scripts/with-go-routes.mjs` stages example Go routes into `src/app/api/**`, sets that variable cross-platform for `npm run dev:go`, `npm run build:go`, and `npm run start:go`, and removes staged files on exit/signals. `predev`/`prebuild` also clean stale staged routes.
- The route file cannot live permanently under `src/app`: Turbopack fails any build that sees a `route.go` while `experimental.goRoutes` is off (`Error: Unable to compile route.go` / `route.go requires experimental.goRoutes: true`). `src/app/api/go` is reserved for staged Go routes.

Try it locally with Go 1.24+ installed:

```bash
npm run dev:go
# open http://localhost:3000/api/go/health
```

```bash
npm run build:go
npm run start:go
```

Requirements and limits: Go 1.24+ is needed for dev/build (`next start` runs the compiled executable without Go); Webpack is unsupported; Go handlers are always dynamic (no ISR, `generateStaticParams`, or `output: 'export'`); `route.go` uses `package route` and top-level `GET`/`POST`/... functions taking `(http.ResponseWriter, *http.Request)`. `proxy.go` requires a Go module and cannot coexist with `proxy.ts`; this repo does not use it.

**Cloudflare limitation:** `@opennextjs/cloudflare` does not support Go route handlers (opennextjs-cloudflare#1564, no support planned) because Cloudflare Workers cannot spawn native Go executables. The production Worker build must leave `NEXT_ENABLE_GO_ROUTES` unset, so `/api/go/health` returns 404 on Cloudflare and the Go file is inert there. Never enable the flag in `.github/workflows/deploy.yml`; use this feature only for self-hosted `next start`/standalone Node+Go deployments.

## Environment variables

| Variable | Required | Notes |
| --- | --- | --- |
| `GOOGLE_CLIENT_ID` | Yes | Google OAuth Web client ID. |
| `GOOGLE_CLIENT_SECRET` | Yes | Google OAuth Web client secret. |
| `QWEN_API_KEY` | Yes | Bearer token for the Qwen endpoint. `LLM_API_KEY` is a legacy alias. |
| `SERPER_API_KEY` | Yes for search | Primary Serper key. Also accepts `SERPER_API_KEY_1`..`SERPER_API_KEY_20`, or comma-separated `SERPER_API_KEY` / `SERPER_API_KEYS`. Keys rotate round-robin and fail over on HTTP 403/429. No hardcoded fallback keys. |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Canonical URL, default `https://buywiseai.pages.dev`. Used for OAuth redirect URI, metadata, sitemap, and robots. |
| `QWEN_BASE_URL` | Optional | Explicit OpenAI-compatible base URL. A `/v1` suffix is appended when missing. If unset, the app fetches `QWEN_ENDPOINT_URL`. |
| `QWEN_ENDPOINT_URL` | Optional | Remote endpoint JSON, default `https://raw.githubusercontent.com/researchtarundilwal/server-Qwen2.5Coder/live/endpoint.json`. Parsed keys: `base_url`, `baseUrl`, or `url`; optional `model`. Cached 60 seconds. |
| `QWEN_MODEL` | Optional | Default `qwen2.5-coder:7b`. |
| `HUGGINGFACE_API_KEY` | Optional | Enables Hugging Face cross-encoder reranking in deep research. Falls back to lexical reranking on timeout/error. |
| `GITHUB_WEBHOOK_SECRET` | Yes for push webhook | Worker secret; HMAC-SHA256 secret configured on the GitHub repository push webhook. Synced by deploy from GitHub Actions repository secret `WEBHOOK_SECRET`. Never commit it. |
| `GITHUB_AUTO_ISSUE_TOKEN` | Yes for push webhook | Worker secret; GitHub token used by `/api/webhooks/github` to create Task issues. Synced by deploy from GitHub Actions repository secret `AUTO_ISSUE_TOKEN`. Prefer a fine-grained PAT limited to this repo with `issues: write`. Never commit it. |

Qwen client behaviour (`src/lib/qwen.ts`): JSON mode uses `response_format: { type: "json_object" }`, default timeout 82s, default max tokens 220, default temperature 0.4. Busy responses (HTTP 429, 502, 503) retry after 2.5s, 5s, 10s, and 15s.

Google OAuth redirect URI to register:

```
${NEXT_PUBLIC_SITE_URL}/api/auth/google/callback
```

Local example if you run on port 3000: `http://localhost:3000/api/auth/google/callback`. OAuth routes are dynamic and use PKCE S256 with state/verifier cookies.

Never commit real secrets. Production secrets live as Cloudflare Worker secrets (`npx wrangler secret put <NAME>`). GitHub Actions uses repository secrets for `CLOUDFLARE_API_TOKEN` and secret sync (`GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `QWEN_API_KEY`, optional `QWEN_BASE_URL`, `AUTO_ISSUE_TOKEN`, `GITHUB_WEBHOOK_SECRET`).

## Cloudflare deployment

Files involved:

- `wrangler.jsonc` — Worker `buywiseai`, D1 binding `DB` to database `buywiseai` (`90a5c601-630c-45fe-a78a-e2cbab5992d0`), migrations directory `migrations/`, compatibility flags `nodejs_compat`, `nodejs_compat_populate_process_env`, `global_fetch_strictly_public`.
- `open-next.config.ts` — `defineCloudflareConfig({})`.
- `.github/workflows/deploy.yml` — on push to `main` or manual dispatch:
  1. `npm install`
  2. `npx wrangler d1 migrations apply buywiseai --remote`
  3. `npm run deploy` with `QWEN_API_KEY=build-placeholder`
  4. Sync Worker secrets `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `QWEN_API_KEY`, optional `QWEN_BASE_URL`, required `GITHUB_AUTO_ISSUE_TOKEN` (repo secret `AUTO_ISSUE_TOKEN`), and required `GITHUB_WEBHOOK_SECRET` (repo secret `WEBHOOK_SECRET`). Missing required secrets fail the deploy step.
  5. Deploy Pages proxy: `wrangler pages deploy cloudflare/pages-proxy --project-name buywiseai --branch main --commit-dirty=true`
- `cloudflare/pages-proxy/_worker.js` — proxies requests to `https://buywiseai.engrtarun.workers.dev`, preserves path/query, rewrites `Origin` only for Server Actions (`next-action` header), and rewrites redirect `Location` back to the public host.

Live site: https://buywiseai.pages.dev

Important deployment gap: the workflow does not sync `SERPER_API_KEY` (or rotated `SERPER_API_KEY_*`), `HUGGINGFACE_API_KEY`, `QWEN_MODEL`, or `QWEN_ENDPOINT_URL` to the Worker. Set them once with `npx wrangler secret put SERPER_API_KEY` (and the others as needed), or add them to the workflow's secret sync step. Without `SERPER_API_KEY`, Explore/Deep Research product search fails even if the build succeeds.

## GitHub push webhook (auto-created issues)

The repository push webhook posts to `https://buywiseai.pages.dev/api/webhooks/github`. The route verifies `X-Hub-Signature-256` (HMAC-SHA256 over the raw body using `GITHUB_WEBHOOK_SECRET`), answers signed `ping` events with HTTP 200, and ignores non-`push` events.

For `push` events on `refs/heads/*` with at least one commit, it creates a GitHub issue through the REST API using `GITHUB_AUTO_ISSUE_TOKEN`:

- **Title:** `Update pushed to <branch>: <shortSha> — <first commit subject>`
- **Type / milestone:** Task, milestone `2` "Repository updates"
- **Labels:** `type/chore`, `area/ci`, `status/needs-triage`, `priority/low`
- **Body:** repository link, branch, head commit, compare URL, pusher, up to 20 commits, and the GitHub delivery id in an HTML comment.

Tag pushes, branch deletes (`deleted: true`), empty pushes, and other repositories are ignored with HTTP 200/202. No retry deduplication exists beyond the delivery id comment.

GitHub repository webhook setup (manual, not stored in git):

```bash
gh api repos/engrtarun/BuywiseAi/hooks -f name=web \
  -f "config[url]=https://buywiseai.pages.dev/api/webhooks/github" \
  -f config[content_type]=json -f "config[secret]=$GITHUB_WEBHOOK_SECRET" \
  -f config[insecure_ssl]=0 -F active=true -f 'events[]=push'
```

Repository Actions secrets required for deploy: `AUTO_ISSUE_TOKEN` (GitHub token with `issues: write` on this repo) and `WEBHOOK_SECRET` (same value as the webhook config secret; GitHub Actions blocks repo secret names starting with `GITHUB_`). To rotate: update the GitHub Actions secret, update the repo webhook secret, then redeploy `main` (or run the deploy workflow manually) so Wrangler syncs the new Worker secrets.

Verify deliveries with `gh api repos/engrtarun/BuywiseAi/hooks/<id>/deliveries` (ping should be 200) or create a throwaway branch push and confirm the new Task issue appears; deleting that branch should not create another issue.

## Database (Cloudflare D1)

Schema: `src/db/schema.ts`. Initial migration: `migrations/0001_init.sql`.

| Table | Purpose |
| --- | --- |
| `users` | Google identity fields (`id`, `email`, `name`, `picture`). |
| `user_sessions` | Hashed session secrets, expiry (30 days), user agent. |
| `profiles` | Display name, size, budget, preferences, theme/mode preferences, seed color, token counters. |
| `quickbuy_profiles` | Quick-buy sizing/budget preferences. |
| `chat_sessions` | Chat title, mode, pinned flag, requirements JSON, active flag, timestamps. |
| `chat_messages` | Chat messages with role, content, metadata, timestamps. |
| `orders` | Mock Quick Buy order records (no payment processing). |
| `user_saved_products` | Saved/wishlist/cart products synced per user. |
| `daily_message_limits` | Per-user daily counter rows (writing happens, but limit enforcement is disabled). |

Changing schema:

```bash
# edit src/db/schema.ts
npm run db:generate
# commit generated migration in migrations/
npm run cf:migrate   # applies remote D1 migrations (needs Cloudflare auth)
```

`getDb()` in `src/lib/cloudflare.ts` requires the Worker `DB` binding. Server code must use it instead of opening a new database or adding Supabase.

## Routes and code map

Next.js 16 conventions in use:

- Pages are Server Components by default; interactive files opt in with `"use client"`.
- Dynamic request APIs are async (`await cookies()`); if adding pages with `params` or `searchParams`, treat them as Promises and unwrap with `await` or React `use()`.
- Route handlers live at `src/app/api/**/route.ts` and use `NextRequest` / `NextResponse`. The only `route.go` is opt-in (`NEXT_ENABLE_GO_ROUTES=1`, self-host only) and must stay off in Cloudflare builds.
- Special files: `src/app/layout.tsx`, `loading.tsx`, `error.tsx`, `global-error.tsx`, `not-found.tsx`.
- Metadata routes: `src/app/robots.ts`, `sitemap.ts`, `manifest.ts`.
- No middleware exists. In Next.js 16, `middleware.ts` is replaced by `src/proxy.ts`; use that only if request interception is actually needed.
- Simple redirects stay in `next.config.ts` (`/chat` -> `/`, permanent).

Pages:

| Route | File | Notes |
| --- | --- | --- |
| `/` | `src/app/page.tsx` | Main chat UI. Guest Explore works; Deep Research/Quick Buy/Food require sign-in per `src/config/modesConfig.ts`. |
| `/login`, `/signup` | `src/app/login/page.tsx`, `signup/page.tsx` | Google OAuth entry. |
| `/profile` | `src/app/profile/page.tsx` | Profile and preferences; PATCH `/api/profile`. |
| `/quick-buy` | `src/app/quick-buy/page.tsx` | Swipe/quick-buy UI; mock checkout and saved products. |
| `/virtual-wardrobe` | `src/app/virtual-wardrobe/page.tsx` | Local/mock wardrobe data. |
| `/chat` | redirect in `next.config.ts` | 308 redirect to `/`; duplicate page was deleted. |

API route handlers:

| Endpoint | Method | Notes |
| --- | --- | --- |
| `/api/auth/google` | GET | Starts OAuth redirect with PKCE. |
| `/api/auth/google/callback` | GET | Exchanges code, creates user/session, sets `bw_session`. |
| `/api/auth/me` | GET | Returns `{ user, profile }` or nulls; no-store. |
| `/api/auth/signout` | POST | Clears session cookie and destroys session row. |
| `/api/chat` | POST | Chat stream; explicit mode (no auto-routing), SSE-like `data:` chunks ending `[DONE]`, `maxDuration = 60`. |
| `/api/enhance-prompt` | POST | Rewrites short shopping query with Qwen; fallback text on error. |
| `/api/outfit-rating` | POST | Outfit scoring with Qwen; auth + guest limit cookie logic. |
| `/api/profile` | PATCH | Validates and updates profile fields; auth required. |
| `/api/quick-buy` | GET | Returns mock food item for `mode=food`, empty data otherwise. |
| `/api/quick-buy/actions` | POST | Auth required. `action_type=buy` inserts a mock completed order; otherwise upserts saved/cart product. |
| `/api/suggested-prompts` | POST | Returns default prompts. |
| `/api/suggestions` | GET | Returns default suggestions; force-dynamic. |
| `/api/go/health` | GET | Experimental Go Route Handler; registered only when `NEXT_ENABLE_GO_ROUTES=1` (self-host only, not Cloudflare). |
| `/api/webhooks/github` | POST | GitHub push webhook receiver. Verifies `X-Hub-Signature-256`, handles signed `ping`, and auto-creates a Task issue on `push` to a head branch with commits. Requires `GITHUB_WEBHOOK_SECRET` + `GITHUB_AUTO_ISSUE_TOKEN`; see the webhook section above. |

Server actions live in `src/app/actions/chat.ts` (`"use server"`): session creation, message persistence, listing, pin/rename/delete, requirements update, title generation, and token-limit helpers.

## Chat pipeline

1. Client posts to `/api/chat` with an explicit mode (`explore` or `deep_research`). Mode auto-routing was removed.
2. Access checks run in `src/lib/chatAccess.ts`.
3. Explore: `runStreamingWriter` calls Qwen once for a JSON response (`explore_carousel`, `search_intent`, or `text_response`). Inline search runs when products are needed. `searchForProducts` calls Serper shopping search, dedupes, keeps max 2 results per store, and slices to 6 products.
4. Deep research: with 2+ requirements, `searchForProducts(query, 6)` runs and `executeRerankedSearch` pulls top 15 organic Serper results into `src/lib/retrieval/*`. Optional Hugging Face cross-encoder has an 800ms timeout; lexical scoring is the fallback (primary >= 0.85 max 3, secondary >= 0.5 max 2).
5. Writer produces validated JSON via Zod (`schemaGuardrails`), then the route emits `data: { type: "chunk" | "metadata" | ... }\n\n` events and ends with `[DONE]`. On writer failure it emits a deterministic fallback response.
6. `src/lib/caching/semanticCache.ts` is a disabled no-op (always MISS). Do not rely on Upstash caching.
7. The route makes best-effort temp-file writes for chat context; these are not durable and fail harmlessly on Workers.

Sessions/history: logged-in users persist sessions and messages in D1; guests use ephemeral `guest-...` session ids and do not get saved history.

Quick-buy orders: `orders` rows store `paymentMethod = "Quick Buy (Swipe)"` and `status = "completed"` without charging anything. This is a mock checkout.

## Checks and CI

- `.github/workflows/ci.yml` runs `npm install`, `npx tsc --noEmit`, `npm run build`, `npx opennextjs-cloudflare build`, and `npm run build:go` (Go installed via `actions/setup-go`, version `stable`) with `NEXT_PUBLIC_SITE_URL=https://buywiseai.pages.dev` and `QWEN_API_KEY=build-placeholder`.
- `npm run build:go` compiles the opt-in Go route; the Cloudflare adapter build step runs with the flag unset to ensure production still builds without Go routes.
- `.github/workflows/readme-lint.yml` runs `npm run check`, `npm test`, and `node scripts/check-readmes.mjs`.
- `.github/workflows/issue-label-gate.yml` runs on PRs (and manual dispatch) with read-only `contents`, `issues`, and `pull-requests` permissions. It validates the linked open issue, issue type, milestone, and label facets. On the first rollout PR it bootstraps the validator from the PR head because `main` does not have it yet; later PRs use the trusted base-branch copy.
- `.github/workflows/openset-upstream-watch.yml` runs daily (cron `17 6 * * *`) and via `workflow_dispatch` (`dry_run` boolean) with `contents: read` and `issues: write`. It checks `.github/openset-sync.json` against `engrtarun/OpenMySet@main`, opens or updates one rolling Task issue, and never pushes code or edits the baseline.
- `.github/workflows/codeql.yml` runs CodeQL (`javascript-typescript`, `build-mode: none`) on pushes to `main`, PRs to `main`, weekly (`41 5 * * 1`), and manual dispatch with read-only code access plus `security-events: write` for findings upload. The repository is public, so code scanning is available.
- `npm run check` syntax-checks `scripts/check-readmes.mjs`, `scripts/with-go-routes.mjs`, `scripts/check-openset-upstream.mjs`, `.github/scripts/validate-pr-governance.mjs`, `scripts/sync-labels.mjs`, and `scripts/setup-ruleset.mjs`.
- `npm test` runs `tests/readme-languages/*`, `tests/issue-workflow/*` (PR governance and OpenMySet upstream watcher), and `tests/github-webhook.test.mjs` (HMAC signature verification and push-issue formatting).
- `scripts/check-readmes.mjs` validates every README listed in `config/languages.json` (English, Hindi, plus 21 translations = 23 READMEs): shared language bar, identical `###` heading counts, identical code fence counts, identical relative link sets, existing relative links, the five social icons in order, README-lint badge presence, and no untranslated footer in `README.hi.md`.
- If you edit any README, keep every translation aligned and run `npm test && node scripts/check-readmes.mjs`.

## Known gaps and things not to document as working

- Daily token limits are not enforced: `src/app/actions/chat.ts` keeps constants and counting but skips blocking (`if (false && ...)`); `useDailyMessageLimit` returns placeholder values. Do not claim limits work.
- Semantic caching is disabled/no-op; `@upstash/vector` and Upstash env vars are unused.
- Checkout and payment are mocked; virtual wardrobe uses mock/local data.
- `npm run dev` cannot exercise D1-backed auth/profile/history/quick-buy actions; use `npm run preview` or deployed Worker.
- Production deploy workflow syncs `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `QWEN_API_KEY`, optional `QWEN_BASE_URL`, and required `GITHUB_AUTO_ISSUE_TOKEN`/`GITHUB_WEBHOOK_SECRET` (from repo secrets `AUTO_ISSUE_TOKEN`/`WEBHOOK_SECRET`). It still does not sync `SERPER_API_KEY`, `HUGGINGFACE_API_KEY`, `QWEN_MODEL`, or `QWEN_ENDPOINT_URL`; set them manually or extend `.github/workflows/deploy.yml`.
- GitHub push webhook is manual repository configuration and is not reproducible from git. It creates one Task issue per branch push with commits (no dedupe beyond delivery id comment), skips tag pushes/deletes/empty pushes, and hardcodes repo `engrtarun/BuywiseAi` plus milestone number `2`. The issue token should be a fine-grained PAT scoped to this repo (`issues: write`) rather than a broad maintainer token.
- OpenMySet upstream updates are not auto-applied: `.github/openset-sync.json` is updated only by an adopting PR, and the watcher only maintains one rolling issue. It never pushes code, changes repo files, or consumes repository secrets; it uses the workflow's built-in `GITHUB_TOKEN` with `contents: read` and `issues: write`.
- Legacy packages remain in `package.json` (for example `@google/generative-ai`, `@upstash/vector`, `@floating-ui/*`, `shadcn`, `ts-node`, Jest/testing-library dev dependencies). They have no runtime imports in `src/`, but removing them requires regenerating `package-lock.json`.
- Hardcoded Serper fallback keys were removed from `src/lib/agents/keyManager.ts`. Any key ever committed must be rotated in Serper.
- `/welcome` and the duplicate `/chat` page were removed; `/chat` still 308-redirects to `/` for old links.
- Experimental Go Route Handlers (`route.go`) cannot run on Cloudflare Workers; `NEXT_ENABLE_GO_ROUTES` stays unset in production and the Go endpoint is self-host-only.

## Troubleshooting

| Symptom | Cause / fix |
| --- | --- |
| `D1 binding DB is not configured` | Running outside Worker runtime or `DB` binding missing. Use `npm run preview`/deploy and check `wrangler.jsonc`. |
| `QWEN_API_KEY is not configured` | Set `QWEN_API_KEY` in local `.dev.vars` or Worker secrets. |
| `Qwen returned an empty response` / `Qwen HTTP 503` | Endpoint busy or misconfigured. Client retries 429/502/503 with backoff; check endpoint JSON / `QWEN_BASE_URL`. |
| OAuth `redirect_uri_mismatch` | Register `${NEXT_PUBLIC_SITE_URL}/api/auth/google/callback` exactly in Google Cloud Console. |
| Product search returns nothing | Missing/invalid `SERPER_API_KEY` or all keys exhausted; set Worker secret or use `SERPER_API_KEY_1..20`. |
| README lint fails | Sync all READMEs listed in `config/languages.json`: same `###` count, same code fences, same relative links, five icons in order, language bar exact. |
| Build passes but login fails on deployment | Worker secrets not set (`GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `QWEN_API_KEY`) or D1 migrations not applied. |
| `Issue & label gate` fails | Link an open same-repo issue with `Closes #N`/`Refs #N`; set issue type and milestone; apply one `type/*`, 1–2 `area/*`, at most one `status/*`, at most one `priority/*`/`severity:*`, max 8 labels. |
| Webhook returns 401 | Signature mismatch: webhook config secret must equal Worker `GITHUB_WEBHOOK_SECRET`, and payload must be raw JSON. Re-set the webhook secret and redeploy after rotating. |
| Webhook returns 500 | Worker secrets `GITHUB_WEBHOOK_SECRET` or `GITHUB_AUTO_ISSUE_TOKEN` are missing; run deploy with repo secrets `WEBHOOK_SECRET` and `AUTO_ISSUE_TOKEN` set. |
| Webhook returns 502 | GitHub rejected issue creation: token lacks `issues: write` or milestone `2` "Repository updates" is missing/closed. Check Worker logs for `[github-webhook] issue create failed`. |
| Ping delivery failed | Confirm `https://buywiseai.pages.dev/api/webhooks/github` is deployed, active, and reachable; redeliver ping from GitHub webhook settings. |
| Deploy fails with "Missing required repository secrets" | Set `AUTO_ISSUE_TOKEN` and `WEBHOOK_SECRET` alongside the existing Google/Qwen repo secrets. |
| Watcher fails with `401 Bad credentials` | Local `GITHUB_TOKEN`/`GH_TOKEN` is missing or expired; in Actions the script uses the built-in `secrets.GITHUB_TOKEN`. |
| Watcher fails with `Milestone "Repository updates" not found or closed` | Reopen or create the open milestone `Repository updates`; the watcher cannot file issues without it. |
| Watcher fails with `403 Resource not accessible by integration` | The workflow token cannot write issues; verify repository/org Actions settings allow `issues: write` (the workflow requests `issues: write`). |
| Watcher logs a compare `(404)` warning | The pinned SHA/ref is missing upstream; refresh `.github/openset-sync.json` in an adopting PR or fix `upstream`/`ref`. |
| Workflow script cannot resolve repo or `gh` auth | Run `gh auth login` or pass `--repo engrtarun/BuywiseAi`; settings scripts only change GitHub when run by a maintainer. |
