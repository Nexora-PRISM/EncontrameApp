import * as Linking from 'expo-linking';
import { useEffect, useState } from 'react';

import { useTicker, useTripFormat } from '@/features/trajeto/use-trip-format';
import { confirmAction, showAlert } from '@/lib/dialog';
import { env } from '@/lib/env';
import { useT } from '@/lib/i18n';
import { whatsappShareLink } from '@/lib/location-share';
import { shareText } from '@/lib/share';
import { clearTripLink, getTripLink, saveTripLink } from '@/lib/trip-link-store';
import { type StoredTripLink, trackingLink } from '@/lib/trip-rules';
import { tripErrorCode } from '@/services/trips/trips.errors';
import { useTripActions } from '@/services/trips/trips.service';
import type { TripView } from '@/services/trips/trips.types';

/** Mensagem do link (WhatsApp, SMS ou outro app). Nunca promete entrega: quem envia é a pessoa. */
export function useTrackingMessage() {
  const t = useT();
  return (destination: string, link: string) =>
    t('Estou indo para {destination}. Acompanhe meu trajeto em tempo real até eu chegar: {link}', { destination, link });
}

/**
 * Link de acompanhamento sem conta, na tela do trajeto (só para quem compartilha). O token fica neste aparelho
 * para reenviar o mesmo link; gerar outro desativa o anterior na hora.
 */
export function useTripLink(trip: TripView | null) {
  const t = useT();
  const actions = useTripActions();
  const format = useTripFormat();
  const now = useTicker();
  const buildMessage = useTrackingMessage();
  /** Link lido deste aparelho, junto com o trajeto a que pertence (outro trajeto = nenhum link). */
  const [loaded, setLoaded] = useState<{ tripId: string; link: StoredTripLink | null } | null>(null);
  const [busy, setBusy] = useState(false);

  const tripId = trip?.id ?? null;
  const owner = trip?.role === 'owner';
  const linkCreatedAt = trip?.link?.createdAt ?? null;
  const stored = owner && loaded && loaded.tripId === tripId ? loaded.link : null;
  const setStored = (link: StoredTripLink | null) => {
    if (tripId) setLoaded({ tripId, link });
  };

  useEffect(() => {
    let cancelled = false;
    if (!tripId || !owner) return;
    void getTripLink(tripId)
      .then((value) => {
        if (!cancelled) setLoaded({ tripId, link: value });
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, [tripId, owner, linkCreatedAt]);

  const active = trip?.link != null;
  const url = active && stored ? trackingLink(stored.token, env.webUrl) : null;
  const message = url && trip ? buildMessage(trip.destinationLabel, url) : '';

  const status = !trip?.link
    ? t('Nenhum link ativo. Gere um para mandar a quem não tem conta no Encontra-me.')
    : trip.link.lastViewedAt
      ? t('Link ativo. Aberto pela última vez {ago} (às {clock}).', {
          ago: format.ago(trip.link.lastViewedAt, now),
          clock: format.clock(trip.link.lastViewedAt),
        })
      : t('Link ativo. Ainda não foi aberto.');

  const create = async () => {
    if (!trip || busy) return;
    if (active) {
      const ok = await confirmAction({
        title: t('Gerar um link novo?'),
        message: t('Quem tem o link anterior deixa de ver seu trajeto na hora.'),
        confirmLabel: t('Gerar link novo'),
      });
      if (!ok) return;
    }
    setBusy(true);
    try {
      const created = await actions.createLink.mutateAsync(trip.id);
      const next = { tripId: trip.id, token: created.token, createdAt: created.createdAt };
      await saveTripLink(next);
      setStored(next);
    } catch (error) {
      showAlert(
        t('Não foi possível gerar o link'),
        tripErrorCode(error) === 'not_active' ? t('Este trajeto já terminou.') : t('Confira sua internet e tente de novo.'),
      );
    } finally {
      setBusy(false);
    }
  };

  const revoke = async () => {
    if (!trip || busy) return;
    const ok = await confirmAction({
      title: t('Desativar o link?'),
      message: t('Quem tem o link deixa de ver seu trajeto na hora. Seus contatos de confiança continuam acompanhando.'),
      confirmLabel: t('Desativar'),
    });
    if (!ok) return;
    setBusy(true);
    try {
      await actions.revokeLink.mutateAsync(trip.id);
      await clearTripLink();
      setStored(null);
    } catch {
      showAlert(t('Não foi possível desativar o link'), t('Confira sua internet e tente de novo.'));
    } finally {
      setBusy(false);
    }
  };

  return {
    visible: owner && trip?.status === 'active',
    /** Sem o endereço do app web configurado no build, não há link para mandar. */
    webReady: env.webUrl !== '',
    active,
    /** O link foi criado neste aparelho e pode ser reenviado. */
    canSend: url != null,
    url,
    status,
    busy,
    create: () => void create(),
    revoke: () => void revoke(),
    sendWhatsApp: () => {
      if (!message) return;
      void Linking.openURL(whatsappShareLink(message)).catch(() =>
        showAlert(t('Não foi possível abrir'), t('Tente outra opção ou toque em "Escolher no celular".')),
      );
    },
    shareOther: () => {
      if (message) void shareText(message, t('Acompanhe meu trajeto'));
    },
  };
}

export type TripLinkController = ReturnType<typeof useTripLink>;
