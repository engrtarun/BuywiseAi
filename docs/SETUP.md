# Setup

Everything needed to run BuyWise AI on your machine.

## Requirements

- Node.js 22 or later
- npm
- A Cloudflare account (deploy only, not needed for `npm run dev`)

## Install

```bash
git clone https://github.com/engrtarun/BuywiseAi.git
cd BuywiseAi
npm install
npm run dev
```

Open http://localhost:3000

## Environment variables

Create `.env.local` in the project root. It is gitignored, never commit it.

| Variable | Used for | Notes |
| --- | --- | --- |
| `GOOGLE_CLIENT_ID` | Google sign-in | OAuth client from Google Cloud Console |
| `GOOGLE_CLIENT_SECRET` | Google sign-in | pairs with the ID above |
| `GEMINI_API_KEY` | primary reasoning model | also accepts `GEMINI_API_KEY_1` ... `GEMINI_API_KEY_20` for rotation |
| `GROQ_API_KEY` | fallback reasoning model | value must start with `gsk_` |
| `SERPER_API_KEY` | live product search | also accepts `SERPER_API_KEY_1` ... for rotation |
| `UPSTASH_VECTOR_REST_URL` | semantic retrieval | optional |
| `UPSTASH_VECTOR_REST_TOKEN` | semantic retrieval | optional |
| `NEXT_PUBLIC_SITE_URL` | canonical site URL | defaults to `https://buywiseai.pages.dev` |

Keys defined as `*_1`, `*_2` ... are rotated round-robin per request, so one
rate limit does not stop the whole chat.

## Commands

```bash
npm run dev        # local dev server on :3000
npm run build      # production build
npm run lint       # eslint
npm test           # node test runner
npm run check      # syntax check on repo scripts
npm run cf:migrate # apply D1 migrations
npm run db:generate # new migration from a schema change
npm run deploy     # build and deploy to Cloudflare
```

## Database

Cloudflare D1. Schema lives in `src/db/schema.ts`, SQL in `migrations/`.

```bash
npm run cf:migrate
```

## Project structure

```
src/
├── app/           # routes: page, chat, login, signup, profile, quick-buy,
│   │              # virtual-wardrobe, welcome + api/ endpoints
├── components/    # UI: chat, auth, checkout, onboarding, premium, ui
├── lib/           # auth, product search, providers, guardrails, caching,
│   │              # retrieval, env
├── db/            # schema.ts
├── config/        # modes, tour steps
├── contexts/ hooks/ i18n/ types/ utils/
migrations/        # D1 SQL
public/            # static assets
```

## Deploy

Every push to `main` runs `.github/workflows/deploy.yml`: applies D1
migrations, builds the Worker, syncs secrets, deploys the Pages proxy.
Live at https://buywiseai.pages.dev/

Local build needs at least one Gemini key set, otherwise the build step fails.
