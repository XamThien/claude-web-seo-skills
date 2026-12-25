// Tạo ảnh 1200x630 hiện khi gửi link sản phẩm, danh mục, bài viết. Cần Google Chrome và ffmpeg.
// node tao-anh-chia-se.mjs        chỉ tạo ảnh còn thiếu
// node tao-anh-chia-se.mjs --lai  tạo lại tất cả
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';
import cfg from './cau-hinh.mjs';
import taoTrang from './noi-dung/trang.mjs';
import { tenAnhChiaSe } from './ten-anh-chia-se.mjs';

const tinh = path.join(import.meta.dirname, 'tinh'), lai = process.argv.includes('--lai');
const chrome = process.env.CHROME || 'google-chrome';
const link = f => pathToFileURL(path.join(tinh, f)).href;
const font = [600, 800].flatMap(d => [['vietnamese', 'U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+0329,U+1EA0-1EF9'], ['latin', 'U+0000-00FF,U+2000-206F']]
  .map(([bo, vung]) => `@font-face{font-family:V;font-weight:${d};src:url(${link(`fonts/be-vietnam-pro-${d}-${bo}.woff2`)});unicode-range:${vung}}`)).join('');
const khung = t => `<!DOCTYPE html><html lang="vi"><meta charset="utf-8"><style>${font}
*{box-sizing:border-box;margin:0}body{width:1200px;height:630px;display:flex;overflow:hidden;background:#F4F8F2;color:#164F3D;font:600 26px/1.4 V}
.chu{width:600px;padding:56px 48px 56px 60px;display:flex;flex-direction:column;justify-content:space-between}
.shop{display:flex;align-items:center;gap:18px}.shop img{width:76px;height:76px;border-radius:18px}
h1{font-weight:800;font-size:${t.chiaSe.ten.length > 45 ? 46 : 58}px;line-height:1.2;text-wrap:balance}
.hinh{width:600px;height:630px;object-fit:cover;border-radius:48px 0 0 48px}</style>
<div class="chu"><p class="shop"><img src="${link('logo.png')}">${cfg.tenShop}</p><h1>${t.chiaSe.ten.replace('Dao Đỏ', 'Dao&nbsp;Đỏ')}</h1><p>Thảo mộc sạch mới trao đi</p></div>
<img class="hinh" src="${link(`anh/${t.chiaSe.anh}.webp`)}"></html>`;

const trang = taoTrang({ cfg, linkZalo: '', linkMess: '' }).filter(t => t.chiaSe);
const tam = fs.mkdtempSync(path.join(os.tmpdir(), 'chia-se-'));
fs.mkdirSync(path.join(tinh, 'anh/chia-se'), { recursive: true });
let so = 0;
for (const t of trang) {
  const ra = path.join(tinh, tenAnhChiaSe(t.duong));
  if (!lai && fs.existsSync(ra)) continue;
  const html = path.join(tam, 'a.html'), png = path.join(tam, 'a.png');
  fs.writeFileSync(html, khung(t));
  // Vùng chụp của Chrome thấp hơn cửa sổ, nên mở cửa sổ cao hơn rồi cắt còn 630.
  execFileSync(chrome, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files', `--user-data-dir=${path.join(tam, 'chrome')}`, '--window-size=1200,900', '--virtual-time-budget=3000', `--screenshot=${png}`, pathToFileURL(html).href], { stdio: 'ignore', timeout: 60000 });
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', png, '-vf', 'crop=1200:630:0:0', '-q:v', '4', ra]);
  so++;
}
fs.rmSync(tam, { recursive: true, force: true });
console.log(`Đã tạo ${so} ảnh, bỏ qua ${trang.length - so} ảnh đã có.`);
