import assert from 'node:assert/strict';
import { test } from 'node:test';

import {
  findDuplicateSafetyNote,
  safetyNoteVerification,
  sanitizeSafetyNotes,
  snapSearchCenter,
} from '../src/lib/safety-note-rules.ts';

const NOW = Date.parse('2026-12-10T12:00:00Z');
const base = {
  category: 'robbery',
  period: 'night',
  reference: 'Praça da Liberdade',
  latitude: -19.932,
  longitude: -43.938,
  createdAt: '2026-12-01T12:00:00Z',
  expiresAt: '2026-12-31T12:00:00Z',
  confirmations: 0,
  outdatedReports: 0,
};
const note = (id, extra = {}) => ({ ...base, id, ...extra });

test('classificação: relato, confirmado e divergente', () => {
  assert.equal(safetyNoteVerification({ confirmations: 0, outdatedReports: 0 }), 'unconfirmed');
  assert.equal(safetyNoteVerification({ confirmations: 1, outdatedReports: 0 }), 'unconfirmed');
  assert.equal(safetyNoteVerification({ confirmations: 2, outdatedReports: 0 }), 'confirmed');
  assert.equal(safetyNoteVerification({ confirmations: 2, outdatedReports: 2 }), 'disputed');
  assert.equal(safetyNoteVerification({ confirmations: 0, outdatedReports: 1 }), 'disputed');
});

test('limpeza tira coordenada inválida, vencido, derrubado e repetido', () => {
  const list = sanitizeSafetyNotes(
    [
      note('ok'),
      note('ok'),
      note('zero', { latitude: 0, longitude: 0 }),
      note('nan', { latitude: Number.NaN }),
      note('fora', { latitude: 120 }),
      note('vencido', { expiresAt: '2026-12-09T12:00:00Z' }),
      note('derrubado', { latitude: -19.95, confirmations: 1, outdatedReports: 4 }),
    ],
    NOW,
  );
  assert.deepEqual(list.map((item) => item.id), ['ok']);
});

test('dois avisos iguais no mesmo lugar viram um só (fica o mais confirmado)', () => {
  const list = sanitizeSafetyNotes(
    [note('a'), note('b', { latitude: -19.9322, confirmations: 3 }), note('c', { category: 'lighting' })],
    NOW,
  );
  assert.deepEqual(list.map((item) => item.id).sort(), ['b', 'c']);
});

test('aviso em outro lugar não é tratado como repetido', () => {
  const list = sanitizeSafetyNotes([note('a'), note('b', { latitude: -19.94 })], NOW);
  assert.equal(list.length, 2);
});

test('aviso novo igual a até 60 m sugere confirmar o existente', () => {
  const existing = [note('perto'), note('longe', { latitude: -19.95 })];
  assert.equal(findDuplicateSafetyNote(existing, { category: 'robbery', latitude: -19.9323, longitude: -43.938 })?.id, 'perto');
  assert.equal(findDuplicateSafetyNote(existing, { category: 'lighting', latitude: -19.932, longitude: -43.938 }), null);
  assert.equal(findDuplicateSafetyNote(existing, { category: 'robbery', latitude: -19.94, longitude: -43.938 }), null);
});

test('centro de busca arredondado evita refazer a busca a cada arrasto', () => {
  assert.deepEqual(snapSearchCenter({ latitude: -19.92449, longitude: -43.93521 }), { latitude: -19.92, longitude: -43.94 });
});
