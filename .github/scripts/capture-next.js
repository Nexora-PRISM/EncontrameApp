/**
 * Prints de revisão do Encontra-me NEXT e das pendências do comercial (modo demonstração, dados fictícios).
 * Só desta branch de revisão; não faz parte do app.
 * Uso: node .github/scripts/capture-next.js <url-base> <pasta>
 */
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const base = process.argv[2] || 'http://localhost:4173';
const out = process.argv[3] || 'review-prints';
fs.mkdirSync(out, { recursive: true });

// Imagens geradas para o teste (não são marcas nem documentos reais).
const LOGO = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAIAAAAlC+aJAAAAb0lEQVR42u3asQnAIBBAUZWM4AgprB0ntWM5UyZwmEyQwoAE4f3+4B5ceTGXK+xcCpsHAAAAAAAAAAAA8F/H7MBo9+qdzl6dEAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAe9HDEwAAAAAAAAAAAMDXHgW2BK3yg0BtAAAAAElFTkSuQmCC', 'base64');
const DOC = Buffer.from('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', 'base64');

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

async function tapText(page, text) {
  const item = page.getByText(text, { exact: true }).first();
  if (await item.isVisible().catch(() => false)) {
    await item.click();
    return true;
  }
  return false;
}

async function scroll(page, dy) {
  await page.mouse.move(206, 500);
  await page.mouse.wheel(0, dy);
}

async function upload(page, buttonName, file, nth = 0) {
  const buttons = page.getByRole('button', { name: buttonName });
  if ((await buttons.count()) <= nth) return false;
  const [chooser] = await Promise.all([page.waitForEvent('filechooser', { timeout: 8000 }), buttons.nth(nth).click()]);
  await chooser.setFiles(file);
  await page.waitForTimeout(900);
  return true;
}

async function fill(page, label, value) {
  const field = page.getByLabel(label).first();
  await field.fill(value);
}

/** Navega sem recarregar (o estado da demonstração fica só na memória da página). */
async function navigate(page, route) {
  await page.evaluate((target) => {
    window.history.pushState({}, '', target);
    window.dispatchEvent(new PopStateEvent('popstate', { state: {} }));
  }, route);
  await page.waitForTimeout(1500);
}

