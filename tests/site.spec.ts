import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { cases } from '../src/data/cases';
import { apps, gate, more, person, products, ui } from '../src/data/site';

const EN = '/work/voxi-jingle-spend-approval/';
const PT = '/pt/casos/aprovacao-de-gasto-voxi-jingle/';
const DIAGRAM = '/work/ai-lesson-pipeline/';
const pages = ['/', '/pt/', '/404.html', ...cases.flatMap((c) => [`/work/${c.slug.en}/`, `/pt/casos/${c.slug.pt}/`])];
const LIGHT = 'rgb(255, 255, 255)', DARK = 'rgb(17, 19, 21)';
const running = () => document.getAnimations().filter((a) => a.playState === 'running').length;

test('início em inglês', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('AI Engineer & Senior Software Engineer');
  for (const name of ['Work', 'Products', 'Open source', 'About', 'Experience', 'Writing', 'Contact'])
    await expect(page.getByRole('heading', { level: 2, name, exact: true })).toBeVisible();
  await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', 'https://aredes.me/');
});

test('início em português', async ({ page }) => {
  await page.goto('/pt/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'pt-BR');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('AI Engineer e Engenheiro de Software Sênior');
  for (const name of ['Casos', 'Produtos', 'Código aberto', 'Sobre', 'Trajetória', 'Textos', 'Contato'])
    await expect(page.getByRole('heading', { level: 2, name, exact: true })).toBeVisible();
  await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', 'https://aredes.me/pt/');
});

test('todo produto aparece com link e imagem, e o convite fica marcado', async ({ page }) => {
  for (const [path, l] of [['/', 'en'], ['/pt/', 'pt']] as const) {
    await page.goto(path);
    const tiles = page.locator('#products .tile');
    await expect(tiles).toHaveCount(products.length + more.length + apps.length);
    for (const p of [...products, ...more, ...apps]) {
      const tile = tiles.filter({ has: page.getByRole('heading', { name: p.name, exact: true }) });
      await expect(tile.getByRole('link', { name: p.name, exact: true })).toHaveAttribute('href', (l === 'en' && 'urlEn' in p && p.urlEn) || p.url);
      await expect(tile.getByRole('img', { name: p.alt[l] })).toBeAttached();
      await expect(tile.getByText(ui.invite[l])).toHaveCount('invite' in p ? 1 : 0);
    }
  }
});

test('troca de idioma leva à mesma página, nos dois sentidos', async ({ page }) => {
  await page.goto(EN);
  await page.getByRole('link', { name: 'Português' }).click();
  await expect(page).toHaveURL(PT);
  await page.getByRole('link', { name: 'English' }).click();
  await expect(page).toHaveURL(EN);
});

test('abre um caso pela lista e volta', async ({ page }) => {
  await page.goto('/pt/');
  await page.getByRole('link', { name: cases[1].title.pt }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(cases[1].title.pt);
  await expect(page.getByRole('img', { name: /sete papéis/ })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Post de 15/12/2026 no LinkedIn' })).toHaveAttribute('href', cases[1].post);
  await page.goBack();
  await expect(page).toHaveURL(/\/pt\/(#.*)?$/);
});

test('tema segue o sistema, troca no botão e guarda a escolha', async ({ page }) => {
  const body = page.locator('body');
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/');
  await expect(body).toHaveCSS('background-color', LIGHT);
  await page.getByRole('button', { name: 'Dark theme' }).click();
  await expect(body).toHaveCSS('background-color', DARK);
  await page.goto('/pt/');
  await expect(body).toHaveCSS('background-color', DARK);
  await page.getByRole('button', { name: 'Tema claro' }).click();
  await expect(body).toHaveCSS('background-color', LIGHT);
  expect(await page.evaluate(() => localStorage.getItem('theme'))).toBeNull();
  await page.emulateMedia({ colorScheme: 'dark' });
  await expect(body).toHaveCSS('background-color', DARK);
});

test.describe('portão de aprovação', () => {
  const open = async (page: Page, l: 'pt' | 'en' = 'pt') => {
    await page.goto(l === 'pt' ? '/pt/' : '/');
    const box = page.locator('.gate');
    const press = (key: 'approve' | 'asAgent' | 'generate' | 'change' | 'again') => box.getByRole('button', { name: gate[key][l], exact: true }).click();
    const expectStep = async (said: string, seal: string, request: string, reached: number) => {
      await expect(box.getByRole('status')).toHaveText(said);
      await expect(box.locator('[data-seal]')).toHaveText(seal);
      await expect(box.locator('[data-request]')).toHaveText(request);
      await expect(box.locator('.step.on')).toHaveCount(reached);
    };
    return { box, press, expectStep };
  };
  const v = (s: string, n: number) => s.replace('{v}', String(n));

  test('recusa o agente, aceita a pessoa e derruba a aprovação quando o pedido muda', async ({ page }) => {
    const { box, press, expectStep } = await open(page);
    await expectStep(gate.wait.pt, 'pendente', 'pedido v1', 3);
    await press('asAgent');
    await expectStep(gate.refused.pt, 'recusado', 'pedido v1', 3);
    await press('approve');
    await expectStep(v(gate.ok.pt, 1), 'aprovada', 'pedido v1', 3);
    await press('change');
    await expectStep(v(gate.lapsed.pt, 2), 'pendente', 'pedido v2', 3);
    await press('approve');
    await press('generate');
    await expectStep(gate.done.pt, 'aprovada', 'pedido v2', 4);
    await expect(box.getByRole('button')).toHaveCount(1);
    await press('again');
    await expectStep(gate.wait.pt, 'pendente', 'pedido v1', 3);
  });

  test('funciona pelo teclado, e um clique no meio do retorno vale na hora', async ({ page }) => {
    const { box, press, expectStep } = await open(page);
    await box.getByRole('button', { name: 'Aprovar', exact: true }).focus();
    await page.keyboard.press('Enter');
    await page.keyboard.press('Tab');
    await page.keyboard.press('Space');
    await expect(box).toHaveAttribute('data-back', '');
    await press('approve');
    await expect(box).not.toHaveAttribute('data-back');
    await page.waitForTimeout(1200);
    await expectStep(v(gate.ok.pt, 2), 'aprovada', 'pedido v2', 3);
    for (let i = 0; i < 12; i++) await box.getByRole('button')[i % 2 ? 'last' : 'first']().click();
    await expect.poll(() => page.evaluate(running)).toBe(0);
    await expect(box.locator('.step.on')).toHaveCount(3);
  });

  test('não muda de altura entre os estados', async ({ page }) => {
    for (const [width, l] of [[360, 'pt'], [360, 'en'], [390, 'pt'], [390, 'en'], [1280, 'pt'], [1280, 'en']] as const) {
      await page.setViewportSize({ width, height: 900 });
      const { box, press } = await open(page, l);
      const height = () => box.evaluate((e) => (e as HTMLElement).offsetHeight);
      const first = await height();
      for (const key of ['asAgent', 'approve', 'change', 'approve', 'generate', 'again'] as const) {
        await press(key);
        expect(await height(), `${l}, ${width}px, ${key}`).toBe(first);
      }
    }
  });
});

test('menu acompanha a rolagem e a seção não fica atrás do cabeçalho', async ({ page }) => {
  for (const width of [390, 1280]) {
    await page.setViewportSize({ width, height: 800 });
    await page.goto('/');
    const nav = page.getByRole('navigation', { name: 'Main' });
    for (const [name, id] of [['Products', 'products'], ['Contact', 'contact'], ['Work', 'work']]) {
      await nav.getByRole('link', { name }).click();
      await expect(nav.locator('[aria-current]')).toHaveText(name);
      const gap = await page.evaluate((x) => {
        const box = document.querySelector(`#${x} > :last-child`)!.getBoundingClientRect();
        return box.top - document.querySelector('.top')!.getBoundingClientRect().bottom;
      }, id);
      expect(gap, `${width}px, ${id}`).toBeGreaterThan(0);
    }
  }
});

test('trocar de idioma no meio da página mantém a seção', async ({ page }) => {
  await page.goto('/#oss');
  await expect(page.getByRole('link', { name: 'Português' })).toHaveJSProperty('hash', '#oss');
  await page.getByRole('link', { name: 'Português' }).click();
  await expect(page).toHaveURL('/pt/#oss');
});

test('copiar o e-mail confirma e volta ao estado inicial', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/pt/');
  const status = page.locator('.copy + [role=status]');
  await page.getByRole('button', { name: 'Copiar' }).click();
  await expect(status).toHaveText('Copiado');
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(person.email);
  await expect(status).toHaveText('', { timeout: 4000 });
});

test('movimento reduzido mostra tudo pronto', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(DIAGRAM);
  expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
  const hidden = await page.locator('.fig .fd').evaluateAll((els) => els.filter((e) => getComputedStyle(e).opacity !== '1').length);
  expect(hidden).toBe(0);
  await page.goto(PT);
  await expect(page.locator('.step.on')).toHaveCount(3);
  for (const name of [gate.asAgent.pt, gate.approve.pt, gate.change.pt]) await page.locator('.gate').getByRole('button', { name, exact: true }).click();
  await expect(page.locator('.step.on')).toHaveCount(3);
  expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
});

test('diagrama se desenha uma vez, só com transform e opacity', async ({ page }) => {
  await page.goto(DIAGRAM);
  const props = await page.evaluate(() => [...new Set(document.getAnimations().flatMap((a) => (a.effect as KeyframeEffect).getKeyframes().flatMap((k) => Object.keys(k))))]);
  expect(props.length).toBeGreaterThan(0);
  expect(props.filter((p) => !['offset', 'computedOffset', 'easing', 'composite', 'transform', 'opacity'].includes(p))).toEqual([]);
  await expect(page.locator('.fig')).toHaveClass(/done/);
  await page.setViewportSize({ width: 390, height: 844 });
  await expect.poll(() => page.evaluate(running)).toBe(0);
});

test('na troca de página, só o caso acionado é compartilhado', async ({ page }) => {
  await page.addInitScript(() => addEventListener('pagereveal', (e) => {
    (e as any).viewTransition?.ready.then(() => {
      (window as any).groups = [...new Set(document.getAnimations().map((a) => (a.effect as KeyframeEffect).pseudoElement).filter((p) => p?.includes('group')))].sort();
    });
  }));
  const groups = () => page.evaluate(() => (window as any).groups?.map((g: string) => g.match(/\((.+)\)/)![1]));
  await page.goto('/pt/');
  await page.locator('#work .case a').nth(2).click();
  await expect.poll(groups).toEqual(['case-fig', 'case-title', 'root', 'site-top']);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/pt/');
  await page.locator('#work .case a').nth(2).click();
  await expect.poll(groups).toEqual(['case-title', 'root', 'site-top']);
});

test.describe('sem JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('conteúdo, passos e diagrama aparecem; o que depende de script some', async ({ page }) => {
    await page.goto(PT);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(page.locator('.step')).toHaveCount(4);
    await expect(page.locator('.gate-sub')).toContainText('a aprovação cai');
    await expect(page.getByRole('button')).toHaveCount(0);
    await page.goto(DIAGRAM);
    await expect(page.getByRole('img', { name: /seven roles/ })).toBeVisible();
    await expect(page.locator('.wide .fd').last()).toHaveCSS('opacity', '1');
  });
});

