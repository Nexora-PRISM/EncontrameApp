import type { Href } from 'expo-router';

import { useDateTime } from '@/features/next/next-shared';
import { env } from '@/lib/env';
import { displayValue, type Indicator } from '@/lib/next/transparencia';
import { useSafeBack } from '@/lib/safe-back';
import { useTransparencyQuery } from '@/services/next/next.service';

const GROUP_ORDER: Indicator['group'][] = ['alertas', 'comunidade', 'divulgacao', 'apoio', 'campanhas'];

/**
 * "/transparencia" (Encontra-me NEXT, demonstração, sem conta): números do app agrupados. Cada número diz se é
 * medido ou estimado e de onde vem; estimativa sem método não é publicada; abaixo de 10 aparece "menos de 10".
 */
export function useTransparenciaController() {
  const goBack = useSafeBack('/novidades-next' as Href);
  const query = useTransparencyQuery();
  const formatDate = useDateTime();
  const indicators = query.data?.indicators ?? [];
  const groups = GROUP_ORDER.map((group) => ({
    group,
    items: indicators.filter((item) => item.group === group).map((item) => ({ ...item, display: displayValue(item) })),
  })).filter((entry) => entry.items.length > 0);

  return {
    enabled: env.nextEnabled,
    goBack,
    loading: query.isLoading,
    error: query.isError,
    retry: () => {
      void query.refetch();
    },
    period: query.data?.period ?? '',
    updatedAt: query.data ? formatDate(query.data.updatedAt) : '',
    demo: query.data?.demo ?? false,
    groups,
    empty: indicators.length === 0,
  };
}

export type TransparenciaController = ReturnType<typeof useTransparenciaController>;
