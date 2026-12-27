<p align="center">
  <a href="https://github.com/engrtarun/BuywiseAi">
    <picture>
      <source srcset=".github/assets/logo-dark.svg" media="(prefers-color-scheme: dark)">
      <img src=".github/assets/logo-light.svg" alt="BuyWise AI logo" width="420">
    </picture>
  </a>
</p>

<p align="center">别再搜索，直接决定。</p>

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

BuyWise AI 是一个用对话代替搜索框的购物助手。说出你的需求，它会问一两个问题，抓取实时商品数据，然后给出一份简短的清单和理由。

一个聊天，胜过十个比价标签页。

### 安装

```bash
git clone https://github.com/engrtarun/BuywiseAi.git
cd BuywiseAi
npm install
npm run dev
```

Open http://localhost:3000. 密钥、命令和目录结构都在这里—— [docs/SETUP.md](docs/SETUP.md).

### 功能一览

- **Explore 与 Deep Research** — 一边是快速浏览，另一边是为重要购买准备的多轮引导流程。
- **实时商品搜索** — 真实价格、评分和链接，由推理环节重排，而不是按数字排序。
- **双引擎** — Gemini 负责推理，触发速率限制时 Groq 顶上。
- **密钥轮换** — 每个引擎多个密钥轮流使用，一个限额不会让聊天停摆。
- **结构化输出** — 回答采用固定 JSON，界面总能知道该渲染什么。
- **登录与历史** — Google 登录、个人资料、历史聊天和订单。

### 工作原理

```
user query → router → explore | deep research
    → live product search → reasoning pass → JSON → UI
```

### 路线图

- [ ] 用真实结账替换当前的模拟流程
- [ ] 购买历史与个人资料同步
- [ ] 接入更多零售商和直接 API

### 参与贡献

先开 issue，再从 `main` 拉分支。提 PR 前先跑 `npm run lint` 和 `npm run build`。

### 许可证

MIT，见 [LICENSE](LICENSE)。

---

<p align="center">
  <strong>加入我们的社区</strong>&nbsp;
  <a href="https://instagram.com/engrtarundilwal"><img src=".github/assets/icons/instagram.svg" alt="" width="16" height="16"> Instagram</a> |
  <a href="https://twitter.com/engrtarundilwal"><img src=".github/assets/icons/x.svg" alt="" width="16" height="16"> X.com</a> |
  <a href="https://www.linkedin.com/company/engrtarundilwal/"><img src=".github/assets/icons/linkedin.svg" alt="" width="16" height="16"> LinkedIn</a> |
  <a href="https://www.youtube.com/channel/UCXRpzdti0tmOYY_CUUCL3KA"><img src=".github/assets/icons/youtube.svg" alt="" width="16" height="16"> YouTube</a> |
  <a href="https://whatsapp.com/channel/0029VbDV0Yw1Hspuztrj1Q3i"><img src=".github/assets/icons/whatsapp.svg" alt="" width="16" height="16"> WhatsApp</a>
</p>