test('página inexistente devolve 404 com saída nos dois idiomas', async ({ page }) => {
  expect((await page.goto('/nao-existe/'))?.status()).toBe(404);
  await expect(page.getByRole('link', { name: 'Ir para o início' })).toBeVisible();
});

for (const path of pages) {
  test(`${path}: axe, terceiros, console e rolagem horizontal`, async ({ page }, info) => {
    const problems: string[] = [];
    page.on('request', (r) => { if (!r.url().startsWith('http://localhost') && !r.url().startsWith('data:')) problems.push(r.url()); });
    page.on('console', (m) => { if (m.type() === 'error') problems.push(m.text()); });
    page.on('pageerror', (e) => problems.push(e.message));
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(path);
    for (const colorScheme of ['light', 'dark'] as const) {
      await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
      for (const width of [390, 1280]) {
        await page.setViewportSize({ width, height: 900 });
        const { violations } = await new AxeBuilder({ page }).analyze();
        await info.attach(`axe-${colorScheme}-${width}`, { body: JSON.stringify(violations), contentType: 'application/json' });
        expect(violations.map((v) => `${v.impact} ${v.id} ${v.nodes[0].target}`)).toEqual([]);
      }
    }
    for (const width of [360, 768, 1280, 1728]) {
      await page.setViewportSize({ width, height: 900 });
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), `${width}px`).toBeLessThanOrEqual(0);
    }
    expect(problems).toEqual([]);
  });
}
