// Xem web trên máy này. Chạy: node xem.mjs, rồi mở http://localhost:4321
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
const ra = path.join(import.meta.dirname, 'dist');
const loai = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8' };
http.createServer((q, s) => {
  let p;
  try { p = path.join(ra, decodeURIComponent(new URL(q.url, 'http://x').pathname)); } catch { s.writeHead(400).end(); return; }
  if (p !== ra && !p.startsWith(ra + path.sep)) { s.writeHead(403).end(); return; }
  if (fs.existsSync(p) && fs.statSync(p).isDirectory()) p = path.join(p, 'index.html');
  const co = fs.existsSync(p);
  if (!co) p = path.join(ra, '404.html');
  s.writeHead(co ? 200 : 404, { 'content-type': loai[path.extname(p)] || 'application/octet-stream' });
  fs.createReadStream(p).pipe(s);
}).listen(4321, '127.0.0.1', () => console.log('Mở http://localhost:4321'));
