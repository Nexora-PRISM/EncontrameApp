import assert from 'node:assert/strict';
import { test } from 'node:test';

import { moderateText, normalizeForModeration } from '../src/lib/content-moderation.ts';

const action = (text, context) => moderateText(text, context).action;
const category = (text, context) => moderateText(text, context).category;

test('relatos legítimos com palavras sensíveis passam', () => {
  for (const text of [
    'Minha filha de 12 anos desapareceu ontem à noite perto da escola.',
    'Ele foi encontrado morto, a família pede orações.',
    'Campanha de prevenção ao suicídio no sábado, na praça.',
    'Ela foi vítima de abuso sexual e está sendo acompanhada pela polícia.',
    'Vi uma menina de blusa nude e calça jeans no ponto de ônibus.',
    'A criança vai precisar de remédio, está sem desde ontem.',
    'Rua escura depois das 22h, cuidado ao passar.',
  ]) {
    assert.equal(action(text, 'community'), 'allow', text);
    assert.equal(action(text, 'report'), 'allow', text);
  }
});

test('pornografia bloqueia; com menores vira categoria própria', () => {
  assert.equal(category('manda nudes ai'), 'sexual');
  assert.equal(action('link de p0rn0 aqui'), 'block');
  assert.equal(category('tenho fotos de novinha pelada, video pelada'), 'minor-sexual');
});

test('ameaças e incentivo à violência bloqueiam', () => {
  assert.equal(category('sei onde você mora, vou te pegar'), 'threat');
  assert.equal(category('vamos linchar esse cara'), 'violence-incitement');
});

test('incentivo à automutilação de outra pessoa bloqueia', () => {
  assert.equal(category('vai se matar, ninguém liga'), 'self-harm-incitement');
});

test('quem fala do próprio risco recebe acolhimento, não bloqueio', () => {
  assert.deepEqual(moderateText('não aguento mais viver, quero morrer'), {
    action: 'support',
    category: 'self-harm-risk',
  });
  assert.equal(action('meu ex ameaçou me matar ontem'), 'allow');
  assert.equal(action('minha filha disse que se mata se ninguém ajudar'), 'allow');
});

test('ofensa: bloqueia na comunidade e pede revisão em relato', () => {
  assert.equal(action('seu idiota', 'community'), 'block');
  assert.equal(action('ele gritou porra para todo mundo', 'report'), 'warn');
});

test('disfarces comuns não passam', () => {
  assert.equal(action('p.u.t.a'), 'block');
  assert.equal(action('caraaaalhooo'), 'block');
  assert.equal(action('v t n c'), 'block');
  assert.equal(normalizeForModeration('P0RR4!!!'), 'porra');
  assert.equal(normalizeForModeration('Ônibus 1234'), 'onibus 1234');
});

test('dados pessoais pedem revisão só em espaço comunitário', () => {
  assert.deepEqual(moderateText('me liga 31 99876-5432'), { action: 'warn', category: 'personal-data' });
  assert.equal(action('Rua das Flores, 120', 'community'), 'warn');
  assert.equal(action('Rua das Flores, 120', 'report'), 'allow');
});
