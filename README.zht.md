<p align="center">
  <a href="https://github.com/engrtarun/BuywiseAi">
    <picture>
      <source srcset=".github/assets/logo-dark.svg" media="(prefers-color-scheme: dark)">
      <img src=".github/assets/logo-light.svg" alt="BuyWise AI logo" width="420">
    </picture>
  </a>
</p>

<p align="center">別再搜尋，直接決定。</p>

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

BuyWise AI 是一個用對話取代搜尋框的購物助理。說出你的需求，它會問一兩個問題，抓取即時商品資料，然後給出一份簡短清單和理由。

一個對話，勝過十個比價分頁。

### 安裝

```bash
git clone https://github.com/engrtarun/BuywiseAi.git
cd BuywiseAi
npm install
npm run dev
```

Open http://localhost:3000. 金鑰、指令和目錄結構都在這裡—— [docs/SETUP.md](docs/SETUP.md).

### 功能一覽

- **Explore 與 Deep Research** — 一邊是快速瀏覽，另一邊是為重要購買準備的多輪引導流程。
- **即時商品搜尋** — 真實價格、評分和連結，由推理環節重排，而不是按數字排序。
- **雙引擎** — Gemini 負責推理，觸發速率限制時 Groq 頂上。
- **金鑰輪替** — 每個引擎多把金鑰輪流使用，一個限額不會讓對話停擺。
- **結構化輸出** — 回答採用固定 JSON，介面總能知道要渲染什麼。
- **登入與歷史** — Google 登入、個人檔案、歷史對話和訂單。

### 工作原理

```
user query → router → explore | deep research
    → live product search → reasoning pass → JSON → UI
```

### 路線圖

- [ ] 以真實結帳取代目前的模擬流程
- [ ] 購買歷史與個人檔案同步
- [ ] 接入更多零售商和直接 API

### 參與貢獻

先開 issue，再從 `main` 拉分支。提 PR 前先跑 `npm run lint` 和 `npm run build`。

### 授權

MIT，見 [LICENSE](LICENSE)。

---

<p align="center">
  <strong>加入我們的社群</strong>&nbsp;
  <a href="https://instagram.com/engrtarundilwal"><img src=".github/assets/icons/instagram.svg" alt="" width="16" height="16"> Instagram</a> |
  <a href="https://twitter.com/engrtarundilwal"><img src=".github/assets/icons/x.svg" alt="" width="16" height="16"> X.com</a> |
  <a href="https://www.linkedin.com/company/engrtarundilwal/"><img src=".github/assets/icons/linkedin.svg" alt="" width="16" height="16"> LinkedIn</a> |
  <a href="https://www.youtube.com/channel/UCXRpzdti0tmOYY_CUUCL3KA"><img src=".github/assets/icons/youtube.svg" alt="" width="16" height="16"> YouTube</a> |
  <a href="https://whatsapp.com/channel/0029VbDV0Yw1Hspuztrj1Q3i"><img src=".github/assets/icons/whatsapp.svg" alt="" width="16" height="16"> WhatsApp</a>
</p>
