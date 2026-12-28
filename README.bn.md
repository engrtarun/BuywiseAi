<p align="center">
  <a href="https://github.com/engrtarun/BuywiseAi">
    <picture>
      <source srcset=".github/assets/logo-dark.svg" media="(prefers-color-scheme: dark)">
      <img src=".github/assets/logo-light.svg" alt="BuyWise AI logo" width="420">
    </picture>
  </a>
</p>

<p align="center">খোঁজা বন্ধ করুন। সিদ্ধান্ত নিন।</p>

<p align="center">
  <a href="LICENSE"><img alt="license" src="https://img.shields.io/github/license/engrtarun/BuywiseAi?style=flat-square&label=license" /></a>
  <a href=".github/workflows/ci.yml"><img alt="build" src="https://img.shields.io/github/actions/workflow/status/engrtarun/BuywiseAi/ci.yml?style=flat-square&label=build" /></a>
  <a href=".github/workflows/readme-lint.yml"><img alt="docs" src="https://img.shields.io/github/actions/workflow/status/engrtarun/BuywiseAi/readme-lint.yml?style=flat-square&label=docs" /></a>
  <a href="package.json"><img alt="node" src="https://img.shields.io/badge/node-22%2B-3C873A?style=flat-square&logo=nodedotjs&logoColor=white" /></a>
</p>

<p align="center">
  <a href="README.md">English</a> |
  <a href="README.hi.md">हिन्दी</a> |
  <a href="README.zh.md">简体中文</a> |
  <a href="README.zht.md">繁體中文</a> |
  <a href="README.ko.md">한국어</a> |
  <a href="README.de.md">Deutsch</a> |
  <a href="README.es.md">Español</a> |
  <a href="README.fr.md">Français</a> |
  <a href="README.it.md">Italiano</a> |
  <a href="README.da.md">Dansk</a> |
  <a href="README.ja.md">日本語</a> |
  <a href="README.pl.md">Polski</a> |
  <a href="README.ru.md">Русский</a> |
  <a href="README.bs.md">Bosanski</a> |
  <a href="README.ar.md">العربية</a> |
  <a href="README.no.md">Norsk</a> |
  <a href="README.br.md">Português (Brasil)</a> |
  <a href="README.th.md">ไทย</a> |
  <a href="README.tr.md">Türkçe</a> |
  <a href="README.uk.md">Українська</a> |
  <a href="README.bn.md">বাংলা</a> |
  <a href="README.gr.md">Ελληνικά</a> |
  <a href="README.vi.md">Tiếng Việt</a>
</p>

---

BuyWise AI একটি শপিং সহকারী যার সাথে আপনি খোঁজার বদলে কথা বলেন। কী দরকার বলুন, এটি এক-দুটি প্রশ্ন করে, লাইভ পণ্যের ডেটা এনে দেয় এবং ছোট একটি তালিকা ও তার যুক্তিসহ ফেরত দেয়।

দশটি তুলনামূলক ট্যাবের বদলে একটি চ্যাট।

### ইনস্টলেশন

```bash
git clone https://github.com/engrtarun/BuywiseAi.git
cd BuywiseAi
npm install
npm run dev
```

Open http://localhost:3000. কী, কমান্ড ও ফোল্ডার কাঠামো এখানে — [docs/SETUP.md](docs/SETUP.md).

### যা যা আছে

- **Explore ও Deep Research** — একপাশে দ্রুত ব্রাউজিং, অন্যপাশে গুরুত্বপূর্ণ কেনাকাটার জন্য নির্দেশিত বহু-ধাপের ফ্লো।
- **লাইভ পণ্য অনুসন্ধান** — আসল দাম, রেটিং ও লিংক, সংখ্যা দিয়ে সাজানোর বদলে যুক্তির ধাপে পুনর্বিন্যাস করা।
- **দুটি ইঞ্জিন** — Gemini ভাবে, রেট লিমিট এলে Groq সামলায়।
- **কী রোটেশন** — প্রতিটি ইঞ্জিনের একাধিক কী ঘোরে, একটি লিমিট পুরো চ্যাট থামায় না।
- **স্ট্রাকচার্ড আউটপুট** — উত্তর নির্দিষ্ট JSON-এ আসে, তাই UI জানে কী দেখাতে হবে।
- **লগইন ও ইতিহাস** — Google সাইন-ইন, প্রোফাইল, আগের চ্যাট ও অর্ডার।

### কীভাবে কাজ করে

```
user query → router → explore | deep research
    → live product search → reasoning pass → JSON → UI
```

### রোডম্যাপ

- [ ] মক ফ্লোর বদলে আসল চেকআউট
- [ ] কেনাকাটার ইতিহাস ও প্রোফাইল সিঙ্ক
- [ ] আরও রিটেলার ও সরাসরি API

### অবদান রাখুন

আগে issue খুলুন, তারপর `main` থেকে ব্রাংচ নিন। PR-এর আগে `npm run lint` ও `npm run build` চালান।

### লাইসেন্স

MIT, দেখুন [LICENSE](LICENSE)।

---

<p align="center">
  <strong>আমাদের কমিউনিটিতে যোগ দিন</strong>&nbsp;
  <a href="https://instagram.com/engrtarundilwal"><img src=".github/assets/icons/instagram.svg" alt="" width="16" height="16"> Instagram</a> |
  <a href="https://twitter.com/engrtarundilwal"><img src=".github/assets/icons/x.svg" alt="" width="16" height="16"> X.com</a> |
  <a href="https://www.linkedin.com/company/engrtarundilwal/"><img src=".github/assets/icons/linkedin.svg" alt="" width="16" height="16"> LinkedIn</a> |
  <a href="https://www.youtube.com/channel/UCXRpzdti0tmOYY_CUUCL3KA"><img src=".github/assets/icons/youtube.svg" alt="" width="16" height="16"> YouTube</a> |
  <a href="https://whatsapp.com/channel/0029VbDV0Yw1Hspuztrj1Q3i"><img src=".github/assets/icons/whatsapp.svg" alt="" width="16" height="16"> WhatsApp</a>
</p>
