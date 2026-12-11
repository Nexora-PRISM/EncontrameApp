/**
 * Demonstração do ecossistema comercial. Empresas, campanhas, benefícios e números são fictícios e terminam em
 * "(DEMONSTRAÇÃO)"; nenhuma marca real, logotipo, foto ou telefone de verdade. As imagens são espaços reservados.
 *
 * Mesmo em demonstração, tudo passa pelas regras de `@/lib/comercial` (as mesmas que a API vai usar): estados da
 * empresa e da campanha, validação do anúncio, segmentação segura, benefícios vencidos, denúncias, permissões,
 * métricas válidas e histórico das decisões. Os dados vivem só na memória deste aparelho e somem ao fechar o app.
 */
import { DEFAULT_PLAN_CONFIG, planAllows, validatePlanConfig, type PlanConfig } from '@/lib/comercial/assinaturas';
import { benefitListed as benefitListedRule, benefitStatus, hiddenByReports, validateBenefit, type Benefit, type BenefitReview } from '@/lib/comercial/beneficios';
import {
  CAMPAIGN_ACTION_ACTOR,
  CAMPAIGN_ACTIONS_WITH_REASON,
  campaignIsLive,
  nextCampaignStatus,
  validateSchedule,
  type CampaignAction,
  type CampaignStatus,
} from '@/lib/comercial/campanhas';
import {
  COMPANY_ACTIONS_WITH_REASON,
  COMPANY_DOCUMENTS,
  DOCUMENT_MAX_BYTES,
  companyCanPublish,
  companyFormComplete,
  isFreeEmail,
  missingDocuments,
  nextCompanyStatus,
  type CompanyAction,
  type CompanyCategory,
  type CompanyDocument,
  type CompanyForm,
  type CompanyStatus,
} from '@/lib/comercial/empresas';
import { visibleCommercialPlaces } from '@/lib/comercial/mapa';
import { aggregateAdEvents, regionBreakdown, type AdEvent } from '@/lib/comercial/metricas';
import { auditEntryValid, can, validateInvite, type Actor, type CommercialAction, type CommercialRole } from '@/lib/comercial/permissoes';
import { adContentIssues, adDraftCanBeSubmitted, type AdDraft } from '@/lib/comercial/publicidade';
import { validateTargeting, type Targeting } from '@/lib/comercial/seguranca';
import { msg } from '@/lib/i18n-msg';
import type { ComercialRepository } from '@/services/comercial/comercial.repository';
import type {
  AdMediaItem,
  AdminBenefit,
  AdminCampaign,
  AdminCompany,
  AdminReport,
  AdPreferences,
  AuditItem,
  BenefitItem,
  BenefitPayload,
  CampaignItem,
  CampaignPayload,
  CommercialPlaceItem,
  CompanyPage,
  CompanySummary,
  ImpactCampaign,
  MyBenefit,
  MyCompany,
  PartnerContract,
  PlanConfigs,
  PollDraft,
  ReportPayload,
  SponsoredAd,
  TeamMember,
} from '@/services/comercial/comercial.types';

const DAY = 24 * 60 * 60 * 1000;
const at = (offsetDays: number) => new Date(Date.now() + offsetDays * DAY).toISOString();
const wait = () => new Promise((resolve) => setTimeout(resolve, 200));
const clone = <T>(value: T): T => JSON.parse(JSON.stringify(value)) as T;

/** Erro de regra da demonstração. A mensagem é um texto em português marcado para tradução (a tela usa tr()). */
export class ComercialDemoError extends Error {}
function fail(text: string): never {
  throw new ComercialDemoError(text);
}

/** A demonstração simula a ativação comercial (ligada) para mostrar o fluxo inteiro. Em produção, só a Nexora decide. */
let activation = { active: true, changedAt: null as string | null };

/** Chave anônima do aparelho para as métricas: aleatória e trocada a cada dia (nunca a conta). */
const sessionSeed = Math.random().toString(36).slice(2, 10);
const viewerKey = () => `${sessionSeed}-${new Date().toISOString().slice(0, 10)}`;

// ---------------------------------------------------------------- empresas

type MockCompany = {
  id: string;
  form: CompanyForm;
  status: CompanyStatus;
  statusReason: string | null;
  city: string;
  hours: string;
  whatsapp: string | null;
  location: { latitude: number; longitude: number } | null;
  following: boolean;
  submittedAt: string;
};

const company = (
  id: string,
  tradeName: string,
  category: CompanyCategory,
  description: string,
  extra: Partial<MockCompany> & { email?: string } = {},
): MockCompany => ({
  id,
  form: {
    tradeName,
    legalName: `${tradeName.replace(' (DEMONSTRAÇÃO)', '')} Ltda. (DEMONSTRAÇÃO)`,
    cnpj: '',
    responsibleName: 'Responsável (DEMONSTRAÇÃO)',
    email: extra.email ?? 'contato@exemplo.com.br',
    phone: '',
    address: 'Rua Exemplo, 100 — Centro, Belo Horizonte (endereço fictício)',
    site: '',
    category,
    description,
    logoUri: null,
  },
  status: 'verificado',
  statusReason: null,
  city: 'Belo Horizonte',
  hours: 'Seg. a sáb., 8h às 18h (exemplo)',
  whatsapp: null,
  location: null,
  following: false,
  submittedAt: at(-30),
  ...extra,
});

