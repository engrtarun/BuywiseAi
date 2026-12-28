<p align="center">
  <a href="README.md">English</a> |
  <a href="README.hi.md">हिन्दी</a>
</p>

<h1 align="center">BuyWise AI</h1>

<p align="center"><strong>खोजना बंद करें। सही फ़ैसला लें।</strong></p>

<p align="center">
  <a href=".github/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/engrtarun/BuywiseAi/ci.yml?branch=main&style=flat-square" alt="CI" /></a>
  <a href=".github/workflows/readme-lint.yml"><img src="https://img.shields.io/github/actions/workflow/status/engrtarun/BuywiseAi/readme-lint.yml?branch=main&style=flat-square" alt="README lint" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-marigold?style=flat-square" alt="MIT License" /></a>
</p>

---

BuyWise AI एक Next.js 16 आधारित शॉपिंग असिस्टेंट है। यह लाइव प्रोडक्ट खोजता है, विकल्पों के फ़ायदे और नुकसान समझाता है, और ज़रूरत पड़ने पर गहन रिसर्च करता है।

### विशेषताएँ

- **Explore मोड** — तुरंत प्रोडक्ट खोजने के लिए, मेहमान के रूप में भी उपलब्ध।
- **Deep Research मोड** — ज़रूरतें पूछकर रैंक की गई सिफ़ारिशें, Google साइन-इन के बाद।
- **एक Qwen इंजन** — OpenAI-compatible endpoint (`qwen2.5-coder:7b` डिफ़ॉल्ट), busy retries, hard timeout और Zod-validated JSON जवाब।
- **लाइव Serper प्रोडक्ट सर्च** — भारत के लिए, चाहें तो कई API keys के रोटेशन और failover के साथ।
- **Cloudflare-first बैकएंड** — Workers, D1 और Drizzle ORM।
- **Google OAuth** — PKCE और D1 में सेव सर्वर-साइड सेशन।
- **प्रोफ़ाइल, चैट, quick-buy कार्ट आइटम और mock orders** D1 में सेव।
- **हिन्दी और अंग्रेज़ी UI**, light/dark थीम और मानक Next.js metadata routes।

### यह कैसे काम करता है

```
browser -> Next.js 16 App Router (pages, route handlers, server actions)
        -> Qwen (OpenAI-compatible chat completions) + Serper (shopping/organic search)
        -> optional reranker (Hugging Face cross-encoder, lexical fallback)
        -> Cloudflare D1 via Drizzle ORM
OpenNext Worker -> Cloudflare Pages proxy (https://buywiseai.pages.dev)
```

चेकआउट, ऑर्डर पेमेंट और virtual wardrobe का डेटा अभी mock है। Semantic cache और daily token limit वाला कोड मौजूद है, पर अभी चालू नहीं है।

### त्वरित शुरुआत

```bash
npm install
npm run dev        # Next.js dev server; guest Explore चलेगा, D1 वाले flows के लिए Worker runtime चाहिए
npm run preview    # OpenNext build + local Cloudflare preview with D1 bindings
npm run build
npx tsc --noEmit
npm test
```

पूरा setup, environment variables, D1 migrations और deployment [docs/SETUP.md](docs/SETUP.md) में है।

### कॉन्फ़िगरेशन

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

असली keys कभी commit न करें। लोकल Cloudflare preview के लिए `.dev.vars` और production के लिए Worker secrets इस्तेमाल करें। Key rotation के लिए `SERPER_API_KEY_1..20` दे सकते हैं। Google OAuth redirect URI `${NEXT_PUBLIC_SITE_URL}/api/auth/google/callback` होना चाहिए।

### दस्तावेज़

- Setup और deployment: [docs/SETUP.md](docs/SETUP.md)
- Agent और contributor गाइड: [AGENTS.md](AGENTS.md)
- CI workflow: [.github/workflows/ci.yml](.github/workflows/ci.yml)
- README lint workflow: [.github/workflows/readme-lint.yml](.github/workflows/readme-lint.yml)
- Scripts और dependencies: [package.json](package.json)

### लाइसेंस

MIT, देखें [LICENSE](LICENSE).

---

<p align="center">
  <strong>हमारी कम्युनिटी से जुड़ें</strong>&nbsp;
  <a href="https://instagram.com/engrtarundilwal"><img src=".github/assets/icons/instagram.svg" alt="" width="16" height="16"> Instagram</a> |
  <a href="https://twitter.com/engrtarundilwal"><img src=".github/assets/icons/x.svg" alt="" width="16" height="16"> X.com</a> |
  <a href="https://www.linkedin.com/company/engrtarundilwal/"><img src=".github/assets/icons/linkedin.svg" alt="" width="16" height="16"> LinkedIn</a> |
  <a href="https://www.youtube.com/channel/UCXRpzdti0tmOYY_CUUCL3KA"><img src=".github/assets/icons/youtube.svg" alt="" width="16" height="16"> YouTube</a> |
  <a href="https://whatsapp.com/channel/0029VbDV0Yw1Hspuztrj1Q3i"><img src=".github/assets/icons/whatsapp.svg" alt="" width="16" height="16"> WhatsApp</a>
</p>
