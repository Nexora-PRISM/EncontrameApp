import { type Href, useRouter } from 'expo-router';
import { useState } from 'react';

import { useShortDate } from '@/features/comercial/beneficios.controller';
import { commercialFail } from '@/features/comercial/use-ad-actions';
import { useCompanyBenefits, useCompanyTeam, useDocumentUpload } from '@/features/comercial/use-portal-extras';
import { type CampaignAction, nextCampaignStatus } from '@/lib/comercial/campanhas';
import { COMPANY_CATEGORIES, companyFormComplete, formatCnpj, isFreeEmail, validateCompanyForm, type CompanyForm } from '@/lib/comercial/empresas';
import { can, type CommercialAction } from '@/lib/comercial/permissoes';
import { AppInfo } from '@/lib/app-info';
import { confirmAction, showAlert } from '@/lib/dialog';
import { env } from '@/lib/env';
import { tr } from '@/lib/i18n';
import { useSafeBack } from '@/lib/safe-back';
import { openSupportEmail } from '@/lib/support';
import { logoTypeFromBase64 } from '@/lib/supporter-rules';
import { usePhotoPicker } from '@/lib/use-photo-picker';
import { useSessionUser } from '@/lib/use-session-user';
import { useBusinessActions, useCampaignStatsQuery, useMyCampaignsQuery, useMyCompanyQuery } from '@/services/comercial/comercial.service';
import type { CampaignItem } from '@/services/comercial/comercial.types';

export type PainelTab = 'resumo' | 'empresa' | 'campanhas' | 'beneficios' | 'plano';

const EMPTY_FORM: CompanyForm = {
  tradeName: '',
  legalName: '',
  cnpj: '',
  responsibleName: '',
  email: '',
  phone: '',
  address: '',
  site: '',
  category: '',
  description: '',
  logoUri: null,
};

const LOGO_MAX_BYTES = 300 * 1024;

/** Ações da empresa numa campanha, na ordem em que aparecem. */
const COMPANY_CAMPAIGN_ACTIONS = ['enviar', 'pausar', 'retomar', 'encerrar'] as const;
type CompanyCampaignAction = (typeof COMPANY_CAMPAIGN_ACTIONS)[number];
const ACTION_PERMISSION: Record<CompanyCampaignAction, CommercialAction> = {
  enviar: 'campanha.enviar',
  pausar: 'campanha.pausar',
  retomar: 'campanha.pausar',
  encerrar: 'campanha.pausar',
};

/**
 * "/empresas/painel": portal da empresa (exige conta). Cadastro com CNPJ, envio para verificação, campanhas,
 * estatísticas somadas, benefícios, equipe e plano. Pagamentos dependem de provedor e aparecem como "Em breve".
 */
