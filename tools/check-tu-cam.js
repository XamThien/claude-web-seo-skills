#!/usr/bin/env node
/**
 * check-tu-cam: quét từ cấm (spec/tu-cam.json) trong phần NỘI DUNG ĐƯỢC ĐĂNG của gói bài.
 * Luật: master/13-tu-cam.md.
 *
 *   node tools/check-tu-cam.js <đường dẫn>...
 *
 * <đường dẫn> có thể là: thư mục gói bài (posts/<post-id>/), thư mục page (quét mọi posts/*),
 * thư mục posts/, một file post.md / card-*.json / video.json, hoặc file .md/.txt bất kỳ (quét toàn văn).
 * Thêm --text "..." để thử một đoạn chữ.
 *
 * Quét: caption trong post.md (giữa "## Caption" và heading "## " kế tiếp), mọi chuỗi trong card-*.json
 * (trừ media/template/size/position/focus), texts[].text trong video.json, name trong brand.json của page,
 * caption trong caption-edit.json (caption người duyệt sửa tay trong Inbox, spec mục 6c).
 * Không quét: frontmatter, "Ghi chú cho người duyệt" (không đăng).
 *
 * Khớp: không phân biệt hoa thường, theo nguyên từ (không khớp "fb" trong "fbx"). Từ viết không dấu
 * ("thuoc", "giam can") cũng bị bắt. Hashtag viết liền ("#giamcan") cũng bị bắt.
 * Thoát mã 1 nếu có vi phạm, 0 nếu sạch, 2 nếu lỗi dùng lệnh.
 */
'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const LIST = JSON.parse(fs.readFileSync(path.join(ROOT, 'spec', 'tu-cam.json'), 'utf8')).keywords;
const SKIP_KEYS = new Set(['media', 'template', 'size', 'position', 'focus', 'effect', 'track']);

const norm = (s) => String(s).normalize('NFC').toLowerCase();
const strip = (s) => norm(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
const isAscii = (s) => /^[\x00-\x7f]*$/.test(s);
const WORD = /[\p{L}\p{N}]+/gu;

const KW = LIST.map((k) => {
  const toks = norm(k).match(WORD) || [];
  return { k, toks, flat: strip(toks.join('')), plus: /\+$/.test(k) };
});

function scan(text) {
  const hits = new Set();
  const src = norm(text);
  const toks = [...src.matchAll(WORD)].map((m) => ({ w: m[0], end: m.index + m[0].length }));
  const tokEq = (t, kt) => t === kt || (isAscii(t) && t === strip(kt));
  for (const kw of KW) {
    const n = kw.toks.length;
    for (let i = 0; i + n <= toks.length; i++) {
      let ok = true;
      for (let j = 0; j < n && ok; j++) ok = tokEq(toks[i + j].w, kw.toks[j]);
      if (ok && kw.plus && !/^\s*\+/.test(src.slice(toks[i + n - 1].end))) ok = false;
      if (ok) { hits.add(kw.k); break; }
    }
  }
  // Hashtag viết liền, không dấu: #giamcan, #chuabenh, #facebookmarketing
  for (const m of src.matchAll(/#([\p{L}\p{N}_]+)/gu)) {
    const tag = strip(m[1]).replace(/_/g, '');
    for (const kw of KW) {
      if (!kw.flat || kw.plus) continue;
      if (kw.flat.length >= 5 ? tag.includes(kw.flat) : tag === kw.flat) hits.add(kw.k);
    }
  }
  return [...hits];
}

function caption(md) {
  const m = md.replace(/\r\n/g, '\n').match(/^## Caption[^\n]*\n([\s\S]*?)(?=^## |(?![\s\S]))/m);
  return m ? m[1] : null;
}

function strings(obj, at, out) {
  if (typeof obj === 'string') out.push([at, obj]);
  else if (Array.isArray(obj)) obj.forEach((v, i) => strings(v, `${at}[${i}]`, out));
  else if (obj && typeof obj === 'object') {
    for (const [k, v] of Object.entries(obj)) if (!SKIP_KEYS.has(k)) strings(v, at ? `${at}.${k}` : k, out);
  }
  return out;
}

const report = [];
function check(file, where, text) {
  for (const line of String(text).split('\n')) {
    const h = scan(line);
    if (h.length) report.push({ file: path.relative(process.cwd(), file), where, hits: h, line: line.trim() });
  }
}

function checkFile(file) {
  const base = path.basename(file);
  const raw = fs.readFileSync(file, 'utf8');
  if (base === 'post.md') {
    const c = caption(raw);
    if (c === null) report.push({ file: path.relative(process.cwd(), file), where: 'post.md', hits: [], line: 'Không tìm thấy "## Caption"' });
    else check(file, 'caption', c);
  } else if (/^card-\d+\.json$/.test(base) || base === 'video.json') {
    let j;
    try { j = JSON.parse(raw); } catch (e) { report.push({ file, where: base, hits: [], line: 'JSON lỗi: ' + e.message }); return; }
    const list = base === 'video.json' ? (j.texts || []).map((t, i) => [`texts[${i}].text`, t.text || '']) : strings(j, '', []);
    for (const [at, s] of list) check(file, at, s);
  } else if (base === 'caption-edit.json') {
    try { check(file, 'caption sửa tay', JSON.parse(raw).caption || ''); } catch (e) { report.push({ file, where: base, hits: [], line: 'JSON lỗi: ' + e.message }); }
  } else if (base === 'brand.json') {
    try { check(file, 'name', JSON.parse(raw).name || ''); } catch (e) { /* bỏ qua */ }
  } else {
    check(file, 'toàn văn', raw);
  }
}

function checkPostDir(dir) {
  for (const f of fs.readdirSync(dir).sort()) {
    if (f === 'post.md' || f === 'video.json' || f === 'caption-edit.json' || /^card-\d+\.json$/.test(f)) checkFile(path.join(dir, f));
  }
}

function checkPath(p) {
  const st = fs.statSync(p);
  if (st.isFile()) return checkFile(p);
  if (fs.existsSync(path.join(p, 'post.md'))) return checkPostDir(p);
  const posts = fs.existsSync(path.join(p, 'posts')) ? path.join(p, 'posts') : p;
  if (fs.existsSync(path.join(p, 'brand.json'))) checkFile(path.join(p, 'brand.json'));
  for (const d of fs.readdirSync(posts).sort()) {
    const full = path.join(posts, d);
    if (fs.statSync(full).isDirectory() && fs.existsSync(path.join(full, 'post.md'))) checkPostDir(full);
  }
}

const args = process.argv.slice(2);
if (!args.length) {
  console.error('Dùng: node tools/check-tu-cam.js <gói bài | page | file>... | --text "đoạn chữ"');
  process.exit(2);
}
for (let i = 0; i < args.length; i++) {
  if (args[i] === '--text') { check('(--text)', 'text', args[++i] || ''); continue; }
  if (!fs.existsSync(args[i])) { console.error('Không thấy: ' + args[i]); process.exit(2); }
  checkPath(args[i]);
}

if (!report.length) { console.log(`Sạch: không có từ cấm (${LIST.length} từ trong spec/tu-cam.json).`); process.exit(0); }
for (const r of report) {
  console.log(`✗ ${r.file} · ${r.where}${r.hits.length ? ' · ' + r.hits.map((h) => `"${h}"`).join(', ') : ''}\n    ${r.line}`);
}
console.log(`\n${report.length} dòng vi phạm. Viết lại theo master/13-tu-cam.md rồi chạy lại.`);
process.exit(1);
