import assert from 'node:assert/strict';
import { test } from 'node:test';

import {
  chatAdCountForReplies,
  insertFeedAds,
  isSensitiveChatTurn,
} from '../src/lib/ad-rules.ts';

const people = (count) => Array.from({ length: count }, (_, index) => ({ id: String(index + 1) }));

test('fila vazia não ganha anúncio', () => {
  assert.deepEqual(insertFeedAds([], (item) => item.id), []);
});

test('o primeiro item continua sendo pessoa e o anúncio entra a cada 5, no máximo 2', () => {
  const feed = insertFeedAds(people(12), (item) => item.id);
  assert.equal(feed[0]?.kind, 'item');
  assert.equal(feed.filter((entry) => entry.kind === 'ad').length, 2);
  assert.equal(feed[5]?.kind, 'ad');
  assert.equal(feed[11]?.kind, 'ad');
});

test('com 5 pessoas não coloca anúncio no fim da fila', () => {
  const feed = insertFeedAds(people(5), (item) => item.id);
  assert.equal(feed.filter((entry) => entry.kind === 'ad').length, 0);
  assert.equal(feed.length, 5);
});

test('chat: anúncio só depois de 3 respostas, no máximo 2', () => {
  assert.equal(chatAdCountForReplies(0), 0);
  assert.equal(chatAdCountForReplies(2), 0);
  assert.equal(chatAdCountForReplies(3), 1);
  assert.equal(chatAdCountForReplies(6), 1);
  assert.equal(chatAdCountForReplies(7), 2);
  assert.equal(chatAdCountForReplies(20), 2);
});

test('acolhimento e emergência bloqueiam o anúncio naquela troca', () => {
  assert.equal(isSensitiveChatTurn('quero me matar', 'Você não está sozinho.'), true);
  assert.equal(isSensitiveChatTurn('estou em perigo', 'Ligue 190.'), true);
  assert.equal(isSensitiveChatTurn('como cadastro uma pessoa?', 'Toque em Cadastrar.'), false);
});
