// Demonstração do ecossistema comercial: o fluxo inteiro passa pelas mesmas regras que a API vai usar.
// Carrega o repositório mock de verdade (com o alias "@/" resolvido por tests/support/alias-hooks.mjs).
import assert from 'node:assert/strict';
import { register } from 'node:module';
import { describe, test } from 'node:test';

register('./support/alias-hooks.mjs', import.meta.url);
const { comercialMockRepository: repo, ComercialDemoError } = await import('../src/services/comercial/comercial.mock.repository.ts');

const LOGO = 'data:image/png;base64,iVBORw0KGgo=';
const day = (offset) => new Date(Date.now() + offset * 24 * 60 * 60 * 1000).toISOString();
const form = {
  tradeName: 'Empresa Teste (DEMONSTRAÇÃO)',
  legalName: 'Empresa Teste Ltda.',
  cnpj: '11.222.333/0001-81',
  responsibleName: 'Pessoa Responsável',
  email: 'contato@empresa-teste.com.br',
  phone: '(31) 3333-4444',
  address: 'Rua Exemplo, 1',
  site: '',
  category: 'servicos',
  description: 'Empresa fictícia criada pelo teste.',
  logoUri: LOGO,
};

describe('demonstração comercial (mock)', () => {
  test('feed: só demonstração, identificado e sem anúncio em análise', async () => {
    const feed = await repo.feed();
    const all = [...feed.stories, ...feed.posts];
    assert.ok(feed.stories.length > 0 && feed.posts.length > 0);
    assert.ok(all.every((ad) => ad.demo && ad.company.tradeName.endsWith('(DEMONSTRAÇÃO)')));
    assert.ok(all.every((ad) => ad.media.every((m) => m.uri === null)), 'nenhuma imagem inventada');
    assert.equal(
      all.some((ad) => ad.title === 'Primeira semana grátis'),
      false,
      'campanha em análise não aparece',
    );
  });

  test('curtir, salvar e votar mudam o estado e voltam', async () => {
    const { posts } = await repo.feed();
    const post = posts[0];
    const liked = await repo.toggleLike(post.id);
    assert.equal(liked.liked, true);
    assert.equal(liked.likes, post.likes + 1);
    const unliked = await repo.toggleLike(post.id);
    assert.equal(unliked.likes, post.likes);
    const saved = await repo.toggleSave(post.id);
    assert.equal(saved.saved, true);
    assert.equal((await repo.activity()).savedAds.length, 1);
    const poll = posts.find((ad) => ad.poll);
    const voted = await repo.vote(poll.id, '1');
    assert.equal(voted.poll.votedOptionId, '1');
    assert.equal(voted.poll.options[1].votes, poll.poll.options[1].votes + 1);
  });

  test('benefícios: só os ativos; denúncia de golpe tira do ar até a análise', async () => {
    const before = await repo.benefits();
    assert.deepEqual(
      before.map((b) => b.status),
      before.map(() => 'ativo'),
    );
    const target = before[0];
    const result = await repo.report({ target: 'beneficio', id: target.id, reason: 'golpe', details: '' });
    assert.ok(result.reportId && result.receivedAt);
    assert.equal(
      (await repo.benefits()).some((b) => b.id === target.id),
      false,
    );
    const [report] = await repo.adminReports();
    assert.equal('reporterKey' in report, false, 'a denúncia não expõe quem denunciou');
    await assert.rejects(repo.decideReport(report.id, 'mantido', 'curto'), ComercialDemoError);
    await repo.decideReport(report.id, 'mantido', 'Cupom conferido com a empresa: é real.');
    assert.equal(
      (await repo.benefits()).some((b) => b.id === target.id),
      true,
    );
  });

  test('empresa: cadastro → verificação → aprovação pela equipe, com histórico', async () => {
    assert.equal(await repo.myCompany(), null);
    await assert.rejects(repo.createCampaign({}), ComercialDemoError, 'sem empresa não cria campanha');
    const saved = await repo.saveCompany(form);
    assert.equal(saved.status, 'incompleto');
    await assert.rejects(repo.submitCompany(), ComercialDemoError, 'sem documentos não envia');
    await assert.rejects(repo.uploadDocument('cartao_cnpj', 'data:text/plain;base64,AAAA'), ComercialDemoError, 'só imagem');
    await repo.uploadDocument('cartao_cnpj', LOGO);
    await repo.uploadDocument('documento_responsavel', LOGO);
    const sent = await repo.submitCompany();
    assert.equal(sent.status, 'aguardando_verificacao');
    await assert.rejects(repo.saveCompany(form), ComercialDemoError, 'em análise não edita');
    await assert.rejects(repo.decideCompany(sent.id, 'reprovar', 'não'), ComercialDemoError, 'reprovar exige justificativa');
    const approved = await repo.decideCompany(sent.id, 'aprovar', '');
    assert.equal(approved.status, 'verificado');
    const audit = await repo.audit();
    assert.equal(audit[0].action, 'empresa.aprovar');
  });

  test('campanha: validação, análise, aprovação e agenda (não aparece antes do início)', async () => {
    const payload = {
      ad: {
        format: 'publicacao',
        title: 'Oferta de teste',
        text: 'Texto do anúncio de teste.',
        description: '',
        media: [{ kind: 'image', uri: LOGO, width: 1080, height: 1080 }],
        cta: 'conhecer_empresa',
        link: '',
        whatsapp: '',
      },
      objective: 'reconhecimento_marca',
      targeting: { city: 'Belo Horizonte' },
      schedule: { startsAt: day(1), endsAt: day(10), budgetCents: 5000 },
      poll: null,
    };
    await assert.rejects(
      repo.createCampaign({ ...payload, targeting: { city: 'BH', missingPersonId: 1 } }),
      ComercialDemoError,
      'segmentação proibida',
    );
    const draft = await repo.createCampaign(payload);
    assert.equal(draft.status, 'rascunho');
    const inReview = await repo.campaignAction(draft.id, 'enviar');
    assert.equal(inReview.status, 'em_analise');
    await assert.rejects(repo.campaignAction(draft.id, 'pausar'), ComercialDemoError);
    const decided = await repo.decideCampaign(draft.id, 'aprovar', '');
    assert.equal(decided.status, 'agendada');
    const feed = await repo.feed();
    assert.equal(
      feed.posts.some((ad) => ad.title === 'Oferta de teste'),
      false,
    );
  });

  test('anúncio que usa desaparecimento é recusado no envio', async () => {
    const created = await repo.createCampaign({
      ad: {
        format: 'publicacao',
        title: 'Ajude a encontrar',
        text: 'Promoção para quem ajudar no caso do bairro.',
        description: '',
        media: [{ kind: 'image', uri: LOGO, width: 1080, height: 1080 }],
        cta: 'conhecer_empresa',
        link: '',
        whatsapp: '',
      },
      objective: 'reconhecimento_marca',
      targeting: { city: 'Belo Horizonte' },
      schedule: { startsAt: day(1), endsAt: day(5), budgetCents: 5000 },
      poll: null,
    });
    await assert.rejects(repo.campaignAction(created.id, 'enviar'), ComercialDemoError);
  });

  test('métricas: impressões válidas contam, a empresa vê só totais', async () => {
    const campaigns = await repo.myCampaigns();
    const live = campaigns.find((c) => c.ad.title === 'Oferta de teste');
    const stats = await repo.campaignStats(live.id);
    assert.equal(stats.impressions, 0);
    assert.ok(stats.regions.every((r) => r.reach === 'menos_de_10' || typeof r.reach === 'number'));
    assert.equal(Object.keys(stats).some((key) => /viewer|email|name|phone/i.test(key)), false);
  });

  test('ativação comercial desligada esconde tudo; ligada mostra de novo', async () => {
    await assert.rejects(repo.setActivation(false, 'curta'), ComercialDemoError);
    await repo.setActivation(false, 'Pausa para revisão jurídica.');
    const off = await repo.feed();
    assert.equal(off.stories.length + off.posts.length, 0);
    assert.equal((await repo.benefits()).length, 0);
    await repo.setActivation(true, 'Revisão concluída, religando.');
    const on = await repo.feed();
    assert.ok(on.posts.length > 0);
  });

  test('planos: preço continua a definir e não aceita valor negativo', async () => {
    const plans = await repo.planConfigs();
    assert.equal(plans.pro.monthlyPriceCents, null);
    await assert.rejects(repo.savePlanConfig({ ...plans.pro, monthlyPriceCents: -1 }), ComercialDemoError);
    assert.deepEqual(await repo.finance(), { connected: false, reason: 'payment_not_configured' });
  });

  test('benefício criado pela empresa só aparece depois da equipe aprovar', async () => {
    const payload = {
      kind: 'cupom',
      title: 'Cupom de teste',
      terms: 'Regras do cupom de teste, válidas só na demonstração.',
      startsAt: day(-1),
      endsAt: day(10),
      discountPercent: null,
      quantity: null,
    };
    await assert.rejects(repo.createBenefit({ ...payload, terms: 'curta' }), ComercialDemoError);
    const created = await repo.createBenefit(payload);
    assert.equal(created.review, 'em_analise');
    assert.equal((await repo.benefits()).some((b) => b.id === created.id), false);
    await assert.rejects(repo.decideBenefit(created.id, 'reprovar', 'não'), ComercialDemoError);
    await repo.decideBenefit(created.id, 'aprovar', '');
    assert.equal((await repo.benefits()).some((b) => b.id === created.id), true);
    await repo.removeBenefit(created.id);
    assert.equal((await repo.benefits()).some((b) => b.id === created.id), false);
  });

  test('equipe da empresa: convite dentro do limite do plano e sem repetir', async () => {
    const team = await repo.team();
    assert.equal(team.length, 1);
    assert.equal(team[0].you, true);
    const invited = await repo.inviteMember({ email: 'editor@empresa-teste.com.br', role: 'anunciante_editor' });
    assert.equal(invited.length, 2);
    assert.equal(invited[1].status, 'convidado');
    await assert.rejects(repo.inviteMember({ email: 'EDITOR@empresa-teste.com.br', role: 'anunciante_leitor' }), ComercialDemoError);
    await assert.rejects(repo.inviteMember({ email: 'dono@empresa-teste.com.br', role: 'anunciante_dono' }), ComercialDemoError);
    await repo.inviteMember({ email: 'leitor@empresa-teste.com.br', role: 'anunciante_leitor' });
    await assert.rejects(repo.inviteMember({ email: 'quarta@empresa-teste.com.br', role: 'anunciante_leitor' }), ComercialDemoError, 'Pro: até 3');
    await assert.rejects(repo.removeMember('m0'), ComercialDemoError, 'responsável não sai');
    assert.equal((await repo.removeMember(invited[1].id)).length, 2);
  });
});
