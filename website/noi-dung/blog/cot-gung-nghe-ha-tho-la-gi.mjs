export default ({ anh, vnd, sanPham }) => {
  const cot = sanPham.find(x => x.id === 'cot-gung-nghe');
  return {
    chuDe: 'me-o-cu',
    ngayDang: '2026-12-25',
    ten: 'Cốt gừng nghệ hạ thổ là gì, có phải rượu gừng nghệ không?',
    tenNgan: 'Cốt gừng nghệ hạ thổ là gì',
    tieuDe: 'Cốt gừng nghệ hạ thổ là gì, có phải rượu không?',
    moTa: 'Cốt gừng nghệ hạ thổ khác rượu gừng nghệ ở nguyên liệu: rượu gừng nghệ ngâm bằng rượu gạo, cốt của shop thì không. Xem thành phần, cách thoa và vùng cần tránh.',
    tom: 'So sánh nguyên liệu, thời gian ủ, cách thoa của hai loại và những vùng da cần tránh.',
    anh: ['cot-gung-nghe-chai', 1018, 1018, 'Chai cốt gừng nghệ hạt gấc cạnh bát cốt màu vàng nghệ'],
    than: `
  <p class="tra-loi"><b>Không phải.</b> Rượu gừng nghệ là gừng và nghệ ngâm trong rượu gạo. Cốt gừng nghệ hạ thổ của shop làm từ <b>gừng, nghệ, hạt gấc và gạo</b>, không dùng rượu làm nguyên liệu, rồi hạ thổ 6 tháng. Cả hai đều <b>chỉ dùng ngoài da, không uống</b>.</p>
  <figure>${anh('cot-gung-nghe-chai', 1018, 1018, 'Chai cốt gừng nghệ hạt gấc cạnh bát cốt màu vàng nghệ', { dau: true, sizes: '(max-width:48rem) 100vw, 44rem' })}<figcaption>Cốt đặc, màu vàng nghệ. Lắc đều chai trước khi rót.</figcaption></figure>
  <h2>Hạ thổ là gì?</h2>
  <p>Hạ thổ là cách ủ truyền thống: cho nguyên liệu vào vật đựng kín rồi chôn dưới đất một thời gian. Từ này chỉ nói về <b>cách ủ</b>, không cho biết bên trong có rượu hay không. Vì vậy cả rượu gừng nghệ và cốt gừng nghệ đều có thể ghi "hạ thổ" trên nhãn.</p>
  <h2>So sánh cốt và rượu gừng nghệ</h2>
  <div class="cuon" role="region" aria-label="Bảng so sánh cốt gừng nghệ và rượu gừng nghệ" tabindex="0"><table><thead><tr><td></td><th scope="col">Cốt gừng nghệ của shop</th><th scope="col">Rượu gừng nghệ tự ngâm</th></tr></thead><tbody>
    <tr><th scope="row">Nguyên liệu</th><td>Gừng, nghệ, hạt gấc, gạo</td><td>Gừng, nghệ, rượu gạo</td></tr>
    <tr><th scope="row">Thời gian ủ</th><td>6 tháng</td><td>Khoảng 3 tháng 10 ngày</td></tr>
    <tr><th scope="row">Cách dùng</th><td>Thoa, massage hoặc pha nước tắm</td><td>Xoa ngoài da</td></tr>
    <tr><th scope="row">Uống được không?</th><td>Không</td><td>Không</td></tr></tbody></table></div>
  <p>Cột rượu gừng nghệ lấy theo <a href="https://hellobacsi.com/mang-thai/thai-ky/cham-soc-me-bau/cach-ngam-ruou-gung-nghe-cho-ba-de/" rel="noopener">hướng dẫn ngâm trên Hello Bacsi</a>. Nơi khác có thể dùng chữ "cốt" cho loại có rượu, nên hãy đọc thành phần trên nhãn thay vì chỉ nhìn tên.</p>
  [[san-pham:cot-gung-nghe]]
  <h2>Người cần tránh cồn có dùng cốt được không?</h2>
  <p>Shop không cho rượu vào cốt, nhưng chưa có phiếu kiểm nghiệm nồng độ cồn. Nếu bạn dị ứng với cồn hoặc phải tránh cồn hoàn toàn, hãy hỏi bác sĩ trước khi dùng.</p>
  <h2>Thoa cốt gừng nghệ thế nào?</h2>
  <ol class="buoc"><li><b>Thử trước.</b> Thoa một vùng nhỏ ở cánh tay và chờ một ngày. Thấy rát, đỏ hoặc ngứa thì không dùng.</li><li><b>Lắc và thấm.</b> Lắc đều chai, rót ra bát rồi thấm bằng khăn mềm.</li><li><b>Thoa mỏng.</b> Lau nhẹ lên tay, chân, lưng rồi xoa bóp nhẹ tay.</li><li><b>Tắm lại khi cần.</b> Nghệ có màu, nên mặc đồ tối màu và lót khăn khi thoa.</li></ol>
  <h2>Vùng nào cần tránh?</h2>
  <ul class="cham"><li><b>Vết mổ, vết khâu</b> và chỗ da đang trầy xước.</li><li><b>Núm vú và vùng quanh núm vú,</b> để bé không nuốt phải khi bú.</li><li><b>Mắt, mặt và cổ.</b> Loại này chỉ dành cho cơ thể.</li></ul>
  <h2>Sau sinh bao lâu thì dùng?</h2>
  <p>Mỗi mẹ hồi phục khác nhau, nên cách chắc nhất là hỏi nơi bạn sinh, nhất là khi sinh mổ. Để tham khảo, bài của Hello Bacsi khuyên với <i>rượu</i> gừng nghệ: sinh thường chờ ít nhất khoảng 10 ngày, sinh mổ chờ ít nhất 3 đến 4 tuần.</p>
  <aside class="goi-sp">${anh('cot-gung-nghe-chai', 1018, 1018, 'Chai cốt gừng nghệ hạt gấc', { sizes: '10rem' })}<div><h2>Cốt gừng nghệ hạt gấc</h2><p class="gia">Từ ${vnd(Math.min(...cot.loai.map(l => l.gia)))}</p><a class="nut" href="${cot.trang}">Xem cốt gừng nghệ</a></div></aside>
  <p class="ghi-nho">Thành phần cốt theo thông tin của shop. Bài này nói về cách dùng ngoài da, không thay lời khuyên của bác sĩ.</p>`,
  };
};
