# MASTER 13: TỪ CẤM (lọc nội dung trước khi đăng)

## Mục đích
Nội dung được đăng **không chứa từ/cụm từ nào** trong danh sách từ cấm. Các từ này dễ bị Facebook giảm phân phối, gắn cờ vi phạm chính sách hoặc chặn khi chạy quảng cáo.

- **Danh sách duy nhất:** `spec/tu-cam.json` (trường `keywords`). Sửa danh sách ở đây, không chép sang file khác. Người dùng gửi danh sách mới → thay `keywords`, cập nhật `updated`.
- **Công cụ kiểm tra:** `node tools/check-tu-cam.js <gói bài | thư mục page | file>` (thử nhanh một câu: `--text "..."`). In ra file, trường, từ bị bắt và dòng chứa nó. Thoát mã 0 = sạch, 1 = có vi phạm.

## 1. Áp dụng cho
| Áp dụng (được đăng, người xem thấy) | Không áp dụng (nội bộ) |
|---|---|
| Caption trong `post.md`, gồm cả hashtag | Frontmatter `post.md` (`series`, `pillar`...) |
| Mọi chữ trên card: `title`, `body`, `items`, `tag`, `meaning`, `example`... | `## Ghi chú cho người duyệt` |
| Chữ trên reel: `texts[].text` trong `video.json` | PAGE.md, `logs/`, plan, report, SWIPE, analysis |
| Câu trả lời bình luận, tin nhắn mẫu agent soạn cho người dùng dán | Phần mô tả, quy tắc trong skill/PAGE/TOPIC |
| **Câu mẫu, hook mẫu, CTA mẫu, hashtag mẫu trong skill và `STYLE.md`** (vì sẽ được chép vào bài) | |
| Tên page in trên card (`brand.json` → `name`) | |

Tên page có từ cấm → **không tự đổi**, báo người dùng một dòng ở cuối phiên.

## 2. Cách khớp (script làm đúng như vậy; agent viết cũng tránh như vậy)
- **Nguyên từ / nguyên cụm**, không phân biệt hoa thường: "thuốc" bị bắt trong "vị thuốc", "bài thuốc", "thầy thuốc"; "fb" không bị bắt trong "fbx".
- **Có dấu hay không dấu đều bị bắt:** "thuoc", "giam can", "chua benh".
- **Hashtag viết liền cũng bị bắt:** `#giamcan`, `#vithuoc`, `#baithuocdangian`, `#facebookmarketing`.
- **Trùng chữ là tính**, dù nghĩa vô hại: "con lừa", "người lớn tuổi", "làm tại nhà", "kèo" (chốt kèo), "meta", "coin". Bộ lọc không hiểu nghĩa; tránh hết.
- Tên nền tảng (facebook, fb, meta, instagram, tiktok, youtube, google, zalo) bị cấm cả khi chỉ nhắc tới.

## 3. Không lách (bắt buộc)
Không viết sai chính tả, chèn ký tự, thay số cho chữ, viết tắt hay đưa chữ vào ảnh để qua mặt bộ lọc: `th.uốc`, `thuôc`, `t-h-u-ố-c`, `ph0ng kh4m`, `F.B`, `ib`, `fây búc`, `💊` thay chữ, chèn chữ cấm vào card thay vì caption. Lách là vi phạm chính sách nặng hơn (luật 7), và chữ trên ảnh/reel cũng bị Facebook đọc. **Viết lại ý bằng từ khác**, theo mục 4.

## 4. Viết lại thế nào
Phân biệt hai loại trước khi sửa:

**A. Trùng chữ, ý vô hại** → đổi từ, giữ ý. Vd "phi lửa nhỏ tại nhà" vẫn ổn ("làm tại nhà" mới bị cấm); "tự làm tại nhà" → "tự làm trong bếp nhà mình".

**B. Từ gắn với một tuyên bố hoặc hoạt động bị hạn chế** (chữa bệnh, điều trị, giảm cân, cam kết, miễn phí, hoàn tiền, thu nhập, vay, đầu tư, cá cược, mua/buff like, tuyển dụng...) → **bỏ cả ý đó**, không chỉ thay chữ. Đổi "chữa khỏi" thành "dứt hẳn" vẫn là hứa điều trị; đổi "miễn phí" thành "0 đồng" vẫn là câu câu khách đó. Thay bằng mô tả cụ thể, trung thực (vd "hút chân không, để được 3 tháng" thay cho "đảm bảo chất lượng").

**Không bao giờ bỏ cảnh báo an toàn để qua bộ lọc.** Câu nhắc đi khám, "Không dùng khi", đối tượng cần tránh phải giữ, chỉ viết lại bằng từ sạch.

