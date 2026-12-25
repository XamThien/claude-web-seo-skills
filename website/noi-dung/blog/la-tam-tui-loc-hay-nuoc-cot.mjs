export default ({ anh, vnd, moiLan, laTam, sanPham }) => {
  const nuocCot = sanPham.find(x => x.id === 'nuoc-cot'), cot = nuocCot.loai;
  return {
    chuDe: 'la-tam',
    ngayDang: '2026-12-25',
    ten: 'Lá tắm túi lọc hay nước cốt: chọn loại nào?',
    tenNgan: 'Túi lọc hay nước cốt',
    tieuDe: 'Lá tắm túi lọc hay nước cốt: chọn loại nào? | Nam Phú',
    moTa: 'Túi lọc đun 5 đến 10 phút, tắm 5 đến 7 lần một gói. Nước cốt pha ngay, chai 1 lít tắm 10 lần. So cách dùng và tiền mỗi lần tắm.',
    tom: 'So thời gian chuẩn bị, số lần dùng và tiền mỗi lần tắm của hai loại.',
    anh: ['nuoc-cot-dao-do-ba-chai', 1018, 1018, 'Ba chai nước cốt lá tắm Dao Đỏ màu nâu đỏ'],
    than: `
  <p class="tra-loi">Chọn <b>túi lọc</b> nếu bạn muốn tự đun nước lá và có 5 đến 10 phút chuẩn bị. Chọn <b>nước cốt</b> nếu cần nhanh: lắc đều, pha 100ml với khoảng 30 lít nước ấm là tắm được. Tiền mỗi lần tắm của hai loại gần như nhau.</p>
  <figure>${anh('nuoc-cot-dao-do-ba-chai', 1018, 1018, 'Ba chai nước cốt lá tắm Dao Đỏ màu nâu đỏ', { dau: true, sizes: '(max-width:48rem) 100vw, 44rem' })}<figcaption>Nước cốt đóng chai 500ml hoặc 1 lít.</figcaption></figure>
  <h2>So sánh nhanh</h2><div class="cuon" role="region" aria-label="Bảng so sánh túi lọc và nước cốt" tabindex="0"><table><thead><tr><td></td><th scope="col">Túi lọc, gói 15 túi</th><th scope="col">Nước cốt</th></tr></thead><tbody>
    <tr><th scope="row">Giá</th><td>${vnd(laTam.loai[0].gia)}</td><td>${vnd(cot[0].gia)} chai 500ml, ${vnd(cot[1].gia)} chai 1 lít</td></tr>
    <tr><th scope="row">Mỗi lần tắm</th><td>2 đến 3 túi</td><td>100ml</td></tr><tr><th scope="row">Dùng được</th><td>5 đến 7 lần</td><td>5 lần chai 500ml, 10 lần chai 1 lít</td></tr>
    <tr><th scope="row">Tiền mỗi lần</th><td>${moiLan(laTam.loai[0].gia, 7)} đến ${moiLan(laTam.loai[0].gia, 5)}</td><td>${moiLan(cot[1].gia, 10)} đến ${moiLan(cot[0].gia, 5)}</td></tr>
    <tr><th scope="row">Chuẩn bị</th><td>Đun 5 đến 10 phút</td><td>Không cần đun</td></tr><tr><th scope="row">Hạn dùng</th><td>12 tháng</td><td>12 tháng</td></tr></tbody></table></div>
  <h2>Khi nào chọn túi lọc?</h2><ul class="cham"><li>Bạn thích mùi nước lá vừa đun.</li><li>Có người nhà giúp đun nước.</li><li>Cần mang đi xa: túi khô nhẹ và không lo đổ.</li></ul>
  <h2>Khi nào chọn nước cốt?</h2><ul class="cham"><li>Bạn tự chăm bé và không có nhiều thời gian đun nấu.</li><li>Phòng trọ hoặc chung cư không tiện đun nồi nước lớn.</li><li>Muốn chỉnh đậm nhạt theo từng lần: bắt đầu từ 100ml trở xuống.</li></ul>
  <h2>Cả hai loại cần lưu ý gì?</h2><p>Vết mổ hoặc vết khâu chưa lành thì hỏi nơi bạn sinh trước. Người có bệnh tim mạch hoặc cao huyết áp không dùng nước cốt, và cần hỏi bác sĩ trước khi tắm lá túi lọc. Đang tắm mà thấy lâng lâng thì dừng ngay. Xem thêm <a href="/blog/cach-pha-la-tam-dao-do/">cách pha lá tắm Dao Đỏ</a>.</p>
  <aside class="goi-sp">${anh('la-tam-dao-do-tui-giay', 935, 1018, 'Túi lá tắm Dao Đỏ sau sinh', { sizes: '10rem' })}<div><h2>Xem cả hai loại</h2><p>Giá, thành phần và lưu ý của từng loại nằm ở trang sản phẩm.</p><p class="hang-nut"><a class="nut" href="${laTam.trang}">Xem lá tắm túi lọc</a><a class="nut nut-vien" href="${nuocCot.trang}">Xem nước cốt</a></p></div></aside>
  <p class="ghi-nho">Bài này so sánh cách dùng, không thay lời khuyên của bác sĩ.</p>`,
  };
};
