// Ecossistema comercial: métricas válidas e agregadas, separação de contas e permissões, pagamentos não ligados,
// camada do mapa e isolamento do módulo.
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, test } from 'node:test';

import { notConfiguredGateway, PaymentNotConfiguredError, reconcileCharge } from '../src/lib/comercial/financeiro.ts';
import { MAP_LAYER_RULES, MAP_Z_ORDER, visibleCommercialPlaces } from '../src/lib/comercial/mapa.ts';
import { aggregateAdEvents, clickRate, isValidImpression, regionBreakdown } from '../src/lib/comercial/metricas.ts';
import { ADVERTISER_FORBIDDEN_DATA, auditEntryValid, can } from '../src/lib/comercial/permissoes.ts';

const imp = (viewer, at, extra = {}) => ({ kind: 'impressao', adId: 'ad1', viewerKey: viewer, at, visibleRatio: 0.8, visibleMs: 1500, ...extra });

describe('métricas', () => {
  test('impressão válida: metade na tela por 1 segundo', () => {
    assert.equal(isValidImpression(imp('a', 0)), true);
    assert.equal(isValidImpression(imp('a', 0, { visibleRatio: 0.3 })), false);
    assert.equal(isValidImpression(imp('a', 0, { visibleMs: 400 })), false);
  });

  test('diferencia impressões, alcance e interações; descarta repetidos, cliques instantâneos e automáticos', () => {
    const events = [
      imp('a', 0),
      imp('a', 60_000), // mesmo aparelho, menos de 30 min: não conta de novo
      imp('b', 0),
      imp('c', 0, { visibleMs: 200 }), // inválida
      { kind: 'clique', adId: 'ad1', viewerKey: 'a', at: 100 }, // 0,1 s depois de aparecer: automático
      { kind: 'clique', adId: 'ad1', viewerKey: 'b', at: 5_000 },
      { kind: 'clique', adId: 'ad1', viewerKey: 'b', at: 6_000 }, // repetido
      { kind: 'salvar', adId: 'ad1', viewerKey: 'b', at: 7_000 },
      { kind: 'whatsapp', adId: 'ad1', viewerKey: 'b', at: 8_000 },
      { kind: 'cupom_usado', adId: 'ad1', viewerKey: 'b', at: 9_000 }, // sem confirmação: não conta
      { kind: 'cupom_usado', adId: 'ad1', viewerKey: 'a', at: 9_500, confirmed: true },
    ];
    const report = aggregateAdEvents(events);
    assert.equal(report.impressions, 2);
    assert.equal(report.reach, 2);
    assert.equal(report.clicks, 1);
    assert.equal(report.saves, 1);
    assert.equal(report.conversations, 1);
    assert.equal(report.interactions, 2);
    assert.equal(report.couponsUsed, 1);
    assert.equal(report.invalidDiscarded, 5);
    assert.equal(clickRate(report), 50);
    assert.equal(clickRate(aggregateAdEvents([])), null, 'sem dados, nenhum número inventado');
  });

  test('mais de 20 cliques por minuto do mesmo aparelho não contam', () => {
    const events = [imp('robo', 0)];
    for (let i = 0; i < 25; i += 1) events.push({ kind: 'clique', adId: `ad${i}`, viewerKey: 'robo', at: 1000 + i });
    for (let i = 0; i < 25; i += 1) events.push(imp('robo', 0, { adId: `ad${i}` }));
    const report = aggregateAdEvents(events);
    assert.ok(report.clicks <= 20);
  });

  test('por região, grupos com menos de 10 pessoas não aparecem em número', () => {
    const events = [];
    for (let i = 0; i < 12; i += 1) events.push(imp(`p${i}`, 0, { region: 'Savassi' }));
    for (let i = 0; i < 3; i += 1) events.push(imp(`q${i}`, 0, { region: 'Pampulha' }));
    assert.deepEqual(regionBreakdown(events), [
      { region: 'Pampulha', reach: 'menos_de_10' },
      { region: 'Savassi', reach: 12 },
    ]);
  });
});

