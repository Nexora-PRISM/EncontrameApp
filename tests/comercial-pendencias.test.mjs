// Ecossistema comercial (evolução): documentos obrigatórios, análise de benefícios e convites da equipe.
import assert from 'node:assert/strict';
import { describe, test } from 'node:test';

import { benefitListed } from '../src/lib/comercial/beneficios.ts';
import { missingDocuments, REQUIRED_DOCUMENTS } from '../src/lib/comercial/empresas.ts';
import { can, validateInvite } from '../src/lib/comercial/permissoes.ts';

const DAY = 24 * 60 * 60 * 1000;
const now = new Date('2026-12-11T12:00:00Z');
const benefit = {
  kind: 'cupom',
  title: 'Cupom',
  terms: 'Regras do cupom com mais de vinte letras.',
  startsAt: new Date(now.getTime() - DAY).toISOString(),
  endsAt: new Date(now.getTime() + DAY).toISOString(),
  discountPercent: null,
  quantity: null,
  used: 0,
  removed: false,
};

describe('pendências do comercial', () => {
  test('documentos: cartão CNPJ e documento do responsável são obrigatórios', () => {
    assert.deepEqual(REQUIRED_DOCUMENTS, ['cartao_cnpj', 'documento_responsavel']);
    assert.deepEqual(missingDocuments([]), ['cartao_cnpj', 'documento_responsavel']);
    assert.deepEqual(missingDocuments(['cartao_cnpj', 'contrato_social']), ['documento_responsavel']);
    assert.deepEqual(missingDocuments(['documento_responsavel', 'cartao_cnpj']), []);
  });

  test('benefício só aparece aprovado e dentro do período', () => {
    assert.equal(benefitListed(benefit, 'aprovado', now), true);
    assert.equal(benefitListed(benefit, 'em_analise', now), false);
    assert.equal(benefitListed(benefit, 'reprovado', now), false);
    assert.equal(benefitListed({ ...benefit, removed: true }, 'aprovado', now), false);
    assert.equal(benefitListed(benefit, 'aprovado', new Date(now.getTime() + 2 * DAY)), false);
  });

  test('convite da equipe: e-mail, papel permitido, sem repetir e dentro do limite', () => {
    assert.deepEqual(validateInvite('pessoa@empresa.com.br', 'anunciante_editor', ['dono@empresa.com.br'], 1, 3), []);
    assert.ok(validateInvite('sem-arroba', 'anunciante_editor', [], 1, 3).includes('email_invalid'));
    assert.ok(validateInvite('a@b.com', 'anunciante_dono', [], 1, 3).includes('role_invalid'));
    assert.ok(validateInvite('A@B.com', 'anunciante_leitor', ['a@b.com'], 2, 3).includes('duplicate'));
    assert.ok(validateInvite('c@d.com', 'anunciante_leitor', [], 3, 3).includes('limit_reached'));
  });

  test('permissões novas: editor cria benefício; leitor não; moderação decide benefício', () => {
    assert.equal(can({ role: 'anunciante_editor', companyId: 'x' }, 'beneficio.criar', 'x'), true);
    assert.equal(can({ role: 'anunciante_leitor', companyId: 'x' }, 'beneficio.criar', 'x'), false);
    assert.equal(can({ role: 'anunciante_editor', companyId: 'x' }, 'beneficio.criar', 'y'), false);
    assert.equal(can({ role: 'equipe_moderacao', companyId: null }, 'admin.beneficios.decidir'), true);
    assert.equal(can({ role: 'equipe_financeiro', companyId: null }, 'admin.beneficios.decidir'), false);
    assert.equal(can({ role: 'anunciante_editor', companyId: 'x' }, 'empresa.gerir_equipe', 'x'), false);
  });
});
