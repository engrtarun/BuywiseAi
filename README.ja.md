<p align="center">
  <a href="https://github.com/engrtarun/BuywiseAi">
    <picture>
      <source srcset=".github/assets/logo-dark.svg" media="(prefers-color-scheme: dark)">
      <img src=".github/assets/logo-light.svg" alt="BuyWise AI logo" width="420">
    </picture>
  </a>
</p>

<p align="center">探すのはやめて、決めよう。</p>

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

BuyWise AIは、検索ではなく会話で使うショッピングアシスタントです。欲しいものを伝えると一つか二つの質問をし、ライブの商品データを取得して、短いリストとその理由を返します。

比較タブ十枚ぶんの作業を、ひとつのチャットに。

### インストール

```bash
git clone https://github.com/engrtarun/BuywiseAi.git
cd BuywiseAi
npm install
npm run dev
```

Open http://localhost:3000. キー、コマンド、フォルダ構成はここにあります — [docs/SETUP.md](docs/SETUP.md).

### 含まれるもの

- **ExploreとDeep Research** — 片方は素早い閲覧、もう片方は重要な買い物のためのガイド付きマルチターンフロー。
- **ライブ商品検索** — 実際の価格・評価・リンクを、数字順ではなく推論パスで並べ替えます。
- **2つのエンジン** — Geminiが考え、Geminiがレート制限に達したらGroqが引き継ぎます。
- **キーのローテーション** — エンジンごとに複数のキーを回すので、1つの制限でチャットが止まりません。
- **構造化出力** — 応答は常に固定のJSONで返るので、UIは何を描けばいいか分かっています。
- **ログインと履歴** — Googleログイン、プロファイル、過去のチャットと注文。

### 仕組み

```
user query → router → explore | deep research
    → live product search → reasoning pass → JSON → UI
```

### ロードマップ

- [ ] モックの代わりに実際のチェックアウト
- [ ] 購入履歴とプロファイルの同期
- [ ] より多くのリテイラーと直接API

### コントリビュート

まずissueを出し、`main`からブランチを切ります。PRの前に`npm run lint`と`npm run build`を実行してください。

### ライセンス

MIT、[LICENSE](LICENSE)をご覧ください。

---

<p align="center">
  <strong>コミュニティに参加しよう</strong>&nbsp;
  <a href="https://instagram.com/engrtarundilwal"><img src=".github/assets/icons/instagram.svg" alt="" width="16" height="16"> Instagram</a> |
  <a href="https://twitter.com/engrtarundilwal"><img src=".github/assets/icons/x.svg" alt="" width="16" height="16"> X.com</a> |
  <a href="https://www.linkedin.com/company/engrtarundilwal/"><img src=".github/assets/icons/linkedin.svg" alt="" width="16" height="16"> LinkedIn</a> |
  <a href="https://www.youtube.com/channel/UCXRpzdti0tmOYY_CUUCL3KA"><img src=".github/assets/icons/youtube.svg" alt="" width="16" height="16"> YouTube</a> |
  <a href="https://whatsapp.com/channel/0029VbDV0Yw1Hspuztrj1Q3i"><img src=".github/assets/icons/whatsapp.svg" alt="" width="16" height="16"> WhatsApp</a>
</p>