describe('autorização e separação de contas', () => {
  const dono = { role: 'anunciante_dono', companyId: 'emp-1' };
  test('anunciante só mexe na própria empresa', () => {
    assert.equal(can(dono, 'campanha.criar', 'emp-1'), true);
    assert.equal(can(dono, 'campanha.criar', 'emp-2'), false);
    assert.equal(can(dono, 'estatisticas.ver', 'emp-2'), false);
    assert.equal(can({ role: 'anunciante_dono', companyId: null }, 'campanha.criar'), false);
  });

  test('anunciante nunca entra no painel da Nexora Prism', () => {
    for (const action of ['admin.acessar', 'admin.campanhas.decidir', 'admin.financeiro.ver', 'admin.planos.configurar']) {
      assert.equal(can(dono, action, 'emp-1'), false, action);
    }
  });

  test('papéis da empresa e da equipe: cada um só o que precisa', () => {
    assert.equal(can({ role: 'anunciante_leitor', companyId: 'emp-1' }, 'campanha.criar', 'emp-1'), false);
    assert.equal(can({ role: 'anunciante_editor', companyId: 'emp-1' }, 'faturamento.ver', 'emp-1'), false);
    assert.equal(can({ role: 'equipe_moderacao', companyId: null }, 'admin.campanhas.decidir'), true);
    assert.equal(can({ role: 'equipe_moderacao', companyId: null }, 'admin.financeiro.ver'), false);
    assert.equal(can({ role: 'equipe_financeiro', companyId: null }, 'admin.campanhas.decidir'), false);
    assert.equal(can({ role: 'admin_nexora', companyId: null }, 'empresa.editar', 'emp-1'), false, 'a equipe não edita anúncio de ninguém');
  });

  test('decisão administrativa sem justificativa não entra no histórico', () => {
    const entry = { at: '2026-12-11T12:00:00Z', actorId: '7', actorRole: 'equipe_moderacao', action: 'campanha.reprovar', target: 'camp-1', reason: null };
    assert.equal(auditEntryValid(entry), false);
    assert.equal(auditEntryValid({ ...entry, reason: 'Texto usa desaparecimentos como propaganda.' }), true);
    assert.ok(ADVERTISER_FORBIDDEN_DATA.includes('denunciantes'));
  });
});

describe('pagamentos (não ligados)', () => {
  test('o único meio de pagamento do código recusa tudo; não há chave nem transação', async () => {
    await assert.rejects(() => notConfiguredGateway.createCharge({ companyId: '1', amountCents: 100, description: 'x', method: 'pix', idempotencyKey: 'k' }), PaymentNotConfiguredError);
    assert.equal(notConfiguredGateway.parseWebhook('{}', 'assinatura'), null);
  });

  test('conciliação ignora webhook repetido e transição impossível', () => {
    const result = reconcileCharge('pendente', [
      { providerEventId: 'e1', chargeId: 'c', status: 'paga', occurredAt: '2026-12-11T12:00:01Z' },
      { providerEventId: 'e1', chargeId: 'c', status: 'paga', occurredAt: '2026-12-11T12:00:02Z' },
      { providerEventId: 'e2', chargeId: 'c', status: 'pendente', occurredAt: '2026-12-11T12:00:03Z' },
      { providerEventId: 'e3', chargeId: 'c', status: 'reembolsada', occurredAt: '2026-12-11T12:00:04Z' },
    ]);
    assert.deepEqual(result, { status: 'reembolsada', applied: 2, ignored: 2 });
  });
});

describe('camada comercial do mapa', () => {
  test('não esconde casos nem avistamentos e limita os patrocinados', () => {
    const protectedPoints = [{ latitude: -19.92, longitude: -43.94 }];
    const near = { id: 'perto', kind: 'comercial', sponsored: true, latitude: -19.9202, longitude: -43.9401 };
    const places = [near];
    for (let i = 0; i < 10; i += 1) places.push({ id: `p${i}`, kind: 'comercial', sponsored: true, latitude: -19.95 - i * 0.01, longitude: -43.9 });
    places.push({ id: 'ubs', kind: 'servico_util', sponsored: false, latitude: -19.99, longitude: -43.9 });
    const visible = visibleCommercialPlaces(places, protectedPoints);
    assert.ok(!visible.some((p) => p.id === 'perto'));
    assert.equal(visible.filter((p) => p.sponsored).length, MAP_LAYER_RULES.maxSponsoredPerView);
    assert.ok(visible.some((p) => p.id === 'ubs'));
    assert.ok(MAP_Z_ORDER.pessoa > MAP_Z_ORDER.avistamento && MAP_Z_ORDER.avistamento > MAP_Z_ORDER.comercial);
  });
});

describe('isolamento do módulo comercial', () => {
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

  test('só o próprio módulo (e as rotas dele) importa o código comercial', () => {
    const ALLOWED = [
      /^lib\/comercial\//,
      /^services\/comercial\//,
      /^features\/comercial\//,
      /^pages\/(empresas|beneficios|parceiros|impacto|configuracoes-e-atividades)\//,
      /^pages\/equipe\/comercial\//,
      /^lib\/env\.ts$/,
    ];
    const offenders = files.filter((file) => {
      const text = readFileSync(join(root, file), 'utf8');
      return /from '@\/(lib|services|features)\/comercial/.test(text) && !ALLOWED.some((rule) => rule.test(file));
    });
    assert.deepEqual(offenders, []);
  });

  test('alertas, emergência, casos, avistamentos e notificações não tocam no módulo comercial', () => {
    const SENSITIVE = /^(features|pages)\/(alerta-emergencia|pedir-ajuda|pessoa|cadastrar-pessoa|trajeto|acompanhar|chat|grupo-chat|central-de-apoio)\//;
    const touching = files.filter((file) => SENSITIVE.test(file) && /comercial|commercial/i.test(readFileSync(join(root, file), 'utf8')));
    assert.deepEqual(touching, []);
    const notifications = readFileSync(join(root, 'lib/notifications.ts'), 'utf8');
    assert.equal(/comercial|commercial|publicidade|patrocinad/i.test(notifications), false, 'nenhuma notificação comercial');
  });
});
