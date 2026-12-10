/**
 * Grava as cenas do vídeo tutorial do Encontra-me no build web de demonstração (dados fictícios).
 * Uso (GitHub Actions): node .github/scripts/record-tutorial.js http://localhost:4173 video-tutorial
 *
 * Não faz parte do app e não acessa serviço externo: tudo roda no modo de demonstração.
 * Cada cena vira um .webm separado, com um print no fim e as marcas de tempo em cenas.json.
 * Cada passo é opcional: se um botão mudar de nome, a cena segue sem ele e o nome fica registrado.
 */
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const base = process.argv[2] || 'http://localhost:4173';
const out = process.argv[3] || 'video-tutorial';
const BH = { latitude: -19.9245, longitude: -43.9352 };
fs.mkdirSync(path.join(out, 'raw'), { recursive: true });
fs.mkdirSync(path.join(out, 'prints'), { recursive: true });

const log = { base, scenes: [] };

/** Toque visível (círculo laranja) e sessão fictícia do modo de demonstração. */
function initScript() {
  if (!localStorage.getItem('encontrame.auth.accessToken')) {
    localStorage.setItem('encontrame.auth.accessToken', 'mock-access-token-login');
    localStorage.setItem('encontrame.auth.refreshToken', 'mock-refresh-token-login');
    localStorage.setItem('encontrame.auth.user', JSON.stringify({ id: 'mock-user-1', name: 'Maria (exemplo)', email: 'demo@encontra.me' }));
  }
  const ripple = (x, y) => {
    const dot = document.createElement('div');
    dot.style.cssText = `position:fixed;left:${x - 22}px;top:${y - 22}px;width:44px;height:44px;border-radius:50%;` +
      'background:rgba(232,104,26,.35);border:3px solid rgba(232,104,26,.9);z-index:2147483647;pointer-events:none;' +
      'transition:transform .5s ease-out,opacity .5s ease-out;transform:scale(.6);opacity:1';
    document.documentElement.appendChild(dot);
    requestAnimationFrame(() => { dot.style.transform = 'scale(1.4)'; dot.style.opacity = '0'; });
    setTimeout(() => dot.remove(), 700);
  };
  window.addEventListener('pointerdown', (e) => ripple(e.clientX, e.clientY), true);
  // Sem chave do Google Maps na gravação: esconde só o aviso técnico, o fundo neutro do mapa continua.
  const hideHint = () => {
    for (const el of document.querySelectorAll('div,span')) {
      if (el.childElementCount === 0 && /EXPO_PUBLIC_GOOGLE_MAPS_WEB_API_KEY|Não foi possível carregar o mapa/.test(el.textContent || '')) {
        el.style.visibility = 'hidden';
      }
    }
  };
  new MutationObserver(hideHint).observe(document, { childList: true, subtree: true });
}

async function visibleButtons(page) {
  return page.evaluate(() => {
    const seen = new Set();
    for (const el of document.querySelectorAll('[role=button],button,[role=tab],[role=radio],[role=switch],[role=checkbox],a,input,textarea')) {
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0 || r.bottom < 0 || r.top > innerHeight) continue;
      const name = (el.getAttribute('aria-label') || el.getAttribute('placeholder') || el.innerText || '').trim().replace(/\s+/g, ' ').slice(0, 80);
      if (name) seen.add(`${el.getAttribute('role') || el.tagName.toLowerCase()}: ${name}`);
    }
    return [...seen];
  }).catch(() => []);
}

async function scene(browser, name, state, fn) {
  const context = await browser.newContext({
    viewport: { width: 412, height: 892 },
    deviceScaleFactor: 2,
    isMobile: true,
    hasTouch: true,
    colorScheme: 'light',
    locale: 'pt-BR',
    geolocation: BH,
    permissions: ['geolocation'],
    storageState: state,
    recordVideo: { dir: path.join(out, 'tmp'), size: { width: 824, height: 1784 } },
  });
  await context.addInitScript(initScript);
  const page = await context.newPage();
  const t0 = Date.now();
  const info = { name, marks: [], missing: [], errors: [], screens: [] };
  page.on('pageerror', (e) => info.errors.push(e.message.slice(0, 200)));
  const h = {
    page,
    mark: (label) => info.marks.push({ label, ms: Date.now() - t0 }),
    wait: (ms) => page.waitForTimeout(ms),
    async tap(names, pause = 1200) {
      for (const n of [].concat(names)) {
        for (const role of ['button', 'tab', 'radio', 'link', 'switch', 'checkbox']) {
          const loc = page.getByRole(role, { name: n, exact: true });
          const count = await loc.count();
          for (let i = 0; i < count; i += 1) {
            if (await loc.nth(i).isVisible()) {
              await loc.nth(i).scrollIntoViewIfNeeded().catch(() => undefined);
              await page.waitForTimeout(350);
              await loc.nth(i).click();
              await page.waitForTimeout(pause);
              return true;
            }
          }
        }
        const text = page.getByText(n, { exact: true });
        if ((await text.count()) > 0 && (await text.first().isVisible())) {
          await text.first().click();
          await page.waitForTimeout(pause);
          return true;
        }
      }
      info.missing.push([].concat(names).join(' | '));
      return false;
    },
    async type(locator, text) {
      try {
        await locator.scrollIntoViewIfNeeded();
        await locator.click();
        await locator.pressSequentially(text, { delay: 55 });
        await page.waitForTimeout(700);
        return true;
      } catch (e) {
        info.missing.push(`digitar: ${text.slice(0, 30)} (${e.message.slice(0, 60)})`);
        return false;
      }
    },
    async scroll(px = 1600, step = 160, pause = 260) {
      await page.mouse.move(206, 520);
      for (let y = 0; y < px; y += step) {
        await page.mouse.wheel(0, step);
        await page.waitForTimeout(pause);
      }
    },
    async snap(label) {
      const file = `${name}-${label}.png`;
      await page.screenshot({ path: path.join(out, 'prints', file) }).catch(() => undefined);
      info.screens.push({ label, ms: Date.now() - t0, buttons: await visibleButtons(page) });
    },
  };
  try {
    await fn(h);
  } catch (e) {
    info.errors.push(`cena parou: ${e.message.slice(0, 200)}`);
    await h.snap('erro');
  }
  const newState = await context.storageState();
  const video = page.video();
  await context.close();
  if (video) fs.renameSync(await video.path(), path.join(out, 'raw', `${name}.webm`));
  info.durationMs = Date.now() - t0;
  log.scenes.push(info);
  console.log(`${name}: ${info.marks.length} marcas, faltou: ${info.missing.join('; ') || 'nada'}, erros: ${info.errors.length}`);
  return newState;
}

