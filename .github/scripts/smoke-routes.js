/**
 * Teste de fumaça das telas da evolução no build web de demonstração (dados fictícios).
 * Abre cada rota, espera um texto esperado e registra erros de JavaScript da página.
 * Resultado em anotações do GitHub: ::error para falhas e um ::notice com o resumo.
 *
 * Uso: node .github/scripts/smoke-routes.js http://localhost:4173
 *
 * Não faz parte do app. Não acessa nenhum serviço externo: tudo roda no modo de demonstração.
 */
const { chromium } = require('playwright');

const base = process.argv[2] || 'http://localhost:4173';
const results = [];

/** Rotas abertas (sem conta). */
const PUBLIC_ROUTES = [
  { path: '/vision', expect: 'Cobertura de câmeras participantes' },
  { path: '/central-de-apoio', expect: 'O que reunir' },
  { path: '/quero-ajudar', expect: 'Antes de ajudar' },
  { path: '/pessoa/p1/linha-do-tempo', expect: 'Linha do tempo' },
  { path: '/pessoa/p2/cartaz', expect: 'QR' },
];

/** Rotas que exigem conta (sessão fictícia do modo de demonstração, gravada antes de abrir a página). */
const PRIVATE_ROUTES = [
  { path: '/vision/minhas-cameras', expect: 'Cadastrar uma câmera' },
  { path: '/vision/minhas-cameras/nova', expect: 'Nome da câmera' },
  { path: '/vision/institucional', expect: 'Pedir habilitação institucional' },
  { path: '/meus-relatos', expect: 'relatos' },
];

/** Nossos apoiadores: página pública e seção no Sobre (empresas fictícias do modo de demonstração). */
const SUPPORTER_ROUTES = [
  { path: '/apoiadores', expect: 'Empresa Exemplo A' },
  { path: '/sobre', expect: 'Conheça nossos apoiadores' },
  { path: '/equipe/apoiadores', expect: 'Marca Exemplo E' },
];

/**
 * Atualização futura (ecossistema comercial, EXPO_PUBLIC_ENABLE_COMMERCIAL): empresas, benefícios, impacto,
 * parceiros, portal da empresa e painel da equipe, todos com dados fictícios marcados como DEMONSTRAÇÃO.
 */
const COMMERCIAL_ROUTES = [
  { path: '/empresas', expect: 'Padaria Pão da Praça' },
  { path: '/empresas/c1', expect: 'Café da manhã completo' },
  { path: '/beneficios', expect: '10% no café da manhã' },
  { path: '/empresas/locais', expect: 'Ponto de informação' },
  { path: '/impacto', expect: 'Semana de prevenção nas escolas' },
  { path: '/parceiros', expect: 'Formas de apoiar' },
  { path: '/configuracoes-e-atividades', expect: 'Sua atividade' },
  { path: '/empresas/painel', expect: 'Cadastre sua empresa para anunciar' },
  { path: '/empresas/painel/nova', expect: 'Cadastre a empresa primeiro' },
  { path: '/equipe/comercial', expect: 'Ativação comercial' },
];

/** Encontra-me NEXT (demonstração, EXPO_PUBLIC_ENABLE_NEXT). Central e painel da família pedem conta. */
const NEXT_ROUTES = [
  { path: '/novidades-next', expect: 'Assistente de orientação' },
  { path: '/central-alertas', expect: 'Novo caso perto de você' },
  { path: '/meus-casos', expect: 'Fulana de Souza (exemplo)' },
  { path: '/meus-casos/g1', expect: 'Pedidos à equipe' },
  { path: '/mapa-inteligente', expect: 'Agrupar pins próximos' },
  { path: '/assistente', expect: 'Explico como usar o Encontra-me' },
  { path: '/transparencia', expect: 'Alertas publicados' },
];

/** Central de Inteligência: rotas abertas. */
const CENTRAL_PUBLIC_ROUTES = [
  { path: '/pista-confidencial?caso=p2', expect: 'O que você sabe' },
  { path: '/verificar-integridade', expect: '1. Escolher o manifesto' },
];

