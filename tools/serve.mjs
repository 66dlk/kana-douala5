import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
const root = path.resolve(import.meta.dirname, '../dist'), T = { html: 'text/html; charset=utf-8', css: 'text/css', js: 'text/javascript', webp: 'image/webp', jpg: 'image/jpeg', pdf: 'application/pdf', woff2: 'font/woff2', txt: 'text/plain' };
import zlib from 'node:zlib';
export const serve = port => new Promise(ok => { const s = http.createServer((q, r) => {
  let f = path.join(root, decodeURIComponent(q.url.split(/[?#]/)[0])); if (!f.startsWith(root)) return r.writeHead(403).end();
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
  if (!fs.existsSync(f)) return r.writeHead(404).end('404');
  const e = path.extname(f).slice(1), csp = fs.readFileSync(path.join(root, '_headers'), 'utf8').match(/Content-Security-Policy: (.*)/)[1], H = { 'content-type': T[e] || 'application/octet-stream', 'content-security-policy': csp };
  let b = fs.readFileSync(f); if (/html|css|js/.test(e)) { b = zlib.gzipSync(b); H['content-encoding'] = 'gzip'; } H['content-length'] = b.length; r.writeHead(200, H).end(b);
}).listen(port, () => ok(s)); });
if (process.argv[1] === import.meta.filename) { await serve(4321); console.log('http://localhost:4321'); }
