import { sanPham, nhom } from './san-pham.mjs';
import { chiTiet } from './chi-tiet.mjs';
import { chuDe, linkChuDe, docBai } from './bai-viet.mjs';
import { theBuoc } from './hinh-buoc.mjs';

export const vnd = n => n == null ? 'Liên hệ nhận giá' : n.toLocaleString('de-DE') + 'đ';
export const anh = (ten, w, h, alt, { sizes = '(max-width:44rem) 100vw, 40rem', dau = false } = {}) => {
  const bo = w > 520 ? ` srcset="/anh/${ten}-480.webp 480w, /anh/${ten}.webp ${w}w" sizes="${sizes}"` : '';
  return `<img src="/anh/${ten}.webp"${bo} width="${w}" height="${h}" alt="${alt}"${dau ? ' fetchpriority="high"' : ' loading="lazy" decoding="async"'}>`;
};
const linkDat = ma => `/dat-hang/?them=${ma}`;

const veBt = d => `<svg class="bt" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
export const bt = {
  tim: veBt('<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>'),
  gio: veBt('<path d="M5 8h14l-1 12H6L5 8Z"/><path d="M9 8V7a3 3 0 0 1 6 0v1"/>'),
  nha: veBt('<path d="m4 11 8-7 8 7v9h-5v-6H9v6H4v-9Z"/>'),
  luoi: veBt('<rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/>'),
  chat: veBt('<path d="M4 5h16v11H11l-4 4v-4H4V5Z"/>'),
  xe: veBt('<path d="M3 6h11v10H3zM14 10h4l3 3v3h-7z"/><circle cx="7.5" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>'),
  la: veBt('<path d="M5 19c0-9 5-14 15-14 0 10-5 15-12 15-1.500 0-3-.5-3-1Z"/><path d="M4 21 14 11"/>'),
  sach: veBt('<path d="M12 6c-2-1.500-5-2-8-2v14c3 0 6 .5 8 2 2-1.500 5-2 8-2V4c-3 0-6 .5-8 2Zm0 0v14"/>'),
};
// Túi cam chữ S để khách nhận ra Shopee; tự vẽ, không phải file logo gốc.
const btShopee = '<svg class="bt-shopee" viewBox="0 0 24 24" aria-hidden="true"><path fill="#EE4D2D" d="M3 7.5h18l-1 13a2 2 0 0 1-2 1.8H6a2 2 0 0 1-2-1.8l-1-13Z"/><path fill="none" stroke="#EE4D2D" stroke-width="1.7" d="M8 8c0-3.6 1.700-5.700 4-5.700S16 4.400 16 8"/><path fill="none" stroke="#fff" stroke-width="1.800" stroke-linecap="round" d="M14.800 11.800c-.7-.7-1.700-1-2.800-1-1.500 0-2.600.7-2.600 1.900 0 2.700 5.500 1.500 5.500 4.300 0 1.300-1.200 2.100-2.900 2.100-1.300 0-2.400-.4-3.200-1.200"/></svg>';
const namSao = `<svg class="nam-sao" viewBox="0 0 120 24" aria-hidden="true">${[0, 24, 48, 72, 96].map(x => `<path transform="translate(${x})" d="m12 2.5 2.9 6.2 6.8.8-5 4.6 1.3 6.7-6-3.4-6 3.4 1.3-6.7-5-4.6 6.8-.8Z"/>`).join('')}</svg>`;
const quaShopee = (sp, chu) => `<a class="qua-shopee" href="https://shopee.vn/product/457936468/${sp.shopee}" target="_blank" rel="noopener" aria-label="Mua ${sp.ten} trên Shopee, đã bán ${sp.daBan} (mở tab mới)">${btShopee}${chu}</a>`;

// Thẻ kiểu gian hàng: ảnh vuông, giá, số đã bán, nút chọn mua.
const song = '<svg class="song" viewBox="0 0 1440 70" preserveAspectRatio="none" aria-hidden="true"><path d="M0 38C220 80 420 6 720 30s480 44 720 2v38H0Z"/></svg>';
const buocPha = [
  ['Đun 2 đến 3 túi', 'Với khoảng 2 lít nước, sôi 5 đến 10 phút.', 'noi'],
  ['Pha thêm nước', 'Cho đủ chậu tắm, thử độ ấm bằng tay.', 'chau'],
  ['Tắm không quá 10 phút', 'Không cần tráng lại. Mỗi tuần 2 đến 3 lần.', 'gio-10'],
];
// Từ khóa phụ cho ô tìm: khách gõ nguyên liệu, công dụng ghi ở quy cách hoặc tên nhóm vẫn ra món.
const tuPhu = sp => {
  const c = chiTiet.find(x => x.id === sp.id);
  return [sp.quyCach, nhom.find(n => n.id === sp.nhom).ten, ...(c ? [c.h1, ...c.thanhPhan[2]] : [])].join(' ').replace(/&nbsp;/g, ' ').replace(/<[^>]+>/g, '').replace(/"/g, '');
};
const oSoLuong = (id, ten) => `<div class="o-sl"><label for="${id}">Số lượng</label><div class="chon-sl"><button type="button" data-buoc="-1" aria-label="Bớt 1">−</button><input id="${id}"${ten ? ` name="${ten}"` : ''} type="number" inputmode="numeric" min="1" max="99" value="1"><button type="button" data-buoc="1" aria-label="Thêm 1">+</button></div></div>`;
// Phần chung của thẻ trong gian hàng và thẻ gắn trong bài viết: giá thấp nhất và nút mua
const cachMua = sp => ({ nhieu: sp.loai.length > 1, thapNhat: Math.min(...sp.loai.map(l => l.gia).filter(Boolean)),
  them: `href="${linkDat(sp.loai[0].ma)}" rel="nofollow" data-mua='${JSON.stringify({ id: sp.id, ten: sp.ten, loai: sp.loai.map(l => [l.ma, l.ten, vnd(l.gia)]) })}'` });
// Neo sản phẩm trong bài viết: [[san-pham:ma]], nhiều món [[san-pham:ma-1,ma-2]], kèm lời dặn [[san-pham:ma|Lời dặn]]
const theGan = sp => {
  const { nhieu, thapNhat, them } = cachMua(sp), nut = nhieu ? 'Chọn loại' : 'Thêm vào giỏ';
  return `<div class="mon-gan"><img src="/anh/the/${sp.id}.webp" width="480" height="480" alt="${sp.altThe}" loading="lazy" decoding="async"><div><p class="ten-mon"><a href="${sp.trang}">${sp.ten}</a></p><p class="quy-cach">${sp.quyCach}</p><p class="gia">${nhieu ? '<small>Từ </small>' : ''}${vnd(thapNhat)}</p></div><a class="nut" ${them} aria-label="${nut}: ${sp.ten}">${nut}</a></div>`;
};
const ganSanPham = b => {
  const neo = /\[\[san-pham:([^\]|]+)(?:\|([^\]]+))?\]\]/g;
  if (b.than.replace(neo, '').includes('[[')) throw new Error(`Bài blog/${b.ma}.mjs có neo viết sai. Mẫu đúng: [[san-pham:la-tam-dao-do]]`);
  return b.than.replace(neo, (_, ma, dan) => `<aside class="gan-sp" aria-label="Sản phẩm nhắc tới trong bài">${dan ? `<p class="loi-dan">${dan}</p>` : ''}${ma.split(',').map(m => {
    const sp = sanPham.find(x => x.id === m.trim());
    if (!sp) throw new Error(`Bài blog/${b.ma}.mjs gắn sản phẩm "${m.trim()}" không có trong san-pham.mjs`);
    if (!sp.trang) throw new Error(`Bài blog/${b.ma}.mjs gắn "${sp.id}" nhưng món này chưa có trang sản phẩm`);
    return theGan(sp);
  }).join('')}</aside>`);
};
const mon = (sp, dau = false) => {
  const { nhieu, thapNhat, them } = cachMua(sp);
  // Bấm vào ảnh hay tên: mở trang sản phẩm; món chưa có trang thì mở hộp chọn loại.
  const link = sp.trang ? `<a href="${sp.trang}">${sp.ten}</a>` : `<a ${them} data-mo-hop>${sp.ten}</a>`;
  return `<li class="mon" data-nhom="${sp.nhom}" data-tim="${sp.ten}" data-tu="${tuPhu(sp)}" data-gia="${thapNhat}" data-ban="${parseFloat(sp.daBan) * (sp.daBan.includes('k') ? 1000 : 1)}">
  <div class="anh"><img src="/anh/the/${sp.id}.webp" width="480" height="480" alt="${sp.altThe}"${dau ? '' : ' loading="lazy" decoding="async"'}></div>
  <div class="tin"><h3>${link}</h3><p class="quy-cach">${sp.quyCach}</p>
  <div class="mua"><div class="hang-gia"><p class="gia">${nhieu ? '<small>Từ </small>' : ''}${vnd(thapNhat)}</p>${quaShopee(sp, `Đã bán ${sp.daBan}`)}</div>
  <a class="nut" ${them} aria-label="${nhieu ? 'Chọn loại' : 'Thêm vào giỏ'}: ${sp.ten}">${nhieu ? 'Chọn loại' : 'Thêm vào giỏ'}</a></div></div></li>`;
};
const hopMua = `<dialog id="hop-mua" aria-labelledby="hop-ten"><form id="hop-form"><div class="hop-dau"><img id="hop-anh" alt="" width="96" height="96"><h2 id="hop-ten"></h2><button type="button" id="hop-dong">Đóng</button></div>
<fieldset><legend>Phân loại</legend><div id="hop-loai"></div></fieldset>${oSoLuong('hop-sl')}<button class="nut" type="submit">Thêm vào giỏ</button></form></dialog>
<div id="bao-them" role="status" hidden><span id="bao-ten"></span> <a href="/dat-hang/">Xem giỏ hàng</a></div><script src="/cho.js" defer></script>`;

export default ({ cfg, linkZalo, linkMess }) => {
  const linkHoi = `<a href="${linkZalo}">${bt.chat}Hỏi shop qua Zalo</a>${linkMess ? `<a href="${linkMess}">${bt.chat}Nhắn Messenger</a>` : ''}`;
  const moiLan = (gia, lan) => vnd(Math.round(gia / lan / 1000) * 1000);
  const cauShip = `Miễn phí giao hàng cho đơn từ ${vnd(cfg.mienPhiTu)}, đơn dưới mức này phí giao ${vnd(cfg.phiGiao)}.`;
  const laTam = sanPham.find(s => s.id === 'la-tam-dao-do');
  const nguoiBan = { '@type': 'Organization', '@id': cfg.tenMien + '/#shop', name: cfg.tenShop };

  const baiViet = docBai({ cfg, anh, vnd, moiLan, laTam, sanPham, linkZalo });
  const coBai = chuDe.map(c => ({ ...c, bai: baiViet.filter(b => b.chuDe === c.id) })).filter(c => c.bai.length);
  const lienDaoDo = ten => ten.replace('Dao Đỏ', 'Dao&nbsp;Đỏ');
  // Bài cùng chủ đề, cuối mỗi bài viết
  const hangBai = (ds, { docBai = false } = {}) => `<ul class="hang-bai">${ds.map(b => `<li>${anh(...b.anh, { sizes: '11rem' })}<div><h3><a href="${b.duong}">${lienDaoDo(b.ten)}</a></h3><p>${b.tom}</p>${docBai ? '<span class="doc-bai" aria-hidden="true">Đọc bài</span>' : ''}</div></li>`).join('')}</ul>`;
  // Trang Blog và trang chủ đề: lưới ảnh lớn. Ô hỏi shop tự giãn cho kín hàng cuối, nên bao nhiêu bài cũng không hổng chỗ
  const luoiBai = (ds, { hienChuDe = false, hoi = true } = {}) => `<ul class="luoi-bai">${ds.map(b => `<li>${anh(...b.anh, { sizes: '(max-width:48rem) 7rem, (max-width:68rem) 50vw, 24rem' })}<div>${hienChuDe ? `<p class="ten-chu-de">${chuDe.find(c => c.id === b.chuDe).ten}</p>` : ''}<h2><a href="${b.duong}">${lienDaoDo(b.ten)}</a></h2><p>${b.tom}</p><span class="doc-bai" aria-hidden="true">Đọc bài</span></div></li>`).join('')}${hoi ? `<li class="hoi-bai"><div><h2>Chưa thấy điều bạn cần?</h2><p>Nhắn câu hỏi về cách dùng hay cách chọn, shop trả lời qua Zalo.</p><a class="nut" href="${linkZalo}">Hỏi shop qua Zalo</a></div>${anh('la-xong-tui-giay', 718, 718, 'Túi lá xông thảo dược đặt trên khay lá khô', { sizes: '(max-width:48rem) 1px, 35rem' })}</li>` : ''}</ul>`;
  const loc = id => `<nav class="loc" aria-label="Nhóm sản phẩm"><a href="/cua-hang/"${id ? '' : ' aria-current="page"'}>Tất cả</a>${nhom.map(n => `<a href="/${n.id}/"${id === n.id ? ' aria-current="page"' : ''}>${n.ten}</a>`).join('')}</nav>`;
  const hoiShop = `<li class="hoi-shop" id="hoi-shop"><div><div class="hoi-chu"><h3>Chưa biết chọn loại nào?</h3><p>Nhắn shop các thông tin dưới đây để được tư vấn loại phù hợp và báo giá ưu đãi khi mua số lượng nhiều.</p>
  <ul class="cham"><li>Dùng cho mẹ, bé hay cả nhà</li><li>Mẹ sinh thường hay sinh mổ, được bao lâu</li><li>Cần sản phẩm nào, số lượng bao nhiêu</li></ul><a class="nut" href="${linkZalo}">Hỏi shop qua Zalo</a></div>${anh('buoi-lam-hang', 670, 812, 'Các mẹt lá tươi và túi thảo mộc đã buộc trong một buổi làm hàng', { sizes: '(max-width:48rem) 100vw, 26rem' })}</div></li>`;

  const trangChu = {
    duong: '/', tieuDe: 'Thảo mộc cho mẹ sau sinh | Thảo Mộc Xanh Nam Phú',
    moTa: 'Lá tắm Dao Đỏ, lá xông, nước cốt, cốt gừng nghệ và trà túi lọc, làm tại Nam Phú, Phú Xuyên, Hà Nội. Đặt trên web, shop gọi lại xác nhận.',
    schema: [
      { '@type': 'Organization', '@id': cfg.tenMien + '/#shop', name: cfg.tenShop, legalName: 'Hộ kinh doanh Thảo Mộc Xanh Nam Phú', taxID: cfg.maSoThue, url: cfg.tenMien + '/',
        logo: { '@type': 'ImageObject', url: cfg.tenMien + '/logo.png', width: 512, height: 512 }, telephone: '+84395021392',
        address: { '@type': 'PostalAddress', streetAddress: 'Nam Phú, Phú Xuyên', addressLocality: 'Hà Nội', addressCountry: 'VN' }, sameAs: [cfg.shopee, ...(cfg.pageFacebook ? ['https://www.facebook.com/' + cfg.pageFacebook] : [])] },
      { '@type': 'WebSite', '@id': cfg.tenMien + '/#web', url: cfg.tenMien + '/', name: cfg.tenShop, inLanguage: 'vi', publisher: { '@id': cfg.tenMien + '/#shop' } },
    ],
    than: `