(async () => {
  const browser = await chromium.launch();
  let state;
  try {
    // 1. Abertura e passo a passo (primeiro uso).
    state = await scene(browser, '01-abertura', undefined, async (h) => {
      await h.page.goto(`${base}/inicio`, { waitUntil: 'domcontentloaded' });
      h.mark('abertura');
      await h.wait(3500);
      await h.snap('passo-a-passo');
      h.mark('passo-a-passo');
      for (let i = 0; i < 7; i += 1) {
        if (!(await h.tap(['Começar o passo a passo', 'Próximo', 'Continuar'], 2200))) break;
      }
      await h.tap(['Começar a usar', 'Pular', 'Quero só explorar o mapa'], 2500);
      h.mark('inicio');
      await h.snap('inicio');
    });

    // 2. Tela inicial: alertas, filtros por idade, menu.
    await scene(browser, '02-inicio', state, async (h) => {
      await h.page.goto(`${base}/inicio`, { waitUntil: 'domcontentloaded' });
      await h.wait(3500);
      await h.tap(['Pular', 'Começar a usar'], 1500);
      h.mark('inicio');
      await h.snap('inicio');
      await h.tap(['Crianças e adolescentes', 'Crianças'], 2200);
      h.mark('filtro');
      await h.snap('filtro');
      await h.tap(['Todos'], 1500);
      await h.tap(['Menu', 'Abrir menu'], 2500);
      h.mark('menu');
      await h.snap('menu');
      await h.wait(2500);
    });

    // 3. Um caso: detalhe, como ajudar e divulgar.
    await scene(browser, '03-caso', state, async (h) => {
      await h.page.goto(`${base}/pessoa/p2`, { waitUntil: 'domcontentloaded' });
      await h.wait(3500);
      h.mark('caso');
      await h.snap('topo');
      await h.scroll(1400, 140, 380);
      h.mark('rolagem');
      await h.snap('meio');
      await h.scroll(1600, 160, 380);
      h.mark('fim');
      await h.snap('fim');
    });

    // 4. Cartaz digital com QR Code.
    await scene(browser, '04-cartaz', state, async (h) => {
      await h.page.goto(`${base}/pessoa/p2/cartaz`, { waitUntil: 'domcontentloaded' });
      await h.wait(3500);
      h.mark('cartaz');
      await h.snap('cartaz');
      await h.scroll(1200, 150, 400);
      await h.snap('cartaz-fim');
    });

    // 5. Relato "Vi essa pessoa por perto".
    await scene(browser, '05-relato', state, async (h) => {
      await h.page.goto(`${base}/pessoa/p2`, { waitUntil: 'domcontentloaded' });
      await h.wait(3000);
      await h.tap(['Vi essa pessoa por perto', 'Registrar avistamento'], 2500);
      h.mark('formulario');
      await h.snap('formulario');
      await h.type(h.page.getByPlaceholder('Ex.: estava sentada no ponto de ônibus e parecia confusa.').first(), 'Estava sentada no ponto de ônibus, parecia perdida.');
      await h.type(h.page.getByPlaceholder('Ex.: casaco azul e calça jeans').first(), 'Casaco azul e calça jeans');
      await h.type(h.page.getByPlaceholder('Ex.: em frente à farmácia').first(), 'Em frente à farmácia');
      h.mark('preenchido');
      await h.snap('preenchido');
      await h.scroll(900, 150, 350);
      await h.tap(['Usar minha localização'], 2000);
      await h.tap(['Enviar relato'], 3500);
      h.mark('enviado');
      await h.snap('enviado');
    });

    // 6. Cadastro de uma pessoa desaparecida (sem enviar).
    await scene(browser, '06-cadastro', state, async (h) => {
      await h.page.goto(`${base}/cadastrar-pessoa`, { waitUntil: 'domcontentloaded' });
      await h.wait(3500);
      h.mark('cadastro');
      await h.snap('topo');
      const name = h.page.getByLabel(/Nome/).first();
      await h.type(name, 'Pessoa de Exemplo');
      h.mark('preenchendo');
      for (let i = 0; i < 5; i += 1) {
        await h.scroll(700, 140, 380);
        await h.snap(`parte-${i + 1}`);
      }
      h.mark('fim');
    });

    // 7. Pedir ajuda: os números de emergência.
    await scene(browser, '07-pedir-ajuda', state, async (h) => {
      await h.page.goto(`${base}/inicio`, { waitUntil: 'domcontentloaded' });
      await h.wait(3500);
      await h.tap(['Pular', 'Começar a usar'], 1200);
      h.mark('inicio');
      await h.tap(['Pedir ajuda'], 3500);
      h.mark('folha');
      await h.snap('folha');
      await h.wait(2500);
    });

    // 8. Alerta de emergência: contagem com cancelamento (não liga).
    await scene(browser, '08-alerta', state, async (h) => {
      await h.page.goto(`${base}/alerta-emergencia`, { waitUntil: 'domcontentloaded' });
      await h.wait(1500);
      h.mark('contagem');
      await h.snap('contagem');
      await h.wait(3500);
      await h.tap(['Cancelar', 'Cancelar alerta'], 2500);
      h.mark('cancelado');
      await h.snap('cancelado');
    });

    // 9. Sofia: acolhimento e orientação.
    await scene(browser, '09-sofia', state, async (h) => {
      await h.page.goto(`${base}/chat`, { waitUntil: 'domcontentloaded' });
      await h.wait(3500);
      await h.tap(['Continuar', 'Começar'], 2500);
      await h.tap(['Começar a conversar', 'Conversar com a Sofia'], 3000);
      h.mark('aviso');
      await h.wait(2500);
      await h.tap(['Entendi, continuar', 'Entendi'], 2500);
      h.mark('chat');
      await h.snap('chat');
      const box = h.page.getByRole('textbox').last();
      await h.type(box, 'Meu filho não voltou da escola. O que eu faço agora?');
      if (!(await h.tap(['Enviar', 'Enviar mensagem'], 500))) await h.page.keyboard.press('Enter');
      h.mark('pergunta');
      await h.wait(9000);
      h.mark('resposta');
      await h.snap('resposta');
      await h.scroll(600, 120, 400);
    });

    // 10. Central de Apoio: primeiras horas, direitos e boletim pela internet.
    await scene(browser, '10-central-apoio', state, async (h) => {
      await h.page.goto(`${base}/central-de-apoio`, { waitUntil: 'domcontentloaded' });
      await h.wait(3500);
      h.mark('central');
      await h.snap('topo');
      await h.scroll(1400, 140, 380);
      await h.snap('meio');
      await h.tap(['Escolha o estado'], 1500);
      await h.tap(['Minas Gerais (MG)'], 2500);
      h.mark('mg');
      await h.snap('mg');
    });

    // 11. Chegada segura.
    await scene(browser, '11-chegada-segura', state, async (h) => {
      await h.page.goto(`${base}/chegada-segura`, { waitUntil: 'domcontentloaded' });
      await h.wait(3500);
      h.mark('chegada');
      await h.snap('topo');
      await h.tap(['Começar'], 3000);
      h.mark('contagem');
      await h.snap('contagem');
      await h.tap(['Cheguei bem'], 3000);
      h.mark('fim');
      await h.snap('fim');
    });

    // 12. Configurações: idioma e notificações.
    await scene(browser, '12-configuracoes', state, async (h) => {
      await h.page.goto(`${base}/configuracoes`, { waitUntil: 'domcontentloaded' });
      await h.wait(3500);
      h.mark('config');
      await h.snap('topo');
      await h.scroll(1200, 140, 380);
      await h.snap('meio');
      await h.scroll(1200, 140, 380);
      await h.snap('fim');
      h.mark('fim');
    });

    // 13. Compartilhar localização e contatos de confiança.
    await scene(browser, '13-localizacao', state, async (h) => {
      await h.page.goto(`${base}/compartilhar-localizacao`, { waitUntil: 'domcontentloaded' });
      await h.wait(3500);
      h.mark('localizacao');
      await h.snap('topo');
      await h.scroll(900, 140, 380);
      await h.snap('fim');
      await h.page.goto(`${base}/contatos-confianca`, { waitUntil: 'domcontentloaded' });
      await h.wait(3000);
      h.mark('contatos');
      await h.snap('contatos');
    });
  } finally {
    await browser.close();
    fs.rmSync(path.join(out, 'tmp'), { recursive: true, force: true });
    fs.writeFileSync(path.join(out, 'cenas.json'), JSON.stringify(log, null, 2));
  }
})();
