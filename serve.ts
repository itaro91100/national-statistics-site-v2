// Peladen statis kecil untuk pengembangan lokal: `node serve.ts` menyajikan app/
// di http://localhost:8080 (atau --port <n>). Hanya untuk menguji situs di peramban;
// bukan bagian dari penyerahan (main.ts hanya menyalin app/ dan screenshots/).
import { createReadStream, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, normalize, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const akar = resolve(fileURLToPath(new URL('./app', import.meta.url)));
const argumen = process.argv.slice(2);
const idxPort = argumen.indexOf('--port');
const diminta = idxPort === -1 ? 8080 : Number(argumen[idxPort + 1]);
const port = Number.isInteger(diminta) && diminta > 0 && diminta < 65536 ? diminta : 8080;

const JENIS: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
};

createServer((req, res) => {
  let jalur = '/';
  try { jalur = decodeURIComponent(new URL(req.url ?? '/', 'http://localhost').pathname); } catch { res.writeHead(400).end('bad request'); return; }
  if (jalur.endsWith('/')) jalur += 'index.html';
  const berkas = resolve(join(akar, normalize(jalur)));
  if (berkas !== akar && !berkas.startsWith(akar + sep)) { res.writeHead(403).end('forbidden'); return; }
  let ukuran: number;
  try { const s = statSync(berkas); if (!s.isFile()) throw new Error('bukan berkas'); ukuran = s.size; } catch { res.writeHead(404).end('not found'); return; }
  res.writeHead(200, { 'content-type': JENIS[extname(berkas).toLowerCase()] ?? 'application/octet-stream', 'content-length': ukuran, 'cache-control': 'no-store' });
  createReadStream(berkas).pipe(res);
}).listen(port, '127.0.0.1', () => console.log(`app/ tersaji di http://localhost:${port}`));