<section class="mo mo-chu"><div class="khung"><div><div class="diem">${namSao}<span>4,9 sao từ 16,5k đánh giá trên Shopee ${btShopee}</span></div>
  <h1>Thảo mộc cho mẹ sau sinh, <span>làm tại Nam Phú</span></h1>
  <p>Lá tắm Dao Đỏ, lá xông, nước cốt và trà túi lọc. Chọn sản phẩm, để lại số điện thoại, shop sẽ gọi lại xác nhận đơn.</p>
  <ul class="loi-ich"><li>${bt.la}Chia sẵn túi lọc</li><li>${bt.xe}Miễn phí giao từ ${vnd(cfg.mienPhiTu)}</li><li>${bt.chat}Gọi lại xác nhận đơn</li></ul></div>
  <figure>${anh('la-tam-dao-do-tui-giay', 935, 1018, 'Túi giấy kraft lá tắm Dao Đỏ sau sinh đặt trên lá khô', { dau: true, sizes: '(max-width:48rem) 100vw, 46vw' })}</figure></div>${song}</section>
<section class="hang"><div class="khung"><div class="dau-luoi"><h2>Sản phẩm <span>cho mẹ sau sinh</span></h2><a class="nut nut-vien" href="/cua-hang/">Xem tất cả ${sanPham.length} sản phẩm</a></div>
  <ul class="luoi">${['la-tam-dao-do', 'nuoc-cot', 'la-xong', 'cot-gung-nghe'].map(i => mon(sanPham.find(x => x.id === i))).join('')}</ul></div></section>
