/**
 * Prints de revisão visual (modo demonstração, dados fictícios) — só para esta branch de revisão.
 * Uso: node .github/scripts/capture-review.js http://localhost:4173 review-prints
 * Cada passo é opcional: se um botão mudar de nome, o print daquele passo só não sai.
 */
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const base = process.argv[2] || 'http://localhost:4173';
const out = process.argv[3] || 'review-prints';
const BH = { latitude: -19.9245, longitude: -43.9352 };
fs.mkdirSync(out, { recursive: true });
const report = [];

async function tap(page, names, pause = 900) {
  for (const name of [].concat(names)) {
    for (const role of ['button', 'tab', 'radio', 'link']) {
      const loc = page.getByRole(role, { name, exact: true });
      const count = await loc.count();
      for (let i = 0; i < count; i += 1) {
        if (await loc.nth(i).isVisible()) {
          await loc.nth(i).click().catch(() => undefined);
          await page.waitForTimeout(pause);
          return true;
        }
      }
    }
  }
  return false;
}

async function run(scheme, width = 412, height = 892) {
  const browser = await chromium.launch();
  const context = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: 2,
    isMobile: width < 700,
    hasTouch: width < 700,
    colorScheme: scheme,
    locale: 'pt-BR',
    geolocation: BH,
    permissions: ['geolocation'],
  });
  await context.addInitScript(() => {
    localStorage.setItem('encontrame.app.onboardingComplete', '1');
    if (!sessionStorage.getItem('review-session')) {
      sessionStorage.setItem('review-session', '1');
      localStorage.setItem('encontrame.auth.accessToken', 'mock-access-token-login');
      localStorage.setItem('encontrame.auth.refreshToken', 'mock-refresh-token-login');
      localStorage.setItem('encontrame.auth.user', JSON.stringify({ id: 'mock-user-1', name: 'Maria (exemplo)', email: 'demo@encontra.me' }));
    }
  });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  const tag = `${scheme}-${width}`;
  const shot = async (name, wait = 1500, full = false) => {
    await page.waitForTimeout(wait);
    await page.screenshot({ path: path.join(out, `${tag}-${name}.png`), fullPage: full }).catch(() => undefined);
  };
  const go = async (route, name, wait = 2600, full = false) => {
    try {
      await page.goto(`${base}${route}`, { waitUntil: 'domcontentloaded' });
      await shot(name, wait, full);
    } catch (e) {
      errors.push(`${route}: ${e.message}`);
    }
  };

  await go('/inicio', '01-inicio', 3500);
  if (width < 700) {
    if (await tap(page, ['Menu'])) await shot('02-menu', 900);
    await page.goto(`${base}/inicio`, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(3000);
    if (await tap(page, ['Pedir ajuda'])) await shot('03-pedir-ajuda', 1200);
  }
  await go('/pessoa/p2', '04-pessoa', 3000, true);
  await go('/cadastrar-pessoa', '05-cadastro', 2600, true);
  await go('/aviso-seguranca', '06-aviso', 2600, true);
  await go('/grupo-chat', '07-grupo', 3000);
  await go('/configuracoes', '08-configuracoes', 2600, true);
  await go('/perfil', '09-perfil', 2600);
  await go('/alerta-emergencia', '10-alerta', 1800);
  await go('/sobre', '11-sobre', 2600, true);
  await go('/pessoas-desaparecidas', '12-lista', 3000);
  // Grupos de apoio (dados de demonstração em memória: sem recarregar a página entre os passos).
  await go('/grupos', '20-grupos', 2800, true);
  await go('/grupos/2', '21-grupo-pedir-entrada', 2600, true);
  if (await tap(page, ['Pedir para entrar'], 1500)) await shot('22-grupo-pedido-enviado', 600, true);
  await go('/grupos/novo', '23-grupo-novo', 2400, true);
  try {
    await page.getByPlaceholder('Ex.: Famílias do Barreiro').fill('Rede de Apoio — Região Leste de BH');
    await page.getByPlaceholder('Para quem é o grupo e como ele ajuda.').fill('Troca de informações e apoio entre famílias da região.');
    await tap(page, ['Famílias'], 300);
    await page.getByPlaceholder('Ex.: Belo Horizonte').fill('Belo Horizonte');
    await page.getByPlaceholder('Ex.: Barreiro').fill('Região Leste');
    await tap(page, ['Criar grupo'], 2500);
    await shot('24-grupo-criado-dono', 800, true);
    await page.getByPlaceholder('Escreva para o grupo').fill('Bem-vindos! Combinem aqui as ações de divulgação.');
    await tap(page, ['Publicar'], 1500);
    await shot('25-grupo-publicacao', 600, true);
    if (await tap(page, ['Participantes e pedidos'], 1800)) await shot('26-grupo-membros', 600, true);
  } catch (e) {
    errors.push(`grupo novo: ${e.message}`);
  }
  await go('/sofia-welcome', '13-sofia-boas-vindas', 2600);
  await go('/sofia-theme', '14-sofia-tema', 2400);
  // Escolhe outra cor da Sofia e confere se o resto do app continua com as cores institucionais.
  await tap(page, ['Lavanda suave', 'Azul sereno'], 1200);
  await shot('15-sofia-tema-lavanda', 600);
  await go('/chat', '16-sofia-chat', 3200);
  await go('/inicio', '17-inicio-depois-da-sofia', 3500);
  await go('/configuracoes', '18-config-depois-da-sofia', 2600);
  await go('/login', '19-login', 2400);

  report.push({ tag, errors: errors.slice(0, 20) });
  await browser.close();
}

(async () => {
  await run('light');
  await run('dark');
  await run('light', 1280, 860);
  fs.writeFileSync(path.join(out, 'relatorio.json'), JSON.stringify(report, null, 2));
})();
