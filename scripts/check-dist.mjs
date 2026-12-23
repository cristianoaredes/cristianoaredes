// Confere a pasta gerada: links e âncoras internas, nenhum recurso de terceiros e as mesmas seções em PT e EN.
import { readdir, readFile, stat } from 'node:fs/promises';
import { gzipSync } from 'node:zlib';

const errors = [];
const all = (await readdir('dist', { recursive: true })).filter((f) => f.endsWith('.html'));
const pages = Object.fromEntries(await Promise.all(all.map(async (f) => ['/' + f.replace(/index\.html$/, ''), await readFile(`dist/${f}`, 'utf8')])));
const exists = async (p) => p in pages || (await stat(`dist${p}`).then((s) => s.isFile(), () => false));

for (const [path, html] of Object.entries(pages)) {
  for (const [, raw] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const u = new URL(raw, `https://aredes.me${path}`);
    if (u.origin !== 'https://aredes.me') continue;
    if (!(await exists(decodeURIComponent(u.pathname)))) errors.push(`${path}: link quebrado ${raw}`);
    else if (u.hash && !pages[u.pathname]?.includes(`id="${u.hash.slice(1)}"`)) errors.push(`${path}: âncora ausente ${raw}`);
  }
  const loads = [...html.matchAll(/<(?:script|img|source|iframe|video)[^>]*?\s(?:src|srcset)="([^"]+)"/g), ...html.matchAll(/<link[^>]*rel="(?:stylesheet|preload|icon|preconnect)"[^>]*href="([^"]+)"/g), ...html.matchAll(/url\(["']?([^)"']+)/g)];
  for (const [, u] of loads) if (/^(https?:)?\/\//.test(u)) errors.push(`${path}: recurso externo ${u}`);
  const js = [...html.matchAll(/<script(?![^>]*ld\+json)[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]).join('');
  if (gzipSync(js).length > 20_000) errors.push(`${path}: mais de 20 KB de JavaScript`);
}
const shape = (html) => [...html.matchAll(/<(section|h[1-3]|li|tr|figure|svg)\b/g)].map((m) => m[1]).join(' ');
for (const [path, html] of Object.entries(pages)) {
  const pt = html.match(/hreflang="pt-BR" href="https:\/\/aredes\.me([^"]+)"/)?.[1];
  if (pt && pt !== path && shape(html) !== shape(pages[pt])) errors.push(`${path} e ${pt}: estruturas diferentes`);
}
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log(`check-dist: ${Object.keys(pages).length} páginas, sem erro`);