<section class="tam-la">${song}<div class="khung"><h2>Tắm lá tại nhà: <span>chọn loại phù hợp</span></h2>
  <p class="dan">Túi lọc và nước cốt đều từ lá tắm Dao Đỏ, khác nhau ở cách chuẩn bị.</p>
  <div class="chon-loai-la">${anh('la-tam-dao-do-chau-nuoc', 1018, 764, 'Túi lá tắm Dao Đỏ cạnh chậu nước lá màu nâu', { sizes: '(max-width:48rem) 100vw, 32rem' })}
  <div class="so-sanh"><table><thead><tr><td></td><th scope="col">Túi lọc</th><th scope="col">Nước cốt</th></tr></thead><tbody>
  <tr><th scope="row">Phù hợp khi</th><td>Muốn tự đun nước lá</td><td>Cần nhanh, không muốn đun</td></tr>
  <tr><th scope="row">Chuẩn bị</th><td>Đun 5 đến 10 phút</td><td>Lắc đều rồi pha</td></tr>
  <tr><th scope="row">Mỗi lần tắm</th><td>2 đến 3 túi</td><td>100ml với 30 lít nước</td></tr>
  <tr><th scope="row">Dùng được</th><td>5 đến 7 lần một gói</td><td>10 lần chai 1 lít</td></tr>
  <tr><th scope="row">Tiền mỗi lần</th><td>${moiLan(97320, 7)} đến ${moiLan(97320, 5)}</td><td>Khoảng ${moiLan(sanPham.find(x => x.id === 'nuoc-cot').loai[1].gia, 10)}</td></tr></tbody></table>
  <p class="hang-nut"><a class="nut" href="${laTam.trang}">Xem lá tắm túi lọc</a><a class="nut nut-vien" href="${sanPham.find(x => x.id === 'nuoc-cot').trang}">Xem nước cốt</a></p></div></div>
  <div class="dau-pha"><h3>Cách pha túi lọc trong ba bước</h3><a href="/blog/cach-pha-la-tam-dao-do/">Xem hướng dẫn pha đầy đủ</a></div>
  ${theBuoc(buocPha, 'h4')}</div>${song.replace('class="song"', 'class="song song-duoi"')}</section>
<section class="nguon-la"><div class="khung hai-ben"><div><h2>Lá từ vùng cao, <span>đóng gói tại Nam Phú</span></h2>
  <p>Lá tắm Dao Đỏ lấy từ Tả Phìn, Sa Pa. Trà vằng lấy từ Hòa Bình. Lá được phơi, nghiền rồi chia vào túi lọc trước khi đóng gói tại Nam Phú, Phú Xuyên, Hà Nội.</p>
  <p>Shop cũng <a href="/ban-si-gia-cong/">bán sỉ thảo mộc và nhận gia công</a> nghiền, đóng túi lọc.</p>
  <a class="nut nut-vien" href="/gioi-thieu/">Tìm hiểu về shop</a></div>
  <div class="hai-anh">${anh('buoi-lam-hang', 670, 812, 'Các mẹt lá tươi, vỏ bưởi và túi thảo mộc đã buộc trong một buổi làm hàng', { sizes: '(max-width:48rem) 60vw, 20rem' })}${anh('cam-la-kho', 755, 600, 'Bàn tay cầm lát vỏ khô trên đống lá xông đã phơi', { sizes: '(max-width:48rem) 40vw, 14rem' })}</div></div></section>