async function step(label, fn) {
  try {
    await fn();
  } catch (error) {
    console.log(`passo "${label}" parou: ${error.message.split('\n')[0]}`);
  }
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
  page.on('dialog', (dialog) => {
    console.log(`[${scheme}-${width}] aviso: ${dialog.message().replace(/\n+/g, ' | ')}`);
    void dialog.accept();
  });
  const p = `${scheme}-${width}`;
  const go = async (route, wait = 2200) => {
    await page.goto(`${base}${route}`, { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(wait);
  };

  // NEXT: hub e as cinco demonstrações.
  await step('hub', async () => {
    await go('/novidades-next');
    await shot(page, `${p}-01-next-hub`, 300);
  });
  await step('central', async () => {
    await go('/central-alertas');
    await shot(page, `${p}-02-central-avisos`, 300);
    if (width > 600) return;
    await tapRole(page, 'button', 'Preferências');
    await shot(page, `${p}-03-central-preferencias`);
    await tapRole(page, 'radio', 'Cidade e bairro').catch(() => false);
    await scroll(page, 700);
    await shot(page, `${p}-04-central-preferencias-rolado`);
  });
  await step('painel da família', async () => {
    await go('/meus-casos');
    await shot(page, `${p}-05-meus-casos`, 300);
    await go('/meus-casos/g1');
    await shot(page, `${p}-06-painel-caso`, 300);
    if (width > 600) return;
    await scroll(page, 800);
    await shot(page, `${p}-07-painel-caso-rolado`);
    await tapRole(page, 'radio', 'Corrigir uma informação');
    await fill(page, 'Conte para a equipe', 'A altura no cadastro está errada (exemplo).');
    await tapRole(page, 'button', 'Enviar pedido');
    await scroll(page, 900);
    await shot(page, `${p}-08-painel-pedido`, 1500);
  });
  await step('mapa inteligente', async () => {
    await go('/mapa-inteligente', 3500);
    await shot(page, `${p}-09-mapa-inteligente`, 300);
    if (width > 600) return;
    await tapRole(page, 'radio', 'Relevo').catch(() => false);
    await scroll(page, 500);
    await shot(page, `${p}-10-mapa-camadas`, 2000);
  });
  await step('assistente', async () => {
    await go('/assistente');
    await shot(page, `${p}-11-assistente`, 300);
    if (width > 600) return;
    await tapText(page, 'Como comunicar um desaparecimento?');
    await page.waitForTimeout(900);
    await page.getByLabel('Sua pergunta').fill('Será que é ela na foto?');
    await page.keyboard.press('Enter');
    await shot(page, `${p}-12-assistente-conversa`, 1500);
  });
  await step('transparência', async () => {
    await go('/transparencia');
    await shot(page, `${p}-13-transparencia`, 300);
    if (width > 600) return;
    await scroll(page, 900);
    await shot(page, `${p}-14-transparencia-rolado`);
  });

  // Instagram: Sobre e rodapé do menu.
  await step('sobre', async () => {
    await go('/sobre');
    await scroll(page, 900);
    await shot(page, `${p}-15-sobre-instagram`);
  });
  await step('menu', async () => {
    await go('/inicio', 3000);
    for (const name of ['Pular', 'Começar a usar', 'Quero só explorar o mapa']) await tapRole(page, 'button', name);
    if (await tapRole(page, 'button', 'Menu')) {
      await scroll(page, 600);
      await shot(page, `${p}-16-menu-novidades`);
      await scroll(page, 2000);
      await shot(page, `${p}-17-menu-rodape`);
    }
  });

  if (width > 600) {
    await browser.close();
    return;
  }

  // Comercial: "Perto de você" no mapa.
  await step('locais', async () => {
    await go('/empresas/locais');
    await tapRole(page, 'button', 'Mapa');
    await shot(page, `${p}-18-locais-mapa`, 2500);
  });

  // Comercial: cadastro, documentos, envio, equipe e benefício (tudo numa página só: o estado é da memória).
  await step('portal: cadastro', async () => {
    await go('/empresas/painel');
    await fill(page, 'Nome fantasia, obrigatório', 'Empresa Exemplo (DEMONSTRAÇÃO)');
    await fill(page, 'Razão social, obrigatório', 'Empresa Exemplo Ltda.');
    await fill(page, 'CNPJ, obrigatório', '11222333000181');
    await fill(page, 'Endereço, obrigatório', 'Rua Exemplo, 100 - Belo Horizonte');
    await tapRole(page, 'button', 'Serviços').catch(() => false);
    await fill(page, 'Descrição', 'Empresa fictícia criada só para os prints de revisão.').catch(() => undefined);
    await fill(page, 'Nome do responsável, obrigatório', 'Pessoa Responsável (exemplo)');
    await fill(page, 'E-mail da empresa, obrigatório', 'contato@empresa-exemplo.com.br');
    await fill(page, 'Telefone com DDD, obrigatório', '31333344444');
    await upload(page, 'Enviar logotipo', { name: 'logo.png', mimeType: 'image/png', buffer: LOGO });
    await tapRole(page, 'button', 'Salvar cadastro');
    await page.waitForTimeout(1500);
    await shot(page, `${p}-19-portal-salvo`, 300);
  });
  await step('portal: documentos', async () => {
    await tapRole(page, 'button', 'Empresa');
    await page.waitForTimeout(800);
    await page.getByText('Documentos de verificação').first().scrollIntoViewIfNeeded();
    await shot(page, `${p}-20-documentos-antes`, 500);
    await tapRole(page, 'button', 'Enviar para verificação');
    await page.waitForTimeout(1200);
    // Depois do primeiro envio, o botão do cartão vira "Enviado": o documento do responsável passa a ser o 2º "Enviar".
    await upload(page, 'Enviar', { name: 'cartao-cnpj.png', mimeType: 'image/png', buffer: DOC }, 0);
    await upload(page, 'Enviar', { name: 'documento.png', mimeType: 'image/png', buffer: DOC }, 1);
    await page.getByText('Documentos de verificação').first().scrollIntoViewIfNeeded();
    await shot(page, `${p}-21-documentos-enviados`, 500);
    await tapRole(page, 'button', 'Enviar para verificação');
    await page.waitForTimeout(1500);
  });
  await step('portal: equipe', async () => {
    await tapRole(page, 'button', 'Plano');
    await page.waitForTimeout(800);
    await fill(page, 'E-mail da pessoa', 'editor@empresa-exemplo.com.br');
    await tapRole(page, 'button', 'Editor').catch(() => false);
    await tapRole(page, 'button', 'Convidar');
    await page.waitForTimeout(1200);
    await page.getByText('Equipe da empresa').first().scrollIntoViewIfNeeded();
    await shot(page, `${p}-22-equipe`, 500);
  });
  await step('portal: benefícios (antes da verificação)', async () => {
    await tapRole(page, 'button', 'Benefícios');
    await shot(page, `${p}-23-beneficios-bloqueado`);
  });
  await step('admin: aprovar empresa e ver benefícios', async () => {
    await navigate(page, '/equipe/comercial');
    await shot(page, `${p}-24-admin`, 800);
    const card = page
      .locator('div')
      .filter({ hasText: 'Empresa Exemplo (DEMONSTRAÇÃO)' })
      .filter({ has: page.getByRole('button', { name: 'Aprovar' }) })
      .last();
    await card.getByRole('button', { name: 'Aprovar' }).first().click();
    await page.waitForTimeout(1200);
    await shot(page, `${p}-25-admin-aprovado`, 500);
    await navigate(page, '/empresas/painel');
    await tapRole(page, 'button', 'Benefícios');
    await page.waitForTimeout(800);
    await fill(page, 'Título, obrigatório', '10% em qualquer serviço (exemplo)');
    await fill(page, 'Regras e como usar, obrigatório', 'Mostre o app no balcão. Um uso por pessoa. Oferta de demonstração.');
    await fill(page, 'Desconto (%), obrigatório', '10').catch(() => undefined);
    await tapRole(page, 'button', 'Enviar para análise');
    await page.waitForTimeout(1500);
    await shot(page, `${p}-26-beneficio-em-analise`, 300);
    await navigate(page, '/equipe/comercial');
    await tapRole(page, 'button', 'Benefícios');
    await shot(page, `${p}-27-admin-beneficios`, 1200);
    const benefitCard = page
      .locator('div')
      .filter({ hasText: '10% em qualquer serviço (exemplo)' })
      .filter({ has: page.getByRole('button', { name: 'Aprovar' }) })
      .last();
    await benefitCard.getByRole('button', { name: 'Aprovar' }).first().click();
    await page.waitForTimeout(1200);
    await shot(page, `${p}-28-admin-beneficio-aprovado`, 300);
    await navigate(page, '/beneficios');
    await shot(page, `${p}-29-beneficios-publico`, 1200);
  });
  await browser.close();
}

(async () => {
  await run('light', 412);
  await run('dark', 412);
  await run('light', 1280);
})();
