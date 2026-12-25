# Nối form đặt hàng với Google Sheet

1. Tạo một Google Sheet mới, đặt tên ví dụ "Đơn hàng web". Không chia sẻ công khai vì có số điện thoại và địa chỉ khách.
2. Trong Sheet, mở **Tiện ích mở rộng > Apps Script**. Xóa nội dung có sẵn, dán toàn bộ `Code.gs`, bấm Lưu.
3. Bấm **Triển khai > Tùy chọn triển khai mới**, chọn loại **Ứng dụng web**.
   - Thực thi bằng tài khoản: **Tôi**
   - Người có quyền truy cập: **Bất kỳ ai**
4. Google hỏi quyền ghi Sheet: đọc rồi tự bấm đồng ý.
5. Chép link kết thúc bằng `/exec`, dán vào `linkNhanDon` trong `cau-hinh.mjs`, chạy lại `node build.mjs`.
6. Đặt thử một đơn, kiểm tra Sheet có dòng mới.

"Bất kỳ ai" chỉ cho phép gửi đơn vào, không cho xem Sheet. Giá trong đơn do trình duyệt khách gửi lên, nên shop vẫn đối chiếu giá khi gọi xác nhận.
Mỗi lần sửa `Code.gs` phải vào **Quản lý các tùy chọn triển khai**, tạo phiên bản mới thì mới có hiệu lực.

## Link gắn nguồn cho page
Thêm `?utm_source=TEN` vào cuối link khi đăng bài, cột Nguồn sẽ ghi lại. Ví dụ:
`https://TEN-MIEN/san-pham/la-tam-dao-do/?utm_source=page-chinh&utm_campaign=cach-pha`
