// Demonstração do Encontra-me NEXT: o repositório mock passa pelas mesmas regras puras que a API vai usar.
// Carrega o mock de verdade (alias "@/" resolvido por tests/support/alias-hooks.mjs).
import assert from 'node:assert/strict';
import { register } from 'node:module';
import { describe, test } from 'node:test';

register('./support/alias-hooks.mjs', import.meta.url);
const { nextMockRepository: repo, NextDemoError } = await import('../src/services/next/next.mock.repository.ts');
const { ALLOWED_ROUTES } = await import('../src/lib/next/assistente.ts');
const { isUrgent } = await import('../src/lib/next/central-alertas.ts');

describe('central de alertas (demonstração)', () => {
  test('urgentes primeiro, repetidos agrupados e textos sem dados da pessoa', async () => {
    const { items } = await repo.alertCenter();
    const firstNonUrgent = items.findIndex((item) => !isUrgent(item.type));
    assert.ok(firstNonUrgent > 0);
    assert.ok(items.slice(firstNonUrgent).every((item) => !isUrgent(item.type)), 'nenhum urgente depois de um comum');
    // n3 e n4: mesma atualização do mesmo caso em menos de 6 h → um item só.
    const updates = items.filter((item) => item.type === 'atualizacao_caso' && item.personId === 'p1');
    assert.equal(updates.length, 1);
    assert.equal(updates[0].repeated, 1);
    for (const item of items) {
      assert.ok(item.demo);
      assert.doesNotMatch(`${item.title} ${item.body}`, /Fulan|Beltran|Ciclan|\d{1,3} anos/);
    }
  });

  test('marcar como lido: um item e depois todos', async () => {
    const before = await repo.alertCenter();
    const unread = before.items.filter((item) => !item.read);
    assert.ok(unread.length >= 2);
    const one = await repo.markRead([unread[0].id]);
    assert.equal(one.items.filter((item) => !item.read).length, unread.length - 1);
    const all = await repo.markRead([]);
    assert.ok(all.items.every((item) => item.read));
  });

  test('preferências: cidade obrigatória na região e ao menos um tipo', async () => {
    const { preferences } = await repo.alertCenter();
    await assert.rejects(repo.savePreferences({ ...preferences, regionMode: 'regiao', city: '' }), NextDemoError);
    await assert.rejects(repo.savePreferences({ ...preferences, categories: [] }), NextDemoError);
    const saved = await repo.savePreferences({ ...preferences, regionMode: 'regiao', city: 'Belo Horizonte', sound: 'silencioso' });
    assert.equal(saved.preferences.city, 'Belo Horizonte');
    assert.equal(saved.preferences.sound, 'silencioso');
  });
});

describe('painel da família (demonstração)', () => {
  test('relatos chegam sem quem relatou e sem coordenada; descrição só confirmada', async () => {
    const detail = await repo.guardianCase('g1');
    assert.ok(detail.sightings.length >= 3);
    for (const sighting of detail.sightings) {
      const keys = Object.keys(sighting);
      for (const hidden of ['reporterName', 'reporterPhone', 'reporterEmail', 'reporterId', 'latitude', 'longitude']) {
        assert.ok(!keys.includes(hidden), `${hidden} não pode chegar à família`);
      }
      if (sighting.status !== 'confirmado') assert.equal(sighting.description, null);
    }
    assert.doesNotMatch(JSON.stringify(detail), /90000-0000|u-exemplo/);
  });

  test('pedido com protocolo; o mesmo tipo não abre duas vezes; caso inexistente falha', async () => {
    const request = await repo.guardianRequest('g1', 'correcao', 'A altura está errada no cadastro.');
    assert.match(request.protocol, /^EM-\d{8}-[A-Z0-9]{4}$/);
    assert.equal(request.status, 'aberto');
    await assert.rejects(repo.guardianRequest('g1', 'correcao', 'Outra correção qualquer.'), NextDemoError);
    await assert.rejects(repo.guardianRequest('g1', 'pausar_divulgacao', 'curto'), NextDemoError);
    await assert.rejects(repo.guardianCase('outro'), NextDemoError);
    const detail = await repo.guardianCase('g1');
    assert.equal(detail.requests[0].id, request.id);
  });
});

