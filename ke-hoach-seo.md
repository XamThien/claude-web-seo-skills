# Kế hoạch SEO/GEO: Thảo Mộc Xanh Nam Phú

Lập ngày 25/12/2026 theo phương pháp của claude-seo 3.0.1 (seo-plan mẫu ecommerce, seo-cluster chế độ gọn, seo-ecommerce, seo-schema, seo-geo, seo-content).
Dữ liệu: 10 lượt tìm web. **Không có** lượng tìm kiếm, độ khó đo được hay "Mọi người cũng hỏi"; công cụ tìm chạy từ Mỹ nên thứ hạng ở Việt Nam có thể khác. Cột Cơ hội là nhận định. Đã chạy `serp_overlap.py` trên 10 kết quả đầu của mỗi từ khóa.

## Kết luận
1. Từ khóa kiến thức do Long Châu, Hello Bacsi, Vinmec chiếm. Site mới khó thắng ở câu hỏi rộng như "đi sinh cần chuẩn bị gì".
2. Từ khóa sản phẩm chủ yếu ra sàn, trang tổng hợp và nhà bán lẻ. Đây là cửa vào thực tế hơn, nên làm trang sản phẩm và danh mục trước.
3. Bài viết nên hẹp và dựa trên thứ các trang lớn không có: ảnh nguyên liệu, cách sơ chế, định lượng túi, nhãn thật.

## Từ khóa và trang đích
| Từ khóa | Ý định | Đang xuất hiện | Cơ hội | Trang đích |
|---|---|---|---|---|
| lá tắm Dao Đỏ sau sinh | Mua / tìm hiểu | Hello Bacsi, Lazada, Chiaki, Toplist | Cao | /san-pham/la-tam-dao-do (đã có) |
| nước cốt lá tắm Dao Đỏ | Mua | Trang du lịch, báo; ít trang bán | Cao | /san-pham/nuoc-cot-la-tam-dao-do (đã có) |
| cốt gừng nghệ hạ thổ sau sinh | Mua | Meta (Bảo Nhiên), Chiaki, Long Châu | Khá | /san-pham/cot-gung-nghe-hat-gac (đã có) |
| combo ở cữ sau sinh | Mua | Lazada, Toplist, Chiaki | Khá | /combo/bo-o-cu |
| lá xông sau sinh | Hỗn hợp | Long Châu áp đảo | Vừa | /san-pham/la-xong-sau-sinh (đã có) |
| chè vằng sẻ túi lọc | Mua | Long Châu, Trung Tâm Thuốc, Toplist | Vừa | /san-pham/tra-vang-se-tui-loc (đã có) |
| muối chườm bụng sau sinh | Mua | Toplist, Meta, Long Châu, Vinmec | Vừa, vướng an toàn | /san-pham/muoi-thao-duoc-chuom |
| túi lọc thảo dược tắm bé | Mua | Chiaki, Long Châu, Pharmacity | Vừa | /san-pham/thao-moc-tam-be |
| sinh mổ bao lâu thì xông được | Hỏi | Long Châu, Hello Bacsi, Vinmec | Thấp-vừa | /blog/sinh-mo-bao-lau-thi-xong-duoc (đã có) |
| đi sinh cần chuẩn bị gì | Hỏi | Vinmec, Hello Bacsi, Long Châu, Shopee | Thấp | Làm sau |

### Kết quả tính trùng
- 10 từ khóa, 45 cặp: cao nhất trùng 2/10, nên không cặp nào phải gộp chung trang. Mỗi từ khóa trong bảng giữ một trang riêng.
- Hai cặp trùng 2/10, nên đặt liên kết qua lại: combo ở cữ với lá tắm Dao Đỏ, combo ở cữ với muối chườm bụng (cặp sau chờ bác sĩ duyệt).
- Lá tắm và nước cốt chỉ trùng 1/10: giữ hai trang sản phẩm riêng.
- Theo ngưỡng của công cụ, các từ khóa này không tạo thành một cụm (cần 4/10). Trục bài viết bên dưới là nhóm theo chủ đề và sản phẩm, không phải kết quả đo. Từ khóa của từng bài chưa được kiểm tra; kiểm tra trước khi viết để tránh hai bài tranh nhau.

## Cấu trúc
```
/
├── /cua-hang             tất cả sản phẩm, tìm kiếm, sắp xếp
├── /me-sau-sinh  /be-va-gia-dinh  /cham-soc-phu-nu  /tra-va-lam-dep   (danh mục)
├── /san-pham/<tên>        mỗi sản phẩm một URL, các dung tích nằm chung trang
├── /combo/bo-o-cu
├── /dat-hang              (noindex)
├── /ban-si-gia-cong
├── /blog/<bài>           chủ đề: /blog/chu-de/<tên>
└── /gioi-thieu (gồm liên hệ)  /giao-hang-doi-tra  /bao-mat
```

