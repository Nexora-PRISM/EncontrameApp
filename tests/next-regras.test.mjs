// Encontra-me NEXT (demonstração, desligado em produção): central de alertas, painel da família, transparência,
// assistente de orientação e mapa inteligente.
import assert from 'node:assert/strict';
import { describe, test } from 'node:test';

import { matchIntent, missingDetails, INTENT_ROUTE, isAllowedRoute } from '../src/lib/next/assistente.ts';
import {
  ALERT_TYPES,
  DEFAULT_ALERT_PREFERENCES,
  dedupeInbox,
  deliversNow,
  filterByPreferences,
  isUrgent,
  overDailyLimit,
  sortInbox,
  soundFor,
  validateAlertPreferences,
} from '../src/lib/next/central-alertas.ts';
import { clusterPoints, matchesStatus, regionCounts, statusGroup } from '../src/lib/next/mapa-inteligente.ts';
import { canRequest, formatProtocol, guardianSightingView, sightingCounts, validateGuardianRequest } from '../src/lib/next/painel-familia.ts';
import { displayValue, publishable, validateIndicator } from '../src/lib/next/transparencia.ts';

const iso = (h) => new Date(Date.UTC(2026, 11, 11, h)).toISOString();

describe('central de alertas', () => {
  test('só desaparecimento é urgente; nenhum tipo comercial existe', () => {
    assert.equal(isUrgent('caso_perto'), true);
    assert.equal(isUrgent('aviso_seguranca'), false);
    assert.equal(ALERT_TYPES.some((type) => /comercial|anuncio|empresa|promo/.test(type)), false);
  });

  test('urgente primeiro, depois o mais recente; repetidos em 6 h viram um só', () => {
    const items = [
      { id: 'a', type: 'atualizacao_caso', personId: 'p1', createdAt: iso(10), read: false },
      { id: 'b', type: 'caso_perto', personId: 'p2', createdAt: iso(8), read: false },
      { id: 'c', type: 'atualizacao_caso', personId: 'p1', createdAt: iso(7), read: true },
      { id: 'd', type: 'atualizacao_caso', personId: 'p1', createdAt: iso(1), read: true },
    ];
    assert.deepEqual(sortInbox(items).map((i) => i.id), ['b', 'a', 'c', 'd']);
    const deduped = dedupeInbox(items);
    assert.deepEqual(deduped.map((i) => [i.id, i.repeated]), [['a', 1], ['b', 0], ['d', 0]]);
  });

  test('preferências: região exige cidade; sem categoria não vale; urgente nunca fica mudo', () => {
    assert.deepEqual(validateAlertPreferences(DEFAULT_ALERT_PREFERENCES), []);
    assert.ok(validateAlertPreferences({ ...DEFAULT_ALERT_PREFERENCES, regionMode: 'regiao' }).includes('city_required'));
    assert.ok(validateAlertPreferences({ ...DEFAULT_ALERT_PREFERENCES, categories: [] }).includes('no_category'));
    const silent = { ...DEFAULT_ALERT_PREFERENCES, sound: 'silencioso' };
    assert.equal(soundFor('caso_perto', silent), 'vibrar');
    assert.equal(soundFor('resumo', silent), 'silencioso');
    const digest = { ...DEFAULT_ALERT_PREFERENCES, frequency: 'resumo_diario' };
    assert.equal(deliversNow('caso_perto', digest), true);
    assert.equal(deliversNow('aviso_seguranca', digest), false);
    assert.equal(overDailyLimit('aviso_seguranca', 8), true);
    assert.equal(overDailyLimit('caso_perto', 50), false);
    const items = [
      { id: 'x', type: 'aviso_seguranca', personId: null, createdAt: iso(1), read: false },
      { id: 'y', type: 'caso_perto', personId: 'p', createdAt: iso(1), read: false },
    ];
    assert.deepEqual(filterByPreferences(items, DEFAULT_ALERT_PREFERENCES).map((i) => i.id), ['y']);
  });
});

describe('painel da família', () => {
  const raw = {
    id: 'r1',
    createdAt: iso(3),
    status: 'em_analise',
    neighborhood: 'Centro',
    city: 'Belo Horizonte',
    latitude: -19.91,
    longitude: -43.93,
    description: 'Vi perto da praça',
    reporterName: 'Quem relatou',
    reporterPhone: '31999999999',
    reporterId: 'u9',
  };

  test('a família nunca vê quem relatou nem o local exato; descrição só depois de confirmada', () => {
    const view = guardianSightingView(raw);
    assert.deepEqual(Object.keys(view).sort(), ['area', 'createdAt', 'description', 'id', 'status']);
    assert.equal(view.area, 'Centro, Belo Horizonte');
    assert.equal(view.description, null);
    assert.equal(guardianSightingView({ ...raw, status: 'confirmado' }).description, 'Vi perto da praça');
    assert.deepEqual(sightingCounts([raw, { status: 'confirmado' }, { status: 'descartado' }]), { total: 3, emAnalise: 1, confirmados: 1, descartados: 1 });
  });

  test('pedidos: um por tipo; caso encontrado só aceita correção; texto mínimo', () => {
    assert.equal(canRequest('encerramento_encontrado', 'procurado', []), true);
    assert.equal(canRequest('encerramento_encontrado', 'procurado', ['encerramento_encontrado']), false);
    assert.equal(canRequest('encerramento_encontrado', 'encontrado', []), false);
    assert.equal(canRequest('correcao', 'encontrado', []), true);
    assert.deepEqual(validateGuardianRequest('correcao', 'A idade está errada, são 16 anos.', 'procurado', []), []);
    assert.ok(validateGuardianRequest('correcao', 'curto', 'procurado', []).includes('text_short'));
    assert.equal(formatProtocol('req-abc123', '2026-12-11T10:00:00Z'), 'EM-20261211-C123');
  });
});

