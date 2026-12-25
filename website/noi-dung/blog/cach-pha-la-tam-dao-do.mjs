export default ({ anh, laTam }) => {
  return {
    chuDe: 'la-tam',
    ngayDang: '2026-12-25',
    ten: 'Cách pha lá tắm Dao Đỏ: mấy túi, bao nhiêu nước, tắm bao lâu',
    tenNgan: 'Cách pha lá tắm Dao Đỏ',
    tieuDe: 'Cách pha lá tắm Dao Đỏ: mấy túi, bao nhiêu nước',
    moTa: 'Mỗi lần tắm dùng 2 đến 3 túi lọc, đun với khoảng 2 lít nước trong 5 đến 10 phút. Bảng định lượng cho lá túi lọc, nước cốt và những lưu ý khi tắm sau sinh.',
    tom: 'Định lượng cho lá túi lọc và nước cốt, các bước pha và khi nào chưa nên tắm lá.',
    anh: ['la-tam-dao-do-chau-nuoc', 1018, 764, 'Túi lá tắm cạnh chậu nước lá màu nâu'],
    anhDau: ['la-tam-dao-do-tui-giay', 935, 1018, 'Túi giấy kraft lá tắm Dao Đỏ sau sinh đặt trên lá khô'], // ảnh ở ô bài mới nhất trên trang Blog, không ghi thì dùng anh
    than: `
  <p class="tra-loi">Một lần tắm dùng <b>2 đến 3 túi lọc</b>, đun với <b>khoảng 2 lít nước trong 5 đến 10 phút</b>, rồi pha thêm nước cho đủ tắm. Tắm <b>không quá 10 phút</b>, mỗi tuần 2 đến 3 lần, không cần tráng lại bằng nước sạch.</p>
  <figure>${anh('la-tam-dao-do-chau-nuoc', 1018, 764, 'Túi lá tắm Dao Đỏ cạnh chậu nước lá đã pha', { dau: true, sizes: '(max-width:48rem) 100vw, 44rem' })}<figcaption>Nước lá pha xong có màu nâu.</figcaption></figure>
  <h2>Định lượng cho từng loại</h2>
  <div class="cuon" role="region" aria-label="Bảng định lượng" tabindex="0"><table><thead><tr><th scope="col">Mỗi lần tắm</th><th scope="col">Lá túi lọc</th><th scope="col">Nước cốt</th></tr></thead><tbody>
    <tr><th scope="row">Lượng dùng</th><td>2 đến 3 túi</td><td>100ml</td></tr><tr><th scope="row">Chuẩn bị</th><td>Đun với khoảng 2 lít nước, 5 đến 10 phút</td><td>Lắc đều, không cần đun</td></tr>
    <tr><th scope="row">Nước pha thêm</th><td>Đủ chậu tắm, thử bằng tay</td><td>Khoảng 30 lít nước ấm</td></tr><tr><th scope="row">Thời gian tắm</th><td>Không quá 10 phút</td><td>10 đến 15 phút</td></tr>
    <tr><th scope="row">Số lần dùng</th><td>5 đến 7 lần một gói 15 túi</td><td>5 lần chai 500ml, 10 lần chai 1 lít</td></tr></tbody></table></div>
  [[san-pham:la-tam-dao-do,nuoc-cot]]
  <h2>Các bước với lá túi lọc</h2>
  <ol class="buoc"><li><b>Đun lá.</b> Thả 2 đến 3 túi vào khoảng 2 lít nước, đun sôi 5 đến 10 phút. Để nguyên túi, không cần cắt ra.</li><li><b>Ép túi.</b> Chờ bớt nóng rồi bóp túi lọc cho ra hết nước lá.</li><li><b>Pha nước.</b> Đổ nước lá vào chậu, thêm nước cho đủ tắm. Thử bằng tay trước khi vào tắm.</li><li><b>Tắm.</b> Dội hoặc ngâm không quá 10 phút trong phòng kín gió, rồi lau khô và mặc ấm.</li></ol>
  <h2>Nên dùng 2 hay 3 túi?</h2><p>Lần đầu nên dùng 2 túi để xem da có hợp không và mùi có quá đậm không. Nếu thấy ổn, lần sau có thể tăng lên 3 túi khi tắm bằng chậu lớn. Dùng 2 túi thì một gói tắm được khoảng 7 lần, dùng 3 túi thì được 5 lần.</p>
  <h2>Khi nào chưa nên tắm lá?</h2><ul class="cham"><li><b>Vết mổ hoặc vết khâu chưa lành:</b> hỏi nơi bạn sinh trước khi tắm hay ngâm.</li><li><b>Có bệnh tim mạch hoặc cao huyết áp:</b> không dùng nước cốt; với lá túi lọc, hỏi bác sĩ trước.</li><li><b>Da đang trầy, nổi mẩn, hoặc từng dị ứng với thảo mộc:</b> chưa nên dùng.</li><li><b>Đang sốt hoặc rất mệt:</b> để hôm khác.</li></ul>
  <p>Đang tắm mà thấy lâng lâng hay chóng mặt thì dừng lại, ra chỗ thoáng và ngồi nghỉ. Nếu không đỡ, hãy đi khám.</p>
  <aside class="goi-sp">${anh('la-tam-dao-do-tui-giay', 935, 1018, 'Túi lá tắm Dao Đỏ sau sinh', { sizes: '10rem' })}<div><h2>Lá tắm Dao Đỏ, 15 túi lọc</h2><p class="gia">97.320đ</p><a class="nut" href="${laTam.trang}">Xem lá tắm Dao Đỏ</a></div></aside>
  <p class="ghi-nho">Bài này hướng dẫn pha theo cách dùng của shop, không thay lời khuyên của bác sĩ.</p>`,
  };
};
