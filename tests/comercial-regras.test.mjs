// Ecossistema comercial (evolução, desligado em produção): regras de empresas, anúncios, campanhas, segmentação,
// benefícios, parceiros, planos e assinaturas.
import assert from 'node:assert/strict';
import { describe, test } from 'node:test';

import { commercialAreaEnabled } from '../src/lib/comercial/ativacao.ts';
import { ALWAYS_FREE_FEATURES, canBePaidFeature, DEFAULT_PLAN_CONFIG, planAllows, USER_SUBSCRIPTIONS_ENABLED, validatePlanConfig } from '../src/lib/comercial/assinaturas.ts';
import { benefitStatus, benefitVisible, hiddenByReports, validateBenefit } from '../src/lib/comercial/beneficios.ts';
import { AD_WIZARD_STEPS, CAMPAIGN_ACTION_ACTOR, campaignEditable, campaignIsLive, nextCampaignStatus, validateSchedule } from '../src/lib/comercial/campanhas.ts';
import { companyCanPublish, companyFormComplete, formatCnpj, isFreeEmail, isValidCnpj, nextCompanyStatus, validateCompanyForm } from '../src/lib/comercial/empresas.ts';
import { isCounterpartAllowed, partnerPubliclyVisible, SUPPORTER_CATEGORY_TO_MODALITY } from '../src/lib/comercial/patrocinadores.ts';
import { AD_VIDEO_DEFAULTS, adContentIssues, adDraftCanBeSubmitted, validateAdDraft } from '../src/lib/comercial/publicidade.ts';
import { isPlacementAllowed, validateTargeting } from '../src/lib/comercial/seguranca.ts';

const now = new Date('2026-12-11T12:00:00Z');
const at = (days) => new Date(now.getTime() + days * 86400000).toISOString();

describe('cadastro empresarial', () => {
  test('CNPJ: dígitos verificadores, repetidos e máscara', () => {
    assert.equal(isValidCnpj('11.222.333/0001-81'), true);
    assert.equal(isValidCnpj('11222333000181'), true);
    assert.equal(isValidCnpj('11.222.333/0001-82'), false);
    assert.equal(isValidCnpj('00.000.000/0000-00'), false);
    assert.equal(isValidCnpj('123'), false);
    assert.equal(formatCnpj('11222333000181'), '11.222.333/0001-81');
  });

  const form = {
    tradeName: 'Padaria Exemplo', legalName: 'Padaria Exemplo Ltda', cnpj: '11.222.333/0001-81', responsibleName: 'Ana Souza',
    email: 'contato@padariaexemplo.com.br', phone: '(31) 98888-7777', address: 'Rua Exemplo, 100, Belo Horizonte', site: 'https://padariaexemplo.com.br',
    category: 'alimentacao', description: 'Padaria de bairro (DEMONSTRAÇÃO).', logoUri: 'file://logo.png',
  };

  test('formulário completo passa; cada campo obrigatório faltando aparece', () => {
    assert.deepEqual(validateCompanyForm(form), {});
    assert.equal(companyFormComplete(form), true);
    assert.equal(companyFormComplete({ ...form, logoUri: null }), false, 'sem logotipo não está completo');
    const errors = validateCompanyForm({ ...form, tradeName: ' ', cnpj: '11.222.333/0001-80', email: 'x@', phone: '123', site: 'http://inseguro.com', category: '' });
    assert.deepEqual(errors, { tradeName: 'required', cnpj: 'invalid', email: 'invalid', phone: 'invalid', site: 'invalid', category: 'required' });
  });

  test('e-mail gratuito é aceito, mas sinalizado para a equipe conferir', () => {
    assert.equal(isFreeEmail('dono@gmail.com'), true);
    assert.equal(isFreeEmail(form.email), false);
  });

  test('nenhuma empresa se aprova sozinha: só a equipe verifica, e só empresa verificada publica', () => {
    assert.equal(nextCompanyStatus('incompleto', 'aprovar'), null);
    assert.equal(nextCompanyStatus('incompleto', 'enviar_para_verificacao'), 'aguardando_verificacao');
    assert.equal(nextCompanyStatus('aguardando_verificacao', 'aprovar'), 'verificado');
    assert.equal(nextCompanyStatus('aguardando_verificacao', 'pedir_correcao'), 'pendente_correcao');
    assert.equal(nextCompanyStatus('pendente_correcao', 'enviar_para_verificacao'), 'aguardando_verificacao');
    assert.equal(nextCompanyStatus('verificado', 'suspender'), 'suspenso');
    assert.equal(nextCompanyStatus('reprovado', 'aprovar'), null);
    assert.equal(companyCanPublish('verificado'), true);
    for (const status of ['incompleto', 'aguardando_verificacao', 'pendente_correcao', 'reprovado', 'suspenso']) assert.equal(companyCanPublish(status), false);
  });
});

