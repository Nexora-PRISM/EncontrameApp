import { type Href, useRouter } from 'expo-router';
import { useMemo, useState } from 'react';

import type { MapPin } from '@/components/brand-map';
import { env } from '@/lib/env';
import { clusterPoints, MAP_LAYERS, MAP_STATUS_FILTERS, matchesStatus, regionCounts, type MapLayer, type MapStatusFilter } from '@/lib/next/mapa-inteligente';
import { isPersonSearchingStatus, resolvePersonStatusColor } from '@/lib/person-status';
import { useBrand } from '@/lib/brand-theme';
import { useSafeBack } from '@/lib/safe-back';
import { useNearbyPeopleQuery } from '@/services/people/people.service';

/** A demonstração usa uma área fixa (Belo Horizonte, a mesma dos dados fictícios); não pede a localização. */
const DEMO_CENTER = { latitude: -19.9167, longitude: -43.9345 };

/**
 * "/mapa-inteligente" (Encontra-me NEXT, demonstração, sem conta): camadas (padrão, satélite, relevo), filtro por
 * situação, agrupamento de pins próximos e contagem por região. Tela separada: o mapa do Início não muda.
 */
export function useMapaInteligenteController() {
  const router = useRouter();
  const brand = useBrand();
  const goBack = useSafeBack('/novidades-next' as Href);
  const query = useNearbyPeopleQuery({ query: '', latitude: DEMO_CENTER.latitude, longitude: DEMO_CENTER.longitude, radiusKm: 50 });
  const [layer, setLayer] = useState<MapLayer>('padrao');
  const [status, setStatus] = useState<MapStatusFilter>('todos');
  const [grouped, setGrouped] = useState(true);

  const people = useMemo(
    () => (query.data ?? []).filter((person) => person.coords != null && matchesStatus(status, person.statusDescription)),
    [query.data, status],
  );

  const pins: MapPin[] = useMemo(() => {
    const openPerson = (id: string) => router.push(`/pessoa/${encodeURIComponent(id)}` as Href);
    const personPin = (id: string): MapPin[] => {
      const person = people.find((p) => p.id === id);
      if (!person?.coords) return [];
      return [
        {
          id: person.id,
          latitude: person.coords.latitude,
          longitude: person.coords.longitude,
          locked: person.restricted,
          photoUri: person.photoUri,
          label: person.nickname ?? person.fullName,
          accentColor: resolvePersonStatusColor(brand, person.statusId, person.statusDescription),
          pulse: isPersonSearchingStatus(person.statusId, person.statusDescription),
          onPress: () => openPerson(person.id),
        },
      ];
    };
    if (!grouped) return people.flatMap((person) => personPin(person.id));
    const clusters = clusterPoints(people.map((person) => ({ id: person.id, latitude: person.coords!.latitude, longitude: person.coords!.longitude })));
    return clusters.flatMap((cluster) =>
      cluster.count === 1
        ? personPin(cluster.memberIds[0])
        : [
            {
              id: cluster.id,
              latitude: cluster.latitude,
              longitude: cluster.longitude,
              variant: 'cluster' as const,
              count: cluster.count,
              label: String(cluster.count),
              zIndex: 5,
              // Tocar no grupo mostra cada pessoa separada.
              onPress: () => setGrouped(false),
            },
          ],
    );
  }, [brand, grouped, people, router]);

  return {
    enabled: env.nextEnabled,
    goBack,
    loading: query.isLoading,
    error: query.isError,
    retry: () => {
      void query.refetch();
    },
    pins,
    total: people.length,
    groups: pins.filter((pin) => pin.variant === 'cluster').length,
    regions: regionCounts(people).slice(0, 5),
    layers: MAP_LAYERS,
    layer,
    setLayer,
    statuses: MAP_STATUS_FILTERS,
    status,
    setStatus,
    grouped,
    toggleGrouped: () => setGrouped((current) => !current),
  };
}

export type MapaInteligenteController = ReturnType<typeof useMapaInteligenteController>;
