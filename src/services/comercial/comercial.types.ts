import type { BusinessPlan, PlanConfig } from '@/lib/comercial/assinaturas';
import type { BenefitKind, BenefitReview, BenefitStatus, ReportReason } from '@/lib/comercial/beneficios';
import type { CampaignObjective, CampaignSchedule, CampaignStatus } from '@/lib/comercial/campanhas';
import type { CompanyCategory, CompanyDocument, CompanyForm, CompanyStatus } from '@/lib/comercial/empresas';
import type { CommercialPlaceKind } from '@/lib/comercial/mapa';
import type { PartnerModality, PartnerStatus } from '@/lib/comercial/patrocinadores';
import type { AuditEntry, CommercialRole, InvitableRole } from '@/lib/comercial/permissoes';
import type { AdContentIssue, AdCta, AdDraft, AdFormat } from '@/lib/comercial/publicidade';
import type { DeclaredInterest, Targeting } from '@/lib/comercial/seguranca';
import type { AdEventKind } from '@/lib/comercial/metricas';

/** Todo dado da demonstração vem com `demo: true` e o nome termina em "(DEMONSTRAÇÃO)". */
type Demo = { demo: boolean };

export type CompanySummary = Demo & {
  id: string;
  tradeName: string;
  category: CompanyCategory;
  verified: boolean;
  city: string;
  /** Iniciais mostradas enquanto não há logotipo (a demonstração não usa marcas nem imagens reais). */
  initials: string;
  logoUri: string | null;
};

/** `uri` null = espaço reservado da demonstração (nenhuma foto inventada). */
export type AdMediaItem = { kind: 'image' | 'video'; uri: string | null; caption: string; width: number; height: number; durationSeconds?: number };

export type SponsoredAd = Demo & {
  id: string;
  format: AdFormat;
  company: CompanySummary;
  title: string;
  text: string;
  description: string;
  media: AdMediaItem[];
  cta: AdCta;
  link: string | null;
  whatsapp: string | null;
  publishedAt: string;
  likes: number;
  liked: boolean;
  saved: boolean;
  /** Campanha interativa: opções da enquete (não sensível) e o voto desta pessoa. */
  poll: { question: string; options: { id: string; label: string; votes: number }[]; votedOptionId: string | null } | null;
};

export type CommercialFeed = { stories: SponsoredAd[]; posts: SponsoredAd[] };

export type BenefitItem = Demo & {
  id: string;
  company: CompanySummary;
  kind: BenefitKind;
  title: string;
  terms: string;
  startsAt: string;
  endsAt: string;
  discountPercent: number | null;
  quantity: number | null;
  used: number;
  status: BenefitStatus;
  saved: boolean;
};

export type CompanyPage = CompanySummary & {
  description: string;
  address: string;
  hours: string;
  phone: string | null;
  whatsapp: string | null;
  site: string | null;
  location: { latitude: number; longitude: number } | null;
  following: boolean;
  ads: SponsoredAd[];
  benefits: BenefitItem[];
};

export type ImpactCampaign = Demo & {
  id: string;
  title: string;
  summary: string;
  organizer: string;
  supporters: string[];
  period: string;
  /** Resultados só com fonte; na demonstração, marcados como fictícios. */
  results: { label: string; value: string }[];
  howToJoin: string;
};

export type CommercialPlaceItem = Demo & {
  id: string;
  kind: CommercialPlaceKind;
  name: string;
  category: string;
  address: string;
  hours: string;
  latitude: number;
  longitude: number;
  sponsored: boolean;
  companyId: string | null;
};

export type AdPreferences = {
  /** Anúncios por interesses declarados (desligado por padrão; sem isso, só por região escolhida). */
  personalized: boolean;
  interests: DeclaredInterest[];
  /** Mostrar empresas no mapa de empresas (o mapa de alertas nunca mostra). */
  showPlacesOnMap: boolean;
};

/** "Sua atividade" em Configurações e atividades. */
export type CommercialActivity = {
  savedAds: SponsoredAd[];
  likedAds: SponsoredAd[];
  following: CompanySummary[];
  savedBenefits: BenefitItem[];
};

export type ReportPayload = { target: 'anuncio' | 'beneficio' | 'empresa'; id: string; reason: ReportReason; details: string };

