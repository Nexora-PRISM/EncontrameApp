import { type Href, useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';

import { nextFail, useDateTime, useRelativeTime, useShortDate } from '@/features/next/next-shared';
import { showAlert } from '@/lib/dialog';
import { env } from '@/lib/env';
import { tr } from '@/lib/i18n';
import { canRequest, REQUEST_TYPES, sightingCounts, validateGuardianRequest, type GuardianRequestType } from '@/lib/next/painel-familia';
import { useSafeBack } from '@/lib/safe-back';
import { useGuardianCaseQuery, useGuardianCasesQuery, useNextActions } from '@/services/next/next.service';
import type { GuardianCase } from '@/services/next/next.types';

/** "/meus-casos" (Encontra-me NEXT, demonstração): casos que a conta cadastrou ou de que é responsável. */
export function useMeusCasosController() {
  const router = useRouter();
  const goBack = useSafeBack('/novidades-next' as Href);
  const query = useGuardianCasesQuery();
  const formatDate = useShortDate();
  const items = query.data ?? [];
  return {
    enabled: env.nextEnabled,
    goBack,
    loading: query.isLoading,
    error: query.isError,
    retry: () => {
      void query.refetch();
    },
    items,
    formatDate,
    open: (item: GuardianCase) => router.push(`/meus-casos/${encodeURIComponent(item.id)}` as Href),
  };
}

export type MeusCasosController = ReturnType<typeof useMeusCasosController>;

/**
 * "/meus-casos/<id>": painel de um caso para a família. Avistamentos sem dados de quem relatou nem local exato,
 * linha do tempo e pedidos à equipe com protocolo. Encerrar o caso é sempre pedido; a equipe confirma.
 */
export function useMeuCasoController() {
  const router = useRouter();
  const params = useLocalSearchParams<{ id?: string | string[] }>();
  const id = (Array.isArray(params.id) ? params.id[0] : params.id) ?? '';
  const goBack = useSafeBack('/meus-casos' as Href);
  const query = useGuardianCaseQuery(id);
  const actions = useNextActions();
  const formatDate = useDateTime();
  const formatDay = useShortDate();
  const relative = useRelativeTime();
  const [type, setType] = useState<GuardianRequestType | null>(null);
  const [text, setText] = useState('');
  const [tried, setTried] = useState(false);

  const detail = query.data ?? null;
  const openTypes = detail?.requests.filter((request) => request.status === 'aberto').map((request) => request.type) ?? [];
  const issues = type && detail ? validateGuardianRequest(type, text, detail.status, openTypes) : [];
  const personPath = detail ? `/pessoa/${encodeURIComponent(detail.personId)}` : null;

  return {
    enabled: env.nextEnabled,
    goBack,
    loading: query.isLoading,
    error: query.isError,
    retry: () => {
      void query.refetch();
    },
    detail,
    counts: sightingCounts(detail?.sightings ?? []),
    formatDate,
    formatDay,
    relative,
    openCase: () => {
      if (personPath) router.push(personPath as Href);
    },
    openPoster: () => {
      if (personPath) router.push(`${personPath}/cartaz` as Href);
    },

    requestTypes: REQUEST_TYPES.map((value) => ({
      value,
      allowed: detail ? canRequest(value, detail.status, openTypes) : false,
      pending: openTypes.includes(value),
    })),
    type,
    selectType: (value: GuardianRequestType) => {
      setType((current) => (current === value ? null : value));
      setTried(false);
    },
    text,
    setText,
    textShort: tried && issues.includes('text_short'),
    sending: actions.request.isPending,
    send: async () => {
      setTried(true);
      if (!detail || !type || issues.length > 0) return;
      try {
        const request = await actions.request.mutateAsync({ caseId: detail.id, type, text });
        setType(null);
        setText('');
        setTried(false);
        showAlert(
          tr('Pedido registrado na demonstração'),
          tr('Protocolo fictício {protocol}. Nada foi enviado à equipe; na versão real, a equipe responde por aqui.', { protocol: request.protocol }),
        );
      } catch (error) {
        nextFail(error);
      }
    },
  };
}

export type MeuCasoController = ReturnType<typeof useMeuCasoController>;
