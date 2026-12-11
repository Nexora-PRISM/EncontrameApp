import { type Href } from 'expo-router';
import { useState } from 'react';

import { useShortDate } from '@/features/comercial/beneficios.controller';
import { commercialFail } from '@/features/comercial/use-ad-actions';
import { useJustification } from '@/features/equipe/use-justification';
import { BUSINESS_PLANS, validatePlanConfig, type BusinessPlan, type PlanConfig } from '@/lib/comercial/assinaturas';
import { CAMPAIGN_ACTIONS_WITH_REASON, nextCampaignStatus, type CampaignAction } from '@/lib/comercial/campanhas';
import { COMPANY_ACTIONS_WITH_REASON, nextCompanyStatus, type CompanyAction } from '@/lib/comercial/empresas';
import { partnerPubliclyVisible } from '@/lib/comercial/patrocinadores';
import { can, type CommercialAction } from '@/lib/comercial/permissoes';
import { confirmAction, showAlert } from '@/lib/dialog';
import { env } from '@/lib/env';
import { tr } from '@/lib/i18n';
import { useSafeBack } from '@/lib/safe-back';
import { useCommercialAdminActions, useCommercialAdminQueries, useCommercialAdminRoleQuery } from '@/services/comercial/comercial.service';
import type { AdminBenefit, AdminCampaign, AdminCompany, AdminReport, PartnerContract } from '@/services/comercial/comercial.types';
import { useIsStaffQuery } from '@/services/team/team.service';

export const ADMIN_TABS = ['empresas', 'campanhas', 'beneficios', 'denuncias', 'planos', 'parceiros', 'financeiro', 'historico'] as const;
export type AdminTab = (typeof ADMIN_TABS)[number];

type StaffCompanyAction = Exclude<CompanyAction, 'enviar_para_verificacao'>;
type StaffCampaignAction = Extract<CampaignAction, 'aprovar' | 'pedir_alteracoes' | 'reprovar' | 'suspender'>;
const STAFF_COMPANY_ACTIONS: StaffCompanyAction[] = ['aprovar', 'pedir_correcao', 'reprovar', 'suspender', 'reativar'];
const STAFF_CAMPAIGN_ACTIONS: StaffCampaignAction[] = ['aprovar', 'pedir_alteracoes', 'reprovar', 'suspender'];

/**
 * "/equipe/comercial": painel administrativo Nexora Prism do ecossistema comercial (só equipe).
 * Cada decisão passa pelo papel da conta (`can`) e vai para o histórico com justificativa quando exigida.
 */
