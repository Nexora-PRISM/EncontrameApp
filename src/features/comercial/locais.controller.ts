import * as Linking from 'expo-linking';
import { type Href, useRouter } from 'expo-router';
import { useState } from 'react';

import { showAlert } from '@/lib/dialog';
import { env } from '@/lib/env';
import { tr } from '@/lib/i18n';
import { mapsLink } from '@/lib/location-share';
import { useSafeBack } from '@/lib/safe-back';
import { useCommercialPlacesQuery } from '@/services/comercial/comercial.service';
import type { CommercialPlaceItem } from '@/services/comercial/comercial.types';

/**
 * "/empresas/locais": empresas verificadas e serviços úteis da região, em lista leve ou num mapa só de empresas
 * (marcador próprio de loja, sem GPS contínuo).
 * Não usa o mapa de alertas: a camada comercial nunca aparece junto dos casos.
 */
export function useLocaisController() {
  const router = useRouter();
  const goBack = useSafeBack('/empresas' as Href);
  const query = useCommercialPlacesQuery();
  const [view, setView] = useState<'lista' | 'mapa'>('lista');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const places = query.data ?? [];
  // Patrocinados primeiro (no máximo 6, regra do servidor), depois serviços úteis e o resto por nome.
  const sorted = [...places].sort(
    (a, b) => Number(b.sponsored) - Number(a.sponsored) || Number(b.kind === 'servico_util') - Number(a.kind === 'servico_util') || a.name.localeCompare(b.name),
  );

  return {
    goBack,
    enabled: env.commercialEnabled,
    loading: query.isLoading,
    error: query.isError,
    retry: () => {
      void query.refetch();
    },
    places: sorted,
    /** Lista (padrão, mais leve) ou mapa só de empresas, separado do mapa de alertas. */
    view,
    setView,
    selected: sorted.find((place) => place.id === selectedId) ?? null,
    select: (id: string | null) => setSelectedId(id),
    demo: places.some((place) => place.demo),
    openCompany: (place: CommercialPlaceItem) => {
      if (place.companyId) router.push(`/empresas/${encodeURIComponent(place.companyId)}` as Href);
    },
    directions: async (place: CommercialPlaceItem) => {
      if (place.demo) {
        showAlert(tr('Demonstração'), tr('Num local real, isto abriria o endereço no app de mapas. Este local é fictício.'));
        return;
      }
      try {
        await Linking.openURL(mapsLink(place.latitude, place.longitude));
      } catch {
        showAlert(tr('Não foi possível abrir o mapa'), tr('Tente de novo em alguns instantes.'));
      }
    },
  };
}

export type LocaisController = ReturnType<typeof useLocaisController>;
