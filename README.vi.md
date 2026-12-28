<p align="center">
  <a href="https://github.com/engrtarun/BuywiseAi">
    <picture>
      <source srcset=".github/assets/logo-dark.svg" media="(prefers-color-scheme: dark)">
      <img src=".github/assets/logo-light.svg" alt="BuyWise AI logo" width="420">
    </picture>
  </a>
</p>

<p align="center">Dừng tìm kiếm. Bắt đầu quyết định.</p>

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

BuyWise AI là trợ lý mua sắm mà bạn nói chuyện thay vì tra cứu. Nói bạn cần gì, nó hỏi một hai câu, lấy dữ liệu sản phẩm trực tiếp rồi trả về một danh sách ngắn kèm lý do.

Một cuộc trò chuyện thay cho mười tab so sánh.

### Cài đặt

```bash
git clone https://github.com/engrtarun/BuywiseAi.git
cd BuywiseAi
npm install
npm run dev
```

Open http://localhost:3000. Key, lệnh và cấu trúc thư mục nằm ở đây — [docs/SETUP.md](docs/SETUP.md).

### Có gì bên trong

- **Explore và Deep Research** — một bên là lướt nhanh, bên kia là quy trình nhiều bước có hướng dẫn cho những món quan trọng.
- **Tìm kiếm sản phẩm trực tiếp** — giá, đánh giá và liên kết thật, được sắp xếp lại theo bước suy luận chứ không theo con số.
- **Hai động cơ** — Gemini suy nghĩ, Groq tiếp quản khi Gemini chạm giới hạn.
- **Xoay vòng key** — nhiều key mỗi động cơ luân phiên, một giới hạn không làm cả cuộc trò chuyện dừng lại.
- **Đầu ra có cấu trúc** — câu trả lời về dưới dạng JSON cố định, giao diện luôn biết cần hiển thị gì.
- **Đăng nhập và lịch sử** — đăng nhập Google, hồ sơ, các cuộc trò chuyện cũ và đơn hàng.

### Cách hoạt động

```
user query → router → explore | deep research
    → live product search → reasoning pass → JSON → UI
```

### Lộ trình

- [ ] thanh toán thật thay cho quy trình mô phỏng
- [ ] lịch sử mua hàng và đồng bộ hồ sơ
- [ ] thêm nhà bán lẻ và API trực tiếp

### Đóng góp

Mở issue trước, rồi tạo nhánh từ `main`. Trước khi mở PR, chạy `npm run lint` và `npm run build`.

### Giấy phép

MIT, xem [LICENSE](LICENSE).

---

<p align="center">
  <strong>Tham gia cộng đồng của chúng tôi</strong>&nbsp;
  <a href="https://instagram.com/engrtarundilwal"><img src=".github/assets/icons/instagram.svg" alt="" width="16" height="16"> Instagram</a> |
  <a href="https://twitter.com/engrtarundilwal"><img src=".github/assets/icons/x.svg" alt="" width="16" height="16"> X.com</a> |
  <a href="https://www.linkedin.com/company/engrtarundilwal/"><img src=".github/assets/icons/linkedin.svg" alt="" width="16" height="16"> LinkedIn</a> |
  <a href="https://www.youtube.com/channel/UCXRpzdti0tmOYY_CUUCL3KA"><img src=".github/assets/icons/youtube.svg" alt="" width="16" height="16"> YouTube</a> |
  <a href="https://whatsapp.com/channel/0029VbDV0Yw1Hspuztrj1Q3i"><img src=".github/assets/icons/whatsapp.svg" alt="" width="16" height="16"> WhatsApp</a>
</p>