export function useAdminComercialController() {
  const goBack = useSafeBack('/equipe' as Href);
  const staffQuery = useIsStaffQuery();
  const isStaff = staffQuery.data === true;
  const roleQuery = useCommercialAdminRoleQuery(isStaff);
  const role = roleQuery.data ?? null;
  const [tab, setTab] = useState<AdminTab>('empresas');
  const queries = useCommercialAdminQueries(isStaff && role != null, tab);
  const actions = useCommercialAdminActions();
  const justification = useJustification();
  const formatDate = useShortDate();
  const [planDraft, setPlanDraft] = useState<Partial<Record<BusinessPlan, { price: string; campaigns: string }>>>({});

  const allowed = (action: CommercialAction) => role != null && can({ role, companyId: null }, action);

  /** Justificativa obrigatória só nas ações que tiram algo do ar ou pedem mudança. */
  const reasonFor = (needsReason: boolean): string | null => {
    if (!needsReason) return justification.text.trim();
    return justification.take();
  };

  const confirm = (title: string) => confirmAction({ title, confirmLabel: tr('Confirmar') });

  return {
    goBack,
    enabled: env.commercialEnabled,
    demo: env.useMocks,
    checking: staffQuery.isLoading || roleQuery.isLoading,
    checkFailed: staffQuery.isError || roleQuery.isError,
    isStaff: isStaff && role != null,
    retry: () => {
      void staffQuery.refetch();
      void roleQuery.refetch();
    },
    role,
    tab,
    setTab,
    tabs: ADMIN_TABS,
    queries,
    justification,
    formatDate,
    busy:
      actions.decideCompany.isPending ||
      actions.decideCampaign.isPending ||
      actions.decideReport.isPending ||
      actions.decideBenefit.isPending ||
      actions.savePlan.isPending ||
      actions.setActivation.isPending,

    // ativação comercial
    activation: queries.activation.data ?? null,
    canToggleActivation: allowed('admin.planos.configurar'),
    toggleActivation: async () => {
      const current = queries.activation.data;
      if (!current) return;
      const reason = justification.take();
      if (reason == null) return;
      if (!(await confirm(current.active ? tr('Desligar a área comercial para todos?') : tr('Ligar a área comercial para todos?')))) return;
      actions.setActivation
        .mutateAsync({ active: !current.active, reason })
        .then(() => justification.clear())
        .catch(commercialFail);
    },

    // empresas
    companyActions: (company: AdminCompany) =>
      allowed('admin.empresas.decidir') ? STAFF_COMPANY_ACTIONS.filter((action) => nextCompanyStatus(company.status, action) != null) : [],
    decideCompany: async (company: AdminCompany, action: StaffCompanyAction) => {
      const reason = reasonFor(COMPANY_ACTIONS_WITH_REASON.includes(action));
      if (reason == null) return;
      if (!(await confirm(tr('Confirmar a decisão sobre {name}?', { name: company.tradeName })))) return;
      actions.decideCompany
        .mutateAsync({ id: company.id, action, reason })
        .then(() => justification.clear())
        .catch(commercialFail);
    },

    // campanhas
    campaignActions: (campaign: AdminCampaign) =>
      allowed('admin.campanhas.decidir') ? STAFF_CAMPAIGN_ACTIONS.filter((action) => nextCampaignStatus(campaign.status, action) != null) : [],
    decideCampaign: async (campaign: AdminCampaign, action: StaffCampaignAction) => {
      const reason = reasonFor(CAMPAIGN_ACTIONS_WITH_REASON.includes(action));
      if (reason == null) return;
      if (!(await confirm(tr('Confirmar a decisão sobre "{title}"?', { title: campaign.title })))) return;
      actions.decideCampaign
        .mutateAsync({ id: campaign.id, action, reason })
        .then(() => justification.clear())
        .catch(commercialFail);
    },

    // benefícios criados pelas empresas
    canDecideBenefits: allowed('admin.beneficios.decidir'),
    decideBenefit: async (benefit: AdminBenefit, decision: 'aprovar' | 'reprovar') => {
      const reason = reasonFor(decision === 'reprovar');
      if (reason == null) return;
      if (!(await confirm(tr('Confirmar a decisão sobre "{title}"?', { title: benefit.title })))) return;
      actions.decideBenefit
        .mutateAsync({ id: benefit.id, decision, reason })
        .then(() => justification.clear())
        .catch(commercialFail);
    },

    // denúncias
    canDecideReports: allowed('admin.denuncias.decidir'),
    decideReport: async (report: AdminReport, decision: 'mantido' | 'retirado') => {
      const reason = justification.take();
      if (reason == null) return;
      actions.decideReport
        .mutateAsync({ id: report.id, decision, reason })
        .then(() => justification.clear())
        .catch(commercialFail);
    },

    // planos
    canConfigurePlans: allowed('admin.planos.configurar'),
    plans: BUSINESS_PLANS,
    planDraft,
    setPlanPrice: (plan: BusinessPlan, price: string) =>
      setPlanDraft((current) => ({ ...current, [plan]: { campaigns: current[plan]?.campaigns ?? '', price: price.replace(/[^\d,]/g, '').slice(0, 8) } })),
    setPlanCampaigns: (plan: BusinessPlan, campaigns: string) =>
      setPlanDraft((current) => ({ ...current, [plan]: { price: current[plan]?.price ?? '', campaigns: campaigns.replace(/\D/g, '').slice(0, 3) } })),
    savePlan: (config: PlanConfig) => {
      const draft = planDraft[config.plan];
      const price = draft?.price.trim() ? Math.round(Number(draft.price.replace(',', '.')) * 100) : config.monthlyPriceCents;
      const campaigns = draft?.campaigns.trim() ? Number(draft.campaigns) : config.limits.activeCampaigns;
      const next: PlanConfig = { ...config, monthlyPriceCents: price, limits: { ...config.limits, activeCampaigns: campaigns } };
      if (validatePlanConfig(next).length > 0) {
        showAlert(tr('Não foi possível salvar'), tr('Confira os valores do plano.'));
        return;
      }
      actions.savePlan
        .mutateAsync(next)
        .then(() => setPlanDraft((current) => ({ ...current, [config.plan]: undefined })))
        .catch(commercialFail);
    },

    // parceiros
    partnerVisible: (partner: PartnerContract) => {
      const now = queries.partners.dataUpdatedAt ? new Date(queries.partners.dataUpdatedAt) : new Date(0);
      return partnerPubliclyVisible(partner, now);
    },
  };
}

export type AdminComercialController = ReturnType<typeof useAdminComercialController>;