let companies: MockCompany[] = [
  company('c1', 'Padaria Pão da Praça (DEMONSTRAÇÃO)', 'alimentacao', 'Padaria de bairro fictícia, criada só para demonstrar a área de empresas.', {
    location: { latitude: -19.9208, longitude: -43.9378 },
  }),
  company('c2', 'Ótica Visão Clara (DEMONSTRAÇÃO)', 'saude', 'Ótica fictícia usada para demonstrar benefícios e carrossel.', {
    location: { latitude: -19.9152, longitude: -43.9301 },
  }),
  company('c3', 'Academia Movimento (DEMONSTRAÇÃO)', 'saude', 'Academia fictícia usada para demonstrar campanhas interativas.', {
    location: { latitude: -19.9265, longitude: -43.9412 },
  }),
  company('c4', 'Livraria Página Viva (DEMONSTRAÇÃO)', 'comercio', 'Livraria fictícia usada para demonstrar stories.', {
    location: { latitude: -19.9121, longitude: -43.9392 },
  }),
  company('c5', 'Chaveiro Centro 24h (DEMONSTRAÇÃO)', 'servicos', 'Serviço fictício usado para demonstrar vídeo e WhatsApp.', {
    location: { latitude: -19.9189, longitude: -43.9255 },
  }),
  company('c6', 'Mercadinho Bom Preço (DEMONSTRAÇÃO)', 'comercio', 'Cadastro fictício aguardando a verificação da equipe.', {
    status: 'aguardando_verificacao',
    email: 'mercadinho.exemplo@gmail.com',
    submittedAt: at(-1),
  }),
];

/** A empresa da conta que está usando a demonstração (criada no portal). */
let myCompanyId: string | null = null;
const myPlan: MyCompany['plan'] = 'pro';

