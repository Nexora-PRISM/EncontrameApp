import type { PlanConfig } from '@/lib/comercial/assinaturas';
import type { CampaignAction } from '@/lib/comercial/campanhas';
import type { CompanyAction, CompanyDocument, CompanyForm } from '@/lib/comercial/empresas';
import type { CommercialRole } from '@/lib/comercial/permissoes';
import { env } from '@/lib/env';
import { comercialAxiosRepository } from '@/services/comercial/comercial.axios.repository';
import { comercialMockRepository } from '@/services/comercial/comercial.mock.repository';
import type {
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
  CampaignStats,
  CommercialActivation,
  CommercialActivity,
  CommercialFeed,
  CommercialPlaceItem,
  CompanyPage,
  FinanceSummary,
  ImpactCampaign,
  InvitePayload,
  MyBenefit,
  MyCompany,
  PartnerContract,
  PlanConfigs,
  ReportPayload,
  SponsoredAd,
  TeamMember,
  TrackEventPayload,
} from '@/services/comercial/comercial.types';

/** Ecossistema comercial. Contrato em docs/evolucao/comercial/API.md. */
export interface ComercialRepository {
  // pessoas
  feed(): Promise<CommercialFeed>;
  company(id: string): Promise<CompanyPage>;
  toggleLike(adId: string): Promise<SponsoredAd>;
  toggleSave(adId: string): Promise<SponsoredAd>;
  vote(adId: string, optionId: string): Promise<SponsoredAd>;
  toggleFollow(companyId: string): Promise<CompanyPage>;
  trackEvent(event: TrackEventPayload): Promise<void>;
  benefits(): Promise<BenefitItem[]>;
  toggleSaveBenefit(id: string): Promise<BenefitItem>;
  report(payload: ReportPayload): Promise<{ reportId: string; receivedAt: string }>;
  impact(): Promise<ImpactCampaign[]>;
  places(): Promise<CommercialPlaceItem[]>;
  activity(): Promise<CommercialActivity>;
  preferences(): Promise<AdPreferences>;
  savePreferences(prefs: AdPreferences): Promise<AdPreferences>;
  // portal da empresa
  myCompany(): Promise<MyCompany | null>;
  saveCompany(form: CompanyForm): Promise<MyCompany>;
  submitCompany(): Promise<MyCompany>;
  myCampaigns(): Promise<CampaignItem[]>;
  createCampaign(payload: CampaignPayload): Promise<CampaignItem>;
  campaignAction(id: string, action: Extract<CampaignAction, 'enviar' | 'pausar' | 'retomar' | 'encerrar'>): Promise<CampaignItem>;
  campaignStats(id: string): Promise<CampaignStats>;
  /** Documento de verificação como data URL (imagem, até 2 MB). */
  uploadDocument(kind: CompanyDocument, dataUrl: string): Promise<MyCompany>;
  myBenefits(): Promise<MyBenefit[]>;
  createBenefit(payload: BenefitPayload): Promise<MyBenefit>;
  removeBenefit(id: string): Promise<MyBenefit>;
  team(): Promise<TeamMember[]>;
  inviteMember(payload: InvitePayload): Promise<TeamMember[]>;
  removeMember(id: string): Promise<TeamMember[]>;
  // painel da Nexora Prism
  /** Papel desta conta no painel comercial (null = sem acesso). A API confere de novo em cada ação. */
  adminRole(): Promise<CommercialRole | null>;
  adminCompanies(): Promise<AdminCompany[]>;
  decideCompany(id: string, action: Exclude<CompanyAction, 'enviar_para_verificacao'>, reason: string): Promise<AdminCompany>;
  adminCampaigns(): Promise<AdminCampaign[]>;
  decideCampaign(id: string, action: Extract<CampaignAction, 'aprovar' | 'pedir_alteracoes' | 'reprovar' | 'suspender'>, reason: string): Promise<AdminCampaign>;
  adminBenefits(): Promise<AdminBenefit[]>;
  decideBenefit(id: string, decision: 'aprovar' | 'reprovar', reason: string): Promise<AdminBenefit>;
  adminReports(): Promise<AdminReport[]>;
  decideReport(id: string, decision: 'mantido' | 'retirado', reason: string): Promise<AdminReport>;
  planConfigs(): Promise<PlanConfigs>;
  savePlanConfig(config: PlanConfig): Promise<PlanConfigs>;
  partnerContracts(): Promise<PartnerContract[]>;
  finance(): Promise<FinanceSummary>;
  audit(): Promise<AuditItem[]>;
  activation(): Promise<CommercialActivation>;
  setActivation(active: boolean, reason: string): Promise<CommercialActivation>;
}

export function getComercialRepository(): ComercialRepository {
  return env.useMocks ? comercialMockRepository : comercialAxiosRepository;
}