<section class="muc-nhom"><div class="khung bo-chon">
  <div class="chon-ai"><h2 id="tim-cho-ai">Chọn <span>theo nhu cầu</span></h2>
  <div class="ds-ai" role="radiogroup" aria-labelledby="tim-cho-ai">${nhom.map((n, i) => `<label><input class="an-chu" type="radio" name="tim-cho" value="${n.id}"${i ? '' : ' checked'}><b>${n.ten}</b><span>${n.tomTat}</span></label>`).join('')}</div></div>
  <div class="ds-goi-y">${nhom.map(n => `<div class="bang-chon" data-cho="${n.id}" role="group" aria-label="Gợi ý: ${n.ten}"><ul style="--so:${n.chon.length}">${n.chon.map(([can, id, cach]) => {
    const sp = sanPham.find(x => x.id === id), { nhieu, thapNhat } = cachMua(sp);
    return `<li><img src="/anh/the/${id}.webp" width="480" height="480" alt="" loading="lazy" decoding="async"><div><h3>${can}</h3><a href="${sp.trang || `/${n.id}/`}">${sp.ten}</a><p>${cach}</p></div><p class="gia">${nhieu ? '<small>Từ </small>' : ''}${vnd(thapNhat)}</p></li>`;
  }).join('')}</ul><div class="chan-goi-y"><p>${n.gioiThieu}</p><a class="nut" href="/${n.id}/">Xem nhóm ${n.ten}</a></div></div>`).join('')}</div></div></section>
<section class="hoi-cuoi">${song}<div class="khung hoi"><div><h2>Câu hỏi <span>thường gặp</span></h2><p class="dan">Chưa thấy câu trả lời hoặc chưa biết chọn sản phẩm nào? Nhắn shop qua Zalo ${cfg.zalo}.</p>
  <p class="hang-nut"><a class="nut" href="/cua-hang/">Xem tất cả sản phẩm</a><a class="nut nut-vien" href="${linkZalo}">Hỏi shop qua Zalo</a></p></div>
  <div>${[
    ['Đặt hàng trên web thì thanh toán thế nào?', 'Bạn không cần thanh toán trước trên web. Bạn chọn sản phẩm và để lại số điện thoại, shop gọi lại để xác nhận đơn và hình thức thanh toán rồi mới gửi hàng.'],
    ['Phí giao hàng bao nhiêu?', cauShip],
    ['Sinh mổ có tắm lá, xông lá được không?', 'Khi vết mổ hoặc vết khâu chưa lành, hãy hỏi nơi bạn sinh trước. Người có bệnh tim mạch hoặc cao huyết áp không dùng nước cốt, và cần hỏi bác sĩ trước khi tắm lá hay xông.'],
    ['Người giao hàng có biết tôi mua gì không?', 'Với hàng chăm sóc phụ nữ, shop che tên sản phẩm trên gói hàng.'],
    ['Mua trên web khác gì mua trên Shopee?', 'Cùng một shop và cùng sản phẩm. Trên web, shop gọi lại tư vấn trước khi gửi. Nếu quen mua trên Shopee, bạn bấm biểu tượng Shopee ở từng sản phẩm.'],
  ].map(([h, d]) => `<details><summary>${h}</summary><p>${d}</p></details>`).join('')}</div></div></section>${hopMua}`,
  };

  const dSp = laTam.trang;
  const trangSanPham = c => {
    const sp = sanPham.find(s => s.id === c.id), duong = sp.trang, nh = nhom.find(n => n.id === sp.nhom), url = cfg.tenMien + duong, nhieu = sp.loai.length > 1;
    const chung = { description: c.moTaSchema, brand: { '@type': 'Brand', name: cfg.tenShop } };
    const hinh = c.anh.map(a => `${cfg.tenMien}/anh/${a[0]}.webp`);
    const mot = l => ({ '@type': 'Product', name: nhieu ? `${c.tenSchema}, ${l.ten.toLowerCase()}` : c.tenSchema, sku: l.ma, image: hinh, ...(nhieu ? { size: l.ten } : c.gam ? { weight: { '@type': 'QuantitativeValue', value: c.gam, unitCode: 'GRM' } } : {}),
      offers: { '@type': 'Offer', url: nhieu ? `${url}?loai=${l.ma}` : url, price: l.gia, priceCurrency: 'VND', availability: 'https://schema.org/InStock', itemCondition: 'https://schema.org/NewCondition', seller: nguoiBan,
        shippingDetails: { '@type': 'OfferShippingDetails', shippingRate: { '@type': 'MonetaryAmount', value: l.gia >= cfg.mienPhiTu ? 0 : cfg.phiGiao, currency: 'VND' }, shippingDestination: { '@type': 'DefinedRegion', addressCountry: 'VN' } } } });
    const schema = nhieu
      ? { '@type': 'ProductGroup', '@id': url + '#san-pham', name: c.tenSchema, ...chung, url, productGroupID: sp.id, variesBy: ['https://schema.org/size'], hasVariant: sp.loai.filter(l => l.gia).map(l => ({ ...mot(l), description: c.moTaSchema })) }
      : { ...mot(sp.loai[0]), '@id': url + '#san-pham', ...chung };
    const [tenCach, buoc, them] = c.cachDung, [tenTp, danTp, tp] = c.thanhPhan, [tenLy, ly, cuoiLy] = c.luuY;
    // Loại chưa có giá luôn lớn hơn loại nhỏ nhất, nên chỉ cần xét các loại đã có giá.
    const freeHet = sp.loai.filter(l => l.gia).every(l => l.gia >= cfg.mienPhiTu);
    // Khối giá: mỗi loại một khối, cho.js hiện đúng loại khách đang chọn.
    const tron = n => n < 10000 ? Math.round(n / 100) * 100 : Math.round(n / 1000) * 1000;
    const khoiGia = (l, i) => {
      const lan = c.chiaGia?.[1][l.ma], moi = lan && l.gia ? [...new Set([...lan].reverse().map(n => vnd(tron(l.gia / n))))].join(' đến ') : '';
      return `<div class="khoi-gia" data-loai="${l.ma}" data-gia="${l.gia ?? ''}"${i ? ' hidden' : ''}><p class="gia${l.gia ? '' : ' chua-gia'}">${l.gia ? `${vnd(l.gia).slice(0, -1)}<small>đ</small>` : vnd(null)}<span>${l.ten}</span></p>${moi ? `<p class="moi-lan">Khoảng <b>${moi}</b> mỗi ${c.chiaGia[0]}</p>` : ''}${l.gia ? `<p class="giao">${bt.xe}${l.gia >= cfg.mienPhiTu ? 'Miễn phí giao hàng' : `Miễn phí giao hàng cho đơn từ ${vnd(cfg.mienPhiTu)}`}</p>` : ''}</div>`;
    };
    // Một nút duy nhất: thêm đúng loại, đúng số lượng rồi ở lại trang (cho.js). Không có JS thì form GET sang trang đặt hàng.
    const loaiDau = sp.loai[0];
    const chonLoai = nhieu
      ? `<div class="dong-mua"><span id="nhan-loai">Phân loại</span><div class="o-loai" role="radiogroup" aria-labelledby="nhan-loai">${sp.loai.map((l, i) => `<label><input type="radio" name="them" value="${l.ma}"${i ? '' : ' checked'}><span>${l.ten}</span><b>${l.gia ? vnd(l.gia) : 'Liên hệ'}</b></label>`).join('')}</div></div>`
      : `<input type="hidden" name="them" value="${loaiDau.ma}">`;
    const mua = `<form id="chon-loai" action="/dat-hang/" data-ten="${sp.ten}">${chonLoai}${oSoLuong('sp-sl', 'sl')}<div class="hang-nut" id="nut-mua"><button class="nut" type="submit">${bt.gio}<span>Thêm vào giỏ</span><span id="tam-tinh"></span></button></div><p id="da-co" hidden><span></span> <a href="/dat-hang/">Xem giỏ và đặt hàng</a></p></form>`;
    // Điện thoại: hiện khi nút mua ở trên đã cuộn khỏi màn hình.
    const thanhMua = `<div class="thanh-mua" id="thanh-mua" hidden><p><b>${vnd(loaiDau.gia)}</b><span>${loaiDau.ten}</span></p><button class="nut" type="submit" form="chon-loai">Thêm vào giỏ</button></div>`;
    return { duong, tieuDe: c.tieuDe, moTa: c.moTa, chiaSe: { ten: c.h1.replace(/&nbsp;/g, ' '), anh: c.anh[0][0], alt: c.anh[0][3] }, schema: [schema], duongDan: [['Trang chủ', '/'], [nh.ten, `/${nh.id}/`], [c.h1.replace('&nbsp;', ' '), duong]],
      than: `
