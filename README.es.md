<p align="center">
  <a href="https://github.com/engrtarun/BuywiseAi">
    <picture>
      <source srcset=".github/assets/logo-dark.svg" media="(prefers-color-scheme: dark)">
      <img src=".github/assets/logo-light.svg" alt="BuyWise AI logo" width="420">
    </picture>
  </a>
</p>

<p align="center">Deja de buscar. Empieza a decidir.</p>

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

BuyWise AI es un asistente de compras con el que hablas en vez de buscar. Dices lo que necesitas, hace una o dos preguntas, trae datos de productos en vivo y vuelve con una lista corta y sus motivos.

Un chat en lugar de diez pestañas de comparación.

### Instalación

```bash
git clone https://github.com/engrtarun/BuywiseAi.git
cd BuywiseAi
npm install
npm run dev
```

Open http://localhost:3000. Claves, comandos y estructura de carpetas están aquí — [docs/SETUP.md](docs/SETUP.md).

### Qué incluye

- **Explore y Deep Research** — por un lado navegación rápida, por otro un flujo guiado de varios pasos para las compras que importan.
- **Búsqueda de productos en vivo** — precios, valoraciones y enlaces reales, reordenados por el paso de razonamiento en vez de por número.
- **Dos motores** — Gemini razona, Groq toma el relevo cuando Gemini alcanza el límite.
- **Rotación de claves** — varias claves por motor en rotación, un límite no para el chat.
- **Salida estructurada** — las respuestas llegan en JSON fijo, así la UI sabe qué mostrar.
- **Inicio y historial** — acceso con Google, perfiles, chats anteriores y pedidos.

### Cómo funciona

```
user query → router → explore | deep research
    → live product search → reasoning pass → JSON → UI
```

### Hoja de ruta

- [ ] checkout real en lugar del flujo simulado
- [ ] historial de compras y sincronización de perfil
- [ ] más tiendas y APIs directas

### Contribuir

Abre primero un issue y luego una rama desde `main`. Antes del PR ejecuta `npm run lint` y `npm run build`.

### Licencia

MIT, ver [LICENSE](LICENSE).

---

<p align="center">
  <strong>Únete a nuestra comunidad</strong>&nbsp;
  <a href="https://instagram.com/engrtarundilwal"><img src=".github/assets/icons/instagram.svg" alt="" width="16" height="16"> Instagram</a> |
  <a href="https://twitter.com/engrtarundilwal"><img src=".github/assets/icons/x.svg" alt="" width="16" height="16"> X.com</a> |
  <a href="https://www.linkedin.com/company/engrtarundilwal/"><img src=".github/assets/icons/linkedin.svg" alt="" width="16" height="16"> LinkedIn</a> |
  <a href="https://www.youtube.com/channel/UCXRpzdti0tmOYY_CUUCL3KA"><img src=".github/assets/icons/youtube.svg" alt="" width="16" height="16"> YouTube</a> |
  <a href="https://whatsapp.com/channel/0029VbDV0Yw1Hspuztrj1Q3i"><img src=".github/assets/icons/whatsapp.svg" alt="" width="16" height="16"> WhatsApp</a>
</p>
