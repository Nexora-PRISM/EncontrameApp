import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import type { PlanConfig } from '@/lib/comercial/assinaturas';
import type { CampaignAction } from '@/lib/comercial/campanhas';
import type { CompanyAction, CompanyDocument, CompanyForm } from '@/lib/comercial/empresas';
import { env } from '@/lib/env';
import { useSessionUser } from '@/lib/use-session-user';
import { getComercialRepository } from '@/services/comercial/comercial.repository';
import type {
  AdPreferences,
  BenefitPayload,
  CampaignPayload,
  InvitePayload,
  ReportPayload,
  TrackEventPayload,
} from '@/services/comercial/comercial.types';

/** Tudo do ecossistema comercial fica sob esta chave (uma mudança atualiza feed, perfil, painel e atividade). */
export const comercialKeys = {
  all: ['comercial'] as const,
  feed: ['comercial', 'feed'] as const,
  company: (id: string) => ['comercial', 'company', id] as const,
  benefits: ['comercial', 'benefits'] as const,
  impact: ['comercial', 'impact'] as const,
  places: ['comercial', 'places'] as const,
  activity: (user: string) => ['comercial', 'activity', user] as const,
  preferences: (user: string) => ['comercial', 'preferences', user] as const,
  myCompany: (user: string) => ['comercial', 'business', user, 'company'] as const,
  myCampaigns: (user: string) => ['comercial', 'business', user, 'campaigns'] as const,
  stats: (id: string) => ['comercial', 'business', 'stats', id] as const,
  admin: (part: string) => ['comercial', 'admin', part] as const,
};

/** Desligado (EXPO_PUBLIC_ENABLE_COMMERCIAL) nada é consultado. */
const on = env.commercialEnabled;

export function useCommercialFeedQuery() {
  return useQuery({ queryKey: comercialKeys.feed, queryFn: () => getComercialRepository().feed(), enabled: on });
}

export function useCompanyPageQuery(id: string) {
  return useQuery({ queryKey: comercialKeys.company(id), queryFn: () => getComercialRepository().company(id), enabled: on && id !== '' });
}

export function useBenefitsQuery() {
  return useQuery({ queryKey: comercialKeys.benefits, queryFn: () => getComercialRepository().benefits(), enabled: on });
}

export function useImpactQuery() {
  return useQuery({ queryKey: comercialKeys.impact, queryFn: () => getComercialRepository().impact(), enabled: on, staleTime: 30 * 60 * 1000 });
}

export function useCommercialPlacesQuery() {
  return useQuery({ queryKey: comercialKeys.places, queryFn: () => getComercialRepository().places(), enabled: on });
}

export function useCommercialActivityQuery() {
  const user = useSessionUser()?.id;
  return useQuery({
    queryKey: comercialKeys.activity(user ?? 'anon'),
    queryFn: () => getComercialRepository().activity(),
    enabled: on && user != null,
  });
}

export function useAdPreferencesQuery() {
  const user = useSessionUser()?.id;
  return useQuery({
    queryKey: comercialKeys.preferences(user ?? 'anon'),
    queryFn: () => getComercialRepository().preferences(),
    enabled: on && user != null,
  });
}

/** Curtir, salvar, votar, seguir, denunciar e salvar benefício. Cada ação atualiza a área comercial inteira. */
export function useCommercialActions() {
  const queryClient = useQueryClient();
  const refresh = () => queryClient.invalidateQueries({ queryKey: comercialKeys.all });
  const repo = () => getComercialRepository();
  return {
    like: useMutation({ mutationFn: (adId: string) => repo().toggleLike(adId), onSuccess: refresh }),
    save: useMutation({ mutationFn: (adId: string) => repo().toggleSave(adId), onSuccess: refresh }),
    vote: useMutation({ mutationFn: ({ adId, optionId }: { adId: string; optionId: string }) => repo().vote(adId, optionId), onSuccess: refresh }),
    follow: useMutation({ mutationFn: (companyId: string) => repo().toggleFollow(companyId), onSuccess: refresh }),
    saveBenefit: useMutation({ mutationFn: (id: string) => repo().toggleSaveBenefit(id), onSuccess: refresh }),
    report: useMutation({ mutationFn: (payload: ReportPayload) => repo().report(payload), onSuccess: refresh }),
    savePreferences: useMutation({ mutationFn: (prefs: AdPreferences) => repo().savePreferences(prefs), onSuccess: refresh }),
  };
}

/** Métricas: envio silencioso (falha de rede não incomoda a pessoa nem repete o evento). */
export function trackCommercialEvent(event: TrackEventPayload) {
  if (!on) return;
  getComercialRepository()
    .trackEvent(event)
    .catch(() => undefined);
}

// ---------------------------------------------------------------- portal da empresa

export function useMyCompanyQuery() {
  const user = useSessionUser()?.id;
  return useQuery({
    queryKey: comercialKeys.myCompany(user ?? 'anon'),
    queryFn: () => getComercialRepository().myCompany(),
    enabled: on && user != null,
  });
}

export function useMyCampaignsQuery(enabled: boolean) {
  const user = useSessionUser()?.id;
  return useQuery({
    queryKey: comercialKeys.myCampaigns(user ?? 'anon'),
    queryFn: () => getComercialRepository().myCampaigns(),
    enabled: on && enabled && user != null,
  });
}

export function useCampaignStatsQuery(id: string | null) {
  return useQuery({
    queryKey: comercialKeys.stats(id ?? 'nenhuma'),
    queryFn: () => getComercialRepository().campaignStats(id as string),
    enabled: on && id != null,
  });
}