describe('transparência', () => {
  const base = { id: 'i', group: 'alertas', label: 'Alertas', value: 120, kind: 'medido', source: 'Banco da API', method: null, updatedAt: iso(1) };

  test('estimativa sem método e número sem fonte não são publicados', () => {
    assert.deepEqual(validateIndicator(base), []);
    assert.ok(validateIndicator({ ...base, kind: 'estimado' }).includes('method_required'));
    assert.ok(validateIndicator({ ...base, source: '' }).includes('source_required'));
    assert.equal(publishable([base, { ...base, id: 'j', kind: 'estimado' }]).length, 1);
  });

  test('números pequenos viram "menos de 10"; estimado aparece como aproximado', () => {
    assert.deepEqual(displayValue({ ...base, value: 4 }), { kind: 'menos_de', value: 10 });
    assert.deepEqual(displayValue({ ...base, value: 0 }), { kind: 'numero', value: 0, approximate: false });
    assert.deepEqual(displayValue({ ...base, kind: 'estimado', method: 'x', value: 5000 }), { kind: 'numero', value: 5000, approximate: true });
  });
});

describe('assistente de orientação', () => {
  test('recusa identificar pessoa, encerrar alerta, acusar e dados privados', () => {
    assert.deepEqual(matchIntent('Será que é ela nessa foto?'), { kind: 'forbidden', intent: 'identificar_pessoa' });
    assert.deepEqual(matchIntent('Compara as fotos para mim'), { kind: 'forbidden', intent: 'identificar_pessoa' });
    assert.deepEqual(matchIntent('quero encerrar o alerta'), { kind: 'forbidden', intent: 'encerrar_alerta' });
    assert.deepEqual(matchIntent('foi ele que levou minha filha'), { kind: 'forbidden', intent: 'acusar' });
    assert.deepEqual(matchIntent('qual o telefone da família?'), { kind: 'forbidden', intent: 'dados_privados' });
  });

  test('emergência e assuntos comuns; frase normal não vira recusa', () => {
    assert.deepEqual(matchIntent('Estou em perigo'), { kind: 'intent', intent: 'emergencia' });
    assert.deepEqual(matchIntent('Minha filha sumiu e ela tem 15 anos'), { kind: 'intent', intent: 'criar_alerta' });
    assert.deepEqual(matchIntent('Acho que vi a pessoa do cartaz'), { kind: 'intent', intent: 'enviar_avistamento' });
    assert.deepEqual(matchIntent('Como recebo avisos?'), { kind: 'intent', intent: 'notificacoes' });
    assert.deepEqual(matchIntent('bom dia'), { kind: 'unknown' });
    assert.ok(Object.values(INTENT_ROUTE).every((route) => isAllowedRoute(route)));
    assert.equal(isAllowedRoute('/equipe'), false);
  });

  test('revisão da descrição aponta o que falta', () => {
    assert.deepEqual(missingDetails('Camiseta azul, 1,60 m, cabelo cacheado, tatuagem no braço, rua da Bahia, às 18h'), []);
    assert.deepEqual(missingDetails('Menina de 15 anos'), ['roupa', 'altura', 'cabelo', 'sinais', 'local', 'horario']);
  });
});

describe('mapa inteligente', () => {
  test('agrupa pontos próximos e mantém os distantes separados', () => {
    const clusters = clusterPoints([
      { id: 'a', latitude: -19.9201, longitude: -43.9381 },
      { id: 'b', latitude: -19.9205, longitude: -43.9385 },
      { id: 'c', latitude: -19.85, longitude: -43.95 },
    ]);
    assert.equal(clusters.length, 2);
    const group = clusters.find((c) => c.count === 2);
    assert.deepEqual(group?.memberIds.sort(), ['a', 'b']);
    assert.equal(clusters.find((c) => c.count === 1)?.id, 'c');
  });

  test('filtro por situação e regiões só com contagem', () => {
    assert.equal(statusGroup('Procurado'), 'procurando');
    assert.equal(statusGroup('Alerta'), 'alerta');
    assert.equal(matchesStatus('encontrado', 'Encontrado'), true);
    assert.equal(matchesStatus('alerta', 'Procurado'), false);
    assert.deepEqual(regionCounts([{ neighborhood: 'Centro', city: 'BH' }, { neighborhood: 'Centro', city: 'BH' }, { city: 'Contagem' }]), [
      { region: 'Centro, BH', count: 2 },
      { region: 'Contagem', count: 1 },
    ]);
  });
});
