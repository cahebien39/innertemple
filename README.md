# Inner temple

Góc cầu nguyện nhỏ chạy trên trình duyệt: Đức Phật, Quan Âm và Vũ Trụ.

## Đưa lên GitHub Pages
1. Tạo repository mới (Public), ví dụ `inner-temple`.
2. Chọn **Add file → Upload files**, kéo toàn bộ file và thư mục **bên trong** thư mục này lên, rồi **Commit changes**.
3. Vào **Settings → Pages**. Mục **Source** chọn **Deploy from a branch**, chọn nhánh `main`, thư mục `/ (root)`, rồi **Save**.
4. Đợi vài phút, trang sẽ chạy tại `https://<tên-tài-khoản>.github.io/inner-temple/`.

## Cấu trúc
- `index.html`: trang chính
- `assets/style.css`: giao diện
- `assets/app.js`: chức năng, hình vẽ, âm thanh
- `manifest.webmanifest`, `sw.js`: thêm vào màn hình chính, dùng khi mất mạng
- `assets/icons/`: biểu tượng

## Lưu ý
- Dữ liệu (theme, chuỗi hạt, lần thanh tẩy) chỉ lưu trên máy người dùng.
- File `.nojekyll` là file ẩn; nếu không tải lên được thì có thể bỏ qua.
