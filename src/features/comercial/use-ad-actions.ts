import { isAxiosError } from 'axios';
import * as Linking from 'expo-linking';
import { type Href, useRouter } from 'expo-router';
import type { ViewToken } from 'react-native';

import { isSafeHttpsUrl } from '@/lib/comercial/empresas';
import { confirmAction, showAlert } from '@/lib/dialog';
import { env } from '@/lib/env';
import { tr } from '@/lib/i18n';
import { toBrazilPhoneWithCountry, whatsappLink } from '@/lib/location-share';
import { shareText } from '@/lib/share';
import { ComercialDemoError } from '@/services/comercial/comercial.mock.repository';
import { trackCommercialEvent, useCommercialActions } from '@/services/comercial/comercial.service';
import type { SponsoredAd } from '@/services/comercial/comercial.types';

/**
 * Erro de uma ação comercial. Erro da API já aparece no aviso geral do app; aqui só a regra da demonstração
 * (mensagem em português marcada para tradução) ou uma falha que não veio da API.
 */
export function commercialFail(error: unknown) {
  if (error instanceof ComercialDemoError) {
    showAlert(tr('Não foi possível concluir'), tr(error.message));
    return;
  }
  if (!isAxiosError(error)) showAlert(tr('Não foi possível concluir'), tr('Tente de novo em alguns instantes.'));
}

/**
 * Impressões da lista de anúncios. Função fixa (fora do componente), porque a FlatList não aceita trocar o
 * `onViewableItemsChanged`; a própria lista só avisa depois de metade do anúncio ficar 1 s na tela.
 */
export function trackAdImpressions({ changed }: { changed: ViewToken[] }) {
  for (const token of changed) {
    const ad = token.item as SponsoredAd | undefined;
    if (token.isViewable && ad?.id) trackCommercialEvent({ adId: ad.id, kind: 'impressao', visibleRatio: 0.5, visibleMs: 1000 });
  }
}

/** Botões externos de anúncio fictício não abrem nada: avisam o que aconteceria num anúncio real. */
function demoExternal(what: string) {
  showAlert(tr('Demonstração'), tr('Num anúncio real, este botão abriria {what}. Esta empresa é fictícia.', { what }));
}

/** Interações de anúncio (curtir, salvar, compartilhar, enquete, botão de ação), todas com métrica. */
export function useAdActions() {
  const router = useRouter();
  const actions = useCommercialActions();

  const openCompany = (ad: SponsoredAd) => {
    trackCommercialEvent({ adId: ad.id, kind: 'perfil' });
    router.push(`/empresas/${encodeURIComponent(ad.company.id)}` as Href);
  };

  const openSite = async (ad: SponsoredAd) => {
    trackCommercialEvent({ adId: ad.id, kind: 'site' });
    if (ad.demo) return demoExternal(tr('o site da empresa'));
    if (!ad.link || !isSafeHttpsUrl(ad.link)) return;
    const ok = await confirmAction({
      title: tr('Abrir o site de {name}?', { name: ad.company.tradeName }),
      message: tr('O link abre fora do Encontra-me. É publicidade da empresa.'),
      confirmLabel: tr('Abrir site'),
    });
    if (!ok) return;
    try {
      await Linking.openURL(ad.link);
    } catch {
      showAlert(tr('Não foi possível abrir o site'), tr('Tente de novo em alguns instantes.'));
    }
  };

  const openWhatsApp = async (ad: SponsoredAd) => {
    trackCommercialEvent({ adId: ad.id, kind: 'whatsapp' });
    if (ad.demo) return demoExternal(tr('o WhatsApp da empresa'));
    const phone = ad.whatsapp ? toBrazilPhoneWithCountry(ad.whatsapp) : null;
    if (!phone) return;
    try {
      await Linking.openURL(whatsappLink(phone, tr('Olá! Vi o anúncio de vocês no Encontra-me.')));
    } catch {
      showAlert(tr('Não foi possível abrir o WhatsApp'), tr('Tente de novo em alguns instantes.'));
    }
  };

  return {
    busy: actions.like.isPending || actions.save.isPending || actions.vote.isPending,
    like: (ad: SponsoredAd) => {
      actions.like.mutateAsync(ad.id).catch(commercialFail);
    },
    save: (ad: SponsoredAd) => {
      actions.save.mutateAsync(ad.id).catch(commercialFail);
    },
    vote: (ad: SponsoredAd, optionId: string) => {
      trackCommercialEvent({ adId: ad.id, kind: 'clique' });
      actions.vote.mutateAsync({ adId: ad.id, optionId }).catch(commercialFail);
    },
    share: async (ad: SponsoredAd) => {
      trackCommercialEvent({ adId: ad.id, kind: 'compartilhar' });
      const link = env.webUrl ? `\n${env.webUrl}/empresas/${encodeURIComponent(ad.company.id)}` : '';
      await shareText(`${ad.company.tradeName}: ${ad.title}${link}`, ad.title);
    },
    openCompany,
    /** Botão de ação do anúncio: cada um leva a um lugar previsível. */
    cta: (ad: SponsoredAd) => {
      trackCommercialEvent({ adId: ad.id, kind: 'clique' });
      switch (ad.cta) {
        case 'visitar_site':
        case 'acessar_promocao':
          void openSite(ad);
          return;
        case 'conversar_whatsapp':
          void openWhatsApp(ad);
          return;
        case 'ver_beneficio':
          router.push('/beneficios' as Href);
          return;
        default:
          openCompany(ad);
      }
    },
    /** Impressão válida: metade do anúncio na tela por 1 segundo (a lista só avisa depois disso). */
    seen: (ad: SponsoredAd) => trackCommercialEvent({ adId: ad.id, kind: 'impressao', visibleRatio: 0.5, visibleMs: 1000 }),
    openSite,
    openWhatsApp,
  };
}

export type AdActions = ReturnType<typeof useAdActions>;
