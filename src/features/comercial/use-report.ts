import { useState } from 'react';

import { commercialFail } from '@/features/comercial/use-ad-actions';
import type { ReportReason } from '@/lib/comercial/beneficios';
import { showAlert } from '@/lib/dialog';
import { env } from '@/lib/env';
import { tr } from '@/lib/i18n';
import { useCommercialActions } from '@/services/comercial/comercial.service';
import type { ReportPayload } from '@/services/comercial/comercial.types';

export type ReportTarget = { kind: ReportPayload['target']; id: string; title: string };

/**
 * Denúncia de anúncio, benefício ou empresa (sem login). Só diz "recebemos" quando a API devolve o número e a
 * hora; na demonstração, avisa que nada foi enviado.
 */
export function useReport() {
  const actions = useCommercialActions();
  const [target, setTarget] = useState<ReportTarget | null>(null);
  const [reason, setReason] = useState<ReportReason | null>(null);
  const [details, setDetails] = useState('');
  const [error, setError] = useState<string | undefined>();

  const close = () => {
    setTarget(null);
    setReason(null);
    setDetails('');
    setError(undefined);
  };

  return {
    target,
    reason,
    details,
    error,
    sending: actions.report.isPending,
    open: (next: ReportTarget) => {
      setTarget(next);
      setReason(null);
      setDetails('');
      setError(undefined);
    },
    close,
    setReason: (value: ReportReason) => {
      setReason(value);
      setError(undefined);
    },
    setDetails: (value: string) => setDetails(value.slice(0, 500)),
    submit: async () => {
      if (!target) return;
      if (!reason) {
        setError(tr('Escolha o motivo.'));
        return;
      }
      try {
        const result = await actions.report.mutateAsync({ target: target.kind, id: target.id, reason, details });
        close();
        if (env.useMocks) {
          showAlert(tr('Denúncia registrada só na demonstração'), tr('Nada foi enviado à equipe: os dados desta área são fictícios.'));
        } else if (result.reportId && result.receivedAt) {
          showAlert(
            tr('Recebemos sua denúncia'),
            tr('A equipe vai analisar. Suspeita de golpe tira o conteúdo do ar até a análise. Quem denunciou não é mostrado à empresa.'),
          );
        } else {
          showAlert(tr('Denúncia não confirmada'), tr('Não recebemos a confirmação. Tente de novo em alguns instantes.'));
        }
      } catch (failure) {
        commercialFail(failure);
      }
    },
  };
}

export type ReportController = ReturnType<typeof useReport>;
