import * as Linking from 'expo-linking';
import { useLocalSearchParams } from 'expo-router';

import type { MapPin, MapPolyline } from '@/components/brand-map';
import { useTicker, useTripFormat } from '@/features/trajeto/use-trip-format';
import { showAlert } from '@/lib/dialog';
import { env } from '@/lib/env';
import { useT } from '@/lib/i18n';
import { useSafeBack } from '@/lib/safe-back';
import { msUntil, normalizeLinkToken } from '@/lib/trip-rules';
import { tripErrorCode } from '@/services/trips/trips.errors';
import { usePublicTripQuery } from '@/services/trips/trips.service';

/**
 * "/acompanhar/[token]" — quem recebeu o link pelo WhatsApp acompanha o trajeto até a chegada, sem conta.
 * Mostra só o primeiro nome, o destino, a previsão e, enquanto a pessoa está a caminho, a última posição.
 * Nunca diz que a pessoa desapareceu: atraso e falta de sinal aparecem como o que são.
 */
export function useAcompanharController() {
  const t = useT();
  const goBack = useSafeBack();
  const params = useLocalSearchParams<{ token?: string | string[] }>();
  const token = normalizeLinkToken(params.token);
  const query = usePublicTripQuery(token);
  const now = useTicker();
  const format = useTripFormat();
  const trip = query.data ?? null;

  const notFound = token == null || (query.isError && tripErrorCode(query.error) === 'not_found');
  const failed = query.isError && !notFound;
  const live = trip?.status === 'live';
  const lastPoint = live ? trip?.lastPoint ?? null : null;

  const pins: MapPin[] = [];
  if (trip?.destination) {
    pins.push({ id: 'destination', latitude: trip.destination.latitude, longitude: trip.destination.longitude, label: t('Destino') });
  }
  if (lastPoint) {
    pins.push({ id: 'last', latitude: lastPoint.latitude, longitude: lastPoint.longitude, label: t('Última localização'), emphasized: true });
  }
  const polylines: MapPolyline[] =
    live && trip && trip.path.length > 1
      ? [{ id: 'path', coordinates: trip.path.map((p) => ({ latitude: p.latitude, longitude: p.longitude })) }]
      : [];

  const headline = !trip
    ? ''
    : live
      ? t('{name} está a caminho de {destination}', { name: trip.ownerFirstName, destination: trip.destinationLabel })
      : t('{name} chegou ao destino', { name: trip.ownerFirstName });

  const timing = (() => {
    if (!trip) return '';
    if (!live) return t('Chegada confirmada às {clock}.', { clock: format.clock(trip.endedAt ?? trip.expectedArrivalAt) });
    if (trip.phase === 'overdue') {
      return t('Chegada prevista às {clock}, sem confirmação há {time}', {
        clock: format.clock(trip.expectedArrivalAt),
        time: format.duration(-msUntil(trip.expectedArrivalAt, now)),
      });
    }
    return t('Chegada prevista às {clock} (faltam {time})', {
      clock: format.clock(trip.expectedArrivalAt),
      time: format.duration(msUntil(trip.expectedArrivalAt, now)),
    });
  })();

  const signal = (() => {
    if (!trip || !live) return null;
    if (!lastPoint) return { stale: true, text: t('Ainda não chegou nenhuma posição. Ela aparece aqui assim que o celular enviar.') };
    const when = { ago: format.ago(lastPoint.recordedAt, now), clock: format.clock(lastPoint.recordedAt) };
    return trip.signal === 'stale'
      ? { stale: true, text: t('Sem atualização recente: a última posição é de {ago} ({clock}). Pode ser falta de sinal ou o celular sem bateria.', when) }
      : { stale: false, text: t('Posição atualizada {ago} ({clock}).', when) };
  })();

  return {
    enabled: env.tripSharingEnabled,
    goBack,
    loading: token != null && query.isLoading,
    notFound,
    failed,
    retry: () => void query.refetch(),
    trip,
    live,
    headline,
    timing,
    signal,
    pins,
    polylines,
    openInMaps: () => {
      if (!lastPoint) return;
      const url = `https://www.google.com/maps/search/?api=1&query=${lastPoint.latitude},${lastPoint.longitude}`;
      void Linking.openURL(url).catch(() => showAlert(t('Não foi possível abrir o mapa')));
    },
    call190: () => {
      void Linking.openURL('tel:190').catch(() =>
        showAlert(t('Não foi possível abrir o telefone'), t('Ligue 190 pelo telefone do aparelho.')),
      );
    },
  };
}

export type AcompanharController = ReturnType<typeof useAcompanharController>;