### Bảng gợi ý thay thế (đều đã qua script)
| Từ cấm | Viết lại |
|---|---|
| facebook, fb, meta, instagram, tiktok, youtube, google, zalo | "page", "trang", "ở đây", hoặc bỏ. Không nhắc nền tảng khác |
| inbox, inbox ngay | "nhắn tin cho page", "để lại bình luận, page trả lời" |
| click vào, bấm vào, link bio | "xem ở bình luận đầu tiên", "lướt sang ảnh tiếp", "thông tin ở phần giới thiệu của page" |
| đặt lịch, đặt lịch thông minh | "hẹn giờ ghé", "giữ chỗ", "đăng ký lượt" |
| thuốc (vị thuốc, bài thuốc, thầy thuốc) | "vị dược liệu", "dược liệu", "bài dân gian", "cách dân gian", "món dân gian", "lương y", "người có chuyên môn y tế" |
| hỏi bác sĩ / thầy thuốc | "hỏi người có chuyên môn y tế", "đi khám", "hỏi lương y" |
| bác sĩ, y khoa, phòng khám | "lương y", "chuyên gia", "người có chuyên môn"; "trung tâm", "cơ sở" |
| triệu chứng, bệnh lý | "dấu hiệu", "biểu hiện", "tình trạng" |
| điều trị, chữa bệnh, chữa khỏi | (loại B) "chăm sóc", "giúp dễ chịu hơn", "hỗ trợ" |
| huyết áp, tiểu đường, ung thư, covid | "người có bệnh nền", "người đang theo dõi bệnh mạn tính"; không làm bài về các bệnh này |
| đang dùng thuốc (chống đông...) | "đang dùng đơn kê chống đông máu", "đang dùng đơn kê dài ngày" |
| dược phẩm, thực phẩm chức năng, tpcn, vitamin, collagen, vaccine | "dưỡng chất", "chất xơ", "chất chống oxy hoá"; không quảng bá sản phẩm loại này |
| giảm cân, giảm béo, giảm mỡ, giảm vía, tăng cân, tăng chiều cao | (loại B) "ăn uống nhẹ nhàng", "thực đơn thanh đạm", "bữa ăn cân bằng" |
| trắng da, tẩy trắng, trị mụn, trị nám, nám da, tàn nhang, rụng tóc, hói đầu, kem trộn, mỹ phẩm, nâng ngực, phẫu thuật | Không làm nội dung về các chủ đề này |
| cam kết, đảm bảo, chắc chắn, uy tín tuyệt đối, (… 100) | (loại B) Mô tả cụ thể, kiểm chứng được: quy trình, nguyên liệu, thời hạn dùng |
| miễn phí, không mất phí, hoàn tiền, giảm giá 100, khuyến mãi sốc, sale sốc, giá sốc, hot deal, flash sale | (loại B) "ưu đãi", "quà tặng kèm", nêu giá và điều kiện cụ thể; không giật tít giá |
| người lớn | "người trưởng thành", "người cao tuổi", "ông bà" |
| làm tại nhà | "tự làm trong bếp nhà mình", "làm ở nhà" |
| lừa, lừa đảo | "hàng kém chất lượng", "mua phải hàng dỏm", "bị mua hớ" |
| kèo | "hẹn", "lời hứa", "cuộc so tài" |
| tăng like, tăng follow, mua like, mua follow, buff like, seeding, spam, tự động hóa | Không có: trái luật 7 |
| thu nhập, kiếm tiền, làm giàu, lương cao, tuyển dụng, tuyển gấp, vay, lãi suất, đầu tư, crypto, coin, cá cược, casino... | Không có trong page: ngoài phạm vi kênh |

Không chắc một cách viết có sạch không → `--text "câu đó"`.

## 5. Quy trình bắt buộc
1. **Khi viết:** tránh ngay từ đầu, theo mục 2–4.
2. **Trước khi đặt `state: ready`** (và mỗi lần tăng `revision`): chạy script trên thư mục gói bài.
3. Có vi phạm → viết lại đúng chỗ, chạy lại đến khi in "Sạch". Card đổi chữ → kiểm tra lại giới hạn độ dài (spec mục 4); reel đổi chữ → render lại.
4. Không viết lại được mà vẫn giữ ý và giữ an toàn → bỏ ý đó hoặc đổi ý tưởng bài, không đẩy bài có từ cấm.
5. Ghi trong nhật ký `[POST]` của bài: `tu-cam: sach`.

## 6. Skill và tri thức của page
- Master 03 gen skill: câu mẫu, hook mẫu, CTA mẫu, hashtag mẫu, ví dụ ✅ phải sạch (chạy script trên file skill, chỉ cần sạch phần mẫu; phần mô tả nội bộ được nhắc tên từ cấm, vd trong bảng ❌).
- Skill cũ còn mẫu có từ cấm → **mục này thắng skill**: khi viết bài, tự đổi theo bảng mục 4; ở lần `/fb-review` gần nhất, sửa mẫu trong skill, tăng `version`.
- Page chuyên ngành mà từ cấm là thuật ngữ cốt lõi (vd YHCT: thuốc, triệu chứng, bác sĩ) → skill chuyên môn của page (vd `yhct-safety-check`) có bảng thuật ngữ thay thế riêng, dựa trên mục 4.
