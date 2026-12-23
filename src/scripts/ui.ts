/** Menu que acompanha a rolagem, tema, cópia do e-mail e início dos diagramas. */
const root = document.documentElement;
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const top = document.querySelector<HTMLElement>('.top')!;

/* Onde estou: a marca do menu vai até a seção que cruza o meio da tela. */
const nav = top.querySelector<HTMLElement>('nav')!;
const ink = nav.querySelector<HTMLElement>('.ink')!;
const links = [...nav.querySelectorAll<HTMLAnchorElement>('a')];
const lang = top.querySelector<HTMLAnchorElement>('.lang')!;
let here = nav.dataset.here ?? '';
const mark = () => {
  const link = links.find((a) => a.hash === `#${here}`);
  links.forEach((a) => (a === link ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
  ink.style.opacity = link ? '1' : '0';
  if (link) ink.style.transform = `translateX(${link.offsetLeft}px) scaleX(${link.offsetWidth})`;
};
const go = (id: string) => { if (id !== here) { here = id; mark(); } };
mark();
document.fonts?.ready.then(mark);
addEventListener('resize', mark);
requestAnimationFrame(() => requestAnimationFrame(() => ink.classList.add('live')));

const sections = [...document.querySelectorAll<HTMLElement>('main > .sec[id]')];
if (sections.length) {
  const inView = new Set<Element>();
  const watch = new IntersectionObserver((es) => {
    es.forEach((e) => (e.isIntersecting ? inView.add(e.target) : inView.delete(e.target)));
    const now = sections.find((s) => inView.has(s));
    go(now?.dataset.nav ?? now?.id ?? '');
    // Trocar de idioma mantém a seção em que a pessoa está.
    lang.hash = now?.id ?? '';
  }, { rootMargin: '-45% 0px -54% 0px' });
  sections.forEach((s) => watch.observe(s));
  // O contato fica no fim e pode não chegar ao meio da tela.
  new IntersectionObserver(([e]) => { if (e.isIntersecting) go('contact'); }, { threshold: 0.9 }).observe(document.querySelector('.foot')!);
}
new IntersectionObserver(([e]) => top.classList.toggle('stuck', !e.isIntersecting)).observe(document.querySelector('.edge')!);

/* Tema: segue o sistema; voltar ao tema do sistema apaga a escolha. */
const theme = top.querySelector<HTMLButtonElement>('.theme')!;
const dark = matchMedia('(prefers-color-scheme: dark)');
const current = () => root.dataset.theme ?? (dark.matches ? 'dark' : 'light');
const label = () => {
  const text = current() === 'dark' ? theme.dataset.light! : theme.dataset.dark!;
  theme.setAttribute('aria-label', text);
  theme.title = text;
};
theme.addEventListener('click', () => {
  const next = current() === 'dark' ? 'light' : 'dark', system = dark.matches ? 'dark' : 'light';
  const apply = () => {
    if (next === system) delete root.dataset.theme; else root.dataset.theme = next;
    label();
  };
  try { next === system ? localStorage.removeItem('theme') : localStorage.setItem('theme', next); } catch { /* sem armazenamento, vale só nesta página */ }
  if (!document.startViewTransition || calm.matches) return apply();
  root.classList.add('retheme');
  document.startViewTransition(apply).finished.finally(() => root.classList.remove('retheme'));
});
dark.addEventListener('change', label);
label();

/* Copiar o e-mail. Se o navegador negar, deixa o endereço selecionado. */
document.querySelectorAll<HTMLButtonElement>('.copy').forEach((button) => {
  const target = document.getElementById(button.getAttribute('aria-describedby')!)!;
  const status = button.nextElementSibling as HTMLElement;
  let timer = 0;
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(target.textContent!.trim());
      button.classList.add('did');
      status.textContent = button.dataset.copied!;
      clearTimeout(timer);
      timer = window.setTimeout(() => { button.classList.remove('did'); status.textContent = ''; }, 2000);
    } catch {
      getSelection()?.selectAllChildren(target);
    }
  });
});

/* Diagramas: desenham uma vez, ao entrar na tela. */
if (root.classList.contains('draw')) {
  const draw = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    draw.unobserve(e.target);
    e.target.classList.add('in');
    // Depois disso, girar a tela ou redimensionar não repete.
    setTimeout(() => e.target.classList.add('done'), 1800);
  }), { threshold: 0.15 });
  document.querySelectorAll('[data-fig]:not(.done)').forEach((f) => draw.observe(f));
}

export {};