<section class="muc-sp"><div class="khung">@@DUONGDAN@@<div class="sp">
  <div class="anh-sp">${c.anh.map((a, i) => anh(...a, i ? { sizes: '(max-width:60rem) 50vw, 18rem' } : { dau: true, sizes: '(max-width:60rem) 100vw, 37rem' })).join('')}</div>
  <div><h1>${c.h1}</h1>
    <p class="dong-diem"><span><b>${String(sp.sao).replace('.', ',')}</b>${namSao}</span><span>Đã bán <b>${sp.daBan}</b></span><span>${btShopee}Trên Shopee</span></p>
    ${sp.loai.map(khoiGia).join('')}
    <p class="dong-mua"><span>An tâm mua</span><span class="an-tam">${bt.chat}Shop gọi xác nhận trước khi gửi hàng</span></p>
    ${mua}
    <p class="dan-sp">${c.dan}</p>
    <div class="kenh-khac">${linkHoi}${quaShopee(sp, 'Mua trên Shopee')}</div>
    <p class="ghi-nho">${freeHet ? '' : cauShip + ' '}Không cần thanh toán trước, shop sẽ gọi lại xác nhận đơn.</p>
    <dl class="thong-so">${[...c.thongSo, ...(c.khongDongGoi ? [] : [['Nơi đóng gói', cfg.diaChi]])].map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl></div>
</div></div></section>
<section class="cach-dung">${song}<div class="khung"><div class="dau-pha"><h2>${tenCach}</h2>${them ? `<a href="${them[0]}">${them[1]}</a>` : ''}</div>${theBuoc(buoc)}</div>${song.replace('class="song"', 'class="song song-duoi"')}</section>
<section class="muc"><div class="khung hai-khoi">
  <div><h2>${tenTp}</h2><p>${danTp}</p><ul class="cham${tp.length > 8 ? ' hai-cot' : ''}">${tp.map(x => `<li>${x}</li>`).join('')}</ul></div>
  <div><h2>${tenLy}</h2><ul class="cham">${ly.map(x => `<li>${x}</li>`).join('')}</ul><p>${cuoiLy}</p></div></div></section>
<section class="muc muc-phu"><div class="khung hoi hoi-dap"><h2>Câu hỏi thường gặp</h2><div>${c.hoi.map(([h, d]) => `<h3>${h}</h3><p>${d}</p>`).join('')}</div></div></section>
<section class="muc"><div class="khung"><h2>Sản phẩm liên quan</h2><ul class="luoi">${c.cung.map(i => mon(sanPham.find(s => s.id === i))).join('')}</ul></div></section>${thanhMua}${hopMua}` };
  };

  const datHang = {
    duong: '/dat-hang/', tieuDe: 'Đặt hàng | Thảo Mộc Xanh Nam Phú', moTa: 'Chọn sản phẩm và để lại số điện thoại. Shop gọi lại xác nhận đơn. ' + cauShip, khongLapChiMuc: true, schema: [],
    than: `
<section class="muc-dat"><div class="khung"><div class="dau-dat"><h1 class="h1-nho">Đặt hàng</h1><a href="/cua-hang/" id="chon-tiep">Chọn thêm sản phẩm</a></div>
<noscript><p class="bao">Trình duyệt đang tắt JavaScript nên biểu mẫu đặt hàng không hoạt động. Vui lòng đặt qua <a href="${linkZalo}">Zalo ${cfg.zalo}</a>.</p></noscript>
<div class="dat" id="khu-dat" hidden>
    <section aria-labelledby="td-mon"><h2 id="td-mon">Sản phẩm đã chọn</h2>
      <div id="don-trong" class="don-trong" hidden><p><b>Giỏ hàng chưa có sản phẩm nào.</b></p><p>Chọn sản phẩm ở cửa hàng rồi quay lại đây để đặt.</p><a class="nut" href="/cua-hang/">Xem cửa hàng</a></div>
      <ul id="mon"></ul>
      <p id="vua-bo" class="vua-bo" hidden><span></span> <button type="button">Hoàn tác</button></p>
      <p class="an-chu" role="status" id="doc-tong"></p>
    </section>
  <section class="don" id="tom-tat" aria-labelledby="td-tong"><h2 id="td-tong">Tóm tắt đơn hàng</h2>
    <dl class="tien" id="tong"></dl>
    <div id="con-thieu" class="con-thieu" hidden><p></p><div class="thanh" aria-hidden="true"><i></i></div></div></section>
    <form id="form-dat" novalidate><h2>Thông tin nhận hàng</h2><p class="dan">Shop gọi lại để xác nhận đơn và hình thức thanh toán rồi mới gửi hàng. Bạn không cần thanh toán trước.</p>
      <div class="hai-o"><div class="o"><label for="ten">Họ và tên</label><input id="ten" name="ten" autocomplete="name" autocapitalize="words" enterkeyhint="next" placeholder="Ví dụ: Nguyễn Thị Lan" maxlength="100" required data-loi="Vui lòng nhập tên người nhận hàng."></div>
      <div class="o"><label for="sdt">Số điện thoại</label><input id="sdt" name="sdt" type="tel" inputmode="tel" autocomplete="tel" enterkeyhint="next" placeholder="10 chữ số, bắt đầu bằng 0" maxlength="20" required data-loi="Vui lòng nhập số điện thoại 10 chữ số, bắt đầu bằng 0."></div></div>
      <div class="o"><label for="dc">Địa chỉ nhận hàng</label><textarea class="thap" id="dc" name="dc" rows="1" autocomplete="street-address" placeholder="Số nhà, tên đường hoặc thôn, xóm" maxlength="300" required aria-describedby="dc-gy" data-loi="Vui lòng nhập địa chỉ nhận hàng."></textarea><p class="goi-y" id="dc-gy">Ghi đủ phường hoặc xã, tỉnh hoặc thành phố để giao đúng nơi.</p></div>
      <div class="o"><label for="gc">Ghi chú <span class="khong-bat-buoc">(không bắt buộc)</span></label><textarea class="thap" id="gc" name="gc" rows="1" placeholder="Ví dụ: gọi sau 17 giờ" maxlength="1000"></textarea></div>
      <div class="bay" aria-hidden="true"><label for="website">Bỏ trống ô này</label><input id="website" name="website" tabindex="-1" autocomplete="off"></div>
      <div class="gui">
    <button class="nut" type="submit" id="nut-gui">Gửi đơn đặt hàng</button>
    <p class="ket-qua" id="ket-qua" role="status"></p>
    <p class="ghi-nho">Thông tin này chỉ dùng để xác nhận và giao đơn. Đơn có ghi bạn vào web từ trang nào, ví dụ từ Shopee. <a href="/bao-mat/">Bảo mật thông tin</a></p>
    <p class="hoi-them">Cần hỏi trước khi đặt? <a href="${linkZalo}">Nhắn Zalo ${cfg.zalo}</a></p></div>
    </form>
</div>
<div id="xong" class="xong" hidden tabindex="-1"><h2>Đã gửi đơn <span id="ma-don"></span></h2><p>Shop sẽ gọi số <b id="xong-sdt"></b> để xác nhận đơn trước khi gửi hàng.</p><ul id="xong-mon"></ul><dl class="tien" id="xong-tong"></dl><p>Cần sửa đơn, nhắn <a href="${linkZalo}">Zalo ${cfg.zalo}</a> kèm mã đơn ở trên.</p><a class="nut nut-vien" href="/cua-hang/">Về cửa hàng</a></div>
</div></section>
<script type="application/json" id="phi-giao">${JSON.stringify([cfg.mienPhiTu, cfg.phiGiao])}</script>
<script type="application/json" id="bang-gia">${JSON.stringify(Object.fromEntries(sanPham.flatMap(s => s.loai.map(l => [l.ma, [s.ten, l.ten, l.gia, s.id]]))))}</script>
<script src="/dat-hang.js" defer></script>`,
  };
  const khong = { duong: '/404.html', tieuDe: 'Không tìm thấy trang | Thảo Mộc Xanh Nam Phú', moTa: 'Trang không tồn tại.', khongLapChiMuc: true, schema: [],
    than: `<section class="muc"><div class="khung"><h1 class="h1-nho">Không tìm thấy trang này</h1><p class="dan">Đường dẫn có thể đã thay đổi. Bạn có thể tìm tên sản phẩm ở ô phía trên hoặc xem toàn bộ cửa hàng.</p><p class="hang-nut"><a class="nut" href="/cua-hang/">Xem cửa hàng</a><a class="nut nut-vien" href="/">Về trang chủ</a></p></div></section>` };

  const cuaHang = { duong: '/cua-hang/', tieuDe: 'Cửa hàng thảo mộc | Thảo Mộc Xanh Nam Phú', schema: [], duongDan: [['Trang chủ', '/'], ['Cửa hàng', '/cua-hang/']],
    moTa: `Xem ${sanPham.length} sản phẩm thảo mộc: lá tắm, lá xông, nước cốt, trà túi lọc, ngâm chân. Miễn phí giao hàng cho đơn từ ${vnd(cfg.mienPhiTu)}.`,
    than: `<section class="hang hang-nen"><div class="khung">@@DUONGDAN@@<h1 class="h1-nho an-chu" id="tieu-de-luoi">Tất cả sản phẩm</h1>
  <div class="dau-luoi thanh-loc">${loc('')}<label class="xep">Sắp xếp <select id="xep"><option value="">Theo nhóm</option><option value="ban">Bán chạy trên Shopee</option><option value="re">Giá thấp đến cao</option><option value="dat">Giá cao đến thấp</option></select></label></div>
  <p id="khong-thay" hidden>Không tìm thấy sản phẩm phù hợp. Hãy thử từ khóa ngắn hơn như "lá tắm", hoặc <a href="${linkZalo}">hỏi shop qua Zalo</a>. <button type="button" class="nut nut-vien" id="bo-tim">Xem tất cả sản phẩm</button></p>
  <ul class="luoi" id="luoi">${sanPham.map(x => mon(x)).join('')}${hoiShop}</ul></div></section>${hopMua}` };

  const trangNhom = nhom.map(n => { const ds = sanPham.filter(x => x.nhom === n.id), baiNhom = baiViet.filter(b => chuDe.find(c => c.id === b.chuDe).nhom === n.id); return { duong: `/${n.id}/`, tieuDe: n.tieuDe, moTa: n.moTa, chiaSe: { ten: n.h1, anh: n.chiaSe[0], alt: n.chiaSe[1] }, schema: [], duongDan: [['Trang chủ', '/'], ['Cửa hàng', '/cua-hang/'], [n.ten, `/${n.id}/`]],
    than: `<section class="hang hang-nen"><div class="khung">@@DUONGDAN@@<h1 class="an-chu">${n.h1}</h1><div class="dau-luoi thanh-loc">${loc(n.id)}</div>
  <h2 class="an-chu">Sản phẩm</h2>
  <ul class="luoi">${ds.map(x => mon(x)).join('')}${hoiShop}</ul>
  <div class="chon-mon"><div><h2>Nên chọn loại nào?</h2><p class="dan">${n.dan}</p><p class="ghi-nho">${n.gioiThieu}</p></div><div class="cuon" role="region" aria-label="Bảng chọn sản phẩm theo nhu cầu" tabindex="0"><table><thead><tr><th scope="col">Bạn cần</th><th scope="col">Sản phẩm</th><th scope="col">Cách dùng</th></tr></thead><tbody>${n.chon.map(([can, id, cach]) => { const s = sanPham.find(x => x.id === id); return `<tr><th scope="row">${can}</th><td>${s.trang ? `<a href="${s.trang}">${s.ten}</a>` : s.ten}</td><td>${cach}</td></tr>`; }).join('')}</tbody></table></div></div></div></section>
  ${baiNhom.length ? `<section class="muc nen-mo"><div class="khung"><div class="doc-truoc"><div><h2>Nên đọc <span>trước khi dùng</span></h2><p class="dan">Cách dùng đúng và những trường hợp nên hỏi bác sĩ.</p><a class="nut nut-vien" href="/blog/">Xem tất cả bài viết</a></div>${hangBai(baiNhom.slice(0, 4), { docBai: true })}</div></div></section>` : ''}${hopMua}` }; });

  const locBai = id => `<nav class="loc loc-bai" aria-label="Chủ đề bài viết"><a href="/blog/"${id ? '' : ' aria-current="page"'}>Tất cả</a>${coBai.map(c => `<a href="${linkChuDe(c.id)}"${id === c.id ? ' aria-current="page"' : ''}>${c.ten}</a>`).join('')}</nav>`;
  const duongBlog = [['Trang chủ', '/'], ['Blog', '/blog/']];
  // Bài mới nhất đứng đầu trang, không lặp lại trong lưới bên dưới. Mỗi chủ đề góp tối đa 3 bài mới, bài cũ hơn xem ở trang chủ đề
  const MOI_CHU_DE = 3, MOI_TRANG = 12;
  const baiDau = baiViet[0];
  const baiMoi = baiViet.filter(b => b !== baiDau && coBai.find(c => c.id === b.chuDe).bai.filter(x => x !== baiDau).indexOf(b) < MOI_CHU_DE);
  const blog = { duong: '/blog/', tieuDe: 'Blog hướng dẫn dùng thảo mộc | Thảo Mộc Xanh Nam Phú', moTa: 'Hướng dẫn pha lá tắm, chọn loại phù hợp và những trường hợp nên hỏi bác sĩ trước khi dùng thảo mộc.', schema: [], duongDan: duongBlog,
    than: `<section class="hang hang-nen bai-ds"><div class="khung"><h1 class="an-chu">Blog hướng dẫn dùng thảo mộc</h1>${locBai('')}
  <article class="bai-dau">${anh(...(baiDau.anhDau || baiDau.anh), { dau: true, sizes: '(max-width:48rem) 100vw, 24rem' })}<div><p class="ten-chu-de">Bài mới nhất, ${chuDe.find(c => c.id === baiDau.chuDe).ten.toLowerCase()}</p><h2><a href="${baiDau.duong}">${lienDaoDo(baiDau.ten)}</a></h2><p>${baiDau.tom}</p><span class="doc-bai" aria-hidden="true">Đọc bài</span></div></article>
  ${luoiBai(baiMoi, { hienChuDe: true })}</div></section>` };
  // Chủ đề dưới 3 bài gần như lặp lại trang Blog nên chưa cho Google lập chỉ mục; đủ bài thì tự mở.
  // Quá 12 bài thì tách thành /trang-2/, /trang-3/... Các trang này vẫn cho lập chỉ mục để Google tìm tới bài cũ.
  const linkTrang = (id, so) => linkChuDe(id) + (so > 1 ? `trang-${so}/` : '');
  const chuyenTrang = (id, so, tong) => {
    if (tong < 2) return '';
    const hien = Array.from({ length: tong }, (_, i) => i + 1).filter(n => n === 1 || n === tong || Math.abs(n - so) < 2);
    return `<nav class="chuyen-trang" aria-label="Các trang bài viết">${so > 1 ? `<a href="${linkTrang(id, so - 1)}" rel="prev">Trang trước</a>` : ''}${hien.map((n, i) => `${i && n - hien[i - 1] > 1 ? '<span>…</span>' : ''}<a class="so-trang" href="${linkTrang(id, n)}" aria-label="Trang ${n}"${n === so ? ' aria-current="page"' : ''}>${n}</a>`).join('')}${so < tong ? `<a href="${linkTrang(id, so + 1)}" rel="next">Trang sau</a>` : ''}</nav>`;
  };
  const trangChuDe = coBai.flatMap(c => { const tong = Math.ceil(c.bai.length / MOI_TRANG); return Array.from({ length: tong }, (_, i) => { const so = i + 1, duoi = so > 1 ? `, trang ${so}` : ''; return { duong: linkTrang(c.id, so), tieuDe: `${c.ten}: bài viết${duoi} | Thảo Mộc Xanh Nam Phú`, moTa: so > 1 ? `${c.gioiThieu} Trang ${so} trên ${tong}.` : c.gioiThieu, khongLapChiMuc: c.bai.length < 3, schema: [], duongDan: [...duongBlog, [c.ten, linkChuDe(c.id)], ...(so > 1 ? [[`Trang ${so}`, linkTrang(c.id, so)]] : [])],
    than: `<section class="hang hang-nen bai-ds"><div class="khung"><h1 class="an-chu">${c.ten}${duoi}</h1>${locBai(c.id)}${luoiBai(c.bai.slice(i * MOI_TRANG, so * MOI_TRANG), { hoi: so === tong })}${chuyenTrang(c.id, so, tong)}</div></section>` }; }); });
  // Mục lục bên phải bài viết, lấy từ các thẻ h2 trong bài (trừ ô sản phẩm)
  const maMuc = chu => chu.replace(/<[^>]+>/g, '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/đ/g, 'd').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const themMucLuc = than => {
    const muc = [];
    const moi = than.replace(/<aside[\s\S]*?<\/aside>|<h2>([\s\S]*?)<\/h2>/g, (ca, chu) => { if (!chu) return ca; const ma = maMuc(chu); muc.push([ma, chu]); return `<h2 id="${ma}">${chu}</h2>`; });
    return `<div class="than-bai">${moi}</div>${muc.length > 1 ? `<nav class="muc-luc" aria-labelledby="ten-muc-luc"><p id="ten-muc-luc">Trong bài này</p><ol>${muc.map(([ma, chu]) => `<li><a href="#${ma}">${chu}</a></li>`).join('')}</ol></nav>` : ''}`;
  };
  const trangBai = baiViet.map(b => {
    const cd = coBai.find(c => c.id === b.chuDe), cung = cd.bai.filter(x => x !== b).slice(0, 2);
    return { duong: b.duong, loai: 'article', tieuDe: b.tieuDe, moTa: b.moTa, chiaSe: { ten: b.ten, anh: b.anh[0], alt: b.anh[3] }, duongDan: [...duongBlog, [cd.ten, linkChuDe(cd.id)], [b.tenNgan, b.duong]],
      schema: [{ '@type': 'Article', headline: b.ten, articleSection: cd.ten, inLanguage: 'vi', datePublished: b.ngayDang, dateModified: b.ngaySua, mainEntityOfPage: cfg.tenMien + b.duong, image: [`${cfg.tenMien}/anh/${b.anh[0]}.webp`], author: { ...nguoiBan, url: cfg.tenMien + '/' }, publisher: nguoiBan }],
      than: `<article class="bai"><div class="khung">@@DUONGDAN@@<h1>${lienDaoDo(b.ten)}</h1><p class="ngay">Bài viết của ${cfg.tenShop}, cập nhật ngày <time datetime="${b.ngaySua}">${b.ngaySua.split('-').reverse().join('/')}</time></p><div class="cot-bai">${themMucLuc(ganSanPham(b))}</div></div></article>
${cung.length ? `<section class="muc nen-mo"><div class="khung"><h2>Bài cùng chủ đề</h2>${hangBai(cung)}</div></section>` : ''}${b.than.includes('[[san-pham:') ? hopMua : ''}` };
  });

  const gioiThieu = { duong: '/gioi-thieu/', tieuDe: 'Giới thiệu Thảo Mộc Xanh Nam Phú | Phú Xuyên, Hà Nội', moTa: 'Hộ kinh doanh Thảo Mộc Xanh Nam Phú làm lá tắm, lá xông, nước cốt và trà túi lọc tại Nam Phú, Phú Xuyên, Hà Nội.', schema: [], duongDan: [['Trang chủ', '/'], ['Giới thiệu', '/gioi-thieu/']],
    than: `<section class="mo mo-gon"><div class="khung"><div><h1>Thảo mộc sạch <span>mới trao đi</span></h1><p>Thảo Mộc Xanh Nam Phú là hộ kinh doanh ở Nam Phú, Phú Xuyên, Hà Nội, làm lá tắm, lá xông, nước cốt và trà túi lọc cho mẹ sau sinh và gia đình.</p></div>
  <figure>${anh('buoi-lam-hang', 670, 812, 'Các mẹt lá tươi, vỏ bưởi và túi thảo mộc đã buộc', { dau: true, sizes: '(max-width:48rem) 100vw, 35rem' })}</figure></div>${song}</section>
<section class="muc"><div class="khung hai-ben ngan">${anh('cam-la-kho', 755, 600, 'Bàn tay cầm lát vỏ khô trên đống lá xông đã phơi', { sizes: '(max-width:48rem) 100vw, 35rem' })}<div><h2>Nguồn gốc <span>nguyên liệu</span></h2><p class="dan">Lá tắm Dao Đỏ lấy từ Tả Phìn, Sa Pa. Trà vằng lấy từ Hòa Bình. Cần biết thành phần của sản phẩm nào, bạn nhắn shop trước khi mua.</p></div></div></section>
<section class="nen-la"><div class="khung hai-ben ngan"><div><h2>Từ lá tươi <span>đến túi lọc</span></h2><ol class="the-buoc"><li><b>Chọn và phơi</b>Lá, vỏ, rễ được nhặt sạch rồi phơi khô.</li><li><b>Nghiền và chia túi</b>Thảo mộc nghiền nhỏ, chia vào túi lọc để bạn không phải lọc bã.</li><li><b>Đóng gói</b>Ghi cách dùng và hạn dùng trên nhãn.</li></ol></div>${anh('la-xong-tui-giay', 718, 718, 'Túi lá xông thảo dược đặt trên khay lá khô', { sizes: '(max-width:48rem) 100vw, 35rem' })}</div></section>
<section class="muc"><div class="khung hoi"><h2>Liên hệ <span>với shop</span></h2><dl class="thong-so"><div><dt>Tên đăng ký</dt><dd>Hộ kinh doanh ${cfg.tenShop}</dd></div><div><dt>Mã số thuế</dt><dd>${cfg.maSoThue}</dd></div><div><dt>Địa chỉ</dt><dd>${cfg.diaChi}</dd></div><div><dt>Zalo</dt><dd><a href="${linkZalo}">${cfg.zalo}</a></dd></div><div><dt>Shopee</dt><dd><a href="${cfg.shopee}">Thảo Mộc Xanh Nam Phú</a></dd></div></dl></div></section>` };

  const banSi = { duong: '/ban-si-gia-cong/', tieuDe: 'Bán sỉ thảo mộc, gia công túi lọc | Thảo Mộc Nam Phú', moTa: 'Bán sỉ thảo mộc và nhận gia công nghiền, đóng túi lọc tại Nam Phú, Phú Xuyên, Hà Nội. Nhắn loại hàng và số lượng để nhận báo giá.', schema: [], duongDan: [['Trang chủ', '/'], ['Bán sỉ, gia công', '/ban-si-gia-cong/']],
    than: `<section class="hang"><div class="khung">@@DUONGDAN@@<div class="hai-ben ngan"><div><h1 class="h1-nho">Bán sỉ thảo mộc, <span>gia công túi lọc</span></h1><p class="dan">Dành cho spa, cửa hàng mẹ và bé và người bán lại. Shop nhận nghiền thảo mộc và đóng túi lọc số lượng lớn.</p><p class="hang-nut giua-nut trai"><a class="nut nut-cam" href="${linkZalo}">Nhận báo giá qua Zalo</a></p></div>${anh('buoi-lam-hang', 670, 812, 'Các mẹt lá tươi và túi thảo mộc đã buộc', { dau: true, sizes: '(max-width:48rem) 100vw, 35rem' })}</div></div></section>
<section class="muc nen-mo"><div class="khung hoi"><h2>Thông tin cần gửi <span>để nhận báo giá</span></h2><ol class="buoc"><li><b>Loại hàng.</b> Thảo mộc rời, túi lọc hay sản phẩm có sẵn trong cửa hàng.</li><li><b>Số lượng</b> và khối lượng mỗi túi nếu cần gia công.</li><li><b>Nơi nhận</b> và ngày cần hàng.</li></ol></div></section>` };

  const chinhSach = (duong, ten, moTa, muc) => ({ duong, tieuDe: `${ten} | Thảo Mộc Xanh Nam Phú`, moTa, schema: [], duongDan: [['Trang chủ', '/'], [ten, duong]], than: `<article class="bai"><div class="khung">@@DUONGDAN@@<h1>${ten}</h1><p class="ngay">Cập nhật ngày 25/12/2026</p>${muc.map(([h, d]) => `<h2>${h}</h2><p>${d}</p>`).join('')}</div></article>` });
  const giao = chinhSach('/giao-hang-doi-tra/', 'Giao hàng và đổi trả', cauShip + ' Cần đổi trả, bạn nhắn shop qua Zalo kèm mã đơn.', [
    ['Phí giao hàng', cauShip + ' Mức này tính trên tiền hàng của cả đơn.'],
    ['Khi nào shop gửi hàng?', 'Sau khi gọi lại và bạn đồng ý với sản phẩm, giá và hình thức thanh toán. Bạn không cần thanh toán trước trên web.'],
    ['Đổi trả', `Bạn chụp ảnh hàng nhận được, gửi kèm mã đơn qua <a href="${linkZalo}">Zalo ${cfg.zalo}</a> để shop xử lý.`]]);
  const baoMat = chinhSach('/bao-mat/', 'Bảo mật thông tin', 'Web lưu tên, số điện thoại và địa chỉ bạn nhập khi đặt hàng, chỉ để xác nhận và giao đơn.', [
    ['Web lưu gì khi bạn đặt hàng?', 'Họ tên, số điện thoại, địa chỉ, sản phẩm đã chọn, ghi chú và trang bạn đến từ đó, ví dụ Shopee.'],
    ['Thông tin dùng để làm gì?', 'Để gọi xác nhận, giao hàng và xử lý đổi trả. Shop chuyển tên, số điện thoại và địa chỉ cho đơn vị giao hàng.'],
    ['Thông tin lưu ở đâu?', 'Đơn hàng được ghi vào bảng tính Google của shop. Các sản phẩm đang chọn được lưu ngay trên trình duyệt của bạn. Tên, số điện thoại, địa chỉ và ghi chú đang nhập dở cũng nằm trên trình duyệt, tự xóa khi bạn gửi đơn xong hoặc đóng thẻ web.'],
    ['Muốn xem, sửa hoặc xóa thông tin?', `Nhắn <a href="${linkZalo}">Zalo ${cfg.zalo}</a> kèm số điện thoại đã đặt hàng.`]]);
  return [trangChu, cuaHang, ...trangNhom, ...chiTiet.map(trangSanPham), blog, ...trangChuDe, ...trangBai, gioiThieu, banSi, giao, baoMat, datHang, khong];
};
