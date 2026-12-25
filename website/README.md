# Web Thảo Mộc Xanh Nam Phú

- Dựng web: `node build.mjs` (kết quả trong `dist/`)
- Xem trên máy: `node xem.mjs`, mở http://localhost:4321
- Lệnh tắt: `make build` để dựng web, `make preview` để dựng rồi xem bằng Python (đổi cổng: `make preview PORT=8000`)
- Giá và phân loại: `noi-dung/san-pham.mjs`
- Nội dung trang sản phẩm: `noi-dung/chi-tiet.mjs` (thêm `trang` cho món đó trong `san-pham.mjs`)
- Bài blog: mỗi bài một file trong `noi-dung/blog/` (chép file có sẵn, đổi tên và nội dung). Gắn sản phẩm giữa bài bằng một dòng `[[san-pham:mã]]`, mã là `id` trong `noi-dung/san-pham.mjs`; cách viết nhiều món và lời dặn ghi ở đầu `noi-dung/bai-viet.mjs`. Danh sách chủ đề: `noi-dung/bai-viet.mjs`. Trang Blog hiện 3 bài mới nhất mỗi chủ đề, trang chủ đề tự chia 12 bài một trang
- Các trang khác: `noi-dung/trang.mjs`
- Tên miền, page Facebook, link nhận đơn: `cau-hinh.mjs`
- Ảnh hiện khi gửi link qua Zalo, Facebook: `node tao-anh-chia-se.mjs` (cần Google Chrome và ffmpeg), rồi dựng lại web. Chỉ tạo ảnh còn thiếu; đổi tên hoặc ảnh món thì thêm `--lai` để tạo lại hết. Ảnh nằm trong `tinh/anh/chia-se/`
- Nối Google Sheet: `google-sheet/HUONG-DAN.md`
- Giao diện: `giao-dien.css`. Bản sáng, bo góc, ảnh hình lá (25/12/2026) thay cho kiểu nhãn đặc trong `design-system/`, vì chủ shop thấy kiểu cũ hơi cổ điển.

## Đưa lên Firebase Hosting

Cấu hình nằm trong `firebase.json`: thư mục đưa lên là `dist/`, link luôn có `/` ở cuối, kèm thời gian nhớ đệm và header bảo mật. Mọi lệnh chạy trong thư mục `website/`.

1. Lần đầu: `firebase login`, rồi `firebase use --add` để chọn project. Lệnh này tạo `.firebaserc`, nên commit.
2. Xem thử như trên Firebase: `node build.mjs`, rồi `firebase emulators:start --only hosting`, mở http://localhost:5000
3. Đưa lên link tạm để kiểm tra: `make deploy-thu`
4. Chạy thật: điền `tenMien`, `linkNhanDon`, đổi `choGoogleVao: true` trong `cau-hinh.mjs`, rồi `make deploy`

- Lệnh deploy tự chạy `node build.mjs` trước. Nếu đã bật `choGoogleVao` mà thiếu tên miền hoặc link nhận đơn thì dừng, không đưa lên.
- Mỗi lần deploy xong, commit `ngay-sua.json` (ngày sửa từng trang cho sitemap).
- Gắn tên miền trong Firebase Console > Hosting. Chọn một bản chính (có hoặc không có www), bản còn lại đặt chuyển hướng về bản chính. `tenMien` phải trùng bản chính.
- Ảnh được trình duyệt nhớ 7 ngày. Thay ảnh thì nên đặt tên file mới để khách thấy ngay. File `.js` tự có mã phiên bản. Font được nhớ 1 năm, đổi font phải đổi tên file.
- Lên tên miền xong: gửi `/sitemap.xml` trong Google Search Console và Bing Webmaster Tools.