// ---------------------------------------------------------------- portal da empresa

export type MyCompany = Demo & {
  id: string;
  status: CompanyStatus;
  statusReason: string | null;
  form: CompanyForm;
  documents: { kind: CompanyDocument; sent: boolean }[];
  plan: BusinessPlan;
  /** Configuração atual do plano (a Nexora Prism define recursos, limites e preço no painel). */
  planConfig: PlanConfig;
  role: CommercialRole;
};

export type CampaignItem = Demo & {
  id: string;
  status: CampaignStatus;
  statusReason: string | null;
  objective: CampaignObjective;
  ad: AdDraft;
  poll: PollDraft | null;
  targeting: Targeting;
  schedule: CampaignSchedule;
  createdAt: string;
};

/** Enquete da campanha interativa: 2 a 4 opções, sem pedir dado pessoal. */
export type PollDraft = { question: string; options: string[] };

export type CampaignPayload = {
  ad: AdDraft;
  objective: CampaignObjective;
  targeting: Targeting;
  schedule: CampaignSchedule;
  poll: PollDraft | null;
};

/** Evento de anúncio enviado pelo app. A chave anônima do aparelho é do servidor (nunca a conta). */
export type TrackEventPayload = { adId: string; kind: AdEventKind; visibleRatio?: number; visibleMs?: number };

/** Ativação comercial: enquanto desligada, nada comercial aparece para as pessoas, mesmo aprovado. */
export type CommercialActivation = { active: boolean; changedAt: string | null };

/** Estatísticas agregadas. Na demonstração, `demo: true` e os números são fictícios (a tela avisa). */
export type CampaignStats = Demo & {
  impressions: number;
  reach: number;
  clicks: number;
  interactions: number;
  saves: number;
  shares: number;
  profileVisits: number;
  siteVisits: number;
  conversations: number;
  couponsViewed: number;
  couponsUsed: number;
  invalidDiscarded: number;
  regions: { region: string; reach: number | 'menos_de_10' }[];
};

/** Benefício da própria empresa, com a análise da equipe. */
export type MyBenefit = BenefitItem & { review: BenefitReview; reviewReason: string | null; removed: boolean };

export type BenefitPayload = {
  kind: BenefitKind;
  title: string;
  terms: string;
  startsAt: string;
  endsAt: string;
  discountPercent: number | null;
  quantity: number | null;
};

/** Pessoa da equipe da empresa. Só nome e e-mail que a própria empresa informou. */
export type TeamMember = {
  id: string;
  email: string;
  role: CommercialRole;
  status: 'ativo' | 'convidado';
  you: boolean;
};

export type InvitePayload = { email: string; role: InvitableRole };

// ---------------------------------------------------------------- painel da Nexora Prism

export type AdminBenefit = Demo & {
  id: string;
  companyName: string;
  title: string;
  terms: string;
  kind: BenefitKind;
  review: BenefitReview;
  startsAt: string;
  endsAt: string;
};

export type AdminCompany = Demo & {
  id: string;
  tradeName: string;
  cnpj: string;
  status: CompanyStatus;
  responsibleName: string;
  freeEmail: boolean;
  submittedAt: string;
};

export type AdminCampaign = Demo & {
  id: string;
  companyName: string;
  status: CampaignStatus;
  title: string;
  text: string;
  format: AdFormat;
  contentIssues: AdContentIssue[];
  submittedAt: string;
};

export type AdminReport = Demo & {
  id: string;
  target: ReportPayload['target'];
  targetId: string;
  targetTitle: string;
  reason: ReportReason;
  details: string;
  createdAt: string;
  status: 'aberta' | 'mantido' | 'retirado';
};

export type PartnerContract = Demo & {
  id: string;
  name: string;
  modality: PartnerModality;
  status: PartnerStatus;
  brandAuthorization: boolean;
  contractSigned: boolean;
  startsAt: string | null;
  endsAt: string | null;
  counterparts: string[];
};

export type PlanConfigs = Record<BusinessPlan, PlanConfig>;

export type AuditItem = AuditEntry & { id: string };

/** Receitas e pagamentos: vazio até existir meio de pagamento ligado (nenhum número é inventado). */
export type FinanceSummary = { connected: false; reason: 'payment_not_configured' };
