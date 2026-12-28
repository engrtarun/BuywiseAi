<p align="center">
  <a href="README.md">English</a> |
  <a href="README.hi.md">हिन्दी</a>
</p>

<h1 align="center">BuyWise AI</h1>

<p align="center"><strong>Stop searching. Start deciding.</strong></p>

<p align="center">
  <a href=".github/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/engrtarun/BuywiseAi/ci.yml?branch=main&style=flat-square" alt="CI" /></a>
  <a href=".github/workflows/readme-lint.yml"><img src="https://img.shields.io/github/actions/workflow/status/engrtarun/BuywiseAi/readme-lint.yml?branch=main&style=flat-square" alt="README lint" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-marigold?style=flat-square" alt="MIT License" /></a>
</p>

---

BuyWise AI is a Next.js 16 shopping assistant. It searches live products, explains trade-offs, and runs deeper research when you need a considered answer.

### Features

- **Explore mode** for quick product discovery, with guest access.
- **Deep Research mode** for requirement gathering and ranked recommendations, available after Google sign-in.
- **One Qwen engine** through an OpenAI-compatible endpoint (`qwen2.5-coder:7b` by default), with busy retries, a hard timeout, and Zod-validated JSON responses.
- **Live Serper product search** for India, with optional API-key rotation and failover.
- **Cloudflare-first backend** using Workers, D1, and Drizzle ORM.
- **Google OAuth** with PKCE and server-side D1 sessions.
- **Saved profiles, chats, quick-buy cart items, and mock orders** in D1.
- **English and Hindi UI**, light/dark themes, and standard Next.js metadata routes.

### How it works

```
browser -> Next.js 16 App Router (pages, route handlers, server actions)
        -> Qwen (OpenAI-compatible chat completions) + Serper (shopping/organic search)
        -> optional reranker (Hugging Face cross-encoder, lexical fallback)
        -> Cloudflare D1 via Drizzle ORM
OpenNext Worker -> Cloudflare Pages proxy (https://buywiseai.pages.dev)
```

Checkout, order payment, and virtual wardrobe data are still mocked. The semantic cache and daily token limit code paths exist but are currently disabled.

### Quick start

```bash
npm install
npm run dev        # Next.js dev server; guest Explore works, D1-backed flows need Worker runtime
npm run preview    # OpenNext build + local Cloudflare preview with D1 bindings
npm run build
npx tsc --noEmit
npm test
```

Full setup, environment variables, D1 migrations, and deployment steps are in [docs/SETUP.md](docs/SETUP.md).

### Configuration

```bash
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
QWEN_API_KEY=
SERPER_API_KEY=
# Optional overrides
QWEN_BASE_URL=
QWEN_MODEL=qwen2.5-coder:7b
QWEN_ENDPOINT_URL=
NEXT_PUBLIC_SITE_URL=https://buywiseai.pages.dev
HUGGINGFACE_API_KEY=
```

Never commit real keys. For local Cloudflare preview use `.dev.vars`; for production set Worker secrets. `SERPER_API_KEY_1..20` can be used for key rotation. The Google OAuth redirect URI must be `${NEXT_PUBLIC_SITE_URL}/api/auth/google/callback`.

### Documentation

- Setup and deployment: [docs/SETUP.md](docs/SETUP.md)
- Agent and contributor guide: [AGENTS.md](AGENTS.md)
- CI workflow: [.github/workflows/ci.yml](.github/workflows/ci.yml)
- README lint workflow: [.github/workflows/readme-lint.yml](.github/workflows/readme-lint.yml)
- Scripts and dependencies: [package.json](package.json)

### License

MIT, see [LICENSE](LICENSE).

---

<p align="center">
  <strong>Join our community</strong>&nbsp;
  <a href="https://instagram.com/engrtarundilwal"><img src=".github/assets/icons/instagram.svg" alt="" width="16" height="16"> Instagram</a> |
  <a href="https://twitter.com/engrtarundilwal"><img src=".github/assets/icons/x.svg" alt="" width="16" height="16"> X.com</a> |
  <a href="https://www.linkedin.com/company/engrtarundilwal/"><img src=".github/assets/icons/linkedin.svg" alt="" width="16" height="16"> LinkedIn</a> |
  <a href="https://www.youtube.com/channel/UCXRpzdti0tmOYY_CUUCL3KA"><img src=".github/assets/icons/youtube.svg" alt="" width="16" height="16"> YouTube</a> |
  <a href="https://whatsapp.com/channel/0029VbDV0Yw1Hspuztrj1Q3i"><img src=".github/assets/icons/whatsapp.svg" alt="" width="16" height="16"> WhatsApp</a>
</p>
