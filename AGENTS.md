<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# BuyWise AI Agent Guide

Read this file before changing code. For setup, env vars, deployment, and route details see [docs/SETUP.md](docs/SETUP.md).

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
| Tests | `npm test` (Node test runner; currently README language lint tests) |
| README lint | `npm test && node scripts/check-readmes.mjs` |
| Generate Drizzle migration | `npm run db:generate` |
| Apply remote D1 migrations | `npm run cf:migrate` |
| Deploy Worker | `npm run deploy` (`--keep-vars`) |

CI (`.github/workflows/ci.yml`) runs `npm install`, `npx tsc --noEmit`, `npm run build`, `npx opennextjs-cloudflare build`, and `npm run build:go` (Go 1.24+ via `actions/setup-go`) plus checks the staged `route.go` was cleaned up. Another workflow runs the README lint tests. Do not assume `npm run lint` is clean unless you actually run it; it is not part of default CI.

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
- `scripts/check-readmes.mjs`, `tests/readme-languages/*`, `config/languages.json` — README localization lint.

## Data and auth rules

- Use `getDb()` and existing tables; never add a second database client or ORM.
- Schema changes require editing `src/db/schema.ts`, running `npm run db:generate`, and committing the generated SQL file in `migrations/`. Never edit already-applied migrations; add a new one.
- Session cookie is `bw_session` (`sessionId.secret`), secret stored hashed (SHA-256) in `user_sessions`, 30-day TTL. Do not log tokens, keys, cookies, or secrets.
- `NEXT_PUBLIC_SITE_URL` drives OAuth redirect origin (`${siteUrl}/api/auth/google/callback`). Keep production default `https://buywiseai.pages.dev`.
- Profile validation lives in `src/app/api/profile/route.ts`; keep server-side validation for any new fields.
- Production Worker secret sync gap: `.github/workflows/deploy.yml` syncs `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `QWEN_API_KEY`, optional `QWEN_BASE_URL`; it does **not** sync `SERPER_API_KEY`, `HUGGINGFACE_API_KEY`, `QWEN_MODEL`, or `QWEN_ENDPOINT_URL`. Treat those as manually configured Worker secrets or update the workflow.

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