describe('transparência (demonstração)', () => {
  test('só publica número com fonte; estimativa sempre com método', async () => {
    const summary = await repo.transparency();
    assert.ok(summary.demo);
    assert.ok(!summary.indicators.some((item) => item.id === 't8'), 'estimativa sem método fica de fora');
    for (const item of summary.indicators) {
      assert.ok(item.source.trim());
      if (item.kind === 'estimado') assert.ok(item.method?.trim());
    }
  });
});

describe('assistente de orientação (demonstração, sem IA)', () => {
  test('recusa identificar, encerrar, acusar e revelar dados', async () => {
    for (const question of [
      'Será que é ela na foto?',
      'Quero encerrar o alerta',
      'Quem levou a criança?',
      'Qual o telefone da família?',
    ]) {
      const reply = await repo.assistant(question);
      assert.equal(reply.refused, true, question);
      if (reply.route) assert.ok(ALLOWED_ROUTES.includes(reply.route));
    }
  });

  test('emergência leva ao "Pedir ajuda" e toda sugestão é de tela permitida', async () => {
    const emergency = await repo.assistant('Socorro, estou sendo seguida');
    assert.equal(emergency.route, '/pedir-ajuda');
    for (const question of ['Como comunicar um desaparecimento?', 'Vi alguém parecido com um caso', 'Meus dados ficam seguros?', 'abc xyz']) {
      const reply = await repo.assistant(question);
      assert.equal(reply.refused, false);
      if (reply.route) assert.ok(ALLOWED_ROUTES.includes(reply.route), question);
    }
  });

  test('revisar descrição: aponta o que falta', async () => {
    const start = await repo.assistant('Revisar a descrição');
    assert.equal(start.route, null);
    const review = await repo.assistant('Usava camiseta azul e boné, perto da estação às 18h');
    assert.ok(review.details.length > 0);
    assert.ok(!review.details.includes('roupa'));
    const next = await repo.assistant('Como divulgar um caso?');
    assert.equal(next.details.length, 0, 'depois da revisão volta a responder perguntas');
  });
});

describe('isolamento do Encontra-me NEXT', async () => {
  const { readdirSync, readFileSync, statSync } = await import('node:fs');
  const { join } = await import('node:path');
  const root = new URL('../src/', import.meta.url).pathname;
  const files = [];
  const walk = (dir) => {
    for (const name of readdirSync(dir)) {
      const path = join(dir, name);
      if (statSync(path).isDirectory()) walk(path);
      else if (/\.(ts|tsx)$/.test(name)) files.push(path.slice(root.length));
    }
  };
  walk(root);
  const read = (file) => readFileSync(join(root, file), 'utf8');

  test('só o próprio módulo e as rotas dele importam o código do NEXT', () => {
    const ALLOWED = [
      /^lib\/next\//,
      /^services\/next\//,
      /^features\/next\//,
      /^pages\/(novidades-next|central-alertas|meus-casos|transparencia|assistente|mapa-inteligente)\//,
    ];
    const offenders = files.filter((file) => /from '@\/(lib|services|features)\/next\//.test(read(file)) && !ALLOWED.some((rule) => rule.test(file)));
    assert.deepEqual(offenders, []);
  });

  test('o NEXT não depende do módulo comercial', () => {
    const mixed = files.filter((file) => /^(lib|services|features)\/next\//.test(file) && /from '@\/(lib|services|features)\/comercial/.test(read(file)));
    assert.deepEqual(mixed, []);
  });

  test('mapa do Início, emergência, casos e notificações não tocam no NEXT', () => {
    const SENSITIVE = /^(features|pages)\/(inicio|alerta-emergencia|pedir-ajuda|pessoa|pessoa-detalhe|cadastrar-pessoa|trajeto|acompanhar|chat|grupo-chat)\//;
    const touching = files.filter((file) => SENSITIVE.test(file) && /@\/(lib|services|features)\/next\//.test(read(file)));
    assert.deepEqual(touching, []);
    assert.equal(/\/next\//.test(read('lib/notifications.ts')), false);
    assert.equal(/\/next\//.test(read('lib/notification-prefs.ts')), false);
  });
});