describe('anúncios', () => {
  const draft = {
    format: 'publicacao', title: 'Café da manhã completo', text: 'Pão de queijo quentinho todo dia.', description: '',
    media: [{ kind: 'image', uri: 'a.jpg', width: 1080, height: 1080 }], cta: 'visitar_site', link: 'https://padariaexemplo.com.br', whatsapp: '',
  };

  test('publicação válida pode ir para análise', () => {
    assert.deepEqual(validateAdDraft(draft), []);
    assert.equal(adDraftCanBeSubmitted(draft), true);
  });

  test('formatos: carrossel de 2 a 10, story vertical, vídeo até 30 s, link só https, WhatsApp com número', () => {
    assert.ok(validateAdDraft({ ...draft, format: 'carrossel' }).includes('carousel_count'));
    assert.ok(validateAdDraft({ ...draft, format: 'story' }).includes('story_not_vertical'));
    assert.deepEqual(validateAdDraft({ ...draft, format: 'story', media: [{ kind: 'image', uri: 's.jpg', width: 1080, height: 1920 }] }), []);
    assert.ok(validateAdDraft({ ...draft, media: [{ kind: 'video', uri: 'v.mp4', width: 1080, height: 1080, durationSeconds: 45 }] }).includes('video_too_long'));
    assert.ok(validateAdDraft({ ...draft, link: 'http://padariaexemplo.com.br' }).includes('link_invalid'));
    assert.ok(validateAdDraft({ ...draft, cta: 'conversar_whatsapp', whatsapp: '9999' }).includes('whatsapp_invalid'));
    assert.ok(validateAdDraft({ ...draft, cta: null }).includes('cta_required'));
  });

  test('desaparecimentos e alertas não viram marketing; anúncio não imita aviso de segurança', () => {
    assert.deepEqual(adContentIssues('Ajude a encontrar pessoas desaparecidas comprando aqui'), ['missing_person_marketing']);
    assert.deepEqual(adContentIssues('ALERTA: promoção só hoje'), ['imitates_safety_notice']);
    assert.deepEqual(adContentIssues('Grátis na primeira compra'), ['needs_proof']);
    assert.equal(adDraftCanBeSubmitted({ ...draft, text: 'Urgente: ligue 190 e ganhe desconto' }), false);
    assert.equal(adDraftCanBeSubmitted({ ...draft, text: 'Frete grátis no bairro' }), true, 'promessa vai para a análise, não bloqueia');
  });

  test('vídeo sempre começa sem som e sem repetir', () => {
    assert.deepEqual({ ...AD_VIDEO_DEFAULTS }, { muted: true, autoplayWithSound: false, loop: false });
  });

  test('publicidade só onde a pessoa escolhe entrar; nunca em alertas, emergência, casos ou notificações', () => {
    assert.equal(isPlacementAllowed('empresas_destaques'), true);
    for (const place of ['inicio_alertas', 'mapa_alertas', 'pedir_ajuda', 'alerta_emergencia', 'detalhe_pessoa', 'notificacoes', 'trajeto', 'sofia']) {
      assert.equal(isPlacementAllowed(place), false, place);
    }
  });
});

