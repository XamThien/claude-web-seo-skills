#!/usr/bin/env node
/**
 * check-tu-cam-web: quét từ cấm cho website (spec/tu-cam-web.json). Luật: master/14-tu-cam-web.md.
 *
 *   node tools/check-tu-cam-web.js <file | thư mục>... [--text "đoạn chữ"] [--strict]
 *
 * HTML: quét chữ hiển thị, <title>, meta description/og/twitter, alt, title, aria-label, placeholder, JSON-LD.
 *       Bỏ qua script, style, chú thích. Chữ do JavaScript tạo ra lúc chạy KHÔNG được quét.
 * .md, .mdx, .txt: toàn văn. .json: mọi chuỗi. Thư mục: quét đệ quy, kèm đường dẫn (URL) của từng trang.
 * Thoát: 0 = không có CẤM; 1 = có CẤM (với --strict: có cả XEM LẠI); 2 = lỗi dùng lệnh.
 */
'use strict';
const fs = require('fs');
const path = require('path');

const SPEC = JSON.parse(fs.readFileSync(path.resolve(__dirname, '..', 'spec', 'tu-cam-web.json'), 'utf8'));
const EXT = /\.(html?|mdx?|txt|json)$/i;
const SKIP_DIR = new Set(['node_modules', '.git']);

const norm = (s) => String(s).normalize('NFC').toLowerCase();
const strip = (s) => norm(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
const words = (s) => norm(s).match(/[\p{L}\p{N}]+/gu) || [];
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const RULES = SPEC.nhom.flatMap((g) => g.tu.map((tu) => {
  const re = (list) => (list || []).map((p) => new RegExp(p.replace(/\{tu\}/g, () => esc(norm(tu))), 'u'));
  return { tu, g, toks: words(tu), plus: tu.endsWith('+'), ok: re(g.cho_phep), bad: re(g.van_bao_khi) };
}));

function has(text, r) {
  const src = norm(text);
  const t = [...src.matchAll(/[\p{L}\p{N}]+/gu)];
  const n = r.toks.length;
  for (let i = 0; i + n <= t.length; i++) {
    // Chữ không dấu chỉ tính khi cả cụm (từ 2 tiếng) đều không dấu, để "keo", "lua" không bị báo nhầm.
    const got = t.slice(i, i + n).map((m) => m[0]);
    const exact = got.every((w, j) => w === r.toks[j]);
    const plain = n > 1 && got.every((w, j) => w === strip(r.toks[j]));
    if (!exact && !plain) continue;
    const last = t[i + n - 1];
    if (r.plus && src[last.index + last[0].length] !== '+') continue;
    return true;
  }
  return false;
}

const report = [];
let where = '';
function check(at, text) {
  let heading = '', lead = '';
  for (const raw of String(text).split('\n')) {
    const line = raw.replace(/\s+/g, ' ').trim();
    if (!line) continue;
    const isHead = /^#{1,6} /.test(line);
    const isItem = /^([-*•]|\d+[.)]) /.test(line);
    if (isHead) { heading = line; lead = ''; }
    // Mục danh sách được hiểu theo câu dẫn ("Không dùng khi:"); mọi dòng được hiểu theo tiêu đề gần nhất.
    for (const s of line.split(/(?<=[.!?;])\s+/)) {
      const own = norm(s);
      const ctx = norm(`${heading} ${isItem ? lead : ''} ${s}`);
      for (const r of RULES) {
        if (!has(s, r)) continue;
        const scope = r.g.muc === 'cam' ? own : ctx;
        if (!r.bad.some((x) => x.test(own)) && r.ok.some((x) => x.test(scope))) continue;
        report.push({ where, at, r, s });
      }
    }
    if (!isItem && !isHead) lead = /:$/.test(line.replace(/[*_]+$/, '')) ? line : '';
  }
}

