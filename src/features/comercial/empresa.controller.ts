import * as Linking from 'expo-linking';
import { type Href, useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';

import { useBenefitActions, useShortDate } from '@/features/comercial/beneficios.controller';
import { commercialFail, useAdActions } from '@/features/comercial/use-ad-actions';
import { isSafeHttpsUrl } from '@/lib/comercial/empresas';
import { confirmAction, showAlert } from '@/lib/dialog';
import { env } from '@/lib/env';
import { tr } from '@/lib/i18n';
import { mapsLink, toBrazilPhoneWithCountry, whatsappLink } from '@/lib/location-share';
import { useSafeBack } from '@/lib/safe-back';
import { useCommercialActions, useCompanyPageQuery } from '@/services/comercial/comercial.service';
import type { CompanyPage, SponsoredAd } from '@/services/comercial/comercial.types';

/** Contato com empresa fictícia não abre nada: avisa o que aconteceria. */
const demoOnly = (what: string) =>
  showAlert(tr('Demonstração'), tr('Numa empresa real, isto abriria {what}. Esta empresa é fictícia.', { what }));

/** "/empresas/<id>": página da empresa (anúncios no ar, benefícios, contato e denúncia). */
export function useEmpresaController() {
  const router = useRouter();
  const params = useLocalSearchParams<{ id?: string | string[] }>();
  const id = (Array.isArray(params.id) ? params.id[0] : params.id) ?? '';
  const goBack = useSafeBack('/empresas' as Href);
  const query = useCompanyPageQuery(id);
  const actions = useCommercialActions();
  const ads = useAdActions();
  const benefitActions = useBenefitActions();
  const formatDate = useShortDate();
  const [optionsAd, setOptionsAd] = useState<SponsoredAd | null>(null);
  const [whyAd, setWhyAd] = useState<SponsoredAd | null>(null);
  const company = query.data ?? null;

  const open = async (url: string, failTitle: string) => {
    try {
      await Linking.openURL(url);
    } catch {
      showAlert(failTitle, tr('Tente de novo em alguns instantes.'));
    }
  };

  return {
    goBack,
    enabled: env.commercialEnabled,
    loading: query.isLoading,
    error: query.isError,
    retry: () => {
      void query.refetch();
    },
    company,
    ads,
    formatDate,
    benefitActions,
    toggleFollow: () => {
      if (company) actions.follow.mutateAsync(company.id).catch(commercialFail);
    },
    following: company?.following ?? false,
    openSite: async (page: CompanyPage) => {
      if (page.demo) return demoOnly(tr('o site da empresa'));
      if (!page.site || !isSafeHttpsUrl(page.site)) return;
      const ok = await confirmAction({
        title: tr('Abrir o site de {name}?', { name: page.tradeName }),
        message: tr('O link abre fora do Encontra-me.'),
        confirmLabel: tr('Abrir site'),
      });
      if (ok) await open(page.site, tr('Não foi possível abrir o site'));
    },
    openWhatsApp: async (page: CompanyPage) => {
      if (page.demo) return demoOnly(tr('o WhatsApp da empresa'));
      const phone = page.whatsapp ? toBrazilPhoneWithCountry(page.whatsapp) : null;
      if (phone) await open(whatsappLink(phone, tr('Olá! Encontrei vocês no Encontra-me.')), tr('Não foi possível abrir o WhatsApp'));
    },
    openMap: async (page: CompanyPage) => {
      if (page.demo) return demoOnly(tr('o endereço no app de mapas'));
      if (page.location) await open(mapsLink(page.location.latitude, page.location.longitude), tr('Não foi possível abrir o mapa'));
    },
    reportCompany: (page: CompanyPage) => benefitActions.report.open({ kind: 'empresa', id: page.id, title: page.tradeName }),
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
      benefitActions.report.open({ kind: 'anuncio', id: ad.id, title: `${ad.company.tradeName}: ${ad.title}` });
    },
    goToBenefits: () => router.push('/beneficios' as Href),
  };
}

export type EmpresaController = ReturnType<typeof useEmpresaController>;