export function usePainelController() {
  const router = useRouter();
  const goBack = useSafeBack('/empresas' as Href);
  const user = useSessionUser();
  const companyQuery = useMyCompanyQuery();
  const company = companyQuery.data ?? null;
  const campaignsQuery = useMyCampaignsQuery(company != null);
  const actions = useBusinessActions();
  const formatDate = useShortDate();
  const picker = usePhotoPicker(LOGO_MAX_BYTES, { logo: true });
  const [tab, setTab] = useState<PainelTab>('resumo');
  const [draft, setDraft] = useState<CompanyForm | null>(null);
  const [showErrors, setShowErrors] = useState(false);
  const [statsFor, setStatsFor] = useState<string | null>(null);
  const statsQuery = useCampaignStatsQuery(statsFor);
  const documents = useDocumentUpload(company);
  const benefits = useCompanyBenefits(company);
  const team = useCompanyTeam(company);

  const base = draft ?? company?.form ?? EMPTY_FORM;
  const logoType = picker.photoBase64 ? logoTypeFromBase64(picker.photoBase64) : null;
  const form: CompanyForm = { ...base, logoUri: picker.photoBase64 && logoType ? `data:${logoType};base64,${picker.photoBase64}` : base.logoUri };
  const errors = validateCompanyForm(form);
  const actor = { role: company?.role ?? 'anunciante_dono', companyId: company?.id ?? null } as const;
  const campaigns = campaignsQuery.data ?? [];
  const editable = company == null || !['aguardando_verificacao', 'suspenso'].includes(company.status);

  const save = async () => {
    setShowErrors(true);
    if (form.tradeName.trim().length < 2) return;
    try {
      await actions.saveCompany.mutateAsync({ ...form, cnpj: formatCnpj(form.cnpj) });
      setDraft(null);
      picker.removePhoto();
      showAlert(tr('Cadastro salvo'), company ? tr('As mudanças foram salvas.') : tr('Complete os dados e envie para verificação.'));
    } catch (failure) {
      commercialFail(failure);
    }
  };

  return {
    goBack,
    enabled: env.commercialEnabled,
    demo: env.useMocks,
    loading: companyQuery.isLoading,
    error: companyQuery.isError,
    retry: () => {
      void companyQuery.refetch();
      void campaignsQuery.refetch();
    },
    company,
    tab,
    setTab,
    documents,
    benefits,
    team,
    formatDate,

    // cadastro
    form,
    editable,
    errors: showErrors ? errors : {},
    freeEmail: form.email.includes('@') && isFreeEmail(form.email),
    complete: companyFormComplete(form),
    categories: COMPANY_CATEGORIES,
    setField: <K extends keyof CompanyForm>(field: K, value: CompanyForm[K]) => setDraft({ ...base, [field]: value }),
    pickLogo: picker.pickPhoto,
    saving: actions.saveCompany.isPending,
    save,
    canSubmit:
      company != null &&
      (company.status === 'incompleto' || company.status === 'pendente_correcao') &&
      can(actor, 'empresa.enviar_verificacao', company.id),
    submitting: actions.submitCompany.isPending,
    submit: async () => {
      if (draft || picker.photoBase64) {
        showAlert(tr('Salve antes de enviar'), tr('Há mudanças que ainda não foram salvas.'));
        return;
      }
      if (!companyFormComplete(form)) {
        setShowErrors(true);
        showAlert(tr('Cadastro incompleto'), tr('Complete os campos obrigatórios e envie o logotipo.'));
        return;
      }
      if (documents.missing.length > 0) {
        showAlert(tr('Faltam documentos'), tr('Envie o cartão CNPJ e o documento do responsável antes de enviar.'));
        return;
      }
      const ok = await confirmAction({
        title: tr('Enviar para verificação?'),
        message: tr('A equipe confere CNPJ, responsável e dados de contato. Enquanto isso, o cadastro não pode ser editado.'),
        confirmLabel: tr('Enviar'),
      });
      if (ok) actions.submitCompany.mutateAsync().catch(commercialFail);
    },

    // campanhas
    campaigns,
    campaignsLoading: campaignsQuery.isLoading,
    campaignsError: campaignsQuery.isError,
    canCreate: company?.status === 'verificado' && can(actor, 'campanha.criar', company.id),
    newCampaign: () => router.push('/empresas/painel/nova' as Href),
    actionsFor: (campaign: CampaignItem): CompanyCampaignAction[] =>
      COMPANY_CAMPAIGN_ACTIONS.filter(
        (action) => nextCampaignStatus(campaign.status, action as CampaignAction) != null && can(actor, ACTION_PERMISSION[action], company?.id ?? null),
      ),
    runAction: async (campaign: CampaignItem, action: CompanyCampaignAction) => {
      if (action === 'encerrar') {
        const ok = await confirmAction({
          title: tr('Encerrar a campanha?'),
          message: tr('Ela sai do ar e não pode ser retomada.'),
          confirmLabel: tr('Encerrar'),
        });
        if (!ok) return;
      }
      actions.campaignAction.mutateAsync({ id: campaign.id, action }).catch(commercialFail);
    },
    busy: actions.campaignAction.isPending,
    statsFor,
    toggleStats: (campaign: CampaignItem) => setStatsFor((current) => (current === campaign.id ? null : campaign.id)),
    stats: statsQuery.data ?? null,
    statsLoading: statsQuery.isLoading,
    statsError: statsQuery.isError,

    // suporte
    contactSupport: async () => {
      const opened = await openSupportEmail({
        topic: 'duvida',
        message: tr('Olá! Preciso de ajuda com o portal da empresa no Encontra-me.'),
        accountEmail: user?.email,
      });
      if (!opened) showAlert(tr('Nenhum app de e-mail encontrado'), tr('Escreva para {email}.', { email: AppInfo.supportEmail }));
    },
  };
}

export type PainelController = ReturnType<typeof usePainelController>;
