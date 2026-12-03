# Hướng dẫn đưa website lên mạng

Website là web tĩnh kèm một file PHP cho form đặt đơn. Mỗi lần triển khai đều theo các bước:
**build trên máy → upload thư mục `dist/` lên hosting → cấu hình email cho form**.

## 1. Build

```powershell
npm install
npm run build
```

Kết quả nằm trong thư mục `dist/`. Đây là toàn bộ website, bao gồm cả `order.php` và `.htaccess`.

## 2A. Mắt Bão (gói WordPress Hosting V5)

Gói WordPress Hosting của Mắt Bão vẫn chạy được file HTML và PHP bình thường, chỉ là không cài WordPress lên.

1. Đăng nhập trang quản trị hosting Mắt Bão (cPanel hoặc DirectAdmin, theo thông tin trong email kích hoạt hosting).
2. Mở **File Manager**, vào thư mục gốc của tên miền (thường là `public_html`).
3. Nếu trong đó đang có WordPress mặc định hoặc trang chờ (`index.php`, `wp-*`...), hãy chuyển các file đó vào một thư mục backup.
4. Upload **toàn bộ nội dung bên trong** `dist/` (không upload chính thư mục `dist`) vào `public_html`. Cách nhanh nhất:
   - Nén `dist` thành file zip.
   - Upload file zip lên `public_html`, bấm **Extract** để giải nén.
   - Chuyển các file đã giải nén ra ngay trong `public_html`.
5. Kiểm tra file `.htaccess` đã có trong `public_html`. Đây là file ẩn, có thể phải bật "Show hidden files" mới thấy.
6. Làm tiếp [bước 3](#3-cấu-hình-email-cho-form-đặt-đơn).

## 2B. Hostinger

**Gói Single, Premium hoặc Business (web tĩnh):**

1. Vào hPanel → **Websites** → **Manage** → **File Manager** → `public_html`.
2. Upload và giải nén nội dung `dist/` giống bước 2A.

**Gói có hỗ trợ Node.js (Business, Cloud), tự deploy từ GitHub:**

1. Vào hPanel → **Websites** → **Add website** → **Node.js app** → kết nối GitHub và chọn repo `imagendary-vietnam`.
2. Build command: `npm run build`. Output directory: `dist`.
3. Từ đó, mỗi lần push code lên GitHub, website tự cập nhật.

Lưu ý:
- Khi chạy ở chế độ Node.js app, file `order.php` **không** chạy, nên form đặt đơn sẽ không gửi được email. Vì vậy em khuyên upload web tĩnh như trên. Nếu anh muốn tự deploy từ GitHub, báo em để chuyển form sang chạy bằng Node.js.
- Tên menu của Hostinger có thể khác đôi chút theo thời điểm.

## 3. Cấu hình email cho form đặt đơn

1. Tạo một hộp thư trên chính tên miền, ví dụ `no-reply@ten-mien-cua-anh.com`, trong mục **Email** của hosting. Email gửi đi từ địa chỉ cùng tên miền thì ít bị rơi vào thư rác.
2. Trong `public_html`, copy `order-config.example.php` thành `order-config.php` rồi sửa:
   ```php
   return [
       'to'   => 'email-nhan-don@ten-mien-cua-anh.com',
       'from' => 'no-reply@ten-mien-cua-anh.com',
       'subject' => 'New order from the website',
   ];
   ```
3. Vào trang `/order/` trên website, gửi thử một đơn và kiểm tra hộp thư (cả mục thư rác).
4. Nếu không nhận được email: một số hosting chặn hàm `mail()` của PHP. Khi đó, liên hệ hỗ trợ của hosting để mở hàm này, hoặc báo lại để chuyển sang gửi qua SMTP.

## 4. Trỏ tên miền (mua ở Mắt Bão)

Vào trang quản lý tên miền ở Mắt Bão và chọn **một** trong hai cách:

- **Dùng hosting Mắt Bão:** để nameserver mặc định của Mắt Bão, gắn tên miền vào gói hosting. Đây thường là thiết lập sẵn khi mua cùng chỗ.
- **Dùng hosting Hostinger:**
  - *Cách 1:* đổi nameserver sang nameserver mà Hostinger cung cấp (xem trong hPanel). DNS khi đó do Hostinger quản lý.
  - *Cách 2:* giữ nameserver Mắt Bão, sửa bản ghi `A` của `@` và `www` thành IP hosting mà Hostinger cung cấp. Nên dùng cách này nếu đang dùng email tên miền ở Mắt Bão.

DNS có thể mất từ vài phút đến 24 giờ để cập nhật.

## 5. SSL (https)

Bật SSL miễn phí (Let's Encrypt) trong trang quản trị hosting. `.htaccess` đã có sẵn lệnh tự chuyển http sang https.
Nếu website bị lặp chuyển hướng trước khi SSL được cấp, tạm xoá 3 dòng "Force HTTPS" trong `.htaccess`, rồi thêm lại khi SSL đã chạy.

## 6. Cập nhật về sau

Sửa code → `npm run build` → upload lại nội dung `dist/`. File `order-config.php` trên hosting không nằm trong `dist/`, nên upload đè không làm mất cấu hình.
