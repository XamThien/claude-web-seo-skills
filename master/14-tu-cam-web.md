# MASTER 14: TỪ CẤM CHO WEBSITE

## Mục đích
Giữ cho website trung thực và an toàn: không hứa chữa bệnh, không nói quá, nhưng vẫn đủ thông tin để khách mua và dùng đúng. Nhiều từ bị cấm trên Facebook (`master/13-tu-cam.md`) lại cần có trên web, nên hai nơi dùng hai danh sách riêng.

- **Danh sách:** `spec/tu-cam-web.json`
- **Kiểm tra:** `node tools/check-tu-cam-web.js <file | thư mục>` hoặc `--text "câu cần thử"`
- **Chữ lấy từ web đăng lại lên Facebook** (gồm cả chữ trên ảnh): kiểm tra lại theo Master 13.

## 1. Khác gì so với Facebook
| | Facebook | Website |
|---|---|---|
| Cách xét | Trùng chữ là cấm | Xét cả câu và tiêu đề phía trên |
| Tên nền tảng, Zalo | Cấm | Dùng ở phần liên hệ, kênh bán |
| Huyết áp, tiểu đường | Viết lại | Ghi đúng tên trong cảnh báo |
| Bác sĩ, thuốc | Viết lại | Dùng khi khuyên hỏi bác sĩ hoặc nói "không phải là thuốc" |
| Hoàn tiền, miễn phí | Cấm | Dùng khi ghi rõ điều kiện |
| Hứa chữa bệnh, giảm mỡ, trắng da | Cấm | Cấm |

## 2. Hai mức
**CẤM: phải sửa trước khi đăng**
- Hứa chữa bệnh: chữa khỏi, đặc trị, hỗ trợ điều trị, thần dược, se khít...
- Hứa đổi vóc dáng, da, tóc: giảm cân, tan mỡ, trắng da, trị nám, mờ sẹo...
- Nói tuyệt đối: cam kết 100%, an toàn tuyệt đối, không tác dụng phụ...
- Giật tít: giá sốc, sale sốc, hot deal...
- Cờ bạc, vay tiền, mua like...: shop không viết các chủ đề này. Thấy trên web thì kiểm tra xem trang có bị chèn mã không.

**XEM LẠI: đọc ngữ cảnh rồi quyết định**
| Nhóm | Được dùng khi | Không dùng khi |
|---|---|---|
| Từ về bệnh | Cảnh báo, khuyên đi khám | Nói sản phẩm giúp, ngừa, cải thiện bệnh đó |
| Thuốc, bác sĩ | "Không phải là thuốc", "hỏi bác sĩ", tên thật người duyệt bài | Gọi sản phẩm là thuốc, mượn danh bác sĩ |
| Vitamin, collagen | Là thành phần có trên nhãn | Gắn với kết quả làm đẹp |
| Cam kết, miễn phí, hoàn tiền | Shop làm đúng vậy, điều kiện ghi ngay cạnh | Câu khách chung chung |
| Số 1, tốt nhất, không cồn, giấy công bố, đạt giải | Có giấy tờ hoặc xác nhận | Chưa có bằng chứng |

## 3. Viết lại thế nào
Bỏ cả ý sai, không chỉ thay chữ: "tan mỡ" đổi thành "đánh bay mỡ" vẫn là lời hứa cũ. Không viết sai chính tả hay đưa chữ vào ảnh để tránh script.

| Không viết | Viết |
|---|---|
| Kem ủ nóng giúp tan mỡ bụng | Kem ủ nóng có gừng, quế, hồi, cho cảm giác ấm nóng khi massage. Nên thoa ít trước để thử. |
| Trà giúp ổn định huyết áp | Trà có lá sen, giảo cổ lam. Không dùng khi huyết áp thấp, đang mang thai hoặc cho con bú. |
| Lá tắm trị rôm sảy cho bé | Túi lọc thảo mộc pha nước tắm cho bé từ 1 tháng tuổi. Da bé nổi mẩn thì ngừng dùng và đi khám. |
| Cam kết 100% tự nhiên | Ghi đủ thành phần theo nhãn đã được shop xác nhận |
| Miễn phí ship | Ghi mức đơn và khu vực áp dụng, sau khi shop chốt |

## 4. Cảnh báo an toàn
- Không bỏ, không viết mơ hồ. Dùng đúng tên khách nhận ra: "huyết áp thấp", không viết "bệnh nền" thay thế.
- Đặt trong mục "Ai không nên dùng" trên trang sản phẩm, dạng chữ, không chỉ nằm trong ảnh.
- Nhãn, mô tả và hồ sơ khác nhau thì chờ shop xác nhận, không tự chọn (xem `ho-so-san-pham.md`).

## 5. SEO
- Áp dụng cho mọi phần khách hoặc Google đọc: title, meta description, tiêu đề, nội dung, alt ảnh, URL, JSON-LD.
- Không nhắm từ khóa chứa lời hứa bị cấm, dù có người tìm. Nhắm tên sản phẩm, thành phần, cách dùng, ai nên tránh.
- Chữ trên liên kết nói rõ nơi đến: "Xem cách pha lá tắm" thay cho "bấm vào đây".
- Trích đánh giá của khách: không sửa lời khách. Đánh giá có lời chữa bệnh hoặc giảm mỡ thì không chọn để trưng bày.

## 6. Quy trình
1. Viết theo mục 2-5.
2. Chạy script trên bản nháp, sau đó trên thư mục HTML đã build.
3. Sửa hết CẤM. Đọc từng dòng XEM LẠI; giữ lại thì nêu lý do khi bàn giao.
4. Script không hiểu nghĩa. "Sạch" không có nghĩa là nội dung đúng: vẫn đối chiếu `ho-so-san-pham.md`, và bài sức khỏe vẫn cần người có chuyên môn duyệt.
