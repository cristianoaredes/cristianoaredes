// Servidor estático da pasta dist, com o mesmo comportamento de 404 do GitHub Pages. Uso: node scripts/serve.mjs [porta]
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { gzipSync } from 'node:zlib';

const port = Number(process.argv[2] ?? 4321);
const types = { '.html': 'text/html; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.avif': 'image/avif', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript' };
createServer(async (req, res) => {
  let path = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname));
  if (path.endsWith('/')) path += 'index.html';
  let status = 200;
  const body = await readFile(join('dist', path)).catch(() => ((status = 404), (path = '/404.html'), readFile('dist/404.html')));
  const type = types[extname(path)] ?? 'application/octet-stream';
  const gzip = /text|xml/.test(type) && /gzip/.test(req.headers['accept-encoding'] ?? '');
  res.writeHead(status, { 'Content-Type': type, 'Cache-Control': path.startsWith('/_astro/') ? 'max-age=31536000' : 'max-age=600', ...(gzip && { 'Content-Encoding': 'gzip' }) });
  res.end(gzip ? gzipSync(body) : body);
}).listen(port, () => console.log(`http://localhost:${port}`));