/** Leitor mínimo de ZIP (diretório central), só para conferir o pacote exportado. */
function readZip(bytes) {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const end = bytes.length - 22;
  if (view.getUint32(end, true) !== 0x06054b50) throw new Error('ZIP sem fim de diretório');
  const count = view.getUint16(end + 10, true);
  let offset = view.getUint32(end + 16, true);
  const files = {};
  for (let i = 0; i < count; i += 1) {
    const size = view.getUint32(offset + 24, true);
    const nameLength = view.getUint16(offset + 28, true);
    const local = view.getUint32(offset + 42, true);
    const name = Buffer.from(bytes.subarray(offset + 46, offset + 46 + nameLength)).toString('utf8');
    const localNameLength = view.getUint16(local + 26, true);
    files[name] = bytes.subarray(local + 30 + localNameLength, local + 30 + localNameLength + size);
    offset += 46 + nameLength;
  }
  return files;
}

const clean = (text) => String(text).replace(/%/g, '%25').replace(/\r/g, '').replace(/\n/g, ' ').slice(0, 300);

async function waitForText(page, text, timeout = 12000) {
  try {
    await page.getByText(text, { exact: false }).first().waitFor({ state: 'visible', timeout });
    return true;
  } catch {
    return false;
  }
}

async function tap(page, name) {
  const button = page.getByRole('button', { name, exact: true });
  const count = await button.count();
  for (let index = 0; index < count; index += 1) {
    if (await button.nth(index).isVisible()) {
      await button.nth(index).click();
      return true;
    }
  }
  const radio = page.getByRole('radio', { name, exact: true });
  if ((await radio.count()) > 0) {
    await radio.first().click();
    return true;
  }
  const tab = page.getByRole('tab', { name, exact: true });
  if ((await tab.count()) > 0) {
    await tab.first().click();
    return true;
  }
  const text = page.getByText(name, { exact: true });
  if ((await text.count()) > 0) {
    await text.first().click();
    return true;
  }
  return false;
}

async function check(page, errors, label, route, expect) {
  const before = errors.length;
  if (route) await page.goto(`${base}${route}`, { waitUntil: 'domcontentloaded' });
  const ok = await waitForText(page, expect);
  const pageErrors = errors.slice(before);
  let detail = pageErrors.join(' | ');
  if (!ok) {
    // Diagnóstico: endereço final e começo do texto da tela.
    const body = await page.evaluate(() => document.body.innerText).catch(() => '');
    detail = `texto "${expect}" não apareceu em ${page.url()} — tela: ${String(body).slice(0, 160)} ${detail}`;
  }
  results.push({ label, ok: ok && pageErrors.length === 0, detail });
}