const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };
const cp = (n) => (n > 0 && n <= 0x10ffff ? String.fromCodePoint(n) : ' ');
const decode = (s) => s.replace(/&(?:#x([0-9a-f]+)|#(\d+)|([a-z]+));/gi, (m, h, d, n) =>
  (h ? cp(parseInt(h, 16)) : d ? cp(+d) : ENT[n.toLowerCase()] ?? m));
const attr = (tag, name) => {
  const m = tag.match(new RegExp(`\\s${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)')`, 'i'));
  return m ? decode(m[1] ?? m[2]) : '';
};

function strings(o, at, out = []) {
  if (typeof o === 'string') { if (!/^https?:\/\//.test(o)) out.push([at, o]); }
  else if (o && typeof o === 'object') for (const [k, v] of Object.entries(o)) if (!k.startsWith('@') || k === '@graph') strings(v, `${at}.${k}`, out);
  return out;
}
function checkJson(at, raw) {
  let o;
  try { o = JSON.parse(raw); } catch (e) { report.push({ where, at, err: 'JSON lỗi: ' + e.message }); return; }
  for (const [p, s] of strings(o, at)) check(p, s);
}

function checkHtml(html) {
  html = html.replace(/<!--[\s\S]*?-->/g, '');
  for (const m of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) if (/ld\+json/i.test(m[1])) checkJson('JSON-LD', m[2]);
  html = html.replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, '');
  const title = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  if (title) check('title', decode(title[1]));
  for (const [tag] of html.matchAll(/<[a-z](?:"[^"]*"|'[^']*'|[^'">])*>/gi)) {
    if (/^<meta\b/i.test(tag)) {
      const n = attr(tag, 'name') || attr(tag, 'property');
      if (/^(description|og:(title|description|image:alt)|twitter:(title|description|image:alt))$/i.test(n)) check('meta ' + n, attr(tag, 'content'));
    } else for (const a of ['alt', 'title', 'aria-label', 'placeholder']) { const v = attr(tag, a); if (v) check(a, v); }
  }
  const body = html.replace(/<head\b[\s\S]*?<\/head>/i, '').replace(/\s+/g, ' ')
    .replace(/<h([1-6])\b[^>]*>/gi, (m, n) => '\n' + '#'.repeat(+n) + ' ')
    .replace(/<li\b[^>]*>/gi, '\n- ')
    .replace(/<\/t[dh]>/gi, ' | ')
    .replace(/<\/?(h[1-6]|p|div|section|article|header|footer|main|nav|aside|ul|ol|li|table|thead|tbody|tr|dl|dt|dd|br|hr|figure|figcaption|blockquote|details|summary|button|label|option|form)\b[^>]*>/gi, '\n')
    .replace(/<(?:"[^"]*"|'[^']*'|[^'">])*>/g, '')
    // Nối dấu tiêu đề, dấu danh sách với phần chữ khi có thẻ con chen giữa.
    .replace(/(^|\n)(#{1,6}|-)\s*\n+\s*/g, '$1$2 ');
  check('nội dung', decode(body));
}

let count = 0;
function checkFile(f) {
  count++;
  where = path.relative(process.cwd(), f) || f;
  const raw = fs.readFileSync(f, 'utf8');
  if (/\.html?$/i.test(f)) checkHtml(raw);
  else if (/\.json$/i.test(f)) checkJson('json', raw);
  else check('toàn văn', raw);
}
function walk(dir, root) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) { if (!SKIP_DIR.has(e.name)) walk(p, root); }
    else if (EXT.test(e.name)) { checkFile(p); check('URL', path.relative(root, p)); }
  }
}

const args = process.argv.slice(2);
const strict = args.includes('--strict');
const todo = args.filter((a) => a !== '--strict');
if (!todo.length) { console.error('Dùng: node tools/check-tu-cam-web.js <file | thư mục>... | --text "đoạn chữ" [--strict]'); process.exit(2); }
for (let i = 0; i < todo.length; i++) {
  if (todo[i] === '--text') { where = '(--text)'; count++; check('text', todo[++i] || ''); continue; }
  if (!fs.existsSync(todo[i])) { console.error('Không thấy: ' + todo[i]); process.exit(2); }
  if (fs.statSync(todo[i]).isDirectory()) walk(todo[i], todo[i]); else checkFile(todo[i]);
}
if (!count) { console.error('Không có file nào để quét.'); process.exit(2); }

let cam = 0, xem = 0;
for (const x of report) {
  if (x.err) { cam++; console.log(`✗ LỖI  ${x.where} · ${x.at}\n    ${x.err}`); continue; }
  const c = x.r.g.muc === 'cam';
  c ? cam++ : xem++;
  console.log(`${c ? '✗ CẤM' : '? XEM LẠI'}  ${x.where} · ${x.at} · "${x.r.tu}" (${x.r.g.ten})\n    ${x.s}\n    → ${x.r.g.goi_y}`);
}
console.log(`${report.length ? '\n' : ''}Đã quét ${count} mục: ${cam} cấm/lỗi, ${xem} cần xem lại.`);
process.exit(cam || (strict && xem) ? 1 : 0);