export function useMyBenefitsQuery(enabled: boolean) {
  const user = useSessionUser()?.id;
  return useQuery({
    queryKey: ['comercial', 'business', user ?? 'anon', 'benefits'],
    queryFn: () => getComercialRepository().myBenefits(),
    enabled: on && enabled && user != null,
  });
}

export function useTeamQuery(enabled: boolean) {
  const user = useSessionUser()?.id;
  return useQuery({
    queryKey: ['comercial', 'business', user ?? 'anon', 'team'],
    queryFn: () => getComercialRepository().team(),
    enabled: on && enabled && user != null,
  });
}

export function useBusinessActions() {
  const queryClient = useQueryClient();
  const refresh = () => queryClient.invalidateQueries({ queryKey: comercialKeys.all });
  const repo = () => getComercialRepository();
  return {
    saveCompany: useMutation({ mutationFn: (form: CompanyForm) => repo().saveCompany(form), onSuccess: refresh }),
    submitCompany: useMutation({ mutationFn: () => repo().submitCompany(), onSuccess: refresh }),
    createCampaign: useMutation({ mutationFn: (payload: CampaignPayload) => repo().createCampaign(payload), onSuccess: refresh }),
    uploadDocument: useMutation({
      mutationFn: ({ kind, dataUrl }: { kind: CompanyDocument; dataUrl: string }) => repo().uploadDocument(kind, dataUrl),
      onSuccess: refresh,
    }),
    createBenefit: useMutation({ mutationFn: (payload: BenefitPayload) => repo().createBenefit(payload), onSuccess: refresh }),
    removeBenefit: useMutation({ mutationFn: (id: string) => repo().removeBenefit(id), onSuccess: refresh }),
    inviteMember: useMutation({ mutationFn: (payload: InvitePayload) => repo().inviteMember(payload), onSuccess: refresh }),
    removeMember: useMutation({ mutationFn: (id: string) => repo().removeMember(id), onSuccess: refresh }),
    campaignAction: useMutation({
      mutationFn: ({ id, action }: { id: string; action: Extract<CampaignAction, 'enviar' | 'pausar' | 'retomar' | 'encerrar'> }) =>
        repo().campaignAction(id, action),
      onSuccess: refresh,
    }),
  };
}

// ---------------------------------------------------------------- painel da Nexora Prism

export function useCommercialAdminRoleQuery(isStaff: boolean) {
  return useQuery({ queryKey: comercialKeys.admin('role'), queryFn: () => getComercialRepository().adminRole(), enabled: on && isStaff });
}

/** Listas do painel. Cada uma só é consultada quando a aba aparece. */
export function useCommercialAdminQueries(enabled: boolean, tab: string) {
  const repo = () => getComercialRepository();
  const when = (name: string) => on && enabled && tab === name;
  return {
    companies: useQuery({ queryKey: comercialKeys.admin('companies'), queryFn: () => repo().adminCompanies(), enabled: when('empresas') }),
    campaigns: useQuery({ queryKey: comercialKeys.admin('campaigns'), queryFn: () => repo().adminCampaigns(), enabled: when('campanhas') }),
    benefits: useQuery({ queryKey: comercialKeys.admin('benefits'), queryFn: () => repo().adminBenefits(), enabled: when('beneficios') }),
    reports: useQuery({ queryKey: comercialKeys.admin('reports'), queryFn: () => repo().adminReports(), enabled: when('denuncias') }),
    plans: useQuery({ queryKey: comercialKeys.admin('plans'), queryFn: () => repo().planConfigs(), enabled: when('planos') }),
    partners: useQuery({ queryKey: comercialKeys.admin('partners'), queryFn: () => repo().partnerContracts(), enabled: when('parceiros') }),
    finance: useQuery({ queryKey: comercialKeys.admin('finance'), queryFn: () => repo().finance(), enabled: when('financeiro') }),
    audit: useQuery({ queryKey: comercialKeys.admin('audit'), queryFn: () => repo().audit(), enabled: when('historico') }),
    activation: useQuery({ queryKey: comercialKeys.admin('activation'), queryFn: () => repo().activation(), enabled: on && enabled }),
  };
}

export function useCommercialAdminActions() {
  const queryClient = useQueryClient();
  const refresh = () => queryClient.invalidateQueries({ queryKey: comercialKeys.all });
  const repo = () => getComercialRepository();
  return {
    decideCompany: useMutation({
      mutationFn: ({ id, action, reason }: { id: string; action: Exclude<CompanyAction, 'enviar_para_verificacao'>; reason: string }) =>
        repo().decideCompany(id, action, reason),
      onSuccess: refresh,
    }),
    decideCampaign: useMutation({
      mutationFn: ({
        id,
        action,
        reason,
      }: {
        id: string;
        action: Extract<CampaignAction, 'aprovar' | 'pedir_alteracoes' | 'reprovar' | 'suspender'>;
        reason: string;
      }) => repo().decideCampaign(id, action, reason),
      onSuccess: refresh,
    }),
    decideBenefit: useMutation({
      mutationFn: ({ id, decision, reason }: { id: string; decision: 'aprovar' | 'reprovar'; reason: string }) =>
        repo().decideBenefit(id, decision, reason),
      onSuccess: refresh,
    }),
    decideReport: useMutation({
      mutationFn: ({ id, decision, reason }: { id: string; decision: 'mantido' | 'retirado'; reason: string }) => repo().decideReport(id, decision, reason),
      onSuccess: refresh,
    }),
    savePlan: useMutation({ mutationFn: (config: PlanConfig) => repo().savePlanConfig(config), onSuccess: refresh }),
    setActivation: useMutation({
      mutationFn: ({ active, reason }: { active: boolean; reason: string }) => repo().setActivation(active, reason),
      onSuccess: refresh,
    }),
  };
}