(async () => {
  const browser = await chromium.launch();
  const context = await browser.newContext({
    viewport: { width: 412, height: 892 },
    locale: 'pt-BR',
    geolocation: { latitude: -19.9245, longitude: -43.9352 },
    permissions: ['geolocation'],
  });
  // Sessão fictícia do modo de demonstração (o mesmo que o login de teste grava no navegador).
  await context.addInitScript(() => {
    if (!sessionStorage.getItem('smoke-session')) {
      sessionStorage.setItem('smoke-session', '1');
      localStorage.setItem('encontrame.auth.accessToken', 'mock-access-token-login');
      localStorage.setItem('encontrame.auth.refreshToken', 'mock-refresh-token-login');
      localStorage.setItem(
        'encontrame.auth.user',
        JSON.stringify({ id: 'mock-user-1', name: 'Usuário Mock', email: 'demo@encontra.me' }),
      );
    }
  });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));

  try {
    for (const route of PUBLIC_ROUTES) await check(page, errors, route.path, route.path, route.expect);

    for (const route of PRIVATE_ROUTES) await check(page, errors, route.path, route.path, route.expect);

    // Nossos apoiadores: telas e cadastro pelo Painel da equipe, até aparecer na página pública.
    for (const route of SUPPORTER_ROUTES) await check(page, errors, route.path, route.path, route.expect);

    const acceptDialog = (dialog) => void dialog.accept().catch(() => undefined);
    page.on('dialog', acceptDialog);
    try {
      await tap(page, 'Novo apoiador');
      await waitForText(page, 'Autorização de uso da marca');
      await page.getByLabel('Nome da empresa ou organização, obrigatório').fill('Instituto Fumaça Exemplo');
      await page.getByLabel('Site oficial').fill('https://www.exemplo.com.br');
      // A lista da equipe continua montada (escondida) atrás do formulário: por isso o rádio, e não o texto.
      await page.getByRole('radio', { name: /^Parceiro,/ }).click();
      await page.getByRole('switch', { name: 'Autorização confirmada' }).click();
      await page.getByRole('switch', { name: 'Publicar no app' }).click();
      await tap(page, 'Cadastrar apoiador');
      await check(page, errors, 'apoiador cadastrado (equipe)', null, 'Instituto Fumaça Exemplo');
      await tap(page, 'Ver como o público vê');
      // A lista da equipe continua montada (escondida) com o mesmo nome: procura só o texto visível.
      const publicOk = await page
        .locator(':text("Instituto Fumaça Exemplo"):visible')
        .first()
        .waitFor({ state: 'visible', timeout: 12000 })
        .then(() => true)
        .catch(() => false);
      results.push({
        label: 'apoiador cadastrado (página pública)',
        ok: publicOk && page.url().endsWith('/apoiadores'),
        detail: publicOk ? '' : `não apareceu em ${page.url()}`,
      });
    } catch (error) {
      results.push({ label: 'apoiadores (cadastro)', ok: false, detail: error.message });
    }

    // Ecossistema comercial (atualização futura): telas abrem com os dados de demonstração.
    // Fica depois do cadastro de apoiadores, que começa na tela /equipe/apoiadores aberta logo antes.
    for (const route of COMMERCIAL_ROUTES) await check(page, errors, route.path, route.path, route.expect);
    for (const route of NEXT_ROUTES) await check(page, errors, route.path, route.path, route.expect);

    // Ficha de identificação: criar (só no navegador), mostrar para a polícia e abrir o cadastro já preenchido.
    try {
      await check(page, errors, '/ficha', '/ficha', 'Prepare antes, ganhe tempo depois');
      await tap(page, 'Nova ficha');
      await waitForText(page, 'Foto do dia (opcional)');
      await page.getByLabel('Nome completo, obrigatório').fill('Criança Exemplo Fumaça');
      await page.getByLabel('Data de nascimento').fill('15/11/2019');
      await page.getByLabel('Saúde e comunicação').fill('Autista, não fala');
      await tap(page, 'Salvar ficha');
      await check(page, errors, 'ficha salva', null, 'Mostrar para a polícia');
      await tap(page, 'Mostrar para a polícia');
      await check(page, errors, 'ficha › mostrar', null, 'Preparada pela família no app Encontra-me');
      const sheetId = (page.url().match(/\/ficha\/([^/?#]+)\/mostrar/) || [])[1];
      if (!sheetId) throw new Error(`endereço inesperado: ${page.url()}`);
      await check(page, errors, 'cadastro com a ficha', `/cadastrar-pessoa?ficha=${sheetId}`, 'Dados da ficha de identificação');
      const healthLeak = await page.evaluate(() => document.body.innerText.includes('Autista'));
      results.push({ label: 'ficha › saúde fora do cadastro', ok: !healthLeak, detail: healthLeak ? 'observação de saúde apareceu no cadastro' : '' });
    } catch (error) {
      results.push({ label: 'ficha (criar e usar)', ok: false, detail: error.message });
    }

    // Chegada segura: começar, ver a contagem e encerrar com "Cheguei bem".
    try {
      await check(page, errors, '/chegada-segura', '/chegada-segura', 'não acompanha você pelo mapa');
      await tap(page, 'Começar');
      await check(page, errors, 'chegada segura › contagem', null, 'Chegada combinada para');
      await tap(page, 'Cheguei bem');
      await check(page, errors, 'chegada segura › encerrada', null, 'Em quanto tempo você espera chegar?');
    } catch (error) {
      results.push({ label: 'chegada segura', ok: false, detail: error.message });
    }

    // Trajeto compartilhado (dados fictícios): quem acompanha aciona o Sinal de Alerta; quem compartilha começa,
    // pede mais tempo e confirma a chegada. Cada page.goto recarrega o app (o modo de demonstração volta ao início).
    try {
      await check(page, errors, 'chegada segura › compartilhar', '/chegada-segura', 'não acompanha você pelo mapa');
      await tap(page, 'Compartilhar com contatos');
      await check(page, errors, 'chegada segura › modo compartilhar', null, 'cada contato aceita um convite antes');

      await check(page, errors, '/trajeto', '/trajeto', 'Pessoas compartilhando comigo');
      await check(page, errors, 'trajeto › alerta de não chegada', null, 'Júlia (exemplo)');
      await check(page, errors, '/trajeto/contatos', '/trajeto/contatos', 'Ana (exemplo)');
      await check(page, errors, '/trajeto/convite', '/trajeto/convite/DEMQ2TRAJETX', 'Pessoa de exemplo quer que você acompanhe');
      await check(page, errors, '/equipe/trajetos', '/equipe/trajetos', 'Nenhum alerta aberto.');
      // Link de acompanhamento sem conta: página pública com primeiro nome e destino; link desconhecido diz que terminou.
      await check(page, errors, '/acompanhar (link de exemplo)', '/acompanhar/demoAcompanharTrajetoExemplo2026', 'Marina está a caminho de Casa, Santa Efigênia');
      await check(page, errors, '/acompanhar (link encerrado)', '/acompanhar/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA', 'Este acompanhamento terminou');
      await check(page, errors, 'compartilhar localização › link em tempo real', '/compartilhar-localizacao', 'Mandar também o link para acompanharem até eu chegar');

      await check(page, errors, 'trajeto › quem acompanha', '/trajeto/1', 'Trajeto de Júlia (exemplo) para Casa');
      // Atraso aparece como "ainda não confirmou a chegada", nunca como desaparecimento.
      await check(page, errors, 'trajeto › atraso sem dizer "desapareceu"', null, 'Ainda não confirmou a chegada');
      await tap(page, 'Acionar sinal de alerta');
      await check(page, errors, 'trajeto › sinal de alerta', null, 'Acionar o Sinal de Alerta sobre Júlia (exemplo)');
      await page.getByRole('checkbox', { name: 'Tentei falar com a pessoa e não consegui' }).click();
      await page.getByLabel('Como e quando você tentou falar com ela?').fill('Liguei 3 vezes às 22h10 e mandei mensagem, sem resposta.');
      await tap(page, 'Acionar sinal de alerta');
      await check(page, errors, 'trajeto › alerta recebido (número e horário)', null, 'Sinal de Alerta nº 101 recebido às');
      await tap(page, 'Voltar ao trajeto');
      await check(page, errors, 'trajeto › alerta aberto', null, 'Sinal de Alerta aberto: com a equipe do Encontra-me');

      await check(page, errors, 'cadastro a partir do trajeto', '/cadastrar-pessoa?trajeto=1', 'Dados do trajeto compartilhado');

      await check(page, errors, '/trajeto/novo', '/trajeto/novo', 'De onde você sai?');
      await page.getByLabel('De onde você sai?').fill('Trabalho Fumaça');
      await page.getByLabel('Para onde você vai?').fill('Casa Fumaça');
      await page.getByRole('checkbox', { name: 'Compartilhar com Ana (exemplo)' }).click();
      await page.getByRole('checkbox', { name: 'Entendi e quero compartilhar este trajeto' }).click();
      await tap(page, 'Começar a compartilhar');
      await check(page, errors, 'trajeto › compartilhando', null, 'Seu trajeto para Casa Fumaça');
      await check(page, errors, 'trajeto › quem acompanha (dono)', null, 'Acompanhando: Ana (exemplo).');
      await tap(page, 'Ainda estou em deslocamento (+15 min)');
      await tap(page, 'Sim, cheguei em segurança');
      await check(page, errors, 'trajeto › chegada confirmada', null, 'Chegada confirmada às');
    } catch (error) {
      results.push({ label: 'trajeto compartilhado', ok: false, detail: error.message });
    }

    // Central de Apoio: boletim pela internet por estado (link oficial) e direitos.
    try {
      await check(page, errors, 'central › direitos', '/central-de-apoio', 'Lei 13.812/2019, art. 3º');
      await page.getByText('Escolha o estado', { exact: true }).first().click();
      await page.getByText('Minas Gerais (MG)', { exact: true }).last().click();
      await check(page, errors, 'central › B.O. pela internet (MG)', null, 'Aceita o registro de desaparecimento pela internet');
    } catch (error) {
      results.push({ label: 'central › B.O. pela internet', ok: false, detail: error.message });
    } finally {
      page.off('dialog', acceptDialog);
    }

    // Vision: troca para o perfil de coordenação e percorre a operação de demonstração.
    await page.goto(`${base}/vision/institucional`, { waitUntil: 'domcontentloaded' });
    await waitForText(page, 'Demonstração: ver o Vision como');
    await tap(page, 'Coordenação institucional');
    await check(page, errors, 'vision coordenação', null, 'Operações de busca');
    await check(page, errors, 'vision operação', '/vision/institucional/operacao/OP-TESTE-0001', 'Raio da busca');
    for (const [tab, expect] of [
      ['Câmeras', 'Câmeras participantes no raio'],
      ['Preservação', 'Pedidos de preservação de imagens'],
      ['Correspondências', 'Possíveis correspondências'],
      ['Trajeto', 'Direção geral provável'],
      ['Outras fontes', 'Informações de outras fontes'],
      ['Histórico', 'Auditoria desta operação'],
    ]) {
      await tap(page, tab);
      await check(page, errors, `operação › ${tab}`, null, expect);
    }
    await check(page, errors, 'operação sem evidência', '/vision/institucional/operacao/OP-TESTE-0002', 'Raio da busca');
    await tap(page, 'Trajeto');
    await check(page, errors, 'operação sem evidência › Trajeto', null, 'Evidências insuficientes');
    await check(page, errors, 'vision auditoria', '/vision/institucional/auditoria', 'Tentativas negadas');
    await check(page, errors, 'vision nova operação', '/vision/institucional/nova-operacao', 'Abrir operação');

    // Central de Inteligência: telas abertas, troca de perfil, dossiê e as 8 abas.
    for (const route of CENTRAL_PUBLIC_ROUTES) await check(page, errors, route.path, route.path, route.expect);
    await check(page, errors, 'central (público)', '/institucional', 'Demonstração: ver a Central como');
    await tap(page, 'Administração institucional');
    await check(page, errors, 'central (administração)', null, 'Dossiês');
    await check(page, errors, 'dossiê', '/institucional/dossie/D-TESTE-01', 'Ligações com outros módulos');
    for (const [tab, expect] of [
      ['Cronologia', 'Fato documentado'],
      ['Pistas', 'Organização automática'],
      ['Arquivos', 'SHA-256'],
      ['Preservação', 'Preservação de informações'],
      ['Mobilização', 'Mobilização geográfica'],
      ['Encerramento', 'Protocolo de encerramento'],
      ['Histórico', 'Exportações'],
    ]) {
      await tap(page, tab);
      await check(page, errors, `dossiê › ${tab}`, null, expect);
    }
    await check(page, errors, 'central auditoria', '/institucional/auditoria', 'Corrente íntegra');

    // Exportação de ponta a ponta: pacote criptografado → abrir com a senha → conferir o manifesto SHA-256.
    try {
      page.on('dialog', (dialog) => void dialog.accept());
      await check(page, errors, 'exportar (revisão)', '/institucional/dossie/D-TESTE-01/exportar', '1. O que vai no pacote');
      await page.getByLabel('Finalidade, obrigatório').fill('Instrução do inquérito do caso de demonstração');
      await page.getByText('Escolher', { exact: true }).first().click();
      await page.getByText('Requisição de autoridade competente', { exact: true }).last().click();
      await page.getByLabel('Instituição destinatária, obrigatório').fill('Delegacia fictícia');
      await page.getByLabel('Nome de quem recebe, obrigatório').fill('Delegada fictícia');
      await page.getByLabel('E-mail institucional de quem recebe, obrigatório').fill('delegacia@exemplo.mg.gov.br');
      await page.getByRole('checkbox', { name: 'Destinatário confirmado por canal oficial' }).click();
      const [download] = await Promise.all([
        page.waitForEvent('download', { timeout: 30000 }),
        tap(page, 'Gerar e registrar a exportação'),
      ]);
      const htmlPath = require('path').join(require('os').tmpdir(), 'pacote-protegido.html');
      await download.saveAs(htmlPath);
      await check(page, errors, 'exportar (resultado)', null, 'Pacote gerado e exportação registrada');
      const body = await page.evaluate(() => document.body.innerText);
      const password = (body.match(/[A-Z2-9]{4}(?:-[A-Z2-9]{4}){5}/) || [])[0];
      if (!password) throw new Error('senha do pacote não apareceu');

      const opener = await page.context().newPage();
      await opener.goto(`file://${htmlPath}`);
      await opener.fill('#pw', password);
      const [zipDownload] = await Promise.all([opener.waitForEvent('download', { timeout: 30000 }), opener.click('#go')]);
      const zipBytes = new Uint8Array(require('fs').readFileSync(await zipDownload.path()));
      await opener.close();
      const files = readZip(zipBytes);
      const manifest = JSON.parse(Buffer.from(files['manifesto-integridade.json']).toString('utf8'));
      const crypto = require('crypto');
      const wrong = manifest.files.filter(
        (file) => !files[file.path] || crypto.createHash('sha256').update(files[file.path]).digest('hex') !== file.sha256,
      );
      const hasWitness = Object.keys(files).some((name) => name.startsWith('sigiloso/'));
      const tips = files['03-relatorio-pistas.csv'] ? Buffer.from(files['03-relatorio-pistas.csv']).toString('utf8') : '';
      results.push({
        label: `pacote: ${manifest.files.length} arquivos no manifesto, hashes conferidos`,
        ok: wrong.length === 0 && manifest.files.length > 3 && !hasWitness && !tips.includes('Testemunha'),
        detail: wrong.length ? `hash diferente: ${wrong.map((file) => file.path).join(', ')}` : hasWitness ? 'identidade de testemunha saiu sem autorização' : '',
      });

      // Verificação de integridade pela tela pública, com o manifesto e um arquivo do pacote.
      const tmp = require('os').tmpdir();
      const manifestPath = require('path').join(tmp, 'manifesto-integridade.json');
      const reportPath = require('path').join(tmp, '01-relatorio-institucional.html');
      require('fs').writeFileSync(manifestPath, files['manifesto-integridade.json']);
      require('fs').writeFileSync(reportPath, files['01-relatorio-institucional.html']);
      await check(page, errors, 'verificar (tela)', '/verificar-integridade', '1. Escolher o manifesto');
      const [manifestChooser] = await Promise.all([
        page.waitForEvent('filechooser'),
        tap(page, '1. Escolher o manifesto (manifesto-integridade.json)'),
      ]);
      await manifestChooser.setFiles(manifestPath);
      await waitForText(page, 'Manifesto do caso');
      const [fileChooser] = await Promise.all([page.waitForEvent('filechooser'), tap(page, '2. Escolher os arquivos para conferir')]);
      await fileChooser.setFiles(reportPath);
      await check(page, errors, 'verificar (arquivo confere)', null, 'Confere com o manifesto');
    } catch (error) {
      results.push({ label: 'exportação de ponta a ponta', ok: false, detail: error.message });
    }
  } catch (error) {
    results.push({ label: 'execução', ok: false, detail: error.message });
  } finally {
    await browser.close();
  }

  const failed = results.filter((item) => !item.ok);
  for (const item of failed.slice(0, 9)) {
    console.log(`::error title=Fumaça ${clean(item.label)}::${clean(item.detail)}`);
  }
  const passed = results.filter((item) => item.ok).map((item) => item.label);
  console.log(`::notice title=Fumaça::${passed.length}/${results.length} ok: ${clean(passed.join(', '))}`);
  for (const item of results) console.log(`${item.ok ? 'ok  ' : 'FALHA'} ${item.label} ${item.detail ?? ''}`);
  process.exit(failed.length > 0 ? 1 : 0);
})();
