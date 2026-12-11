import assert from 'node:assert/strict';
import { test } from 'node:test';

import {
  LINK_TOKEN_LENGTH,
  linkPublicState,
  normalizeLinkToken,
  parseStoredTripLink,
  trackingLink,
  validateTripForm,
} from '../src/lib/trip-rules.ts';

const TOKEN = 'demoAcompanharTrajetoExemplo2026';
const now = new Date('2026-12-11T12:00:00Z');
const at = (minutes) => new Date(now.getTime() + minutes * 60000).toISOString();

test('token do link: só 32 caracteres base64url, inclusive vindo da rota', () => {
  assert.equal(TOKEN.length, LINK_TOKEN_LENGTH);
  assert.equal(normalizeLinkToken(TOKEN), TOKEN);
  assert.equal(normalizeLinkToken([` ${TOKEN} `]), TOKEN);
  assert.equal(normalizeLinkToken('curto'), null);
  assert.equal(normalizeLinkToken(`${TOKEN.slice(0, 31)}/`), null);
  assert.equal(normalizeLinkToken(undefined), null);
});

test('endereço do acompanhamento: só com o endereço do app web e um token válido', () => {
  assert.equal(trackingLink(TOKEN, 'https://encontrame.nexoraprism.com.br/'), `https://encontrame.nexoraprism.com.br/acompanhar/${TOKEN}`);
  assert.equal(trackingLink(TOKEN, ''), null);
  assert.equal(trackingLink('x', 'https://encontrame.nexoraprism.com.br'), null);
});

test('o que o link mostra (espelho da API)', () => {
  const trip = (fields) => ({ status: 'active', shareUntil: at(60), endedAt: null, ...fields });
  assert.equal(linkPublicState(trip(), false, now), 'live');
  assert.equal(linkPublicState(trip(), true, now), null);
  assert.equal(linkPublicState(trip({ shareUntil: at(-1) }), false, now), null);
  assert.equal(linkPublicState(trip({ status: 'arrived', endedAt: at(-90) }), false, now), 'arrived');
  assert.equal(linkPublicState(trip({ status: 'arrived', endedAt: at(-121) }), false, now), null);
  assert.equal(linkPublicState(trip({ status: 'cancelled', endedAt: at(-1) }), false, now), null);
  assert.equal(linkPublicState(trip({ status: 'expired', endedAt: at(-1) }), false, now), null);
});

test('link guardado no aparelho: ignora o que estiver estragado', () => {
  const ok = JSON.stringify({ tripId: '12', token: TOKEN, createdAt: at(0) });
  assert.deepEqual(parseStoredTripLink(ok), { tripId: '12', token: TOKEN, createdAt: at(0) });
  assert.equal(parseStoredTripLink(''), null);
  assert.equal(parseStoredTripLink('{'), null);
  assert.equal(parseStoredTripLink(JSON.stringify({ tripId: '12', token: 'curto', createdAt: at(0) })), null);
  assert.equal(parseStoredTripLink(JSON.stringify({ tripId: '../x', token: TOKEN, createdAt: at(0) })), null);
});

test('com o link, o trajeto pode começar sem contatos de confiança', () => {
  const form = {
    originLabel: 'Casa', destinationLabel: 'Trabalho', arrivalMinutes: 30, toleranceMinutes: 15, contactIds: [], consent: true,
  };
  assert.equal(validateTripForm(form).contactIds, 'required');
  assert.equal(validateTripForm({ ...form, withLink: true }).contactIds, undefined);
});
