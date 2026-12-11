import { type Href, useRouter } from 'expo-router';
import { useState } from 'react';

import { nextFail, useRelativeTime } from '@/features/next/next-shared';
import { showAlert } from '@/lib/dialog';
import { env } from '@/lib/env';
import { tr } from '@/lib/i18n';
import {
  ALERT_CATEGORIES,
  ALERT_FREQUENCIES,
  ALERT_RADII_KM,
  ALERT_SOUNDS,
  DEFAULT_ALERT_PREFERENCES,
  isUrgent,
  validateAlertPreferences,
  type AlertCategory,
  type AlertPreferences,
} from '@/lib/next/central-alertas';
import { useSafeBack } from '@/lib/safe-back';
import { useAlertCenterQuery, useNextActions } from '@/services/next/next.service';
import type { InboxItem } from '@/services/next/next.types';

export type CentralTab = 'avisos' | 'preferencias';

/**
 * "/central-alertas" (Encontra-me NEXT, demonstração): histórico dos avisos e preferências de região, tipo,
 * frequência e som. Não mexe nas notificações do aparelho (lib/notifications.ts continua como está).
 */
export function useCentralAlertasController() {
  const router = useRouter();
  const goBack = useSafeBack('/novidades-next' as Href);
  const query = useAlertCenterQuery();
  const actions = useNextActions();
  const relative = useRelativeTime();
  const [tab, setTab] = useState<CentralTab>('avisos');
  /** Rascunho das preferências; `null` = igual ao que está salvo. */
  const [draft, setDraft] = useState<AlertPreferences | null>(null);
  const [tried, setTried] = useState(false);

  const items = query.data?.items ?? [];
  const prefs = draft ?? query.data?.preferences ?? DEFAULT_ALERT_PREFERENCES;
  const issues = validateAlertPreferences(prefs);
  const edit = (patch: Partial<AlertPreferences>) => setDraft({ ...prefs, ...patch });

  return {
    enabled: env.nextEnabled,
    goBack,
    tab,
    setTab,
    loading: query.isLoading,
    error: query.isError,
    retry: () => {
      void query.refetch();
    },
    items,
    unread: items.filter((item) => !item.read).length,
    relative,
    isUrgent: (item: InboxItem) => isUrgent(item.type),
    open: (item: InboxItem) => {
      if (!item.read) actions.markRead.mutateAsync([item.id]).catch(nextFail);
      if (item.personId) router.push(`/pessoa/${encodeURIComponent(item.personId)}` as Href);
    },
    markAllRead: () => {
      actions.markRead.mutateAsync([]).catch(nextFail);
    },

    prefs,
    categories: ALERT_CATEGORIES,
    frequencies: ALERT_FREQUENCIES,
    sounds: ALERT_SOUNDS,
    radii: ALERT_RADII_KM,
    cityError: tried && issues.includes('city_required'),
    categoryError: tried && issues.includes('no_category'),
    dirty: draft != null,
    setRegionMode: (regionMode: AlertPreferences['regionMode']) => edit({ regionMode }),
    setCity: (city: string) => edit({ city }),
    setNeighborhood: (neighborhood: string) => edit({ neighborhood }),
    setRadius: (radiusKm: AlertPreferences['radiusKm']) => edit({ radiusKm }),
    toggleCategory: (category: AlertCategory) =>
      edit({
        categories: prefs.categories.includes(category)
          ? prefs.categories.filter((c) => c !== category)
          : ALERT_CATEGORIES.filter((c) => c === category || prefs.categories.includes(c)),
      }),
    setFrequency: (frequency: AlertPreferences['frequency']) => edit({ frequency }),
    setSound: (sound: AlertPreferences['sound']) => edit({ sound }),
    saving: actions.savePreferences.isPending,
    discard: () => {
      setDraft(null);
      setTried(false);
    },
    save: async () => {
      setTried(true);
      if (!draft || issues.length > 0) return;
      try {
        await actions.savePreferences.mutateAsync(draft);
        setDraft(null);
        setTried(false);
        showAlert(tr('Preferências salvas'), tr('Nesta demonstração, elas ficam só nesta tela e não mudam as notificações do aparelho.'));
      } catch (error) {
        nextFail(error);
      }
    },
  };
}

export type CentralAlertasController = ReturnType<typeof useCentralAlertasController>;
