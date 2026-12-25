# Quy chuẩn giao diện: Thảo Mộc Xanh Nam Phú

Lập ngày 25/12/2026, trạng thái: chờ chủ shop duyệt. Biến CSS: `tokens.css`. Bản xem thử: `xem-thu.html`.

## Ý tưởng chính
Giao diện dựng theo bao bì của shop: **nhãn màu đặc dán lên túi giấy kraft**. Khối nhãn góc vuông đè lên mép ảnh thật. Chỉ dùng ở đầu trang chủ và thẻ sản phẩm; các phần còn lại nền trắng hoặc xanh rất nhạt, ít trang trí.

## Màu
| Tên | Mã | Dùng cho | Tương phản |
|---|---|---|---|
| Xanh nhãn | `#1B5E50` | Nút chính, liên kết, nhãn, tên shop | 7,6 với chữ trắng |
| Xanh đậm | `#123F36` | Nút khi rê chuột, viền focus, chân trang | Đậm hơn xanh nhãn |
| Vàng nghệ | `#F2B632` | Nút trên nền xanh, số thứ tự trên nền nâu | 7,7 với chữ chính |
| Giấy kraft | `#E0AE62` | Nền đầu trang chủ | 7,0 với chữ chính |
| Nâu nước lá | `#4A2118` | Phần cách dùng, nhãn nước cốt | 13,8 với chữ trắng |
| Ô liu lá khô | `#5B6130` | Nhãn lá xông | 6,6 với chữ trắng |
| Chữ chính / phụ | `#17302A` / `#4C5F58` | Nội dung / quy cách, gợi ý | Chữ phụ 6,1 trên nền phụ |
| Lỗi | `#B3261E` | Chỉ dùng báo lỗi form | 6,5 trên trắng |

- Xanh nhãn được làm đậm hơn màu đo từ ảnh (`#236D5E`) để chữ trắng dễ đọc.
- Không dùng chữ vàng nghệ cỡ nhỏ trên nền xanh (4,2, dưới mức 4,5) hay trên nền trắng.
- Trong trang chỉ gọi biến, không viết mã màu trực tiếp.

## Chữ
Một font: **Be Vietnam Pro**, tự lưu trong `fonts/`. Độ đậm 400, 600, 800.
- H1 36-64px đậm 800; H2 26-38px đậm 800; H3 20px đậm 600; nội dung 17px, giãn dòng 1,65; chữ phụ 14px.
- Chỉ viết hoa đầu câu. Dòng chữ không quá khoảng 60-75 ký tự.
- Giá ghi `97.320đ`; khoảng giá ghi `79.000đ đến 149.000đ`.

## Thành phần
- **Nút:** cao tối thiểu 48px, bo góc 4px, cách nhau ít nhất 8px. Mỗi khu vực một nút chính. Chữ trên nút nói rõ việc sẽ xảy ra: "Đặt lá tắm", "Gửi đơn đặt hàng".
- **Thẻ sản phẩm:** ảnh 4:5, nhãn đè lên đáy ảnh; tên, quy cách, giá. Bấm được cả thẻ. Màu nhãn đổi bằng `--mau`, vị trí cắt ảnh bằng `--tam`. Không đổ bóng.
- **Trang sản phẩm:** ảnh, tên, giá, nút đặt và Zalo, bảng thông số, cách dùng theo bước, ai không nên dùng. Trên trang thật, tên sản phẩm là H1 (bản xem thử dùng H2 vì gộp nhiều trang).
- **Form:** nhãn luôn hiện phía trên ô. Lỗi ghi ngay dưới ô và nói cách sửa; giữ nguyên nội dung khách đã nhập; đưa con trỏ về ô sai đầu tiên. Ô không bắt buộc thì ghi rõ.
- **Số thứ tự:** chỉ dùng cho việc có trình tự thật như cách pha.

## Ảnh
- Ảnh thật của shop, WebP, có `width`, `height` và alt mô tả đúng ảnh. Ảnh dưới màn hình đầu dùng `loading="lazy"`.
- Theo danh sách "Nên dùng" và "Không dùng" trong `ho-so-san-pham.md`. Không dùng ảnh có chữ quảng cáo công dụng.
- Không vẽ lại logo. Dùng tên shop bằng chữ tới khi có file gốc.

## Bố cục và khả năng tiếp cận
- Rộng tối đa 1152px. Điểm đổi bố cục: 960px và 704px. Không cuộn ngang từ 320px.
- Khoảng cách theo biến `--k1` đến `--k6`.
- Luôn thấy viền focus khi dùng bàn phím. Không dùng emoji làm biểu tượng.
- Không có hiệu ứng tự chạy; tôn trọng `prefers-reduced-motion`.
