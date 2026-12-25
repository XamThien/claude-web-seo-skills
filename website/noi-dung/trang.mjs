import { sanPham, nhom } from './san-pham.mjs';
import { chiTiet } from './chi-tiet.mjs';

export const vnd = n => n == null ? 'Giá ưu đãi, hỏi shop' : n.toLocaleString('de-DE') + 'đ';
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
  doi: veBt('<path d="M4 9h13l-3-3M20 15H7l3 3"/>'),
};
// Túi cam chữ S để khách nhận ra Shopee; tự vẽ, không phải file logo gốc.
const btShopee = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#EE4D2D" d="M3 7.5h18l-1 13a2 2 0 0 1-2 1.8H6a2 2 0 0 1-2-1.8l-1-13Z"/><path fill="none" stroke="#EE4D2D" stroke-width="1.7" d="M8 8c0-3.6 1.700-5.700 4-5.700S16 4.400 16 8"/><path fill="none" stroke="#fff" stroke-width="1.800" stroke-linecap="round" d="M14.800 11.800c-.7-.7-1.700-1-2.800-1-1.500 0-2.600.7-2.600 1.900 0 2.700 5.500 1.500 5.500 4.300 0 1.300-1.200 2.100-2.900 2.100-1.300 0-2.400-.4-3.200-1.200"/></svg>';
const quaShopee = (sp, chu) => `<a class="qua-shopee" href="https://shopee.vn/product/457936468/${sp.shopee}" target="_blank" rel="noopener" aria-label="Mua ${sp.ten} trên Shopee, đã bán ${sp.daBan} (mở tab mới)">${btShopee}${chu}</a>`;

// Thẻ kiểu gian hàng: ảnh vuông, giá, số đã bán, nút chọn mua.
const song = '<svg class="song" viewBox="0 0 1440 70" preserveAspectRatio="none" aria-hidden="true"><path d="M0 38C220 80 420 6 720 30s480 44 720 2v38H0Z"/></svg>';
const mon = (sp, dau = false) => {
  const nhieu = sp.loai.length > 1, duLieu = JSON.stringify({ id: sp.id, ten: sp.ten, loai: sp.loai.map(l => [l.ma, l.ten, vnd(l.gia)]) });
  const thapNhat = Math.min(...sp.loai.map(l => l.gia).filter(Boolean)), them = `href="${linkDat(sp.loai[0].ma)}" rel="nofollow" data-mua='${duLieu}'`;
  // Bấm vào ảnh hay tên: mở trang sản phẩm; món chưa có trang thì mở hộp chọn loại.
  const link = sp.trang ? `<a href="${sp.trang}">${sp.ten}</a>` : `<a ${them} data-mo-hop>${sp.ten}</a>`;
  return `<li class="mon" data-nhom="${sp.nhom}" data-tim="${sp.ten}" data-gia="${thapNhat}" data-ban="${parseFloat(sp.daBan) * (sp.daBan.includes('k') ? 1000 : 1)}">
  <div class="anh"><img src="/anh/the/${sp.id}.webp" width="480" height="480" alt="${sp.altThe}"${dau ? '' : ' loading="lazy" decoding="async"'}></div>
  <div class="tin"><h3>${link}</h3><p class="quy-cach">${sp.quyCach}</p>
  <div class="mua"><p class="gia">${nhieu ? '<small>Từ </small>' : ''}${vnd(thapNhat)}</p>
  <a class="nut" ${them} aria-label="${nhieu ? 'Chọn loại' : 'Thêm vào đơn'}: ${sp.ten}">${nhieu ? 'Chọn loại' : 'Thêm vào đơn'}</a></div>
  ${quaShopee(sp, `<span>Đã bán ${sp.daBan}<span class="tren-san"> trên Shopee</span></span>`)}</div></li>`;
};
const hopMua = `<dialog id="hop-mua" aria-labelledby="hop-ten"><form id="hop-form"><div class="hop-dau"><img id="hop-anh" alt="" width="96" height="96"><h2 id="hop-ten"></h2><button type="button" id="hop-dong">Đóng</button></div>
<fieldset><legend>Chọn loại</legend><div id="hop-loai"></div></fieldset><div class="o"><label for="hop-sl">Số lượng</label><input id="hop-sl" type="number" inputmode="numeric" min="1" max="99" value="1"></div><button class="nut" type="submit">Thêm vào đơn</button></form></dialog>
<div id="bao-them" role="status" hidden><span id="bao-ten"></span> <a href="/dat-hang/">Xem đơn hàng</a></div><script src="/cho.js" defer></script>`;

