import { type Href, useRouter } from 'expo-router';
import { useEffect, useState } from 'react';

import { useTrackingMessage } from '@/features/trajeto/use-trip-link';
import { confirmAction, showAlert } from '@/lib/dialog';
import { env } from '@/lib/env';
import { useT } from '@/lib/i18n';
import type { SharedLocation } from '@/lib/location-share';
import { getTripLink, saveTripLink } from '@/lib/trip-link-store';
import {
  destinationError,
  shortDuration,
  type StoredTripLink,
  TRIP_ARRIVAL_OPTIONS_MIN,
  TRIP_DEFAULT_ARRIVAL_MIN,
  TRIP_DEFAULT_TOLERANCE_MIN,
  TRIP_LABEL_MAX,
  trackingLink,
} from '@/lib/trip-rules';
import { startTripTracking } from '@/lib/trip-tracking';
import { useSessionUser } from '@/lib/use-session-user';
import { enableTripNotifications } from '@/services/notifications/notifications.service';
import { tripErrorCode } from '@/services/trips/trips.errors';
import { useMyTripsQuery, useTripActions } from '@/services/trips/trips.service';

/**
 * "Acompanhar até eu chegar" na tela Compartilhar localização: junto com a localização de agora, a mensagem leva o
 * link de acompanhamento em tempo real (sem conta para quem recebe). Usa o trajeto ativo, se houver; senão, inicia
 * um trajeto só com o link (destino e previsão escolhidos aqui). Exige conta, como o compartilhamento de trajeto.
 */
export function useLiveShare() {
  const t = useT();
  const router = useRouter();
  const user = useSessionUser();
  const actions = useTripActions();
  const buildMessage = useTrackingMessage();
  const available = env.tripSharingEnabled && env.webUrl !== '';
  const mine = useMyTripsQuery(available && user != null);
  const active = mine.data?.find((trip) => trip.status === 'active') ?? null;

  const [on, setOn] = useState(true);
  const [destination, setDestination] = useState('');
  const [arrivalMinutes, setArrivalMinutes] = useState(String(TRIP_DEFAULT_ARRIVAL_MIN));
  const [error, setError] = useState<string | undefined>();
  const [preparing, setPreparing] = useState(false);
  const [loaded, setLoaded] = useState<{ tripId: string; link: StoredTripLink | null } | null>(null);
  const activeId = active?.id ?? null;
  const stored = loaded && loaded.tripId === activeId ? loaded.link : null;

  useEffect(() => {
    let cancelled = false;
    if (!activeId) return;
    void getTripLink(activeId)
      .then((value) => {
        if (!cancelled) setLoaded({ tripId: activeId, link: value });
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, [activeId]);

  /** Link do trajeto ativo: o guardado neste aparelho ou um novo (o anterior, de outro aparelho, deixa de valer). */
  const linkForActive = async (tripId: string): Promise<string | null> => {
    const known = stored ?? (await getTripLink(tripId));
    if (known) return trackingLink(known.token, env.webUrl);
    const created = await actions.createLink.mutateAsync(tripId);
    const next = { tripId, token: created.token, createdAt: created.createdAt };
    await saveTripLink(next);
    setLoaded({ tripId, link: next });
    return trackingLink(next.token, env.webUrl);
  };

  /**
   * Texto extra para a mensagem: o link (string), nada (null: vai só a localização) ou `false` (não abrir o app;
   * a pessoa precisa corrigir algo ou entrar na conta).
   */
  const prepare = async (location: SharedLocation | null): Promise<string | null | false> => {
    if (!available || !on) return null;
    if (!user) {
      const goLogin = await confirmAction({
        title: t('Entre para mandar o link em tempo real'),
        message: t('O link de acompanhamento precisa da sua conta. Se preferir, desligue a opção e mande só a localização de agora.'),
        confirmLabel: t('Entrar'),
      });
      if (goLogin) router.push({ pathname: '/login', params: { returnTo: '/compartilhar-localizacao' } } as Href);
      return false;
    }
    setPreparing(true);
    try {
      if (active) {
        const url = await linkForActive(active.id);
        return url ? buildMessage(active.destinationLabel, url) : null;
      }
      const problem = destinationError(destination);
      if (problem) {
        setError(t('Diga para onde você está indo (pelo menos 2 letras).'));
        return false;
      }
      const minutes = Number(arrivalMinutes);
      const view = await actions.start.mutateAsync({
        originLabel: t('Onde eu estava ao enviar'),
        origin: location ? { latitude: location.latitude, longitude: location.longitude } : null,
        destinationLabel: destination.trim(),
        destination: null,
        expectedArrivalAt: new Date(Date.now() + minutes * 60 * 1000).toISOString(),
        toleranceMinutes: TRIP_DEFAULT_TOLERANCE_MIN,
        contactIds: [],
        consentAcceptedAt: new Date().toISOString(),
        withLink: true,
      });
      if (!view.linkToken) return null;
      const next = { tripId: view.id, token: view.linkToken, createdAt: view.startedAt };
      await saveTripLink(next);
      setLoaded({ tripId: view.id, link: next });
      await enableTripNotifications().catch(() => undefined);
      await startTripTracking({ tripId: view.id, until: view.shareUntil });
      const url = trackingLink(view.linkToken, env.webUrl);
      return url ? buildMessage(view.destinationLabel, url) : null;
    } catch (cause) {
      const code = tripErrorCode(cause);
      showAlert(
        t('Não foi possível criar o link'),
        code === 'offline'
          ? t('Sem conexão. Desligue a opção para mandar só a localização de agora, ou tente de novo.')
          : t('Tente de novo. Se preferir, desligue a opção e mande só a localização de agora.'),
      );
      return false;
    } finally {
      setPreparing(false);
    }
  };

  return {
    /** Recurso ligado no build (trajeto compartilhado + endereço do app web). */
    available,
    signedIn: user != null,
    on,
    toggle: () => setOn((value) => !value),
    active: active ? { id: active.id, destinationLabel: active.destinationLabel } : null,
    destination,
    setDestination: (value: string) => {
      setDestination(value.slice(0, TRIP_LABEL_MAX));
      if (error) setError(undefined);
    },
    error,
    arrivalMinutes,
    setArrivalMinutes,
    arrivalOptions: TRIP_ARRIVAL_OPTIONS_MIN.map((value) => ({ value: String(value), label: shortDuration(value) })),
    preparing,
    prepare,
    openTrip: () => {
      if (active) router.push(`/trajeto/${active.id}` as Href);
    },
  };
}

export type LiveShareController = ReturnType<typeof useLiveShare>;
