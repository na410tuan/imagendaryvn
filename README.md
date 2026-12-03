# Imagendary Vietnam: website

Website giới thiệu và nhận đơn cho dịch vụ chỉnh sửa ảnh bất động sản Imagendary Vietnam.
Viết bằng Node.js ([Astro](https://astro.build)). Khi build, Astro xuất ra một website tĩnh (HTML/CSS/JS) chạy được trên mọi hosting.
Form đặt đơn gửi email qua `public/order.php`, nên chạy được trên mọi gói hosting có PHP (Mắt Bão, Hostinger, cPanel).

## Chạy trên máy

```powershell
npm install
npm run dev      # http://localhost:4321
npm run build    # xuất website ra thư mục dist/
```

Cần Node.js 20 trở lên. Form đặt đơn chỉ gửi được email khi đã chạy trên hosting có PHP.

## Cấu trúc

| Đường dẫn | Nội dung |
|---|---|
| `src/data/site.ts` | **Toàn bộ nội dung chính**: tên, email, số điện thoại, dịch vụ, bảng giá, FAQ. Sửa ở đây là cả website cập nhật theo. |
| `src/pages/` | Các trang: trang chủ, services, portfolio, pricing, about, order, thank-you, 404 |
| `src/components/` | Header, footer, thanh kéo before/after, logo tạm, hình minh hoạ mẫu |
| `src/styles/global.css` | Màu, font, khoảng cách (design tokens) |
| `public/order.php` | Xử lý form đặt đơn và gửi email |
| `public/.htaccess` | HTTPS, cache, trang 404 cho Apache/LiteSpeed |

## Thay nội dung tạm bằng nội dung thật

Tìm chữ `TODO` trong code để thấy mọi chỗ cần thay.

1. **Thông tin liên hệ, dịch vụ, giá**: sửa `src/data/site.ts`.
2. **Logo**: `public/logo-white.png` và `public/logo-dark.png` là bản ngang ghép từ `logo-1.png` (Drive: 0 - Không được xoá/Website). Favicon là `favicon-48.png`, `apple-touch-icon.png` và `icon-512.png`.
3. **Ảnh before/after thật**:
   - Chép ảnh vào `public/images/work/` với tên `<slug>-before.jpg` và `<slug>-after.jpg`, ví dụ `virtual-twilight-before.jpg` và `virtual-twilight-after.jpg`. Danh sách slug nằm trong `src/data/site.ts`.
   - Thêm slug đó vào mảng `photoSlugs` trong `src/components/ServiceSlider.astro`.
   - Nên dùng ảnh JPG hoặc WebP rộng khoảng 2000px, mỗi file dưới 400 KB.
4. **Tên miền**: sửa `site` trong `astro.config.mjs`.
5. **Ảnh chia sẻ mạng xã hội**: thêm `public/og-image.png` (1200×630) và đặt `hasOgImage = true` trong `src/layouts/Base.astro`.

## Triển khai

Xem [DEPLOY.md](DEPLOY.md).
