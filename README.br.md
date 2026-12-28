<p align="center">
  <a href="https://github.com/engrtarun/BuywiseAi">
    <picture>
      <source srcset=".github/assets/logo-dark.svg" media="(prefers-color-scheme: dark)">
      <img src=".github/assets/logo-light.svg" alt="BuyWise AI logo" width="420">
    </picture>
  </a>
</p>

<p align="center">Pare de pesquisar. Comece a decidir.</p>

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

BuyWise AI é um assistente de compras com quem você conversa em vez de pesquisar. Diga o que precisa, ele faz uma ou duas perguntas, busca dados de produtos ao vivo e volta com uma lista curta e os motivos por trás.

Uma conversa em vez de dez abas de comparação.

### Instalação

```bash
git clone https://github.com/engrtarun/BuywiseAi.git
cd BuywiseAi
npm install
npm run dev
```

Open http://localhost:3000. Chaves, comandos e estrutura de pastas estão aqui — [docs/SETUP.md](docs/SETUP.md).

### O que vem incluído

- **Explore e Deep Research** — de um lado navegação rápida, do outro um fluxo guiado de várias etapas para as compras importantes.
- **Busca de produtos ao vivo** — preços, avaliações e links reais, reordenados pela etapa de raciocínio em vez de ordenados por número.
- **Dois mecanismos** — Gemini raciocina, Groq assume quando Gemini atinge o limite.
- **Rotação de chaves** — várias chaves por mecanismo em rotação, um limite não para a conversa inteira.
- **Saída estruturada** — as respostas chegam em JSON fixo, então a UI sabe o que exibir.
- **Login e histórico** — login com Google, perfis, conversas anteriores e pedidos.

### Como funciona

```
user query → router → explore | deep research
    → live product search → reasoning pass → JSON → UI
```

### Roadmap

- [ ] checkout real em vez do fluxo simulado
- [ ] histórico de compras e sincronização de perfil
- [ ] mais varejistas e APIs diretas

### Contribuir

Abra primeiro uma issue e depois uma branch a partir de `main`. Antes do PR, rode `npm run lint` e `npm run build`.

### Licença

MIT, veja [LICENSE](LICENSE).

---

<p align="center">
  <strong>Junte-se à nossa comunidade</strong>&nbsp;
  <a href="https://instagram.com/engrtarundilwal"><img src=".github/assets/icons/instagram.svg" alt="" width="16" height="16"> Instagram</a> |
  <a href="https://twitter.com/engrtarundilwal"><img src=".github/assets/icons/x.svg" alt="" width="16" height="16"> X.com</a> |
  <a href="https://www.linkedin.com/company/engrtarundilwal/"><img src=".github/assets/icons/linkedin.svg" alt="" width="16" height="16"> LinkedIn</a> |
  <a href="https://www.youtube.com/channel/UCXRpzdti0tmOYY_CUUCL3KA"><img src=".github/assets/icons/youtube.svg" alt="" width="16" height="16"> YouTube</a> |
  <a href="https://whatsapp.com/channel/0029VbDV0Yw1Hspuztrj1Q3i"><img src=".github/assets/icons/whatsapp.svg" alt="" width="16" height="16"> WhatsApp</a>
</p>