## Bài kiến thức: trục "Lá tắm và thảo mộc cho mẹ sau sinh"
| Bài | Dẫn về |
|---|---|
| **Trụ cột:** Dùng thảo mộc sau sinh: loại nào, khi nào, ai nên tránh | Danh mục Mẹ sau sinh |
| Lá tắm Dao Đỏ gồm những lá gì? | Lá tắm |
| Lá tắm túi lọc hay nước cốt: chọn loại nào? | Lá tắm, nước cốt |
| Cách pha lá tắm Dao Đỏ: mấy túi, bao nhiêu nước, tắm bao lâu | Lá tắm |
| Sinh mổ bao lâu thì xông được? | Lá xông |
| Lá xông gồm những gì, xông thế nào cho an toàn? | Lá xông |
| Cốt gừng nghệ hạ thổ là gì, có phải rượu gừng nghệ không? | Cốt gừng nghệ |
| Chè vằng sẻ khác vằng trâu thế nào? | Trà vằng |
| Tắm lá cho bé: khi nào nên, khi nào không? | Tắm bé |

Mỗi bài con dẫn về bài trụ cột, 2-3 bài liên quan và sản phẩm. Bài về sức khỏe cần người có chuyên môn duyệt, ghi tên thật và ngày cập nhật.

## Tiêu chuẩn trang sản phẩm
- Tiêu đề 30-60 ký tự, tên sản phẩm đứng đầu. Ví dụ: "Lá tắm Dao Đỏ sau sinh, 15 túi lọc | Thảo Mộc Nam Phú".
- Một H1; bảng thông số; thành phần; cách dùng; ai không nên dùng; hỏi đáp; sản phẩm và bài liên quan; đường dẫn breadcrumb.
- Nội dung viết mới, khoảng 400 chữ trở lên nếu cần để trả lời đủ. Đây là mức tham khảo, không phải yếu tố xếp hạng.
- Ít nhất 3 ảnh thật, tên file và alt mô tả đúng ảnh, WebP.

## Dữ liệu có cấu trúc (JSON-LD có sẵn trong HTML)
- Sản phẩm: `Product` + `Offer` (VND, giá > 0, tình trạng hàng); nhiều dung tích dùng `ProductGroup`; thêm phí ship và đổi trả khi đã chốt.
- Bài viết: `Article` + tác giả. Toàn site: `Organization`, `BreadcrumbList`.
- Không dùng `HowTo`; không thêm `FAQPage` để mong hiện trên Google (đã ngừng từ 07/05/2026). Hỏi đáp vẫn viết cho người đọc.
- Không khai điểm 4.9 của Shopee thành `aggregateRating`. Chỉ khai khi web có đánh giá thật của khách.

## GEO (AI trích dẫn)
- Theo Google, tối ưu cho AI vẫn là SEO. Không cần viết riêng cho AI; `llms.txt` không giúp thứ hạng Google.
- Trả lời thẳng trong 40-60 từ đầu mỗi mục, có số liệu cụ thể, bảng, nguồn.
- Nội dung nằm sẵn trong HTML. Cho phép Googlebot, OAI-SearchBot, Claude-SearchBot, PerplexityBot.
- Tên, địa chỉ, SĐT, thành phần giống nhau giữa web, Shopee, Lazada, TikTok.

## Cảnh báo an toàn ảnh hưởng tới nội dung
- **Chườm nóng bụng:** Vinmec (cập nhật 22/07/2024) khuyên chỉ chườm nóng, kể cả thảo dược nóng, sau 6 tuần sau sinh vì nguy cơ băng huyết. Nhãn shop ghi sau 2 tuần. Bỏ khỏi Bộ ở cữ cho tới khi bác sĩ sản khoa duyệt. https://www.vinmec.com/vie/bai-viet/co-nen-tu-chuom-nong-bung-sau-sinh-vi
- **Xông vùng kín:** Vinmec nêu nguy cơ bỏng và mất vi khuẩn có lợi, khuyên không quá 15 phút, khoảng 2 lần/tuần, sinh mổ chờ vết thương lành. https://www.vinmec.com/vie/bai-viet/xong-hoi-vung-kin-sau-sinh-co-tac-dung-gi-vi
- Hai trang trên không ghi tên bác sĩ duyệt; dùng làm lý do thận trọng, không thay ý kiến bác sĩ.

## Thứ tự làm
1. Trang chủ, danh mục Mẹ sau sinh, 3 trang sản phẩm: lá tắm, nước cốt, cốt gừng nghệ. Form đặt hàng.
2. Các sản phẩm còn lại đã đủ thông tin; Bộ ở cữ gồm lá tắm, lá xông, cốt gừng nghệ, trà vằng (mua lẻ khoảng 285.000đ).
3. Bài trụ cột và 3 bài về lá tắm.
4. Đưa lên bản preview, chạy `/seo page`, `/seo schema`, `/seo geo`; sửa lỗi.
5. Lên tên miền: Search Console, `/seo audit`, `/seo drift baseline`.

## Dấu hiệu theo dõi
- 2-4 tuần: các trang sản phẩm được Google lập chỉ mục. Chưa được thì xử lý kỹ thuật trước khi viết thêm bài.
- 3 tháng: Search Console có lượt hiển thị cho "lá tắm Dao Đỏ", "nước cốt". Không có thì xem lại từ khóa và nội dung.
- Hằng tháng: số đơn từ web, kèm trang nguồn.