export default ({ cfg, linkZalo, linkMess }) => {
  const nutHoi = `<a class="nut nut-vien" href="${linkZalo}">Hỏi qua Zalo</a>${linkMess ? `<a class="nut nut-vien" href="${linkMess}">Nhắn Messenger</a>` : ''}`;
  const moiLan = (gia, lan) => vnd(Math.round(gia / lan / 1000) * 1000);
  const cauShip = `Miễn phí giao cho đơn từ ${vnd(cfg.mienPhiTu)}, đơn nhỏ hơn phí giao ${vnd(cfg.phiGiao)}.`;
  const laTam = sanPham.find(s => s.id === 'la-tam-dao-do');
  const nguoiBan = { '@type': 'Organization', '@id': cfg.tenMien + '/#shop', name: cfg.tenShop };

  const baiViet = [
    { duong: '/kien-thuc/cach-pha-la-tam-dao-do/', ten: 'Cách pha lá tắm Dao Đỏ: mấy túi, bao nhiêu nước, tắm bao lâu', tom: 'Định lượng cho lá túi lọc và nước cốt, các bước pha và khi nào chưa nên tắm lá.', anh: ['la-tam-dao-do-chau-nuoc', 1018, 764, 'Túi lá tắm cạnh chậu nước lá màu nâu'] },
    { duong: '/kien-thuc/la-tam-tui-loc-hay-nuoc-cot/', ten: 'Lá tắm túi lọc hay nước cốt: chọn loại nào?', tom: 'So thời gian chuẩn bị, số lần dùng và tiền mỗi lần tắm của hai loại.', anh: ['nuoc-cot-dao-do-ba-chai', 1018, 1018, 'Ba chai nước cốt lá tắm Dao Đỏ màu nâu đỏ'] },
  ];
  const dsBai = () => `<ul class="cac-bai">${baiViet.map(b => `<li>${anh(...b.anh, { sizes: '(max-width:48rem) 100vw, 35rem' })}<h3><a href="${b.duong}">${b.ten}</a></h3><p>${b.tom}</p></li>`).join('')}</ul>`;
  const loc = id => `<nav class="loc" aria-label="Nhóm sản phẩm"><a href="/cua-hang/"${id ? '' : ' aria-current="page"'}>Tất cả</a>${nhom.map(n => `<a href="/${n.id}/"${id === n.id ? ' aria-current="page"' : ''}>${n.ten}</a>`).join('')}</nav>`;
  const hoiShop = `<li class="hoi-shop" id="hoi-shop"><h3>Chưa biết chọn loại nào?</h3><p>Nhắn shop bạn cần dùng cho ai, mẹ sinh thường hay sinh mổ, đã được bao lâu. Shop tư vấn loại hợp và báo giá ưu đãi khi mua nhiều.</p><a class="nut" href="${linkZalo}">Hỏi qua Zalo</a></li>`;

  const trangChu = {
    duong: '/', tieuDe: 'Thảo mộc cho mẹ sau sinh | Thảo Mộc Xanh Nam Phú',
    moTa: 'Lá tắm Dao Đỏ, lá xông, nước cốt, cốt gừng nghệ và trà túi lọc, làm tại Nam Phú, Phú Xuyên, Hà Nội. Đặt trên web, shop gọi lại xác nhận.',
    schema: [
      { '@type': 'Organization', '@id': cfg.tenMien + '/#shop', name: cfg.tenShop, legalName: 'Hộ kinh doanh Thảo Mộc Xanh Nam Phú', url: cfg.tenMien + '/',
        logo: { '@type': 'ImageObject', url: cfg.tenMien + '/logo.png', width: 512, height: 512 }, telephone: '+84395021392',
        address: { '@type': 'PostalAddress', streetAddress: 'Nam Phú, Phú Xuyên', addressLocality: 'Hà Nội', addressCountry: 'VN' }, sameAs: [cfg.shopee, ...(cfg.pageFacebook ? ['https://www.facebook.com/' + cfg.pageFacebook] : [])] },
      { '@type': 'WebSite', '@id': cfg.tenMien + '/#web', url: cfg.tenMien + '/', name: cfg.tenShop, inLanguage: 'vi', publisher: { '@id': cfg.tenMien + '/#shop' } },
    ],
    than: `
<section class="mo"><div class="khung"><div><a class="diem" href="${cfg.shopee}" target="_blank" rel="noopener">${btShopee}4,9 sao từ 16,5k đánh giá trên Shopee</a>
  <h1>Thảo mộc cho mẹ sau sinh, <span>làm tại Nam Phú</span></h1>
  <p>Lá tắm Dao Đỏ, lá xông, nước cốt và trà túi lọc. Chọn món, để lại số điện thoại, shop gọi lại xác nhận.</p>
  <ul class="loi-ich"><li>${bt.la}Chia sẵn túi lọc</li><li>${bt.xe}Miễn phí giao từ ${vnd(cfg.mienPhiTu)}</li><li>${bt.doi}Đổi trả miễn phí</li></ul>
  <a class="nut nut-cam" href="/me-sau-sinh/">Xem đồ cho mẹ sau sinh</a></div>
  <figure>${anh('la-tam-dao-do-tui-giay', 935, 1018, 'Túi giấy kraft lá tắm Dao Đỏ sau sinh đặt trên lá khô', { dau: true, sizes: '(max-width:48rem) 100vw, 35rem' })}</figure></div>${song}</section>
<nav class="muc" aria-label="Nhóm sản phẩm"><div class="khung"><h2 class="giua">Bạn đang <span>tìm cho ai?</span></h2><ul class="nhom">${nhom.map(n => `<li><a href="/${n.id}/" style="--mau:var(--${n.mau})">${n.ten}<img src="/anh/the/${n.anh}.webp" width="480" height="480" alt="" loading="lazy"></a></li>`).join('')}</ul></div></nav>
<section class="hang"><div class="khung"><div class="dau-luoi"><h2>Mẹ sau sinh <span>hay chuẩn bị</span></h2><a class="nut nut-vien" href="/cua-hang/">Xem cả ${sanPham.length} sản phẩm</a></div>
  <ul class="luoi">${['la-tam-dao-do', 'nuoc-cot', 'la-xong', 'cot-gung-nghe'].map(i => mon(sanPham.find(x => x.id === i))).join('')}</ul></div></section>
<section class="nen-la pha"><div class="khung hai-ben">${anh('la-tam-dao-do-chau-nuoc', 1018, 764, 'Túi lá tắm Dao Đỏ cạnh chậu nước lá màu nâu', { sizes: '(max-width:48rem) 100vw, 32rem' })}
  <div><h2>Pha lá tắm Dao Đỏ <span>chỉ ba bước</span></h2>
  <ol class="the-buoc"><li><b>Đun 2 đến 3 túi</b>Với khoảng 2 lít nước, sôi 5 đến 10 phút.</li><li><b>Pha thêm nước</b>Cho đủ chậu tắm, thử độ ấm bằng tay.</li><li><b>Tắm không quá 10 phút</b>Không cần tráng lại. Mỗi tuần 2 đến 3 lần.</li></ol>
  <a class="nut nut-cam" href="/kien-thuc/cach-pha-la-tam-dao-do/">Đọc cách pha đầy đủ</a></div></div></section>
<section class="so-sanh"><div class="khung"><h2 class="giua">Túi lọc, nước cốt <span>hay tự nấu lá?</span></h2>
  <div class="cuon" role="region" aria-label="Bảng so sánh ba cách tắm lá" tabindex="0"><table><thead><tr><td></td><th scope="col">Lá tắm túi lọc</th><th scope="col">Nước cốt</th><th scope="col">Tự mua lá về nấu</th></tr></thead><tbody>
  <tr><th scope="row">Chuẩn bị</th><td>Đun 5 đến 10 phút</td><td>Lắc đều rồi pha</td><td>Nhặt, rửa, đun rồi lọc bã</td></tr>
  <tr><th scope="row">Mỗi lần tắm</th><td>2 đến 3 túi</td><td>100ml với 30 lít nước</td><td>Tự ước lượng</td></tr>
  <tr><th scope="row">Dùng được</th><td>5 đến 7 lần một gói</td><td>10 lần chai 1 lít</td><td>Tùy lượng lá mua</td></tr>
  <tr><th scope="row">Tiền mỗi lần</th><td>${moiLan(97320, 7)} đến ${moiLan(97320, 5)}</td><td>Khoảng ${moiLan(sanPham.find(x => x.id === 'nuoc-cot').loai[1].gia, 10)}</td><td>Tùy nơi mua</td></tr>
  <tr><th scope="row">Hợp với</th><td>Thích nước lá tự đun</td><td>Cần nhanh, không muốn đun</td><td>Có sẵn nguồn lá và thời gian</td></tr></tbody></table></div>
  <p class="hang-nut giua-nut"><a class="nut" href="${laTam.trang}">Xem lá tắm túi lọc</a><a class="nut nut-vien" href="${sanPham.find(x => x.id === 'nuoc-cot').trang}">Xem nước cốt</a></p></div></section>
<section class="goc">${song}<div class="khung"><div class="hai-anh">${anh('buoi-lam-hang', 670, 812, 'Các mẹt lá tươi, vỏ bưởi và túi thảo mộc đã buộc trong một buổi làm hàng', { sizes: '(max-width:48rem) 60vw, 20rem' })}${anh('cam-la-kho', 755, 600, 'Bàn tay cầm lát vỏ khô trên đống lá xông đã phơi', { sizes: '(max-width:48rem) 40vw, 14rem' })}</div>
  <div><h2>Lá từ vùng cao, <span>làm hàng ở Nam Phú</span></h2>
  <p>Lá tắm Dao Đỏ lấy từ Tả Phìn, Sa Pa. Chè vằng lấy từ Hòa Bình. Lá được phơi, nghiền rồi chia vào túi lọc trước khi đóng gói tại Nam Phú, Phú Xuyên, Hà Nội.</p>
  <p>Shop cũng bán sỉ thảo mộc và nhận gia công nghiền, đóng túi lọc.</p>
  <a class="nut nut-trang" href="/gioi-thieu/">Đọc chuyện của shop</a></div></div></section>
<section class="muc bai-ds"><div class="khung"><div class="dau-luoi"><h2>Kiến thức <span>trước khi dùng</span></h2><a class="nut nut-vien" href="/kien-thuc/">Xem tất cả bài viết</a></div>${dsBai()}</div></section>
<section class="muc nen-mo"><div class="khung hoi"><div><h2>Trước khi <span>bạn đặt hàng</span></h2><p class="dan">Chưa thấy câu trả lời? <a href="${linkZalo}">Nhắn Zalo ${cfg.zalo}</a>.</p></div>
  <div>${[
    ['Đặt trên web thì thanh toán thế nào?', 'Web không thu tiền. Bạn chọn món và để lại số điện thoại, shop gọi lại để chốt món và cách trả tiền rồi mới gửi hàng.'],
    ['Phí giao hàng bao nhiêu?', cauShip],
    ['Sinh mổ có tắm lá, xông lá được không?', 'Khi vết mổ hoặc vết khâu chưa lành, hãy hỏi nơi bạn sinh trước. Người có bệnh tim mạch hoặc cao huyết áp không dùng nước cốt, và cần hỏi bác sĩ trước khi tắm lá hay xông.'],
    ['Người giao hàng có biết tôi mua gì không?', 'Với hàng chăm sóc phụ nữ, shop che tên sản phẩm trên gói hàng.'],
    ['Mua trên web khác gì mua trên Shopee?', 'Cùng một shop và cùng sản phẩm. Trên web, shop gọi lại tư vấn trước khi gửi. Nếu quen mua trên sàn, bấm biểu tượng túi cam ở từng sản phẩm.'],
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
    // Form GET thường: tắt JavaScript vẫn sang được trang đặt hàng với đúng loại đã chọn.
    const mua = nhieu
      ? `<form id="chon-loai" action="/dat-hang/"><fieldset><legend>Chọn loại</legend><div class="cac-loai">${sp.loai.map((l, i) => `<label><input type="radio" name="them" value="${l.ma}"${i ? '' : ' checked'}><span>${l.ten}</span><b>${vnd(l.gia)}</b></label>`).join('')}</div></fieldset><div class="hang-nut"><button class="nut" type="submit">${c.nut}</button>${nutHoi}</div></form>`
      : `<div class="hang-nut"><a class="nut" href="${linkDat(sp.loai[0].ma)}" rel="nofollow">${c.nut}</a>${nutHoi}</div>`;
    return { duong, tieuDe: c.tieuDe, moTa: c.moTa, schema: [schema], duongDan: [['Trang chủ', '/'], [nh.ten, `/${nh.id}/`], [c.h1.replace('&nbsp;', ' '), duong]],
      than: `
<section class="muc-sp"><div class="khung">@@DUONGDAN@@<div class="sp">
  <div class="anh-sp">${c.anh.map((a, i) => anh(...a, i ? { sizes: '(max-width:60rem) 50vw, 18rem' } : { dau: true, sizes: '(max-width:60rem) 100vw, 37rem' })).join('')}</div>
  <div><h1>${c.h1}</h1>${nhieu ? '' : `<p class="gia">${vnd(sp.loai[0].gia)}</p>`}
    <p class="dan-sp">${c.dan}</p>
    ${mua}
    ${quaShopee(sp, `Đã bán ${sp.daBan}, mua trên Shopee`)}
    <p class="ghi-nho">${freeHet ? 'Món này được miễn phí giao và đổi trả.' : cauShip + ' Đổi trả miễn phí.'} Web không thu tiền, shop gọi lại xác nhận đơn.</p>
    <dl class="thong-so">${[...c.thongSo, ...(c.khongDongGoi ? [] : [['Nơi đóng gói', cfg.diaChi]])].map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl></div>
</div></div></section>
<section class="cach-dung muc"><div class="khung"><h2>${tenCach}</h2><ol>${buoc.map(([t, d]) => `<li><h3>${t}</h3><p>${d}</p></li>`).join('')}</ol>
  ${them ? `<p class="xem-them"><a href="${them[0]}">${them[1]}</a></p>` : ''}</div></section>
<section class="muc"><div class="khung hai-khoi">
  <div><h2>${tenTp}</h2><p>${danTp}</p><ul class="cham${tp.length > 8 ? ' hai-cot' : ''}">${tp.map(x => `<li>${x}</li>`).join('')}</ul></div>
  <div><h2>${tenLy}</h2><ul class="cham">${ly.map(x => `<li>${x}</li>`).join('')}</ul><p>${cuoiLy}</p></div></div></section>
<section class="muc muc-phu"><div class="khung hoi-dap"><h2>Câu hỏi thường gặp</h2>${c.hoi.map(([h, d]) => `<h3>${h}</h3><p>${d}</p>`).join('')}</div></section>
<section class="muc"><div class="khung"><h2>Thường xem cùng</h2><ul class="luoi">${c.cung.map(i => mon(sanPham.find(s => s.id === i))).join('')}</ul></div></section>${hopMua}` };
  };

  const dBai = '/kien-thuc/cach-pha-la-tam-dao-do/';
  const tenBai = 'Cách pha lá tắm Dao Đỏ: mấy túi, bao nhiêu nước, tắm bao lâu';
  const bai = {
    duong: dBai, tieuDe: 'Cách pha lá tắm Dao Đỏ: mấy túi, bao nhiêu nước', loai: 'article',
    moTa: 'Mỗi lần tắm dùng 2 đến 3 túi lọc, đun với khoảng 2 lít nước trong 5 đến 10 phút. Bảng định lượng cho lá túi lọc, nước cốt và những lưu ý khi tắm sau sinh.',
    duongDan: [['Trang chủ', '/'], ['Kiến thức', '/kien-thuc/'], ['Cách pha lá tắm Dao Đỏ', dBai]],
    schema: [{ '@type': 'Article', headline: tenBai, inLanguage: 'vi', datePublished: '2026-12-25', dateModified: '2026-12-25', mainEntityOfPage: cfg.tenMien + dBai,
      image: [cfg.tenMien + '/anh/la-tam-dao-do-chau-nuoc.webp'], author: { ...nguoiBan, url: cfg.tenMien + '/' }, publisher: nguoiBan }],
    than: `
<article class="bai"><div class="khung">@@DUONGDAN@@
  <h1>${tenBai.replace('Dao Đỏ', 'Dao&nbsp;Đỏ')}</h1><p class="ngay">${cfg.tenShop} viết, cập nhật <time datetime="2026-12-25">25/12/2026</time></p>
  <p class="tra-loi">Một lần tắm dùng <b>2 đến 3 túi lọc</b>, đun với <b>khoảng 2 lít nước trong 5 đến 10 phút</b>, rồi pha thêm nước cho đủ tắm. Tắm <b>không quá 10 phút</b>, mỗi tuần 2 đến 3 lần, không cần tráng lại bằng nước sạch.</p>
  <figure>${anh('la-tam-dao-do-chau-nuoc', 1018, 764, 'Túi lá tắm Dao Đỏ cạnh chậu nước lá đã pha', { dau: true, sizes: '(max-width:48rem) 100vw, 44rem' })}<figcaption>Nước lá pha xong có màu nâu.</figcaption></figure>
  <h2>Định lượng cho từng loại</h2>
  <div class="cuon" role="region" aria-label="Bảng định lượng" tabindex="0"><table><thead><tr><th scope="col">Mỗi lần tắm</th><th scope="col">Lá túi lọc</th><th scope="col">Nước cốt</th></tr></thead><tbody>
    <tr><th scope="row">Lượng dùng</th><td>2 đến 3 túi</td><td>100ml</td></tr><tr><th scope="row">Chuẩn bị</th><td>Đun với khoảng 2 lít nước, 5 đến 10 phút</td><td>Lắc đều, không cần đun</td></tr>
    <tr><th scope="row">Nước pha thêm</th><td>Đủ chậu tắm, thử bằng tay</td><td>Khoảng 30 lít nước ấm</td></tr><tr><th scope="row">Thời gian tắm</th><td>Không quá 10 phút</td><td>10 đến 15 phút</td></tr>
    <tr><th scope="row">Số lần dùng</th><td>5 đến 7 lần một gói 15 túi</td><td>5 lần chai 500ml, 10 lần chai 1 lít</td></tr></tbody></table></div>
  <h2>Các bước với lá túi lọc</h2>
  <ol class="buoc"><li><b>Đun lá.</b> Thả 2 đến 3 túi vào khoảng 2 lít nước, đun sôi 5 đến 10 phút. Để nguyên túi, không cần cắt ra.</li><li><b>Ép túi.</b> Chờ bớt nóng rồi bóp túi lọc cho ra hết nước lá.</li><li><b>Pha nước.</b> Đổ nước lá vào chậu, thêm nước cho đủ tắm. Thử bằng tay trước khi vào tắm.</li><li><b>Tắm.</b> Dội hoặc ngâm không quá 10 phút trong phòng kín gió, rồi lau khô và mặc ấm.</li></ol>
  <h2>Nên dùng 2 hay 3 túi?</h2><p>Lần đầu nên dùng 2 túi để xem da có hợp không và mùi có quá đậm không. Nếu thấy ổn, lần sau có thể tăng lên 3 túi khi tắm bằng chậu lớn. Dùng 2 túi thì một gói tắm được khoảng 7 lần, dùng 3 túi thì được 5 lần.</p>
  <h2>Khi nào chưa nên tắm lá?</h2><ul class="cham"><li><b>Vết mổ hoặc vết khâu chưa lành:</b> hỏi nơi bạn sinh trước khi tắm hay ngâm.</li><li><b>Có bệnh tim mạch hoặc cao huyết áp:</b> không dùng nước cốt; với lá túi lọc, hỏi bác sĩ trước.</li><li><b>Da đang trầy, nổi mẩn, hoặc từng dị ứng với thảo mộc:</b> chưa nên dùng.</li><li><b>Đang sốt hoặc rất mệt:</b> để hôm khác.</li></ul>
  <p>Đang tắm mà thấy lâng lâng hay chóng mặt thì dừng lại, ra chỗ thoáng và ngồi nghỉ. Nếu không đỡ, hãy đi khám.</p>
  <aside class="goi-sp">${anh('la-tam-dao-do-tui-giay', 935, 1018, 'Túi lá tắm Dao Đỏ sau sinh', { sizes: '10rem' })}<div><h2>Lá tắm Dao Đỏ, 15 túi lọc</h2><p class="gia">97.320đ</p><a class="nut" href="${dSp}">Xem lá tắm Dao Đỏ</a></div></aside>
  <p class="ghi-nho">Bài này hướng dẫn pha theo cách dùng của shop, không thay lời khuyên của bác sĩ.</p>
</div></article>`,
  };

  const datHang = {
    duong: '/dat-hang/', tieuDe: 'Đặt hàng | Thảo Mộc Xanh Nam Phú', moTa: 'Chọn món và để lại số điện thoại. Shop gọi lại xác nhận đơn. ' + cauShip, khongLapChiMuc: true, schema: [],
    than: `
<section class="muc"><div class="khung"><h1 class="h1-nho">Đặt hàng</h1>
<noscript><p class="bao">Trình duyệt đang tắt JavaScript nên form không chạy. Hãy đặt qua <a href="${linkZalo}">Zalo ${cfg.zalo}</a>.</p></noscript>
<div class="dat" id="khu-dat" hidden>
  <div class="don"><h2>Món đã chọn</h2><ul id="mon"></ul><p id="don-trong">Chưa có món nào. Chọn ở ô bên dưới để thêm.</p>
    <div class="o them"><label for="chon">Thêm món</label><div><select id="chon">${nhom.map(n => `<optgroup label="${n.ten}">${sanPham.filter(s => s.nhom === n.id).flatMap(s => s.loai.map(l => `<option value="${l.ma}">${s.ten}, ${l.ten}: ${vnd(l.gia)}</option>`)).join('')}</optgroup>`).join('')}</select><button class="nut nut-vien" type="button" id="nut-them">Thêm</button></div></div>
    <p class="tong" id="tong" aria-live="polite"></p></div>
  <form id="form-dat" novalidate><h2>Người nhận</h2>
    <div class="o"><label for="ten">Họ và tên</label><input id="ten" name="ten" autocomplete="name" maxlength="100" required data-loi="Nhập tên người nhận hàng."></div>
    <div class="o"><label for="sdt">Số điện thoại</label><input id="sdt" name="sdt" type="tel" inputmode="tel" autocomplete="tel" maxlength="20" required aria-describedby="sdt-gy" data-loi="Nhập số điện thoại 10 chữ số, bắt đầu bằng 0."><p class="goi-y" id="sdt-gy">Shop gọi số này để xác nhận đơn.</p></div>
    <div class="o"><label for="dc">Địa chỉ nhận hàng</label><input id="dc" name="dc" autocomplete="street-address" maxlength="300" required data-loi="Nhập số nhà, đường, phường hoặc xã, tỉnh hoặc thành phố."></div>
    <div class="o"><label for="gc">Ghi chú <span class="khong-bat-buoc">(không bắt buộc)</span></label><textarea id="gc" name="gc" maxlength="1000"></textarea></div>
    <div class="bay" aria-hidden="true"><label for="website">Bỏ trống ô này</label><input id="website" name="website" tabindex="-1" autocomplete="off"></div>
    <button class="nut" type="submit">Gửi đơn đặt hàng</button>
    <p class="ghi-nho">Web không thu tiền. Thông tin này chỉ dùng để xác nhận và giao đơn. Đơn có ghi bạn vào web từ trang nào, ví dụ từ Shopee.</p>
    <p class="ket-qua" role="status"></p></form>
</div>
<div id="xong" class="xong" hidden tabindex="-1"><h2>Đã gửi đơn <span id="ma-don"></span></h2><p>Shop sẽ gọi lại để xác nhận món trước khi gửi hàng. Cần sửa đơn, nhắn <a href="${linkZalo}">Zalo ${cfg.zalo}</a>.</p></div>
</div></section>
<script type="application/json" id="phi-giao">${JSON.stringify([cfg.mienPhiTu, cfg.phiGiao])}</script>
<script type="application/json" id="bang-gia">${JSON.stringify(Object.fromEntries(sanPham.flatMap(s => s.loai.map(l => [l.ma, [s.ten, l.ten, l.gia]]))))}</script>
<script src="/dat-hang.js" defer></script>`,
  };
  const khong = { duong: '/404.html', tieuDe: 'Không tìm thấy trang | Thảo Mộc Xanh Nam Phú', moTa: 'Trang không tồn tại.', khongLapChiMuc: true, schema: [],
    than: `<section class="muc"><div class="khung"><h1 class="h1-nho">Không tìm thấy trang này</h1><p class="dan">Link có thể đã đổi. Xem lại danh sách sản phẩm ở trang chủ.</p><p><a class="nut" href="/">Về trang chủ</a></p></div></section>` };

  const cuaHang = { duong: '/cua-hang/', tieuDe: 'Cửa hàng thảo mộc | Thảo Mộc Xanh Nam Phú', schema: [], duongDan: [['Trang chủ', '/'], ['Cửa hàng', '/cua-hang/']],
    moTa: `Xem ${sanPham.length} sản phẩm thảo mộc: lá tắm, lá xông, nước cốt, trà túi lọc, ngâm chân. Miễn phí giao đơn từ ${vnd(cfg.mienPhiTu)}.`,
    than: `<section class="hang"><div class="khung">@@DUONGDAN@@<h1 class="h1-nho an-chu" id="tieu-de-luoi">Tất cả sản phẩm</h1>
  <div class="dau-luoi thanh-loc">${loc('')}<label class="xep">Sắp xếp <select id="xep"><option value="">Theo nhóm</option><option value="ban">Bán nhiều trên Shopee</option><option value="re">Giá thấp trước</option><option value="dat">Giá cao trước</option></select></label></div>
  <p id="khong-thay" hidden>Không có sản phẩm nào khớp. Thử từ ngắn hơn như "lá tắm", hoặc <a href="${linkZalo}">hỏi shop qua Zalo</a>.</p>
  <ul class="luoi" id="luoi">${sanPham.map(x => mon(x)).join('')}${hoiShop}</ul>
  <p class="ghi-nho">Số đã bán lấy từ Shopee ngày 25/12/2026. Hàng chăm sóc phụ nữ được che tên khi giao.</p></div></section>${hopMua}` };

  const trangNhom = nhom.map(n => { const ds = sanPham.filter(x => x.nhom === n.id); return { duong: `/${n.id}/`, tieuDe: `${n.ten}: ${n.tomTat} | Nam Phú`, moTa: n.gioiThieu, schema: [], duongDan: [['Trang chủ', '/'], ['Cửa hàng', '/cua-hang/'], [n.ten, `/${n.id}/`]],
    than: `<section class="hang"><div class="khung">@@DUONGDAN@@<h1 class="an-chu">${n.ten}</h1><div class="dau-luoi thanh-loc">${loc(n.id)}</div>
  <ul class="luoi">${ds.map(x => mon(x)).join('')}${hoiShop}</ul></div></section>
  ${n.id === 'me-sau-sinh' ? `<section class="muc nen-mo"><div class="khung"><div class="dau-luoi"><h2>Đọc trước <span>khi dùng</span></h2></div>${dsBai()}</div></section>` : ''}${hopMua}` }; });

  const kienThuc = { duong: '/kien-thuc/', tieuDe: 'Kiến thức dùng thảo mộc | Thảo Mộc Xanh Nam Phú', moTa: 'Hướng dẫn pha lá tắm, chọn loại phù hợp và những trường hợp nên hỏi bác sĩ trước khi dùng thảo mộc.', schema: [], duongDan: [['Trang chủ', '/'], ['Kiến thức', '/kien-thuc/']],
    than: `<section class="hang bai-ds"><div class="khung">@@DUONGDAN@@<h1 class="h1-nho">Kiến thức</h1><p class="dan">Cách pha, định lượng và những điều nên biết trước khi dùng thảo mộc.</p>${dsBai()}</div></section>` };

  const dSo = baiViet[1].duong, cot = sanPham.find(x => x.id === 'nuoc-cot').loai;
  const baiSo = { duong: dSo, loai: 'article', tieuDe: 'Lá tắm túi lọc hay nước cốt: chọn loại nào? | Nam Phú', moTa: 'Túi lọc đun 5 đến 10 phút, tắm 5 đến 7 lần một gói. Nước cốt pha ngay, chai 1 lít tắm 10 lần. So cách dùng và tiền mỗi lần tắm.',
    duongDan: [['Trang chủ', '/'], ['Kiến thức', '/kien-thuc/'], ['Túi lọc hay nước cốt', dSo]],
    schema: [{ '@type': 'Article', headline: baiViet[1].ten, inLanguage: 'vi', datePublished: '2026-12-25', dateModified: '2026-12-25', mainEntityOfPage: cfg.tenMien + dSo, image: [cfg.tenMien + '/anh/nuoc-cot-dao-do-ba-chai.webp'], author: { ...nguoiBan, url: cfg.tenMien + '/' }, publisher: nguoiBan }],
    than: `<article class="bai"><div class="khung">@@DUONGDAN@@<h1>${baiViet[1].ten}</h1><p class="ngay">${cfg.tenShop} viết, cập nhật <time datetime="2026-12-25">25/12/2026</time></p>
  <p class="tra-loi">Chọn <b>túi lọc</b> nếu bạn muốn tự đun nước lá và có 5 đến 10 phút chuẩn bị. Chọn <b>nước cốt</b> nếu cần nhanh: lắc đều, pha 100ml với khoảng 30 lít nước ấm là tắm được. Tiền mỗi lần tắm của hai loại gần như nhau.</p>
  <figure>${anh('nuoc-cot-dao-do-ba-chai', 1018, 1018, 'Ba chai nước cốt lá tắm Dao Đỏ màu nâu đỏ', { dau: true, sizes: '(max-width:48rem) 100vw, 44rem' })}<figcaption>Nước cốt đóng chai 500ml hoặc 1 lít.</figcaption></figure>
  <h2>So sánh nhanh</h2><div class="cuon" role="region" aria-label="Bảng so sánh túi lọc và nước cốt" tabindex="0"><table><thead><tr><td></td><th scope="col">Túi lọc, gói 15 túi</th><th scope="col">Nước cốt</th></tr></thead><tbody>
    <tr><th scope="row">Giá</th><td>${vnd(laTam.loai[0].gia)}</td><td>${vnd(cot[0].gia)} chai 500ml, ${vnd(cot[1].gia)} chai 1 lít</td></tr>
    <tr><th scope="row">Mỗi lần tắm</th><td>2 đến 3 túi</td><td>100ml</td></tr><tr><th scope="row">Dùng được</th><td>5 đến 7 lần</td><td>5 lần chai 500ml, 10 lần chai 1 lít</td></tr>
    <tr><th scope="row">Tiền mỗi lần</th><td>${moiLan(laTam.loai[0].gia, 7)} đến ${moiLan(laTam.loai[0].gia, 5)}</td><td>${moiLan(cot[1].gia, 10)} đến ${moiLan(cot[0].gia, 5)}</td></tr>
    <tr><th scope="row">Chuẩn bị</th><td>Đun 5 đến 10 phút</td><td>Không cần đun</td></tr><tr><th scope="row">Hạn dùng</th><td>12 tháng</td><td>12 tháng</td></tr></tbody></table></div>
  <h2>Khi nào chọn túi lọc?</h2><ul class="cham"><li>Bạn thích mùi nước lá vừa đun.</li><li>Có người nhà giúp đun nước.</li><li>Cần mang đi xa: túi khô nhẹ và không lo đổ.</li></ul>
  <h2>Khi nào chọn nước cốt?</h2><ul class="cham"><li>Bạn tự chăm bé và không có nhiều thời gian đun nấu.</li><li>Phòng trọ hoặc chung cư không tiện đun nồi nước lớn.</li><li>Muốn chỉnh đậm nhạt theo từng lần: bắt đầu từ 100ml trở xuống.</li></ul>
  <h2>Cả hai loại cần lưu ý gì?</h2><p>Vết mổ hoặc vết khâu chưa lành thì hỏi nơi bạn sinh trước. Người có bệnh tim mạch hoặc cao huyết áp không dùng nước cốt, và cần hỏi bác sĩ trước khi tắm lá túi lọc. Đang tắm mà thấy lâng lâng thì dừng ngay. Xem thêm <a href="${dBai}">cách pha lá tắm Dao Đỏ</a>.</p>
  <aside class="goi-sp">${anh('la-tam-dao-do-tui-giay', 935, 1018, 'Túi lá tắm Dao Đỏ sau sinh', { sizes: '10rem' })}<div><h2>Xem cả hai loại</h2><p>Giá, thành phần và lưu ý của từng loại nằm ở trang sản phẩm.</p><p class="hang-nut"><a class="nut" href="${dSp}">Xem lá tắm túi lọc</a><a class="nut nut-vien" href="${sanPham.find(x => x.id === 'nuoc-cot').trang}">Xem nước cốt</a></p></div></aside>
  <p class="ghi-nho">Bài này so sánh cách dùng, không thay lời khuyên của bác sĩ.</p></div></article>` };

  const gioiThieu = { duong: '/gioi-thieu/', tieuDe: 'Về Thảo Mộc Xanh Nam Phú, Phú Xuyên, Hà Nội', moTa: 'Hộ kinh doanh Thảo Mộc Xanh Nam Phú làm lá tắm, lá xông, nước cốt và trà túi lọc tại Nam Phú, Phú Xuyên, Hà Nội.', schema: [], duongDan: [['Trang chủ', '/'], ['Về shop', '/gioi-thieu/']],
    than: `<section class="mo mo-gon"><div class="khung"><div><h1>Thảo mộc sạch <span>mới trao đi</span></h1><p>Thảo Mộc Xanh Nam Phú là hộ kinh doanh ở Nam Phú, Phú Xuyên, Hà Nội, làm lá tắm, lá xông, nước cốt và trà túi lọc cho mẹ sau sinh và gia đình.</p></div>
  <figure>${anh('buoi-lam-hang', 670, 812, 'Các mẹt lá tươi, vỏ bưởi và túi thảo mộc đã buộc', { dau: true, sizes: '(max-width:48rem) 100vw, 35rem' })}</figure></div>${song}</section>
<section class="muc"><div class="khung hai-ben ngan">${anh('cam-la-kho', 755, 600, 'Bàn tay cầm lát vỏ khô trên đống lá xông đã phơi', { sizes: '(max-width:48rem) 100vw, 35rem' })}<div><h2>Lá đến <span>từ đâu?</span></h2><p class="dan">Lá tắm Dao Đỏ lấy từ Tả Phìn, Sa Pa. Chè vằng lấy từ Hòa Bình. Cần biết thành phần của món nào, bạn nhắn shop trước khi mua.</p></div></div></section>
<section class="nen-la"><div class="khung hai-ben ngan"><div><h2>Từ lá tươi <span>đến túi lọc</span></h2><ol class="the-buoc"><li><b>Chọn và phơi</b>Lá, vỏ, rễ được nhặt sạch rồi phơi khô.</li><li><b>Nghiền và chia túi</b>Thảo mộc nghiền nhỏ, chia vào túi lọc để bạn không phải lọc bã.</li><li><b>Đóng gói</b>Ghi cách dùng và hạn dùng trên nhãn.</li></ol></div>${anh('la-xong-tui-giay', 718, 718, 'Túi lá xông thảo dược đặt trên khay lá khô', { sizes: '(max-width:48rem) 100vw, 35rem' })}</div></section>
<section class="muc"><div class="khung hoi"><h2>Liên hệ <span>với shop</span></h2><dl class="thong-so"><div><dt>Tên đăng ký</dt><dd>Hộ kinh doanh ${cfg.tenShop}</dd></div><div><dt>Địa chỉ</dt><dd>${cfg.diaChi}</dd></div><div><dt>Zalo</dt><dd><a href="${linkZalo}">${cfg.zalo}</a></dd></div><div><dt>Shopee</dt><dd><a href="${cfg.shopee}">Thảo Mộc Xanh Nam Phú</a></dd></div></dl></div></section>` };

  const banSi = { duong: '/ban-si-gia-cong/', tieuDe: 'Bán sỉ thảo mộc, gia công túi lọc | Thảo Mộc Nam Phú', moTa: 'Bán sỉ thảo mộc và nhận gia công nghiền, đóng túi lọc tại Nam Phú, Phú Xuyên, Hà Nội. Nhắn loại hàng và số lượng để nhận báo giá.', schema: [], duongDan: [['Trang chủ', '/'], ['Bán sỉ, gia công', '/ban-si-gia-cong/']],
    than: `<section class="hang"><div class="khung">@@DUONGDAN@@<div class="hai-ben ngan"><div><h1 class="h1-nho">Bán sỉ thảo mộc, <span>gia công túi lọc</span></h1><p class="dan">Dành cho spa, cửa hàng mẹ và bé và người bán lại. Shop nhận nghiền thảo mộc và đóng túi lọc số lượng lớn.</p><p class="hang-nut giua-nut trai"><a class="nut nut-cam" href="${linkZalo}">Nhận báo giá qua Zalo</a></p></div>${anh('buoi-lam-hang', 670, 812, 'Các mẹt lá tươi và túi thảo mộc đã buộc', { dau: true, sizes: '(max-width:48rem) 100vw, 35rem' })}</div></div></section>
<section class="muc nen-mo"><div class="khung hoi"><h2>Nhắn shop <span>những thông tin này</span></h2><ol class="buoc"><li><b>Loại hàng.</b> Thảo mộc rời, túi lọc hay sản phẩm có sẵn trong cửa hàng.</li><li><b>Số lượng</b> và khối lượng mỗi túi nếu cần gia công.</li><li><b>Nơi nhận</b> và ngày cần hàng.</li></ol></div></section>` };

  const chinhSach = (duong, ten, moTa, muc) => ({ duong, tieuDe: `${ten} | Thảo Mộc Xanh Nam Phú`, moTa, schema: [], duongDan: [['Trang chủ', '/'], [ten, duong]], than: `<article class="bai"><div class="khung">@@DUONGDAN@@<h1>${ten}</h1><p class="ngay">Cập nhật 25/12/2026</p>${muc.map(([h, d]) => `<h2>${h}</h2><p>${d}</p>`).join('')}</div></article>` });
  const giao = chinhSach('/giao-hang-doi-tra/', 'Giao hàng và đổi trả', cauShip + ' Đổi trả miễn phí.', [
    ['Phí giao hàng', cauShip + ' Mức này tính trên tiền hàng của cả đơn.'],
    ['Khi nào shop gửi hàng?', 'Sau khi gọi lại và bạn đồng ý với món, giá và cách trả tiền. Web không thu tiền trước.'],
    ['Đổi trả', `Đổi trả miễn phí. Chụp ảnh hàng nhận được, gửi kèm mã đơn qua <a href="${linkZalo}">Zalo ${cfg.zalo}</a> để shop xử lý.`]]);
  const baoMat = chinhSach('/bao-mat/', 'Bảo mật thông tin', 'Web lưu tên, số điện thoại và địa chỉ bạn nhập khi đặt hàng, chỉ để xác nhận và giao đơn.', [
    ['Web lưu gì khi bạn đặt hàng?', 'Họ tên, số điện thoại, địa chỉ, món đã chọn, ghi chú và trang bạn đến từ đó, ví dụ Shopee.'],
    ['Thông tin dùng để làm gì?', 'Để gọi xác nhận, giao hàng và xử lý đổi trả. Shop chuyển tên, số điện thoại và địa chỉ cho đơn vị giao hàng.'],
    ['Thông tin lưu ở đâu?', 'Đơn hàng được ghi vào bảng tính Google của shop. Các món đang chọn được lưu ngay trên trình duyệt của bạn.'],
    ['Muốn xem, sửa hoặc xóa thông tin?', `Nhắn <a href="${linkZalo}">Zalo ${cfg.zalo}</a> kèm số điện thoại đã đặt hàng.`]]);
  return [trangChu, cuaHang, ...trangNhom, ...chiTiet.map(trangSanPham), kienThuc, bai, baiSo, gioiThieu, banSi, giao, baoMat, datHang, khong];
};
