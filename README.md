# Portfolio — Lê Hoàng Phúc

Trang portfolio tĩnh (HTML/CSS/JS thuần, không cần build).

## Cấu trúc
- `index.html` — khung trang
- `css/style.css` — giao diện
- `js/content.js` — **toàn bộ nội dung** (chữ Việt/Anh, ảnh, link). Muốn sửa nội dung thì chỉ sửa file này.
- `js/app.js` — xử lý hiển thị, chuyển ngôn ngữ, trình xem ảnh
- `images/full/` — ảnh lớn (xem phóng to), `images/thumb/` — ảnh nhỏ (lưới ảnh)

## Thêm ảnh mới
1. Chuyển ảnh sang WebP, tên không dấu, ví dụ `giai-nhat-2026.webp`
   (bản lớn ~1800px vào `images/full/`, bản nhỏ ~640px vào `images/thumb/`).
2. Trong `js/content.js`, thêm `img("giai-nhat-2026", "Chú thích tiếng Việt", "English caption")` vào mục muốn hiển thị.

## Triển khai
Netlify: kết nối repo này, publish directory là thư mục gốc (đã cấu hình trong `netlify.toml`).
