// Gera as imagens de compartilhamento (1200×630, uma por página e idioma) em public/og.
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import satori from 'satori';
import sharp from 'sharp';
import { cases } from '../src/data/cases.ts';
import { home, person, ui } from '../src/data/site.ts';

const font = (w) => readFile(new URL(`../node_modules/@fontsource/schibsted-grotesk/files/schibsted-grotesk-latin-${w}-normal.woff`, import.meta.url));
const fonts = [
  { name: 'S', weight: 500, data: await font(500) },
  { name: 'S', weight: 600, data: await font(600) },
];
const avatar = `data:image/png;base64,${(await sharp('src/assets/cristiano.png').resize(112).png().toBuffer()).toString('base64')}`;
const h = (type, style, children, props = {}) => ({ type, props: { style: { display: 'flex', ...style }, children, ...props } });

const card = (top, text, foot, size) =>
  h('div', { boxSizing: 'border-box', width: 1200, height: 630, padding: 72, flexDirection: 'column', justifyContent: 'space-between', background: '#fff', color: '#15181b', fontFamily: 'S', fontWeight: 500 }, [
    h('div', { alignItems: 'center', gap: 20, fontSize: 28, fontWeight: 600 }, [h('img', { borderRadius: 56 }, undefined, { src: avatar, width: 56, height: 56 }), top]),
    h('div', { display: 'block', width: 1056, fontSize: size, lineHeight: 1.16, letterSpacing: '-0.02em' }, text),
    h('div', { alignItems: 'center', gap: 24, fontSize: 26, color: '#5a6068' }, [
      h('div', { display: 'block', width: 14, height: 14, borderRadius: 14, background: '#b93716' }),
      foot,
    ]),
  ]);

await mkdir('public/og', { recursive: true });
const jobs = ['pt', 'en'].flatMap((l) => [
  [`home-${l}`, card(person.name, home.lead[l], person.role[l], 50)],
  ...cases.map((c) => [`${c.id}-${l}`, card(person.name, c.title[l], ui[c.status][l], 64)]),
]);
await Promise.all(
  jobs.map(async ([name, tree]) => {
    const svg = await satori(tree, { width: 1200, height: 630, fonts });
    const png = await sharp(Buffer.from(svg)).png({ palette: true }).toBuffer();
    // A margem direita precisa ficar em branco: texto cortado já passou por aqui uma vez.
    const edge = await sharp(png).extract({ left: 1140, top: 0, width: 60, height: 630 }).greyscale().raw().toBuffer();
    if (edge.some((v) => v < 250)) throw new Error(`og/${name}: conteúdo na margem direita`);
    await writeFile(`public/og/${name}.png`, png);
  }),
);
await sharp('src/assets/cristiano.png').resize(180, 180).png().toFile('public/apple-touch-icon.png');
await sharp('src/assets/cristiano.png').png({ palette: true }).toFile('public/cristiano.png');
console.log(`og: ${jobs.length} imagens`);
