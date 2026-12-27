<p align="center">
  <a href="https://github.com/engrtarun/BuywiseAi">
    <picture>
      <source srcset=".github/assets/logo-dark.svg" media="(prefers-color-scheme: dark)">
      <img src=".github/assets/logo-light.svg" alt="BuyWise AI logo" width="420">
    </picture>
  </a>
</p>

<p align="center">Przestań szukać. Zacznij decydować.</p>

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

BuyWise AI to asystent zakupowy, z którym rozmawiasz zamiast szukać. Mówisz, czego potrzebujesz, zadaje jedno lub dwa pytania, pobiera dane o produktach na żywo i wraca z krótką listą oraz uzasadnieniem.

Jeden czat zamiast dziesięciu kart porównania.

### Instalacja

```bash
git clone https://github.com/engrtarun/BuywiseAi.git
cd BuywiseAi
npm install
npm run dev
```

Open http://localhost:3000. Klucze, polecenia i struktura katalogów są tutaj — [docs/SETUP.md](docs/SETUP.md).

### Co jest w środku

- **Explore i Deep Research** — z jednej strony szybkie przeglądanie, z drugiej prowadzony wieloetapowy przepływ dla ważnych zakupów.
- **Wyszukiwanie produktów na żywo** — prawdziwe ceny, oceny i linki, sortowane przez przebieg rozumowania, nie według liczby.
- **Dwa silniki** — Gemini myśli, Groq przejmuje, gdy Gemini osiąga limit.
- **Rotacja kluczy** — kilka kluczy na silnik w rotacji, jeden limit nie zatrzyma całego czatu.
- **Strukturalne wyjście** — odpowiedzi przychodzą w stałym JSON-ie, więc UI wie, co renderować.
- **Logowanie i historia** — logowanie Google, profile, poprzednie czaty i zamówienia.

### Jak to działa

```
user query → router → explore | deep research
    → live product search → reasoning pass → JSON → UI
```

### Roadmapa

- [ ] prawdziwy checkout zamiast symulowanego przepływu
- [ ] historia zakupów i synchronizacja profilu
- [ ] więcej sprzedawców i bezpośrednich API

### Współpraca

Najpierw otwórz issue, potem gałąź z `main`. Przed PR uruchom `npm run lint` i `npm run build`.

### Licencja

MIT, patrz [LICENSE](LICENSE).

---

<p align="center">
  <strong>Dołącz do naszej społeczności</strong>&nbsp;
  <a href="https://instagram.com/engrtarundilwal"><img src=".github/assets/icons/instagram.svg" alt="" width="16" height="16"> Instagram</a> |
  <a href="https://twitter.com/engrtarundilwal"><img src=".github/assets/icons/x.svg" alt="" width="16" height="16"> X.com</a> |
  <a href="https://www.linkedin.com/company/engrtarundilwal/"><img src=".github/assets/icons/linkedin.svg" alt="" width="16" height="16"> LinkedIn</a> |
  <a href="https://www.youtube.com/channel/UCXRpzdti0tmOYY_CUUCL3KA"><img src=".github/assets/icons/youtube.svg" alt="" width="16" height="16"> YouTube</a> |
  <a href="https://whatsapp.com/channel/0029VbDV0Yw1Hspuztrj1Q3i"><img src=".github/assets/icons/whatsapp.svg" alt="" width="16" height="16"> WhatsApp</a>
</p>
