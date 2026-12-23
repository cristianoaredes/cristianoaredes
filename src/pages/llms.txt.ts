import { cases } from '../data/cases';
import { casePath } from '../data/i18n';
import { SITE, articles, home, oss, more, person, products, apps, ui } from '../data/site';

const li = (name: string, url: string, note: string) => `- [${name}](${url}): ${note}`;
export const GET = () =>
  new Response(
    [
      `# ${person.name}`,
      `> ${person.role.en}, ${person.place.en}. ${home.lead.en} ${home.sub.en}`,
      home.about.map((p) => p.en).join('\n\n'),
      `This site is available in English at ${SITE}/ and in Brazilian Portuguese at ${SITE}/pt/.`,
      '## Work\n\n' + cases.map((c) => li(c.title.en, SITE + casePath(c, 'en'), `${ui[c.status].en}. ${c.summary.en}`)).join('\n'),
      '## Products\n\n' + [...products, ...more, ...apps].map((p) => li(p.name, p.url, p.text.en + ('invite' in p ? ` ${ui.invite.en}.` : ''))).join('\n'),
      '## Open source\n\n' + oss.map((o) => li(o.name, o.url, o.text.en + (o.tools ? ` ${o.tools} tools.` : ''))).join('\n'),
      '## Articles\n\n' + articles.map((a) => li(a.title.en, a.url, `${a.date}, ${a.lang === 'pt' ? 'in Portuguese' : 'in English'}`)).join('\n'),
      '## Optional\n\n' + person.links.map((x) => `- [${x.name}](${x.url})`).join('\n'),
      '',
    ].join('\n\n'),
  );
