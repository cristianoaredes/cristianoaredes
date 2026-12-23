import type { Lang } from './types';
import type { Case } from './types';

export const htmlLang = { pt: 'pt-BR', en: 'en' } as const;
export const homePath = (l: Lang) => (l === 'pt' ? '/pt/' : '/');
export const casePath = (c: Case, l: Lang) => (l === 'pt' ? `/pt/casos/${c.slug.pt}/` : `/work/${c.slug.en}/`);

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export const fmtDate = (iso: string, l: Lang) => {
  const [y, m, d] = iso.split('-');
  return l === 'pt' ? `${d}/${m}/${y}` : `${+d} ${months[+m - 1]} ${y}`;
};
