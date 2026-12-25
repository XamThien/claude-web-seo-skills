export default ({ anh, vnd, sanPham }) => {
  const tra = sanPham.find(x => x.id === 'tra-vang');
  return {
    chuDe: 'tra-thao-moc',
    ngayDang: '2026-12-25',
    ten: 'Chè vằng sẻ khác vằng trâu thế nào?',
    tenNgan: 'Chè vằng sẻ và vằng trâu',
    tieuDe: 'Chè vằng sẻ khác vằng trâu thế nào? | Nam Phú',
    moTa: 'Vằng sẻ lá nhỏ, vằng trâu lá to, và vằng sẻ là loại thường dùng để uống. Xem cách nhận chè vằng, điểm khác với lá ngón có độc và ai không nên uống.',
    tom: 'Phân biệt qua cỡ lá, tránh nhầm với lá ngón có độc và ai không nên uống.',
    anh: ['tra-vang-tui-loc', 593, 338, 'Các túi lọc trà vằng sẻ đặt trên lá khô'],
    than: `
  <p class="tra-loi">Khác nhau dễ thấy nhất là <b>cỡ lá: vằng sẻ lá nhỏ, vằng trâu lá to</b>. Vằng sẻ là loại thường được chọn để uống. Khi lá đã phơi khô, vụn hoặc nghiền thì rất khó phân biệt bằng mắt, nên cần mua ở nơi ghi rõ loại và nguồn lá.</p>
  <figure>${anh('tra-vang-tui-loc', 593, 338, 'Các túi lọc trà vằng sẻ đặt trên lá khô', { dau: true, sizes: '(max-width:48rem) 100vw, 44rem' })}<figcaption>Trà vằng túi lọc: lá đã nghiền nên phải dựa vào nhãn và người bán.</figcaption></figure>
  <h2>Vằng sẻ và vằng trâu khác nhau ở đâu?</h2>
  <p>Theo <a href="https://voh.com.vn/dinh-duong/tac-dung-cua-che-vang-325646.html" rel="noopener">bài viết của VOH</a>, chè vằng có hai loại phổ biến: loại lá nhỏ gọi là vằng sẻ (có nơi viết "vằng xẻ"), loại lá to gọi là vằng trâu. Bài này ghi chỉ vằng sẻ được dùng.</p>
  <p>Một <a href="https://vjol.info.vn/DHHD/article/view/66636" rel="noopener">nghiên cứu trên tạp chí của Trường Đại học Hồng Đức</a> trồng thử ba kiểu chè vằng cùng một loài, gồm lá nhỏ, lá to và thân tím:</p>
  <div class="cuon" role="region" aria-label="Bảng so sánh ba kiểu chè vằng" tabindex="0"><table><thead><tr><th scope="col">Kiểu cây</th><th scope="col">Lượng thu được</th><th scope="col">Hàm lượng hoạt chất</th></tr></thead><tbody>
    <tr><th scope="row">Lá nhỏ</th><td>1,91 tấn/ha</td><td>4,69%</td></tr><tr><th scope="row">Lá to</th><td>2,82 tấn/ha</td><td>4,34%</td></tr><tr><th scope="row">Thân tím</th><td>1,94 tấn/ha</td><td>4,3%</td></tr></tbody></table></div>
  <p>Kiểu lá to cho nhiều lá hơn, kiểu lá nhỏ có hàm lượng hoạt chất nhỉnh hơn một chút. Nghiên cứu gọi tên theo cỡ lá, không dùng tên "vằng sẻ" hay "vằng trâu", và số liệu này không cho biết loại nào tốt hơn cho người uống.</p>
  <h2>Đừng nhầm chè vằng với lá ngón</h2>
  <p>Nhầm vằng sẻ với vằng trâu chưa đáng lo bằng nhầm với <b>lá ngón, loài cây rất độc và có thể gây chết người</b>. Các điểm khác theo bài của VOH:</p>
  <div class="cuon" role="region" aria-label="Bảng phân biệt chè vằng và lá ngón" tabindex="0"><table><thead><tr><td></td><th scope="col">Chè vằng</th><th scope="col">Lá ngón (độc)</th></tr></thead><tbody>
    <tr><th scope="row">Lá</th><td>Ba gân dọc nổi rõ, hai gân bên uốn theo mép lá</td><td>Xanh, nhẵn bóng, mép nguyên</td></tr>
    <tr><th scope="row">Hoa</th><td>Màu trắng, khoảng 10 cánh</td><td>Màu vàng, mọc thành chùm</td></tr>
    <tr><th scope="row">Quả</th><td>Tròn, cỡ hạt ngô, chín màu vàng, một hạt</td><td>Hình trụ, chín thì tự mở, nhiều hạt</td></tr></tbody></table></div>
  <p><b>Không tự hái chè vằng ngoài rừng để uống dựa trên bảng này.</b> Cây không phải lúc nào cũng có hoa, và hai loài có thể mọc lẫn nhau. Nghi đã uống nhầm lá ngón thì gọi 115 hoặc đến bệnh viện gần nhất ngay, mang theo phần lá còn lại.</p>
  <h2>Mua chè vằng nên xem gì?</h2>
  <ul class="cham"><li><b>Tên loại:</b> nhãn ghi rõ vằng sẻ, không chỉ ghi "chè vằng".</li><li><b>Nguồn lá:</b> người bán trả lời được lá lấy từ vùng nào.</li><li><b>Thành phần khác:</b> trà túi lọc hay phối thêm vị ngọt. Trà của shop gồm chè vằng sẻ Hòa Bình và cỏ ngọt.</li><li><b>Tình trạng:</b> khô, không mốc, còn hạn dùng.</li></ul>
  <h2>Ai không nên uống chè vằng?</h2>
  <ul class="cham"><li><b>Đang mang thai:</b> không uống.</li><li><b>Huyết áp thấp hoặc đang uống thuốc hạ huyết áp:</b> hỏi bác sĩ trước.</li><li><b>Đang uống thuốc theo đơn hoặc từng dị ứng với chè vằng:</b> hỏi bác sĩ trước.</li></ul>
  <p>Dù uống loại nào, cũng không dùng chè vằng thay nước lọc. Uống mà thấy chóng mặt, đau bụng hay nổi mẩn thì ngừng, không đỡ thì đi khám.</p>
  <aside class="goi-sp">${anh('tra-vang-tui-loc', 593, 338, 'Các túi lọc trà vằng sẻ', { sizes: '10rem' })}<div><h2>Trà vằng sẻ túi lọc</h2><p class="gia">Từ ${vnd(Math.min(...tra.loai.map(l => l.gia).filter(Boolean)))}</p><a class="nut" href="${tra.trang}">Xem trà vằng sẻ</a></div></aside>
  <p class="ghi-nho">Nguồn: VOH, bài ngày 18/07/2019; Tạp chí Khoa học Trường Đại học Hồng Đức, số 55. Bài này không thay lời khuyên của bác sĩ.</p>`,
  };
};