describe('segmentação', () => {
  test('aceita estado, cidade, região, raio e interesses declarados', () => {
    assert.deepEqual(validateTargeting({ state: 'MG', city: 'Belo Horizonte' }), []);
    assert.deepEqual(validateTargeting({ radiusKm: 5, center: { latitude: -19.92, longitude: -43.94 }, interests: ['alimentacao'] }), []);
  });

  test('recusa desaparecidos, familiares, crianças, alertas, avistamentos, saúde, vulnerabilidade e emergência', () => {
    for (const field of ['missingPerson', 'family', 'children', 'alertHistory', 'sightingLocation', 'health', 'vulnerability', 'emergency', 'backgroundLocation', 'age']) {
      assert.ok(validateTargeting({ city: 'Belo Horizonte', [field]: true }).includes('forbidden_field'), field);
    }
    assert.ok(validateTargeting({ city: 'BH', qualquerCoisa: 1 }).includes('unknown_field'));
    assert.ok(validateTargeting({}).includes('no_area'));
    assert.ok(validateTargeting({ radiusKm: 200, center: { latitude: 0, longitude: 0 } }).includes('radius_out_of_range'));
    assert.ok(validateTargeting({ radiusKm: 5 }).includes('radius_without_center'));
    assert.ok(validateTargeting({ city: 'BH', interests: ['religiao'] }).includes('invalid_interest'));
  });
});

describe('campanhas', () => {
  test('criação → análise → aprovação → agenda → ativa; a empresa não aprova a si mesma', () => {
    assert.equal(nextCampaignStatus('rascunho', 'enviar'), 'em_analise');
    assert.equal(CAMPAIGN_ACTION_ACTOR.aprovar, 'equipe');
    assert.equal(CAMPAIGN_ACTION_ACTOR.ativar, 'sistema');
    assert.equal(nextCampaignStatus('em_analise', 'aprovar'), 'aprovada');
    assert.equal(nextCampaignStatus('aprovada', 'agendar'), 'agendada');
    assert.equal(nextCampaignStatus('agendada', 'ativar'), 'ativa');
    assert.equal(nextCampaignStatus('rascunho', 'aprovar'), null);
  });

  test('reprovação e pedido de alteração', () => {
    assert.equal(nextCampaignStatus('em_analise', 'reprovar'), 'reprovada');
    assert.equal(nextCampaignStatus('reprovada', 'enviar'), null, 'reprovada não volta sozinha para análise');
    assert.equal(nextCampaignStatus('em_analise', 'pedir_alteracoes'), 'alteracoes_solicitadas');
    assert.equal(campaignEditable('alteracoes_solicitadas'), true);
    assert.equal(campaignEditable('aprovada'), false);
    assert.equal(nextCampaignStatus('ativa', 'suspender'), 'suspensa');
  });

  test('orçamento e duração', () => {
    assert.deepEqual(validateSchedule({ startsAt: at(1), endsAt: at(8), budgetCents: 5000 }, now), []);
    assert.ok(validateSchedule({ startsAt: at(-2), endsAt: at(8), budgetCents: 5000 }, now).includes('start_in_past'));
    assert.ok(validateSchedule({ startsAt: at(1), endsAt: at(1), budgetCents: 5000 }, now).includes('end_before_start'));
    assert.ok(validateSchedule({ startsAt: at(1), endsAt: at(120), budgetCents: 5000 }, now).includes('too_long'));
    assert.ok(validateSchedule({ startsAt: at(1), endsAt: at(5), budgetCents: 10 }, now).includes('budget_low'));
  });

  test('só vai ao ar com ativação comercial, empresa verificada, status ativa e dentro das datas', () => {
    const campaign = { status: 'ativa', startsAt: at(-1), endsAt: at(5) };
    assert.equal(campaignIsLive(campaign, true, true, now), true);
    assert.equal(campaignIsLive(campaign, true, false, now), false, 'sem ativação comercial, nada aparece');
    assert.equal(campaignIsLive(campaign, false, true, now), false);
    assert.equal(campaignIsLive({ ...campaign, status: 'aprovada' }, true, true, now), false);
    assert.equal(campaignIsLive({ ...campaign, endsAt: at(-0.5) }, true, true, now), false);
  });

  test('o criador de anúncios tem as 10 etapas pedidas, na ordem', () => {
    assert.deepEqual([...AD_WIZARD_STEPS], ['formato', 'midia', 'conteudo', 'objetivo', 'regiao', 'orcamento', 'previa', 'envio', 'analise', 'publicacao']);
  });
});

