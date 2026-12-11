import { type Href, useRouter } from 'expo-router';
import { useState } from 'react';

import { commercialFail } from '@/features/comercial/use-ad-actions';
import { useReport } from '@/features/comercial/use-report';
import { BENEFIT_KINDS, type BenefitKind } from '@/lib/comercial/beneficios';
import { env } from '@/lib/env';
import { useI18n } from '@/lib/i18n';
import { useSafeBack } from '@/lib/safe-back';
import { useBenefitsQuery, useCommercialActions } from '@/services/comercial/comercial.service';
import type { BenefitItem } from '@/services/comercial/comercial.types';

/** Data curta no idioma do app. */
export function useShortDate() {
  const { language } = useI18n();
  return (iso: string) => {
    const date = new Date(iso);
    return Number.isNaN(date.getTime()) ? iso : new Intl.DateTimeFormat(language, { dateStyle: 'short' }).format(date);
  };
}

/** Ações de um benefício (salvar, ver regras, denunciar), usadas na lista e na página da empresa. */
export function useBenefitActions() {
  const actions = useCommercialActions();
  const report = useReport();
  const [open, setOpen] = useState<BenefitItem | null>(null);
  return {
    report,
    open,
    showTerms: (benefit: BenefitItem) => setOpen(benefit),
    closeTerms: () => setOpen(null),
    toggleSave: (benefit: BenefitItem) => {
      actions.saveBenefit.mutateAsync(benefit.id).catch(commercialFail);
    },
    reportBenefit: (benefit: BenefitItem) => {
      setOpen(null);
      report.open({ kind: 'beneficio', id: benefit.id, title: `${benefit.company.tradeName}: ${benefit.title}` });
    },
  };
}

/** "/beneficios": cupons, descontos e vantagens de empresas verificadas. Opcional: nada no app depende disto. */
export function useBeneficiosController() {
  const router = useRouter();
  const goBack = useSafeBack('/empresas' as Href);
  const query = useBenefitsQuery();
  const benefitActions = useBenefitActions();
  const formatDate = useShortDate();
  const [kinds, setKinds] = useState<BenefitKind[]>([]);
  const all = query.data ?? [];
  const items = kinds.length === 0 ? all : all.filter((benefit) => kinds.includes(benefit.kind));

  return {
    goBack,
    enabled: env.commercialEnabled,
    loading: query.isLoading,
    error: query.isError,
    retry: () => {
      void query.refetch();
    },
    items,
    empty: items.length === 0,
    demo: all.some((benefit) => benefit.demo),
    kinds,
    kindOptions: BENEFIT_KINDS,
    toggleKind: (kind: BenefitKind) => setKinds((current) => (current.includes(kind) ? current.filter((k) => k !== kind) : [...current, kind])),
    formatDate,
    ...benefitActions,
    openCompany: (benefit: BenefitItem) => router.push(`/empresas/${encodeURIComponent(benefit.company.id)}` as Href),
  };
}

export type BeneficiosController = ReturnType<typeof useBeneficiosController>;
export type BenefitActions = ReturnType<typeof useBenefitActions>;
