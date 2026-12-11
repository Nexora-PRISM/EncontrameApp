/**
 * Prints de revisão das telas do ecossistema comercial (modo demonstração, dados fictícios).
 * Só desta branch de revisão; não faz parte do app.
 * Uso: node .github/scripts/capture-comercial.js <url-base> <pasta>
 */
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const base = process.argv[2] || 'http://localhost:4173';
const out = process.argv[3] || 'review-prints';
fs.mkdirSync(out, { recursive: true });

async function shot(page, name, wait = 1200) {
  await page.waitForTimeout(wait);
  await page.screenshot({ path: path.join(out, `${name}.png`) });
  console.log(`print: ${name}`);
}

async function tapRole(page, role, name) {
  const items = page.getByRole(role, { name });
  const count = await items.count();
  for (let index = 0; index < count; index += 1) {
    if (await items.nth(index).isVisible()) {
      await items.nth(index).click();
      return true;
    }
  }
  return false;
}

async function scroll(page, dy) {
  await page.mouse.move(206, 500);
  await page.mouse.wheel(0, dy);
}

async function run(scheme, width) {
  const browser = await chromium.launch();
  const context = await browser.newContext({
    viewport: { width, height: 892 },
    colorScheme: scheme,
    locale: 'pt-BR',
    geolocation: { latitude: -19.9245, longitude: -43.9352 },
    permissions: ['geolocation'],
  });
  await context.addInitScript(() => {
    if (!sessionStorage.getItem('review-session')) {
      sessionStorage.setItem('review-session', '1');
      localStorage.setItem('encontrame.auth.accessToken', 'mock-access-token-login');
      localStorage.setItem('encontrame.auth.refreshToken', 'mock-refresh-token-login');
      localStorage.setItem('encontrame.auth.user', JSON.stringify({ id: 'mock-user-1', name: 'Usuário Mock', email: 'demo@encontra.me' }));
    }
  });
  const page = await context.newPage();
  page.on('pageerror', (error) => console.log(`[${scheme}] erro na página: ${error.message}`));
  const p = `${scheme}-${width}`;
  const go = async (route) => page.goto(`${base}${route}`, { waitUntil: 'domcontentloaded' });
  try {
    await go('/empresas');
    await shot(page, `${p}-01-empresas`, 2500);
    if (width > 600) return;
    await scroll(page, 600);
    await shot(page, `${p}-02-empresas-rolado`);
    await scroll(page, 900);
    await shot(page, `${p}-03-empresas-enquete`);
    await go('/empresas');
    await page.waitForTimeout(2000);
    if (await tapRole(page, 'button', /^Abrir story/)) await shot(page, `${p}-04-story`);
    await page.keyboard.press('Escape').catch(() => undefined);
    await go('/empresas');
    await page.waitForTimeout(2000);
    if (await tapRole(page, 'button', 'Mais opções do anúncio')) await shot(page, `${p}-05-opcoes-anuncio`);
    await go('/empresas/c1');
    await shot(page, `${p}-06-empresa`, 2000);
    await scroll(page, 700);
    await shot(page, `${p}-07-empresa-rolado`);
    await go('/beneficios');
    await shot(page, `${p}-08-beneficios`, 2000);
    if (await tapRole(page, 'button', 'Ver regras')) await shot(page, `${p}-09-beneficio-regras`);
    await go('/empresas/locais');
    await shot(page, `${p}-10-locais`, 2000);
    await go('/impacto');
    await shot(page, `${p}-11-impacto`, 2000);
    await go('/parceiros');
    await shot(page, `${p}-12-parceiros`, 2000);
    await scroll(page, 900);
    await shot(page, `${p}-13-parceiros-proposta`);
    await go('/configuracoes-e-atividades');
    await shot(page, `${p}-14-configuracoes-e-atividades`, 2000);
    await go('/empresas/painel');
    await shot(page, `${p}-15-portal`, 2000);
    await scroll(page, 900);
    await shot(page, `${p}-16-portal-rolado`);
    await go('/empresas/painel/nova');
    await shot(page, `${p}-17-nova-campanha`, 2000);
    await go('/equipe/comercial');
    await shot(page, `${p}-18-equipe-comercial`, 2500);
    if (await tapRole(page, 'button', 'Campanhas')) await shot(page, `${p}-19-equipe-campanhas`);
    await go('/inicio');
    await page.waitForTimeout(3000);
    for (const name of ['Pular', 'Começar a usar', 'Quero só explorar o mapa']) await tapRole(page, 'button', name);
    if (await tapRole(page, 'button', 'Menu')) {
      await scroll(page, 900);
      await shot(page, `${p}-20-menu`);
    }
  } catch (error) {
    console.log(`[${p}] parou: ${error.message}`);
    await page.screenshot({ path: path.join(out, `${p}-99-erro.png`) }).catch(() => undefined);
  } finally {
    await browser.close();
  }
}

(async () => {
  await run('light', 412);
  await run('dark', 412);
  await run('light', 1280);
})();
