import { type Href, useRouter } from 'expo-router';
import { useState } from 'react';

import { useReport } from '@/features/comercial/use-report';
import { useAdActions } from '@/features/comercial/use-ad-actions';
import { env } from '@/lib/env';
import { useSafeBack } from '@/lib/safe-back';
import { useCommercialFeedQuery } from '@/services/comercial/comercial.service';
import type { SponsoredAd } from '@/services/comercial/comercial.types';

/**
 * "/empresas": stories, publicações, carrosséis e campanhas interativas de empresas verificadas.
 * Fica numa área separada: os alertas, o mapa de casos e o "Pedir ajuda" nunca mostram publicidade.
 */
export function useEmpresasController() {
  const router = useRouter();
  const goBack = useSafeBack('/inicio' as Href);
  const query = useCommercialFeedQuery();
  const ads = useAdActions();
  const report = useReport();
  const [storyIndex, setStoryIndex] = useState<number | null>(null);
  const [whyAd, setWhyAd] = useState<SponsoredAd | null>(null);
  const [optionsAd, setOptionsAd] = useState<SponsoredAd | null>(null);
  const stories = query.data?.stories ?? [];
  const posts = query.data?.posts ?? [];

  return {
    goBack,
    enabled: env.commercialEnabled,
    loading: query.isLoading,
    error: query.isError,
    refreshing: query.isRefetching,
    retry: () => {
      void query.refetch();
    },
    stories,
    posts,
    empty: stories.length === 0 && posts.length === 0,
    demo: [...stories, ...posts].some((ad) => ad.demo),
    ads,
    report,
    /** Stories: abre no índice tocado e segue para o próximo story da lista. */
    storyIndex,
    openStory: (index: number) => {
      const ad = stories[index];
      if (ad) ads.seen(ad);
      setStoryIndex(index);
    },
    nextStory: () => {
      if (storyIndex == null) return;
      const ad = stories[storyIndex + 1];
      if (!ad) {
        setStoryIndex(null);
        return;
      }
      ads.seen(ad);
      setStoryIndex(storyIndex + 1);
    },
    previousStory: () => setStoryIndex(storyIndex == null ? null : Math.max(0, storyIndex - 1)),
    closeStory: () => setStoryIndex(null),
    /** "…" do anúncio: por que estou vendo e denunciar. */
    optionsAd,
    more: (ad: SponsoredAd) => setOptionsAd(ad),
    closeOptions: () => setOptionsAd(null),
    whyAd,
    explain: (ad: SponsoredAd) => {
      setOptionsAd(null);
      setWhyAd(ad);
    },
    closeWhy: () => setWhyAd(null),
    reportAd: (ad: SponsoredAd) => {
      setOptionsAd(null);
      setStoryIndex(null);
      report.open({ kind: 'anuncio', id: ad.id, title: `${ad.company.tradeName}: ${ad.title}` });
    },
    go: {
      benefits: () => router.push('/beneficios' as Href),
      places: () => router.push('/empresas/locais' as Href),
      impact: () => router.push('/impacto' as Href),
      partners: () => router.push('/parceiros' as Href),
      activity: () => router.push('/configuracoes-e-atividades' as Href),
      portal: () => router.push('/empresas/painel' as Href),
    },
  };
}

export type EmpresasController = ReturnType<typeof useEmpresasController>;
