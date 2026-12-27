<p align="center">
  <a href="https://github.com/engrtarun/BuywiseAi">
    <picture>
      <source srcset=".github/assets/logo-dark.svg" media="(prefers-color-scheme: dark)">
      <img src=".github/assets/logo-light.svg" alt="BuyWise AI logo" width="420">
    </picture>
  </a>
</p>

<p align="center">검색은 그만, 결정하세요.</p>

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

BuyWise AI는 검색창 대신 대화로 하는 쇼핑 어시스턴트입니다. 필요한 걸 말하면 한두 가지 질문을 하고, 실시간 상품 데이터를 가져와 짧은 목록과 그 이유를 돌려줍니다.

비교 탭 열 개 대신 하나의 대화.

### 설치

```bash
git clone https://github.com/engrtarun/BuywiseAi.git
cd BuywiseAi
npm install
npm run dev
```

Open http://localhost:3000. 키, 명령어, 폴더 구조는 여기에 있습니다 — [docs/SETUP.md](docs/SETUP.md).

### 주요 기능

- **Explore와 Deep Research** — 한쪽은 빠른 둘러보기, 다른 쪽은 중요한 구매를 위한 안내형 멀티턴 흐름.
- **실시간 상품 검색** — 실제 가격, 평점, 링크를 숫자 정렬이 아니라 추론 패스로 다시 매깁니다.
- **두 엔진** — Gemini가 추론하고, 제한에 걸리면 Groq가 대신합니다.
- **키 로테이션** — 엔진마다 여러 키를 돌려 써서 한계 하나가 대화를 멈추지 않습니다.
- **구조화된 출력** — 답은 항상 고정 JSON으로 오므로 UI가 뭘 그릴지 압니다.
- **로그인과 기록** — Google 로그인, 프로필, 지난 대화와 주문.

### 작동 방식

```
user query → router → explore | deep research
    → live product search → reasoning pass → JSON → UI
```

### 로드맵

- [ ] 모의 처리 대신 실제 결제
- [ ] 구매 기록과 프로필 동기화
- [ ] 더 많은 리테일러와 직접 API

### 기여 방법

먼저 이슈를 열고 `main`에서 브랜치를 만드세요. PR 전에 `npm run lint`와 `npm run build`를 실행하세요.

### 라이선스

MIT, [LICENSE](LICENSE) 참고.

---

<p align="center">
  <strong>우리 커뮤니티에 합류하세요</strong>&nbsp;
  <a href="https://instagram.com/engrtarundilwal"><img src=".github/assets/icons/instagram.svg" alt="" width="16" height="16"> Instagram</a> |
  <a href="https://twitter.com/engrtarundilwal"><img src=".github/assets/icons/x.svg" alt="" width="16" height="16"> X.com</a> |
  <a href="https://www.linkedin.com/company/engrtarundilwal/"><img src=".github/assets/icons/linkedin.svg" alt="" width="16" height="16"> LinkedIn</a> |
  <a href="https://www.youtube.com/channel/UCXRpzdti0tmOYY_CUUCL3KA"><img src=".github/assets/icons/youtube.svg" alt="" width="16" height="16"> YouTube</a> |
  <a href="https://whatsapp.com/channel/0029VbDV0Yw1Hspuztrj1Q3i"><img src=".github/assets/icons/whatsapp.svg" alt="" width="16" height="16"> WhatsApp</a>
</p>