describe('benefícios', () => {
  const benefit = {
    kind: 'desconto', title: '10% no café', terms: 'Válido de segunda a sexta, uma vez por pessoa, apresentando o app.',
    startsAt: at(-1), endsAt: at(10), discountPercent: 10, quantity: 100, used: 3, removed: false,
  };

  test('validade: agendado, ativo, esgotado, vencido e retirado', () => {
    assert.equal(benefitStatus(benefit, now), 'ativo');
    assert.equal(benefitStatus({ ...benefit, startsAt: at(1) }, now), 'agendado');
    assert.equal(benefitStatus({ ...benefit, used: 100 }, now), 'esgotado');
    assert.equal(benefitStatus({ ...benefit, endsAt: at(-0.1) }, now), 'expirado');
    assert.equal(benefitStatus({ ...benefit, removed: true }, now), 'retirado');
    assert.equal(benefitVisible({ ...benefit, endsAt: at(-0.1) }, now), false);
  });

  test('sem regras, sem validade ou com desconto impossível não entra', () => {
    assert.deepEqual(validateBenefit(benefit), []);
    assert.ok(validateBenefit({ ...benefit, terms: 'curto' }).includes('terms_required'));
    assert.ok(validateBenefit({ ...benefit, discountPercent: 150 }).includes('discount_invalid'));
    assert.ok(validateBenefit({ ...benefit, endsAt: benefit.startsAt }).includes('dates_invalid'));
  });

  test('denúncia de golpe tira do ar na hora; três pessoas diferentes também', () => {
    assert.equal(hiddenByReports([{ reason: 'golpe', reporterKey: 'a' }]), true);
    assert.equal(hiddenByReports([{ reason: 'expirado', reporterKey: 'a' }, { reason: 'falso', reporterKey: 'a' }]), false);
    assert.equal(hiddenByReports(['a', 'b', 'c'].map((key) => ({ reason: 'falso', reporterKey: key }))), true);
  });
});

describe('parceiros, planos e assinaturas', () => {
  test('parceiro só aparece com parceria ativa, contrato, autorização de marca e dentro do período', () => {
    const partner = { status: 'ativo', brandAuthorization: true, contractSigned: true, startsAt: at(-10), endsAt: at(300) };
    assert.equal(partnerPubliclyVisible(partner, now), true);
    assert.equal(partnerPubliclyVisible({ ...partner, status: 'prospeccao' }, now), false, 'empresa em prospecção nunca aparece');
    assert.equal(partnerPubliclyVisible({ ...partner, brandAuthorization: false }, now), false);
    assert.equal(partnerPubliclyVisible({ ...partner, contractSigned: false }, now), false);
    assert.equal(partnerPubliclyVisible({ ...partner, endsAt: at(-1) }, now), false);
    assert.equal(SUPPORTER_CATEGORY_TO_MODALITY.patrocinador, 'patrocinador_institucional');
    assert.equal(isCounterpartAllowed('relatorio_impacto'), true);
    assert.equal(isCounterpartAllowed('dados_usuarios'), false);
  });

  test('planos sem preço fixo e configuração conferida', () => {
    for (const plan of Object.values(DEFAULT_PLAN_CONFIG)) {
      assert.equal(plan.monthlyPriceCents, null);
      assert.deepEqual(validatePlanConfig(plan), []);
    }
    assert.equal(planAllows(DEFAULT_PLAN_CONFIG.basico, 'campanhas'), false);
    assert.equal(planAllows(DEFAULT_PLAN_CONFIG.pro, 'campanhas'), true);
    assert.ok(validatePlanConfig({ ...DEFAULT_PLAN_CONFIG.pro, monthlyPriceCents: -1 }).includes('price_negative'));
  });

  test('segurança nunca é paga e as assinaturas de pessoas estão desligadas', () => {
    assert.equal(USER_SUBSCRIPTIONS_ENABLED, false);
    for (const feature of ALWAYS_FREE_FEATURES) assert.equal(canBePaidFeature(feature), false, feature);
    assert.equal(canBePaidFeature('tema_personalizado'), true);
  });

  test('a área comercial fica desligada em produção sem a chave', () => {
    assert.equal(commercialAreaEnabled(undefined, false), false);
    assert.equal(commercialAreaEnabled('', false), false);
    assert.equal(commercialAreaEnabled('true', false), true);
    assert.equal(commercialAreaEnabled(undefined, true), true);
    assert.equal(commercialAreaEnabled('false', true), false);
  });
});
