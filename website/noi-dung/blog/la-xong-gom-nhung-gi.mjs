export default ({ anh, vnd, sanPham }) => {
  const xong = sanPham.find(x => x.id === 'la-xong');
  return {
    chuDe: 'xong',
    ngayDang: '2026-12-25',
    ten: 'Lá xông gồm những gì, xông thế nào cho an toàn?',
    tenNgan: 'Lá xông gồm những gì',
    tieuDe: 'Lá xông gồm những gì, xông sao cho an toàn? | Nam Phú',
    moTa: 'Gói lá xông của shop có sả, bạc hà, lá chanh, vỏ bưởi, gừng và các loại lá khác. Xem cách đun, xông tối đa bao lâu, cách tránh bỏng và ai không nên xông.',
    tom: 'Trong gói có gì, cách đun và xông từng bước, cách tránh bỏng, ai không nên xông.',
    anh: ['la-xong-la-kho', 552, 415, 'Lá, vỏ và thân thảo mộc khô trong gói lá xông'],
    than: `
  <p class="tra-loi">Lá xông thường là <b>các loại lá, vỏ, củ có mùi thơm</b> như sả, bạc hà, lá chanh, vỏ bưởi, gừng. Mỗi lần xông đun nửa gói 250g với 2 đến 3 lít nước, ngồi <b>tối đa 20 phút</b>, không quá 3 lần một tuần. Điều cần cẩn thận nhất là <b>bỏng hơi nước và choáng</b>.</p>
  <figure>${anh('la-xong-la-kho', 552, 415, 'Lá, vỏ và thân thảo mộc khô trong gói lá xông', { dau: true, sizes: '(max-width:48rem) 100vw, 44rem' })}<figcaption>Lá xông để nguyên miếng nên nhìn được từng loại.</figcaption></figure>
  <h2>Trong gói lá xông của shop có gì?</h2>
  <ul class="cham"><li><b>Lá và cành thơm:</b> bạc hà, hương nhu tím, sả, lá chanh, lá bưởi, lá ổi, ngải cứu, đinh lăng.</li><li><b>Vỏ, củ, rễ, thân:</b> vỏ bưởi, gừng, bạch chỉ, cỏ máu.</li><li><b>Hoa hồi.</b></li></ul>
  <p>Trong gói còn một số thảo mộc theo công thức riêng của shop. Nếu bạn từng dị ứng với cây cỏ hoặc tinh dầu, hãy nhắn shop trước khi mua.</p>
  [[san-pham:la-xong]]
  <h2>Xông lá từng bước</h2>
  <ol class="buoc"><li><b>Chuẩn bị chỗ ngồi.</b> Chọn nơi kín gió, đặt nồi trên nền phẳng, thật vững. Để sẵn khăn khô và một cốc nước ấm.</li><li><b>Đun lá.</b> Cho nửa gói vào 2 đến 3 lít nước, đun thật sôi rồi tắt bếp.</li><li><b>Mở nắp từ từ.</b> Hé nắp cho hơi ra dần, mặt cách xa miệng nồi. Mở hết nắp ngay trong chăn kín rất dễ bỏng.</li><li><b>Xông.</b> Trùm chăn mỏng, tối đa 20 phút. Nóng quá thì mở chăn ra ngay, không cố ngồi cho đủ giờ.</li><li><b>Lau khô.</b> Lau mồ hôi, mặc ấm, uống nước ấm và ngồi nghỉ. Không đứng dậy đột ngột.</li></ol>
  <h2>Làm sao để tránh bỏng?</h2>
  <ul class="cham"><li>Không để nồi trên giường, trên đệm hoặc giữa hai chân.</li><li>Không cho trẻ nhỏ ngồi xông cùng hoặc chơi gần nồi nước.</li><li>Mẹ mới sinh nên có người nhà ở gần để bê nồi và đỡ khi cần.</li></ul>
  <p>Nếu bị bỏng, đưa ngay vùng da đó vào dưới vòi nước mát khoảng 20 phút. Vết bỏng rộng, phồng rộp hoặc ở mặt thì đến cơ sở y tế.</p>
  <h2>Ai không nên xông?</h2>
  <ul class="cham"><li><b>Vết mổ hoặc vết khâu chưa lành,</b> hoặc còn ra nhiều máu sau sinh.</li><li><b>Đang sốt cao, say rượu</b> hoặc vừa ăn no.</li><li><b>Đang mang thai, có bệnh tim mạch hoặc huyết áp:</b> hỏi bác sĩ trước.</li><li><b>Đang rất mệt,</b> đói hoặc mất ngủ: để hôm khác.</li></ul>
  <p>Đang xông mà chóng mặt, khó thở, tim đập nhanh thì mở chăn, ra chỗ thoáng và ngồi xuống. Không đỡ thì gọi người nhà đưa đi khám. Mẹ sinh mổ đọc thêm bài <a href="/blog/sinh-mo-bao-lau-thi-xong-duoc/">sinh mổ bao lâu thì xông được</a>.</p>
  <h2>Có bắt buộc phải xông sau sinh không?</h2>
  <p>Không. Xông lá là thói quen ở cữ của nhiều gia đình, nhiều người thích vì mùi thơm và cảm giác ấm. Bạn không xông cũng không sao. Xông không thay việc tắm rửa, nghỉ ngơi hay khám lại sau sinh.</p>
  <aside class="goi-sp">${anh('la-xong-la-kho', 552, 415, 'Lá xông khô để nguyên miếng', { sizes: '10rem' })}<div><h2>Lá xông thảo dược, gói 250g</h2><p class="gia">Từ ${vnd(Math.min(...xong.loai.map(l => l.gia)))}</p><a class="nut" href="${xong.trang}">Xem lá xông</a></div></aside>
  <p class="ghi-nho">Thành phần và lượng dùng theo nhãn của shop. Bài này không thay lời khuyên của bác sĩ.</p>`,
  };
};
