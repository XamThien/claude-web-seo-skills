// Tạo web vào thư mục dist/. Chạy: node build.mjs
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import cfg from './cau-hinh.mjs';
import taoTrang, { bt } from './noi-dung/trang.mjs';
import { tenAnhChiaSe } from './ten-anh-chia-se.mjs';

// Chặn việc đưa bản chưa cấu hình xong lên Google (firebase deploy tự chạy file này trước).
const loi = [];
if (!/^https:\/\/[a-z0-9.-]+\.[a-z]{2,}$/.test(cfg.tenMien)) loi.push('tenMien phải là tên miền thật, dạng https://ten-mien.vn, không có / ở cuối.');
if (!cfg.linkNhanDon) loi.push('linkNhanDon đang trống, khách sẽ không gửi được đơn.');
if (loi.length) {
  console.error(`${cfg.choGoogleVao ? 'LỖI, dừng dựng web' : 'Bản chạy thử (noindex), còn thiếu'}:\n- ${loi.join('\n- ')}`);
  if (cfg.choGoogleVao) process.exit(1);
}

const goc = import.meta.dirname, ra = path.join(goc, 'dist');
const linkZalo = 'https://zalo.me/' + cfg.zalo.replace(/\D/g, '');
const linkMess = cfg.pageFacebook ? 'https://m.me/' + cfg.pageFacebook : '';
const json = o => JSON.stringify(o).replace(/</g, '\\u003c');
const css = fs.readFileSync(path.join(goc, 'giao-dien.css'), 'utf8');

const duongDanHtml = d => `<nav class="duong-dan" aria-label="Đường dẫn"><ol>${d.map(([t, u], i) => i === d.length - 1 ? `<li aria-current="page">${t}</li>` : `<li><a href="${u}">${t}</a></li>`).join('')}</ol></nav>`;
const duongDanSchema = d => ({ '@type': 'BreadcrumbList', itemListElement: d.map(([name, u], i) => ({ '@type': 'ListItem', position: i + 1, name, item: cfg.tenMien + u })) });

const menu = [['Cửa hàng', '/cua-hang/'], ['Mẹ sau sinh', '/me-sau-sinh/'], ['Blog', '/blog/'], ['Giới thiệu', '/gioi-thieu/']];