const initials = (name: string) =>
  name
    .replace(' (DEMONSTRAÇÃO)', '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() ?? '')
    .join('');

const summary = (item: MockCompany): CompanySummary => ({
  id: item.id,
  tradeName: item.form.tradeName,
  category: item.form.category === '' ? 'servicos' : item.form.category,
  verified: item.status === 'verificado',
  city: item.city,
  initials: initials(item.form.tradeName),
  logoUri: item.form.logoUri,
  demo: true,
});

const findCompany = (id: string) => companies.find((item) => item.id === id) ?? fail(msg('Empresa não encontrada.'));

// ---------------------------------------------------------------- anúncios (campanhas no ar)

type MockAd = {
  id: string;
  campaignId: string;
  companyId: string;
  status: CampaignStatus;
  statusReason: string | null;
  objective: CampaignItem['objective'];
  ad: AdDraft;
  media: AdMediaItem[];
  targeting: Targeting;
  schedule: CampaignItem['schedule'];
  poll: (PollDraft & { votes: number[] }) | null;
  createdAt: string;
  likes: number;
  likedBy: Set<string>;
  savedBy: Set<string>;
  votedBy: Map<string, number>;
};

const placeholder = (caption: string, vertical = false, video?: number): AdMediaItem => ({
  kind: video ? 'video' : 'image',
  uri: null,
  caption,
  width: 1080,
  height: vertical ? 1920 : 1080,
  ...(video ? { durationSeconds: video } : {}),
});

let adSeq = 100;
const seedAd = (
  companyId: string,
  format: AdDraft['format'],
  title: string,
  text: string,
  media: AdMediaItem[],
  cta: AdDraft['cta'],
  extra: Partial<MockAd> = {},
): MockAd => {
  adSeq += 1;
  return {
    id: `ad${adSeq}`,
    campaignId: `cp${adSeq}`,
    companyId,
    status: 'ativa',
    statusReason: null,
    objective: 'reconhecimento_marca',
    ad: { format, title, text, description: '', media: [], cta, link: '', whatsapp: '' },
    media,
    targeting: { city: 'Belo Horizonte' },
    schedule: { startsAt: at(-3), endsAt: at(25), budgetCents: 5000 },
    poll: null,
    createdAt: at(-4),
    likes: 0,
    likedBy: new Set(),
    savedBy: new Set(),
    votedBy: new Map(),
    ...extra,
  };
};

let ads: MockAd[] = [
  seedAd('c4', 'story', 'Lançamentos da semana', 'Conheça os livros que chegaram (exemplo).', [placeholder('Vitrine de livros', true), placeholder('Cantinho infantil', true)], 'conhecer_empresa', { likes: 4 }),
  seedAd('c1', 'story', 'Fornada das 7h', 'Pão saindo do forno (exemplo).', [placeholder('Fornada da manhã', true)], 'conhecer_empresa', { likes: 9 }),
  seedAd('c3', 'story', 'Aula aberta no sábado', 'Treino ao ar livre na praça (exemplo).', [placeholder('Treino na praça', true)], 'participar'),
  seedAd('c1', 'publicacao', 'Café da manhã completo', 'Pão, café e fruta com preço de bairro. Conteúdo fictício de demonstração.', [placeholder('Mesa de café da manhã')], 'conhecer_empresa', {
    likes: 12,
    objective: 'visitas_estabelecimento',
  }),
  seedAd('c2', 'carrossel', 'Armações para toda a família', 'Passe para o lado e veja os modelos (exemplo).', [placeholder('Armações infantis'), placeholder('Armações clássicas'), placeholder('Óculos de sol')], 'ver_beneficio', {
    likes: 7,
    objective: 'divulgacao_promocoes',
  }),
  seedAd('c3', 'interativa', 'Qual horário você prefere para treinar?', 'Responda a enquete: a academia (fictícia) vai abrir uma turma nova.', [], 'participar', {
    likes: 3,
    objective: 'divulgacao_servicos',
    poll: { question: 'Qual horário você prefere para treinar?', options: ['Manhã', 'Tarde', 'Noite'], votes: [5, 2, 8] },
  }),
  seedAd('c5', 'publicacao', 'Perdeu a chave? Atendimento no centro', 'Vídeo curto de demonstração, sem som até você tocar.', [placeholder('Vídeo de demonstração', false, 15)], 'conversar_whatsapp', {
    likes: 2,
    objective: 'conversas_whatsapp',
  }),
  // Na fila da equipe: promete "grátis", então a análise confere antes de aprovar.
  seedAd('c3', 'publicacao', 'Primeira semana grátis', 'Treine uma semana grátis na unidade do centro (exemplo).', [placeholder('Sala de musculação')], 'conhecer_empresa', {
    status: 'em_analise',
    objective: 'divulgacao_promocoes',
  }),
];

const events: AdEvent[] = [];

const feedVisible = (item: MockAd, now: Date) => {
  const owner = companies.find((c) => c.id === item.companyId);
  if (!owner) return false;
  if (hiddenByReports(reportsFor('anuncio', item.id))) return false;
  return campaignIsLive(
    { status: item.status, startsAt: item.schedule.startsAt, endsAt: item.schedule.endsAt },
    companyCanPublish(owner.status),
    activation.active,
    now,
  );
};

const toSponsored = (item: MockAd): SponsoredAd => {
  const key = viewerKey();
  const voted = item.votedBy.get(key);
  return {
    id: item.id,
    format: item.ad.format,
    company: summary(findCompany(item.companyId)),
    title: item.ad.title,
    text: item.ad.text,
    description: item.ad.description,
    media: item.media,
    cta: item.ad.cta ?? 'conhecer_empresa',
    link: item.ad.link.trim() || null,
    whatsapp: item.ad.whatsapp.trim() || null,
    publishedAt: item.schedule.startsAt,
    likes: item.likes,
    liked: item.likedBy.has(key),
    saved: item.savedBy.has(key),
    poll: item.poll
      ? {
          question: item.poll.question,
          options: item.poll.options.map((label, index) => ({ id: String(index), label, votes: item.poll?.votes[index] ?? 0 })),
          votedOptionId: voted == null ? null : String(voted),
        }
      : null,
    demo: true,
  };
};

const findAd = (id: string) => ads.find((item) => item.id === id) ?? fail(msg('Anúncio não encontrado.'));

/** Ações automáticas do servidor (agenda): aprovada → agendada → ativa → encerrada no fim do período. */
function tick(now = new Date()) {
  for (const item of ads) {
    if (item.status === 'aprovada') item.status = 'agendada';
    if (item.status === 'agendada' && activation.active && now.getTime() >= new Date(item.schedule.startsAt).getTime()) item.status = 'ativa';
    if (['agendada', 'ativa', 'pausada'].includes(item.status) && now.getTime() >= new Date(item.schedule.endsAt).getTime()) {
      item.status = 'encerrada';
      item.statusReason = msg('Período da campanha terminou.');
    }
  }
}

// ---------------------------------------------------------------- benefícios, denúncias, impacto, mapa

type MockBenefit = Benefit & {
  id: string;
  companyId: string;
  savedBy: Set<string>;
  /** Benefícios de exemplo já vêm aprovados; os criados no portal passam pela equipe. */
  review?: BenefitReview;
  reviewReason?: string | null;
  createdAt?: string;
};

let benefits: MockBenefit[] = [
  {
    id: 'b1',
    companyId: 'c1',
    kind: 'cupom',
    title: '10% no café da manhã (exemplo)',
    terms: 'Cupom fictício de demonstração. Num benefício real, a empresa informa aqui as regras, a validade e onde usar.',
    startsAt: at(-5),
    endsAt: at(20),
    discountPercent: null,
    quantity: 100,
    used: 37,
    removed: false,
    savedBy: new Set(),
  },
  {
    id: 'b2',
    companyId: 'c2',
    kind: 'desconto',
    title: '15% em armações (exemplo)',
    terms: 'Desconto fictício de demonstração, válido só nesta simulação. Não vale em nenhuma loja real.',
    startsAt: at(-2),
    endsAt: at(10),
    discountPercent: 15,
    quantity: null,
    used: 0,
    removed: false,
    savedBy: new Set(),
  },
  {
    id: 'b3',
    companyId: 'c3',
    kind: 'servico_gratuito',
    title: 'Aula experimental (exemplo)',
    terms: 'Serviço fictício de demonstração. Uma aula por pessoa, com agendamento pelo WhatsApp da empresa.',
    startsAt: at(-1),
    endsAt: at(30),
    discountPercent: null,
    quantity: 20,
    used: 20,
    removed: false,
    savedBy: new Set(),
  },
  {
    id: 'b4',
    companyId: 'c4',
    kind: 'promocao_temporaria',
    title: 'Feira do livro usado (exemplo)',
    terms: 'Promoção fictícia de demonstração que já venceu: não aparece na lista, só em "Salvos" se alguém salvou.',
    startsAt: at(-20),
    endsAt: at(-1),
    discountPercent: null,
    quantity: null,
    used: 0,
    removed: false,
    savedBy: new Set(),
  },
  {
    id: 'b5',
    companyId: 'c5',
    kind: 'condicao_especial',
    title: 'Cópia de chave na hora (exemplo)',
    terms: 'Condição fictícia de demonstração que começa na semana que vem: ainda não aparece na lista.',
    startsAt: at(7),
    endsAt: at(37),
    discountPercent: null,
    quantity: null,
    used: 0,
    removed: false,
    savedBy: new Set(),
  },
];

type MockReport = AdminReport & { reporterKey: string };
let reports: MockReport[] = [];
let reportSeq = 1;

/** A denúncia nunca mostra quem denunciou (nem à equipe nem à empresa). */
const publicReport = (report: MockReport): AdminReport => ({
  id: report.id,
  target: report.target,
  targetId: report.targetId,
  targetTitle: report.targetTitle,
  reason: report.reason,
  details: report.details,
  createdAt: report.createdAt,
  status: report.status,
  demo: true,
});

const reportsFor = (target: ReportPayload['target'], id: string) =>
  reports.filter((report) => report.target === target && report.targetId === id && report.status === 'aberta');

const toBenefit = (item: MockBenefit, now: Date): BenefitItem => ({
  id: item.id,
  company: summary(findCompany(item.companyId)),
  kind: item.kind,
  title: item.title,
  terms: item.terms,
  startsAt: item.startsAt,
  endsAt: item.endsAt,
  discountPercent: item.discountPercent,
  quantity: item.quantity,
  used: item.used,
  status: benefitStatus(item, now),
  saved: item.savedBy.has(viewerKey()),
  demo: true,
});

const toMyBenefit = (item: MockBenefit, now: Date): MyBenefit => ({
  ...toBenefit(item, now),
  review: item.review ?? 'aprovado',
  reviewReason: item.reviewReason ?? null,
  removed: item.removed,
});

/** A equipe sempre começa com a pessoa logada como responsável. */
function ensureOwner(): TeamMember[] {
  if (teamMembers.length === 0) {
    teamMembers = [{ id: 'm0', email: 'voce@empresa-demonstracao.com.br', role: 'anunciante_dono', status: 'ativo', you: true }];
  }
  return clone(teamMembers);
}

const benefitListed = (item: MockBenefit, now: Date) => {
  const owner = companies.find((c) => c.id === item.companyId);
  return (
    owner != null &&
    companyCanPublish(owner.status) &&
    activation.active &&
    benefitListedRule(item, item.review ?? 'aprovado', now) &&
    !hiddenByReports(reportsFor('beneficio', item.id))
  );
};

const impact: ImpactCampaign[] = [
  {
    id: 'i1',
    title: 'Semana de prevenção nas escolas (DEMONSTRAÇÃO)',
    summary: 'Exemplo de campanha social: rodas de conversa sobre segurança e sobre o que fazer quando alguém some.',
    organizer: 'Nexora Prism (exemplo)',
    supporters: ['Empresa Exemplo A', 'Instituto Exemplo B'],
    period: 'Março (exemplo)',
    results: [
      { label: 'Escolas visitadas (número fictício)', value: '12' },
      { label: 'Pessoas alcançadas (número fictício)', value: '1.800' },
    ],
    howToJoin: 'Escolas interessadas falam com a equipe pelo e-mail de suporte.',
    demo: true,
  },
  {
    id: 'i2',
    title: 'Mutirão de cartazes no bairro (DEMONSTRAÇÃO)',
    summary: 'Exemplo de ação comunitária: comércios do bairro oferecem a vitrine para cartazes de casos ativos.',
    organizer: 'Comércio Exemplo C (exemplo)',
    supporters: ['Associação Exemplo D'],
    period: 'Abril (exemplo)',
    results: [{ label: 'Comércios participantes (número fictício)', value: '25' }],
    howToJoin: 'Comércios interessados falam com a equipe pelo e-mail de suporte.',
    demo: true,
  },
];

const placesSeed: CommercialPlaceItem[] = [
  ...['c1', 'c2', 'c3', 'c4', 'c5'].map((id, index) => {
    const item = companies.find((c) => c.id === id);
    return {
      id: `p-${id}`,
      kind: 'comercial' as const,
      name: item?.form.tradeName ?? '',
      category: item?.form.category === '' ? 'servicos' : (item?.form.category ?? 'servicos'),
      address: item?.form.address ?? '',
      hours: item?.hours ?? '',
      latitude: item?.location?.latitude ?? 0,
      longitude: item?.location?.longitude ?? 0,
      sponsored: index < 2,
      companyId: id,
      demo: true,
    };
  }),
  {
    id: 'p-u1',
    kind: 'servico_util',
    name: 'Ponto de informação (DEMONSTRAÇÃO)',
    category: 'servico_util',
    address: 'Praça Exemplo, s/n (endereço fictício)',
    hours: '24 horas (exemplo)',
    latitude: -19.9235,
    longitude: -43.9334,
    sponsored: false,
    companyId: null,
    demo: true,
  },
];

let preferences: AdPreferences = { personalized: false, interests: [], showPlacesOnMap: true };

// ---------------------------------------------------------------- painel da equipe (planos, parceiros, histórico)

let plans: PlanConfigs = clone(DEFAULT_PLAN_CONFIG);

const contracts: PartnerContract[] = [
  {
    id: 'k1',
    name: 'Empresa Exemplo A',
    modality: 'patrocinador_institucional',
    status: 'ativo',
    brandAuthorization: true,
    contractSigned: true,
    startsAt: at(-60),
    endsAt: at(300),
    counterparts: ['logotipo_parceiros', 'relatorio_impacto'],
    demo: true,
  },
  {
    id: 'k2',
    name: 'Fundação Exemplo F',
    modality: 'apoiador_campanhas',
    status: 'negociacao',
    brandAuthorization: false,
    contractSigned: false,
    startsAt: null,
    endsAt: null,
    counterparts: ['mencao_campanha'],
    demo: true,
  },
  {
    id: 'k3',
    name: 'Rede Exemplo G',
    modality: 'parceiro_regional',
    status: 'prospeccao',
    brandAuthorization: false,
    contractSigned: false,
    startsAt: null,
    endsAt: null,
    counterparts: [],
    demo: true,
  },
];

let audit: AuditItem[] = [];
let auditSeq = 1;

/** A conta de demonstração é da equipe com papel de administração (no app real, o papel vem da API). */
const STAFF: Actor & { id: string } = { id: 'equipe-demo', role: 'admin_nexora', companyId: null };

function requireStaff(action: CommercialAction) {
  if (!can(STAFF, action)) fail(msg('Seu papel na equipe não permite esta ação.'));
}

function record(action: string, target: string, reason: string | null, role: CommercialRole = STAFF.role) {
  const entry = { at: new Date().toISOString(), actorId: STAFF.id, actorRole: role, action, target, reason };
  if (!auditEntryValid(entry)) fail(msg('Escreva a justificativa (pelo menos 10 letras).'));
  audit = [{ id: String(auditSeq++), ...entry }, ...audit];
}

// ---------------------------------------------------------------- portal da empresa

const ADVERTISER = (): Actor => ({ role: 'anunciante_dono', companyId: myCompanyId });

/** Documentos enviados pela empresa da demonstração (só na memória). */
let sentDocuments: CompanyDocument[] = [];
/** Equipe da empresa da demonstração: a pessoa logada é a dona. */
let teamMembers: TeamMember[] = [];
let teamSeq = 1;

function requireAdvertiser(action: CommercialAction) {
  if (!myCompanyId) fail(msg('Cadastre a empresa primeiro.'));
  if (!can(ADVERTISER(), action, myCompanyId)) fail(msg('Seu papel na empresa não permite esta ação.'));
}

const toMyCompany = (item: MockCompany): MyCompany => ({
  id: item.id,
  status: item.status,
  statusReason: item.statusReason,
  form: { ...item.form },
  documents: COMPANY_DOCUMENTS.map((kind) => ({ kind, sent: sentDocuments.includes(kind) })),
  plan: myPlan,
  planConfig: clone(plans[myPlan]),
  role: 'anunciante_dono',
  demo: true,
});

const toCampaign = (item: MockAd): CampaignItem => ({
  id: item.campaignId,
  status: item.status,
  statusReason: item.statusReason,
  objective: item.objective,
  ad: {
    ...item.ad,
    media: item.media.map((m) => ({ kind: m.kind, uri: m.uri ?? '', width: m.width, height: m.height, durationSeconds: m.durationSeconds })),
  },
  poll: item.poll ? { question: item.poll.question, options: [...item.poll.options] } : null,
  targeting: item.targeting,
  schedule: item.schedule,
  createdAt: item.createdAt,
  demo: true,
});

const findCampaign = (campaignId: string) => ads.find((item) => item.campaignId === campaignId) ?? fail(msg('Campanha não encontrada.'));

function validatePoll(poll: PollDraft | null, format: AdDraft['format']) {
  if (format !== 'interativa') return;
  if (!poll || !poll.question.trim() || poll.options.filter((o) => o.trim()).length < 2 || poll.options.length > 4) {
    fail(msg('A enquete precisa de uma pergunta e de 2 a 4 opções.'));
  }
  if (adContentIssues(`${poll?.question}\n${poll?.options.join('\n')}`).some((issue) => issue !== 'needs_proof')) {
    fail(msg('Anúncios não podem usar desaparecimentos, alertas ou casos.'));
  }
}

const ACTIVE: CampaignStatus[] = ['em_analise', 'aprovada', 'agendada', 'ativa', 'pausada'];

export const comercialMockRepository: ComercialRepository = {
  // ------------------------------------------------------------ pessoas
  async feed() {
    await wait();
    tick();
    const now = new Date();
    const live = ads.filter((item) => feedVisible(item, now));
    return {
      stories: live.filter((item) => item.ad.format === 'story').map(toSponsored),
      posts: live.filter((item) => item.ad.format !== 'story' && item.ad.format !== 'mapa').map(toSponsored),
    };
  },

  async company(id) {
    await wait();
    tick();
    const item = findCompany(id);
    if (item.status !== 'verificado' && item.id !== myCompanyId) fail(msg('Empresa não encontrada.'));
    const now = new Date();
    return {
      ...summary(item),
      description: item.form.description,
      address: item.form.address,
      hours: item.hours,
      phone: item.form.phone || null,
      whatsapp: item.whatsapp,
      site: item.form.site || null,
      location: item.location,
      following: item.following,
      ads: ads.filter((ad) => ad.companyId === id && feedVisible(ad, now)).map(toSponsored),
      benefits: benefits.filter((b) => b.companyId === id && benefitListed(b, now)).map((b) => toBenefit(b, now)),
    } satisfies CompanyPage;
  },

  async toggleLike(adId) {
    await wait();
    const item = findAd(adId);
    const key = viewerKey();
    if (item.likedBy.has(key)) {
      item.likedBy.delete(key);
      item.likes = Math.max(0, item.likes - 1);
    } else {
      item.likedBy.add(key);
      item.likes += 1;
      events.push({ kind: 'curtir', adId, viewerKey: key, at: Date.now(), region: 'Belo Horizonte' });
    }
    return toSponsored(item);
  },

  async toggleSave(adId) {
    await wait();
    const item = findAd(adId);
    const key = viewerKey();
    if (item.savedBy.has(key)) item.savedBy.delete(key);
    else {
      item.savedBy.add(key);
      events.push({ kind: 'salvar', adId, viewerKey: key, at: Date.now(), region: 'Belo Horizonte' });
    }
    return toSponsored(item);
  },

  async vote(adId, optionId) {
    await wait();
    const item = findAd(adId);
    const index = Number(optionId);
    if (!item.poll || !Number.isInteger(index) || index < 0 || index >= item.poll.options.length) fail(msg('Opção inválida.'));
    const key = viewerKey();
    const previous = item.votedBy.get(key);
    if (item.poll) {
      if (previous != null) item.poll.votes[previous] = Math.max(0, (item.poll.votes[previous] ?? 0) - 1);
      item.poll.votes[index] = (item.poll.votes[index] ?? 0) + 1;
    }
    item.votedBy.set(key, index);
    return toSponsored(item);
  },

  async toggleFollow(companyId) {
    const item = findCompany(companyId);
    item.following = !item.following;
    return this.company(companyId);
  },

  async trackEvent(event) {
    events.push({ ...event, viewerKey: viewerKey(), at: Date.now(), region: 'Belo Horizonte' });
  },

  async benefits() {
    await wait();
    tick();
    const now = new Date();
    return benefits.filter((item) => benefitListed(item, now)).map((item) => toBenefit(item, now));
  },

  async toggleSaveBenefit(id) {
    await wait();
    const item = benefits.find((b) => b.id === id) ?? fail(msg('Benefício não encontrado.'));
    const key = viewerKey();
    if (item.savedBy.has(key)) item.savedBy.delete(key);
    else item.savedBy.add(key);
    return toBenefit(item, new Date());
  },

  async report(payload: ReportPayload) {
    await wait();
    if (payload.details.trim().length > 500) fail(msg('Texto muito longo.'));
    const title =
      payload.target === 'beneficio'
        ? (benefits.find((b) => b.id === payload.id)?.title ?? payload.id)
        : payload.target === 'anuncio'
          ? (ads.find((a) => a.id === payload.id)?.ad.title ?? payload.id)
          : (companies.find((c) => c.id === payload.id)?.form.tradeName ?? payload.id);
    const receivedAt = new Date().toISOString();
    const report: MockReport = {
      id: `r${reportSeq++}`,
      target: payload.target,
      targetId: payload.id,
      targetTitle: title,
      reason: payload.reason,
      details: payload.details.trim(),
      createdAt: receivedAt,
      status: 'aberta',
      reporterKey: viewerKey(),
      demo: true,
    };
    reports = [report, ...reports];
    return { reportId: report.id, receivedAt };
  },

  async impact() {
    await wait();
    return clone(impact);
  },

  async places() {
    await wait();
    // Mapa de empresas separado: não há pontos de casos aqui, então só vale o limite de patrocinados por tela.
    const visible = new Set(visibleCommercialPlaces(placesSeed, []).map((place) => place.id));
    return placesSeed.filter(
      (place) => visible.has(place.id) && (place.companyId == null || companies.find((c) => c.id === place.companyId)?.status === 'verificado'),
    );
  },

  async activity() {
    await wait();
    const key = viewerKey();
    const now = new Date();
    return {
      savedAds: ads.filter((item) => item.savedBy.has(key)).map(toSponsored),
      likedAds: ads.filter((item) => item.likedBy.has(key)).map(toSponsored),
      following: companies.filter((item) => item.following).map(summary),
      savedBenefits: benefits.filter((item) => item.savedBy.has(key)).map((item) => toBenefit(item, now)),
    };
  },

  async preferences() {
    await wait();
    return clone(preferences);
  },

  async savePreferences(prefs) {
    await wait();
    if (validateTargeting({ interests: prefs.interests, city: 'x' }).includes('invalid_interest')) fail(msg('Interesse inválido.'));
    preferences = clone(prefs);
    return clone(preferences);
  },

  // ------------------------------------------------------------ portal da empresa
  async myCompany() {
    await wait();
    if (!myCompanyId) return null;
    return toMyCompany(findCompany(myCompanyId));
  },

  async saveCompany(form) {
    await wait();
    if (myCompanyId) {
      requireAdvertiser('empresa.editar');
      const item = findCompany(myCompanyId);
      if (item.status === 'suspenso' || item.status === 'aguardando_verificacao') fail(msg('O cadastro está em análise ou suspenso e não pode ser editado agora.'));
      item.form = { ...form };
      // Mudou dados de quem já estava verificado: volta para a verificação (nome, CNPJ e responsável são conferidos).
      if (item.status === 'verificado' || item.status === 'reprovado') {
        item.status = 'incompleto';
        item.statusReason = msg('Dados alterados: envie de novo para verificação.');
      }
      return toMyCompany(item);
    }
    const id = `minha-${Date.now().toString(36)}`;
    companies = [
      ...companies,
      {
        ...company(id, form.tradeName, form.category === '' ? 'servicos' : form.category, form.description),
        form: { ...form },
        status: 'incompleto',
        submittedAt: new Date().toISOString(),
      },
    ];
    myCompanyId = id;
    return toMyCompany(findCompany(id));
  },

  async submitCompany() {
    await wait();
    requireAdvertiser('empresa.enviar_verificacao');
    const item = findCompany(myCompanyId as string);
    if (!companyFormComplete(item.form)) fail(msg('Complete o cadastro (todos os campos obrigatórios e o logotipo) antes de enviar.'));
    if (missingDocuments(sentDocuments).length > 0) fail(msg('Envie o cartão CNPJ e o documento do responsável antes de enviar.'));
    const next = nextCompanyStatus(item.status, 'enviar_para_verificacao') ?? fail(msg('Este cadastro não pode ser enviado agora.'));
    item.status = next;
    item.statusReason = null;
    item.submittedAt = new Date().toISOString();
    return toMyCompany(item);
  },

  async myCampaigns() {
    await wait();
    tick();
    if (!myCompanyId) return [];
    return ads.filter((item) => item.companyId === myCompanyId).map(toCampaign).reverse();
  },

  async createCampaign(payload: CampaignPayload) {
    await wait();
    requireAdvertiser('campanha.criar');
    const plan = plans[myPlan];
    if (!planAllows(plan, 'campanhas')) fail(msg('O plano da empresa não inclui campanhas.'));
    if (validateTargeting(payload.targeting as Record<string, unknown>).length > 0) fail(msg('Confira a região da campanha.'));
    validatePoll(payload.poll, payload.ad.format);
    const item: MockAd = {
      ...seedAd(myCompanyId as string, payload.ad.format, payload.ad.title.trim(), payload.ad.text.trim(), [], payload.ad.cta),
      status: 'rascunho',
      objective: payload.objective,
      ad: { ...payload.ad, media: [] },
      media: payload.ad.media.map((m, index) => ({ kind: m.kind, uri: m.uri, caption: `${index + 1}`, width: m.width, height: m.height, durationSeconds: m.durationSeconds })),
      targeting: clone(payload.targeting),
      schedule: { ...payload.schedule },
      poll: payload.poll ? { question: payload.poll.question.trim(), options: payload.poll.options.map((o) => o.trim()).filter(Boolean), votes: payload.poll.options.map(() => 0) } : null,
      createdAt: new Date().toISOString(),
      likes: 0,
    };
    ads = [...ads, item];
    return toCampaign(item);
  },

  async campaignAction(id, action) {
    await wait();
    const item = findCampaign(id);
    if (item.companyId !== myCompanyId) fail(msg('Campanha não encontrada.'));
    const permission: CommercialAction = action === 'enviar' ? 'campanha.enviar' : 'campanha.pausar';
    requireAdvertiser(permission);
    if (CAMPAIGN_ACTION_ACTOR[action] !== 'empresa') fail(msg('Esta ação é da equipe.'));
    if (action === 'enviar') {
      const owner = findCompany(item.companyId);
      if (!companyCanPublish(owner.status)) fail(msg('A empresa precisa estar verificada para enviar campanhas.'));
      if (!adDraftCanBeSubmitted({ ...item.ad, media: item.media.map((m) => ({ ...m, uri: m.uri ?? '' })) })) fail(msg('Confira o conteúdo do anúncio.'));
      if (validateSchedule(item.schedule, new Date()).length > 0) fail(msg('Confira o período e o orçamento.'));
      const limit = plans[myPlan].limits.activeCampaigns;
      const active = ads.filter((a) => a.companyId === myCompanyId && a.campaignId !== id && ACTIVE.includes(a.status)).length;
      if (active >= limit) fail(msg('O plano da empresa chegou ao limite de campanhas ativas.'));
    }
    const next = nextCampaignStatus(item.status, action) ?? fail(msg('Esta ação não vale para o estado atual da campanha.'));
    item.status = next;
    item.statusReason = null;
    return toCampaign(item);
  },

  async uploadDocument(kind, dataUrl) {
    await wait();
    requireAdvertiser('empresa.editar');
    if (!(COMPANY_DOCUMENTS as readonly string[]).includes(kind)) fail(msg('Documento inválido.'));
    const base64 = dataUrl.split(',')[1] ?? '';
    if (!dataUrl.startsWith('data:image/') || base64.length === 0) fail(msg('Envie uma imagem do documento.'));
    if (Math.floor((base64.length * 3) / 4) > DOCUMENT_MAX_BYTES) fail(msg('O documento deve ter no máximo 2 MB.'));
    // A demonstração só marca como enviado; a imagem não é guardada.
    if (!sentDocuments.includes(kind)) sentDocuments = [...sentDocuments, kind];
    return toMyCompany(findCompany(myCompanyId as string));
  },

  async myBenefits() {
    await wait();
    if (!myCompanyId) return [];
    const now = new Date();
    return benefits.filter((b) => b.companyId === myCompanyId).map((b) => toMyBenefit(b, now)).reverse();
  },

  async createBenefit(payload: BenefitPayload) {
    await wait();
    requireAdvertiser('beneficio.criar');
    const owner = findCompany(myCompanyId as string);
    if (!companyCanPublish(owner.status)) fail(msg('A empresa precisa estar verificada para criar benefícios.'));
    if (!planAllows(plans[myPlan], 'promocoes')) fail(msg('O plano da empresa não inclui promoções e benefícios.'));
    const draft: Benefit = { ...payload, title: payload.title.trim(), terms: payload.terms.trim(), used: 0, removed: false };
    if (validateBenefit(draft).length > 0) fail(msg('Confira os dados do benefício.'));
    if (adContentIssues(`${draft.title}\n${draft.terms}`).some((issue) => issue !== 'needs_proof')) {
      fail(msg('Anúncios não podem usar desaparecimentos, alertas ou casos.'));
    }
    const item: MockBenefit = {
      ...draft,
      id: `b-${Date.now().toString(36)}`,
      companyId: owner.id,
      savedBy: new Set(),
      review: 'em_analise',
      reviewReason: null,
      createdAt: new Date().toISOString(),
    };
    benefits = [...benefits, item];
    return toMyBenefit(item, new Date());
  },

  async removeBenefit(id) {
    await wait();
    requireAdvertiser('beneficio.criar');
    const item = benefits.find((b) => b.id === id && b.companyId === myCompanyId) ?? fail(msg('Benefício não encontrado.'));
    item.removed = true;
    return toMyBenefit(item, new Date());
  },

  async team() {
    await wait();
    requireAdvertiser('empresa.ver');
    return ensureOwner();
  },

  async inviteMember(payload) {
    await wait();
    requireAdvertiser('empresa.gerir_equipe');
    const members = ensureOwner();
    const issues = validateInvite(
      payload.email,
      payload.role,
      members.map((m) => m.email),
      members.length,
      plans[myPlan].limits.teamMembers,
    );
    if (issues.includes('limit_reached')) fail(msg('O plano da empresa chegou ao limite de pessoas na equipe.'));
    if (issues.includes('duplicate')) fail(msg('Esta pessoa já está na equipe.'));
    if (issues.length > 0) fail(msg('Confira o e-mail e o papel.'));
    // Na demonstração nenhum e-mail é enviado: o convite só aparece na lista.
    teamMembers = [...members, { id: `m${teamSeq++}`, email: payload.email.trim().toLowerCase(), role: payload.role, status: 'convidado', you: false }];
    return clone(teamMembers);
  },

  async removeMember(id) {
    await wait();
    requireAdvertiser('empresa.gerir_equipe');
    const member = ensureOwner().find((m) => m.id === id) ?? fail(msg('Pessoa não encontrada.'));
    if (member.you) fail(msg('O responsável não pode sair da própria equipe.'));
    teamMembers = teamMembers.filter((m) => m.id !== id);
    return clone(teamMembers);
  },

  async campaignStats(id) {
    await wait();
    const item = findCampaign(id);
    if (item.companyId !== myCompanyId) fail(msg('Campanha não encontrada.'));
    requireAdvertiser('estatisticas.ver');
    const mine = events.filter((event) => event.adId === item.id);
    return { ...aggregateAdEvents(mine), regions: regionBreakdown(mine), demo: true };
  },

  // ------------------------------------------------------------ painel da Nexora Prism
  async adminRole() {
    await wait();
    return STAFF.role;
  },

  async adminCompanies() {
    await wait();
    requireStaff('admin.acessar');
    return companies
      .filter((item) => item.status !== 'incompleto')
      .map(
        (item): AdminCompany => ({
          id: item.id,
          tradeName: item.form.tradeName,
          cnpj: item.form.cnpj,
          status: item.status,
          responsibleName: item.form.responsibleName,
          freeEmail: isFreeEmail(item.form.email),
          submittedAt: item.submittedAt,
          demo: true,
        }),
      )
      .sort((a, b) => Number(b.status === 'aguardando_verificacao') - Number(a.status === 'aguardando_verificacao'));
  },

  async decideCompany(id, action: Exclude<CompanyAction, 'enviar_para_verificacao'>, reason) {
    await wait();
    requireStaff('admin.empresas.decidir');
    const item = findCompany(id);
    if (COMPANY_ACTIONS_WITH_REASON.includes(action) && reason.trim().length < 10) fail(msg('Escreva a justificativa (pelo menos 10 letras).'));
    const next = nextCompanyStatus(item.status, action) ?? fail(msg('Esta ação não vale para o estado atual da empresa.'));
    record(`empresa.${action}`, item.form.tradeName, reason.trim() || null);
    item.status = next;
    item.statusReason = reason.trim() || null;
    if (next === 'suspenso') {
      for (const ad of ads.filter((a) => a.companyId === id)) {
        const suspended = nextCampaignStatus(ad.status, 'suspender');
        if (suspended) {
          ad.status = suspended;
          ad.statusReason = msg('Empresa suspensa pela equipe.');
        }
      }
    }
    const result = (await this.adminCompanies()).find((c) => c.id === id);
    return result ?? fail(msg('Empresa não encontrada.'));
  },

  async adminCampaigns() {
    await wait();
    requireStaff('admin.acessar');
    tick();
    return ads
      .filter((item) => item.status !== 'rascunho')
      .map(
        (item): AdminCampaign => ({
          id: item.campaignId,
          companyName: findCompany(item.companyId).form.tradeName,
          status: item.status,
          title: item.ad.title,
          text: item.ad.text,
          format: item.ad.format,
          contentIssues: adContentIssues(`${item.ad.title}\n${item.ad.text}\n${item.ad.description}`),
          submittedAt: item.createdAt,
          demo: true,
        }),
      )
      .sort((a, b) => Number(b.status === 'em_analise') - Number(a.status === 'em_analise'));
  },

  async decideCampaign(id, action: Extract<CampaignAction, 'aprovar' | 'pedir_alteracoes' | 'reprovar' | 'suspender'>, reason) {
    await wait();
    requireStaff('admin.campanhas.decidir');
    const item = findCampaign(id);
    if (CAMPAIGN_ACTIONS_WITH_REASON.includes(action) && reason.trim().length < 10) fail(msg('Escreva a justificativa (pelo menos 10 letras).'));
    const next = nextCampaignStatus(item.status, action) ?? fail(msg('Esta ação não vale para o estado atual da campanha.'));
    record(`campanha.${action}`, item.ad.title, reason.trim() || null);
    item.status = next;
    item.statusReason = reason.trim() || null;
    tick();
    const result = (await this.adminCampaigns()).find((c) => c.id === id);
    return result ?? fail(msg('Campanha não encontrada.'));
  },

  async adminBenefits() {
    await wait();
    requireStaff('admin.acessar');
    return benefits
      .filter((b) => b.review != null)
      .map(
        (b): AdminBenefit => ({
          id: b.id,
          companyName: findCompany(b.companyId).form.tradeName,
          title: b.title,
          terms: b.terms,
          kind: b.kind,
          review: b.review ?? 'aprovado',
          startsAt: b.startsAt,
          endsAt: b.endsAt,
          demo: true,
        }),
      )
      .sort((a, b) => Number(b.review === 'em_analise') - Number(a.review === 'em_analise'));
  },

  async decideBenefit(id, decision, reason) {
    await wait();
    requireStaff('admin.beneficios.decidir');
    const item = benefits.find((b) => b.id === id) ?? fail(msg('Benefício não encontrado.'));
    if (item.review !== 'em_analise') fail(msg('Este benefício já foi analisado.'));
    if (decision === 'reprovar' && reason.trim().length < 10) fail(msg('Escreva a justificativa (pelo menos 10 letras).'));
    record(`beneficio.${decision}`, item.title, reason.trim() || null);
    item.review = decision === 'aprovar' ? 'aprovado' : 'reprovado';
    item.reviewReason = reason.trim() || null;
    const result = (await this.adminBenefits()).find((b) => b.id === id);
    return result ?? fail(msg('Benefício não encontrado.'));
  },

  async adminReports() {
    await wait();
    requireStaff('admin.acessar');
    return reports.map(publicReport);
  },

  async decideReport(id, decision, reason) {
    await wait();
    requireStaff('admin.denuncias.decidir');
    const report = reports.find((r) => r.id === id) ?? fail(msg('Denúncia não encontrada.'));
    // Manter ou retirar: as duas decisões sobre denúncia pedem justificativa.
    if (reason.trim().length < 10) fail(msg('Escreva a justificativa (pelo menos 10 letras).'));
    record(decision === 'retirado' ? 'denuncia.retirar_conteudo' : 'denuncia.manter_conteudo', report.targetTitle, reason.trim() || null);
    // Todas as denúncias abertas do mesmo conteúdo recebem a mesma decisão.
    for (const same of reports.filter((r) => r.target === report.target && r.targetId === report.targetId && r.status === 'aberta')) {
      same.status = decision;
    }
    if (decision === 'retirado') {
      if (report.target === 'beneficio') {
        const benefit = benefits.find((b) => b.id === report.targetId);
        if (benefit) benefit.removed = true;
      } else if (report.target === 'anuncio') {
        const ad = ads.find((a) => a.id === report.targetId);
        const next = ad ? nextCampaignStatus(ad.status, 'suspender') : null;
        if (ad && next) {
          ad.status = next;
          ad.statusReason = reason.trim();
        }
      }
    }
    return publicReport(report);
  },

  async planConfigs() {
    await wait();
    requireStaff('admin.acessar');
    return clone(plans);
  },

  async savePlanConfig(config: PlanConfig) {
    await wait();
    requireStaff('admin.planos.configurar');
    if (validatePlanConfig(config).length > 0) fail(msg('Confira os valores do plano.'));
    record('plano.configurar', config.plan, null);
    plans = { ...plans, [config.plan]: clone(config) };
    return clone(plans);
  },

  async partnerContracts() {
    await wait();
    requireStaff('admin.acessar');
    return clone(contracts);
  },

  async finance() {
    await wait();
    requireStaff('admin.acessar');
    return { connected: false, reason: 'payment_not_configured' };
  },

  async audit() {
    await wait();
    requireStaff('admin.auditoria.ver');
    return clone(audit);
  },

  async activation() {
    await wait();
    return { ...activation };
  },

  async setActivation(active, reason) {
    await wait();
    requireStaff('admin.planos.configurar');
    if (reason.trim().length < 10) fail(msg('Escreva a justificativa (pelo menos 10 letras).'));
    record(active ? 'ativacao.ligar' : 'ativacao.desligar', 'ativacao_comercial', reason.trim());
    activation = { active, changedAt: new Date().toISOString() };
    tick();
    return { ...activation };
  },
};
