/**
 * Portão de aprovação. O estado muda na hora; o movimento só acompanha.
 * Por isso dá para clicar no meio de uma animação sem esperar nem perder o clique.
 */
type Phase = 'wait' | 'ok' | 'done';
const EASE = 'cubic-bezier(0.2, 0.7, 0.2, 1)';
const GO = 320; // tempo de um trecho, na ida
const BACK = 520; // tempo do retorno ao início
const calm = matchMedia('(prefers-reduced-motion: reduce)');

document.querySelectorAll<HTMLElement>('[data-gate]').forEach((root) => {
  const copy = JSON.parse(root.dataset.copy!) as Record<string, string>;
  const steps = [...root.querySelectorAll<HTMLElement>('.step')];
  const [main, other] = root.querySelectorAll<HTMLButtonElement>('.btn');
  const pick = (s: string) => root.querySelector<HTMLElement>(s)!;
  const say = pick('.say'), request = pick('[data-request]'), seal = pick('[data-seal]');
  const dot = pick('.key .dot');
  let phase: Phase = 'wait', version = 1, at = 0, timer = 0;

  const text = (key: string) => copy[key].replace('{v}', String(version));
  const write = (el: HTMLElement, value: string) => {
    if (el.textContent === value) return;
    el.textContent = value;
    if (!calm.matches) el.animate([{ opacity: 0, transform: 'translateY(3px)' }, { opacity: 1, transform: 'none' }], { duration: 200, easing: EASE });
  };
  /** Leva o trilho até a etapa `to`. Na ida, um trecho por vez; na volta, do mais distante para o mais perto. */
  const flow = (to: number) => {
    const from = at;
    at = to;
    steps.forEach((step, i) => {
      const wait = to > from ? (i - from) * GO : (from - i - 1) * (BACK / 4);
      step.style.setProperty('--wait', `${Math.max(0, wait)}ms`);
      step.classList.toggle('on', i <= to);
      step.classList.toggle('out', i < to);
    });
  };
  const paint = (message: string) => {
    root.dataset.phase = phase;
    write(say, text(message));
    write(request, text('request'));
    write(seal, text(phase !== 'wait' ? 'seal' : message === 'refused' ? 'denied' : 'pending'));
    main.textContent = text(phase === 'wait' ? 'approve' : phase === 'ok' ? 'generate' : 'again');
    other.textContent = text(phase === 'ok' ? 'change' : 'asAgent');
    other.style.visibility = phase === 'done' ? 'hidden' : '';
  };
  /** Encerra um retorno pela metade, para o clique valer na hora. */
  const settle = () => {
    clearTimeout(timer);
    delete root.dataset.back;
  };
  const rewind = (message: string) => {
    phase = 'wait';
    paint(message);
    flow(0);
    // Com movimento reduzido, o caminho de volta fica marcado até a próxima ação.
    if (calm.matches) return flow(2);
    timer = window.setTimeout(() => { settle(); flow(2); }, BACK + 160);
  };

  main.addEventListener('click', () => {
    settle();
    if (phase === 'wait') { phase = 'ok'; paint('ok'); flow(2); }
    else if (phase === 'ok') { phase = 'done'; paint('done'); flow(3); }
    else { version = 1; rewind('wait'); }
  });
  other.addEventListener('click', () => {
    settle();
    if (phase === 'ok') {
      version += 1;
      root.dataset.back = '';
      return rewind('lapsed');
    }
    // O agente tenta aprovar e o portão nega. O pedido não sai do lugar.
    flow(2);
    paint('refused');
    if (calm.matches) return;
    dot.getAnimations().forEach((a) => a.cancel());
    dot.animate([0, -5, 4, -3, 2, 0].map((x) => ({ transform: `translateX(${x}px)` })), { duration: 380, easing: 'ease-out' });
  });

  // A primeira passagem começa quando o trilho aparece na tela.
  if (calm.matches || !('IntersectionObserver' in window)) return flow(2);
  const seen = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    seen.disconnect();
    if (at === 0 && phase === 'wait') flow(2);
  }, { threshold: 0.35 });
  seen.observe(pick('.steps'));
});