// Mục đang xem: trang con (sản phẩm, bài viết) vẫn sáng mục cha trên menu và thanh dưới.
const danhDau = (t, u, rieng) => {
  if (t.duong === u) return ' aria-current="page"';
  const cha = (t.duongDan || []).map(d => d[1]).filter(x => x !== '/');
  const trongCuaHang = u === '/cua-hang/' && t.duong !== '/' && (/^\/san-pham\//.test(t.duong) || cha.includes(u)) && !(rieng && cha.includes('/me-sau-sinh/'));
  return trongCuaHang || (u !== '/cua-hang/' && cha.includes(u)) ? ' aria-current="true"' : '';
};

// File .js được trình duyệt nhớ 1 năm (firebase.json), nên link kèm mã theo nội dung để bản mới có hiệu lực ngay.
const maJs = s => s.replace(/src="\/([\w-]+\.js)"/g, (_, f) => `src="/${f}?v=${createHash('sha256').update(fs.readFileSync(path.join(goc, 'tinh', f))).digest('hex').slice(0, 10)}"`);

// Ảnh hiện khi gửi link qua Zalo, Facebook. Tạo bằng: node tao-anh-chia-se.mjs. Trang chưa có ảnh riêng thì dùng ảnh chung.
const thieuAnh = [];
const anhChiaSe = t => {
  const chung = ['/anh/chia-se.jpg', 'Túi lá tắm Dao Đỏ bên cạnh gói lá khô'];
  if (!t.chiaSe) return chung;
  const f = tenAnhChiaSe(t.duong);
  if (fs.existsSync(path.join(goc, 'tinh', f))) return [f, t.chiaSe.alt];
  thieuAnh.push(t.duong);
  return chung;
};

function khung(t) {
  const [hinh, altHinh] = anhChiaSe(t);
  const url = cfg.tenMien + t.duong;
  const an = t.khongLapChiMuc || !cfg.choGoogleVao;
  const schema = [...t.schema, ...(t.duongDan ? [duongDanSchema(t.duongDan)] : [])];
  return `<!DOCTYPE html>
<html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${t.tieuDe}</title><meta name="description" content="${t.moTa}">
<link rel="canonical" href="${url}">${an ? '<meta name="robots" content="noindex">' : ''}
<meta property="og:type" content="${t.loai || 'website'}"><meta property="og:locale" content="vi_VN"><meta property="og:site_name" content="${cfg.tenShop}">
<meta property="og:title" content="${t.tieuDe}"><meta property="og:description" content="${t.moTa}"><meta property="og:url" content="${url}">
<meta property="og:image" content="${cfg.tenMien}${hinh}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${altHinh}"><meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#1F6F54"><link rel="icon" href="/icon.svg" type="image/svg+xml">
<link rel="preload" href="/fonts/be-vietnam-pro-600-vietnamese.woff2" as="font" type="font/woff2" crossorigin>
<style>${css}</style>
${schema.length ? `<script type="application/ld+json">${json({ '@context': 'https://schema.org', '@graph': schema })}</script>` : ''}
</head><body data-nhan-don="${cfg.linkNhanDon}">
<a class="bo-qua" href="#noi-dung">Chuyển đến nội dung chính</a>
<header class="dau-trang"><div class="khung"><a class="ten-shop" href="/"><img src="/anh/logo-dau-trang.webp" width="144" height="144" alt=""><span>Thảo Mộc Xanh <small>Nam Phú</small></span></a>
<nav class="menu" aria-label="Menu chính">${menu.map(([ten, u]) => `<a href="${u}"${danhDau(t, u, true)}>${ten}</a>`).join('')}</nav>
<form class="tim" id="form-tim" action="/cua-hang/" role="search"><input id="tim" name="tim" type="search" aria-label="Tìm sản phẩm" placeholder="Tìm sản phẩm"><button type="submit" aria-label="Tìm">${bt.tim}</button></form>
<a class="gio" href="/dat-hang/">${bt.gio}<span class="chu-gio">Giỏ hàng</span><span data-so-mon></span></a></div></header>
<main id="noi-dung">${t.than.replace('@@DUONGDAN@@', t.duongDan ? duongDanHtml(t.duongDan) : '')}</main>
<footer class="cuoi-trang"><svg class="song song-cuoi" viewBox="0 0 1440 70" preserveAspectRatio="none" aria-hidden="true"><path d="M0 38C220 80 420 6 720 30s480 44 720 2v38H0Z"/></svg><div class="khung">
<div class="cuoi-dau"><img src="/anh/logo-net-vang.webp" width="331" height="360" alt="" loading="lazy" decoding="async"><p class="ten-cuoi">Thảo Mộc Xanh <span>Nam Phú</span></p>
<p class="goi-shop">Cần tư vấn, nhắn Zalo <a href="${linkZalo}">${cfg.zalo}</a></p></div>
<nav class="cuoi-cot" aria-label="Liên kết cuối trang">
<div><p>Mua hàng</p><ul><li><a href="/cua-hang/">Tất cả sản phẩm</a></li><li><a href="/me-sau-sinh/">Mẹ sau sinh</a></li><li><a href="/be-va-gia-dinh/">Bé và gia đình</a></li><li><a href="/cham-soc-phu-nu/">Chăm sóc phụ nữ</a></li><li><a href="/tra-va-lam-dep/">Trà và làm đẹp</a></li></ul></div>
<div><p>Thông tin</p><ul><li><a href="/blog/">Blog</a></li><li><a href="/gioi-thieu/">Giới thiệu</a></li><li><a href="/ban-si-gia-cong/">Bán sỉ, gia công</a></li><li><a href="/giao-hang-doi-tra/">Giao hàng, đổi trả</a></li><li><a href="/bao-mat/">Bảo mật thông tin</a></li></ul></div>
<div><p>Kênh khác</p><ul>${linkMess ? `<li><a href="${linkMess}">Messenger</a></li>` : ''}<li><a href="${cfg.shopee}">Gian hàng Shopee</a></li></ul></div></nav>
<p class="cuoi-ten"><span>Hộ kinh doanh ${cfg.tenShop}</span><span>Mã số thuế: ${cfg.maSoThue}</span><span>Địa chỉ: ${cfg.diaChi}</span></p>
</div></footer>
<nav class="thanh-duoi" aria-label="Lối tắt"><a href="/"${danhDau(t, '/')}>${bt.nha}Trang chủ</a><a href="/cua-hang/"${danhDau(t, '/cua-hang/')}>${bt.luoi}Cửa hàng</a><a href="/blog/"${danhDau(t, '/blog/')}>${bt.sach}Blog</a><a href="/dat-hang/"${danhDau(t, '/dat-hang/')}>${bt.gio}Giỏ hàng<span data-so-mon></span></a></nav><script src="/chung.js" defer></script></body></html>`;
}

const trang = taoTrang({ cfg, linkZalo, linkMess });
fs.cpSync(path.join(goc, 'tinh'), ra, { recursive: true });
for (const t of trang) {
  const tep = path.join(ra, t.duong.endsWith('.html') ? t.duong : t.duong + 'index.html');
  fs.mkdirSync(path.dirname(tep), { recursive: true });
  fs.writeFileSync(tep, maJs(khung(t)));
}
const mo = trang.filter(t => !t.khongLapChiMuc);
// lastmod: chỉ đổi ngày khi chữ hoặc ảnh của trang đổi, dấu vết lưu trong ngay-sua.json (cần commit file này).
// Bài viết thì lấy dateModified đã ghi trong bài, để khớp với ngày khách nhìn thấy.
const tepNgay = path.join(goc, 'ngay-sua.json');
const ngayCu = fs.existsSync(tepNgay) ? JSON.parse(fs.readFileSync(tepNgay, 'utf8')) : {};
const homNay = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Ho_Chi_Minh' }).format(new Date());
const ngaySua = Object.fromEntries(mo.map(t => {
  const chu = t.than.replace(/<img[^>]*?src="([^"]*)"[^>]*?alt="([^"]*)"[^>]*>/g, ' $1 $2 ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
  const dau = createHash('sha256').update([t.tieuDe, t.moTa, chu].join('\n')).digest('hex').slice(0, 16);
  const ngayBai = t.schema.find(s => s.dateModified)?.dateModified, cu = ngayCu[t.duong];
  return [t.duong, { ngay: ngayBai || (cu?.dau === dau ? cu.ngay : homNay), dau }];
}));
fs.writeFileSync(tepNgay, JSON.stringify(ngaySua, null, 2) + '\n');
fs.writeFileSync(path.join(ra, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${mo.map(t => `<url><loc>${cfg.tenMien + t.duong}</loc><lastmod>${ngaySua[t.duong].ngay}</lastmod></url>`).join('')}</urlset>\n`);
fs.writeFileSync(path.join(ra, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${cfg.tenMien}/sitemap.xml\n`);
// llms.txt: danh mục trang cho trợ lý AI nào có đọc. Google Search không dùng file này.
const khoi = (ten, loc) => `## ${ten}\n\n${mo.filter(t => loc(t) && !trangSau(t)).map(t => `- [${t.tieuDe.split(' | ')[0]}](${cfg.tenMien + t.duong}): ${t.moTa}`).join('\n')}\n`;
const laSp = t => t.duong.startsWith('/san-pham/'), laBai = t => t.duong.startsWith('/blog/'), trangSau = t => /\/trang-\d+\/$/.test(t.duong);
fs.writeFileSync(path.join(ra, 'llms.txt'), [`# ${cfg.tenShop}\n`, `> ${mo.find(t => t.duong === '/').moTa}\n`, `Địa chỉ: ${cfg.diaChi}. Zalo: ${cfg.zalo}. Shopee: ${cfg.shopee}\n`,
  khoi('Sản phẩm', laSp), khoi('Blog', laBai), khoi('Cửa hàng và thông tin', t => t.duong !== '/' && !laSp(t) && !laBai(t))].join('\n'));

// Trang hay ảnh đã bỏ vẫn nằm lại trong dist/ và sẽ bị đưa lên theo: chỉ báo tên, không tự xóa.
const canCo = new Set([...fs.readdirSync(path.join(goc, 'tinh'), { recursive: true }), ...trang.map(t => (t.duong.endsWith('.html') ? t.duong : t.duong + 'index.html').slice(1)), 'sitemap.xml', 'robots.txt', 'llms.txt'].map(f => path.normalize(f)));
const thua = fs.readdirSync(ra, { recursive: true }).filter(f => fs.statSync(path.join(ra, f)).isFile() && !canCo.has(f));
if (thua.length) console.warn(`File cũ còn trong dist/, nên xóa trước khi deploy:\n- ${thua.join('\n- ')}`);
if (thieuAnh.length) console.warn(`Chưa có ảnh chia sẻ riêng, chạy node tao-anh-chia-se.mjs:\n- ${thieuAnh.join('\n- ')}`);
console.log(`Đã tạo ${trang.length} trang trong dist/`);
