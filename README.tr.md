<p align="center">
  <a href="https://github.com/engrtarun/BuywiseAi">
    <picture>
      <source srcset=".github/assets/logo-dark.svg" media="(prefers-color-scheme: dark)">
      <img src=".github/assets/logo-light.svg" alt="BuyWise AI logo" width="420">
    </picture>
  </a>
</p>

<p align="center">Aramayı bırak. Karar vermeye başla.</p>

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

BuyWise AI, arama yapmak yerine konuştuğun bir alışveriş asistanı. İhtiyacını söylersin, bir iki soru sorar, canlı ürün verilerini çeker ve kısa bir listeyle nedenleriyle geri döner.

On karşılaştırma sekmesi yerine tek bir sohbet.

### Kurulum

```bash
git clone https://github.com/engrtarun/BuywiseAi.git
cd BuywiseAi
npm install
npm run dev
```

Open http://localhost:3000. Anahtarlar, komutlar ve klasör yapısı burada — [docs/SETUP.md](docs/SETUP.md).

### Neler var

- **Explore ve Deep Research** — bir tarafta hızlı gezinme, diğer tarafta önemli alışverişler için yönlendirilmiş çok adımlı akış.
- **Canlı ürün arama** — gerçek fiyatlar, puanlar ve bağlantılar; sayıya göre sıralanmak yerine akıl yürütme adımıyla yeniden sıralanır.
- **İki motor** — Gemini düşünür, Gemini hız sınırına ulaşınca Groq devralır.
- **Anahtar rotasyonu** — motor başına birden çok anahtar döngüde, bir sınır tüm sohbeti durdurmaz.
- **Yapılandırılmış çıktı** — yanıtlar sabit JSON içinde gelir, arayüz ne çizeceğini bilir.
- **Giriş ve geçmiş** — Google girişi, profiller, eski sohbetler ve siparişler.

### Nasıl çalışır

```
user query → router → explore | deep research
    → live product search → reasoning pass → JSON → UI
```

### Yol haritası

- [ ] simüle akış yerine gerçek ödeme
- [ ] alışveriş geçmişi ve profil senkronu
- [ ] daha fazla perakendeci ve doğrudan API

### Katkı ver

Önce issue aç, sonra `main` dalından branch oluştur. PR'dan önce `npm run lint` ve `npm run build` çalıştır.

### Lisans

MIT, bkz. [LICENSE](LICENSE).

---

<p align="center">
  <strong>Topluluğumuza katıl</strong>&nbsp;
  <a href="https://instagram.com/engrtarundilwal"><img src=".github/assets/icons/instagram.svg" alt="" width="16" height="16"> Instagram</a> |
  <a href="https://twitter.com/engrtarundilwal"><img src=".github/assets/icons/x.svg" alt="" width="16" height="16"> X.com</a> |
  <a href="https://www.linkedin.com/company/engrtarundilwal/"><img src=".github/assets/icons/linkedin.svg" alt="" width="16" height="16"> LinkedIn</a> |
  <a href="https://www.youtube.com/channel/UCXRpzdti0tmOYY_CUUCL3KA"><img src=".github/assets/icons/youtube.svg" alt="" width="16" height="16"> YouTube</a> |
  <a href="https://whatsapp.com/channel/0029VbDV0Yw1Hspuztrj1Q3i"><img src=".github/assets/icons/whatsapp.svg" alt="" width="16" height="16"> WhatsApp</a>
</p>
