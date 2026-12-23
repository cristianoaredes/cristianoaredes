import { cases } from '../data/cases';
import { casePath } from '../data/i18n';
import { SITE } from '../data/site';

const pairs = [{ en: '/', pt: '/pt/' }, ...cases.map((c) => ({ en: casePath(c, 'en'), pt: casePath(c, 'pt') }))];
const entry = (p: { en: string; pt: string }, l: 'en' | 'pt') => `  <url>
    <loc>${SITE}${p[l]}</loc>
    <xhtml:link rel="alternate" hreflang="en" href="${SITE}${p.en}"/>
    <xhtml:link rel="alternate" hreflang="pt-BR" href="${SITE}${p.pt}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE}${p.en}"/>
  </url>`;
export const GET = () =>
  new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${pairs.flatMap((p) => [entry(p, 'en'), entry(p, 'pt')]).join('\n')}
</urlset>
`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
