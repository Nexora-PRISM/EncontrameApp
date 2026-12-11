import { type Href, useRouter } from 'expo-router';
import { useState } from 'react';

import { useBenefitActions, useShortDate } from '@/features/comercial/beneficios.controller';
import { commercialFail, useAdActions } from '@/features/comercial/use-ad-actions';
import { DECLARED_INTERESTS, type DeclaredInterest } from '@/lib/comercial/seguranca';
import { env } from '@/lib/env';
import { useSafeBack } from '@/lib/safe-back';
import { useAdPreferencesQuery, useCommercialActions, useCommercialActivityQuery } from '@/services/comercial/comercial.service';
import type { AdPreferences } from '@/services/comercial/comercial.types';

export type ActivityView = 'menu' | 'salvos' | 'curtidas' | 'seguindo' | 'beneficios' | 'regras';

/**
 * "/configuracoes-e-atividades": menu único da área comercial, no estilo "Configurações e atividade" do Instagram.
 * Atividade (salvos, curtidas, empresas seguidas, benefícios salvos), preferências de anúncios e atalhos.
 */
export function useAtividadesController() {
  const router = useRouter();
  const goBackScreen = useSafeBack('/empresas' as Href);
  const activity = useCommercialActivityQuery();
  const prefsQuery = useAdPreferencesQuery();
  const actions = useCommercialActions();
  const ads = useAdActions();
  const benefitActions = useBenefitActions();
  const formatDate = useShortDate();
  const [view, setView] = useState<ActivityView>('menu');
  const prefs = prefsQuery.data ?? null;
  const data = activity.data;

  const savePrefs = (next: AdPreferences) => {
    actions.savePreferences.mutateAsync(next).catch(commercialFail);
  };

  return {
    enabled: env.commercialEnabled,
    view,
    open: (next: ActivityView) => setView(next),
    goBack: () => (view === 'menu' ? goBackScreen() : setView('menu')),
    loading: activity.isLoading,
    error: activity.isError,
    retry: () => {
      void activity.refetch();
      void prefsQuery.refetch();
    },
    savedAds: data?.savedAds ?? [],
    likedAds: data?.likedAds ?? [],
    following: data?.following ?? [],
    savedBenefits: data?.savedBenefits ?? [],
    ads,
    benefitActions,
    formatDate,
    prefs,
    prefsError: prefsQuery.isError,
    interests: DECLARED_INTERESTS,
    setPersonalized: (value: boolean) => {
      if (prefs) savePrefs({ ...prefs, personalized: value, interests: value ? prefs.interests : [] });
    },
    toggleInterest: (interest: DeclaredInterest) => {
      if (!prefs) return;
      const interests = prefs.interests.includes(interest) ? prefs.interests.filter((i) => i !== interest) : [...prefs.interests, interest];
      savePrefs({ ...prefs, interests });
    },
    go: {
      benefits: () => router.push('/beneficios' as Href),
      impact: () => router.push('/impacto' as Href),
      partners: () => router.push('/parceiros' as Href),
      portal: () => router.push('/empresas/painel' as Href),
      places: () => router.push('/empresas/locais' as Href),
      company: (id: string) => router.push(`/empresas/${encodeURIComponent(id)}` as Href),
    },
  };
}

export type AtividadesController = ReturnType<typeof useAtividadesController>;
