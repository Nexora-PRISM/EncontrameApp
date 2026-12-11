import { isAxiosError } from 'axios';
import { useState } from 'react';

import { showAlert } from '@/lib/dialog';
import { tr, useI18n, useT } from '@/lib/i18n';
import { NextDemoError } from '@/services/next/next.mock.repository';

/** Falha numa ação da demonstração. Erro da API já abre o modal global; aqui só o que ele não mostra. */
export function nextFail(error: unknown) {
  if (error instanceof NextDemoError) {
    showAlert(tr('Não foi possível concluir'), tr(error.message));
    return;
  }
  if (!isAxiosError(error)) showAlert(tr('Não foi possível concluir'), tr('Tente de novo em alguns instantes.'));
}

/** "há 3 h", "ontem". A hora de referência é a da abertura da tela. */
export function useRelativeTime() {
  const t = useT();
  const [now] = useState(() => Date.now());
  return (iso: string) => {
    const minutes = Math.max(0, Math.round((now - new Date(iso).getTime()) / 60000));
    if (Number.isNaN(minutes)) return '';
    if (minutes < 1) return t('agora');
    if (minutes < 60) return t('há {count} min', { count: minutes });
    const hours = Math.round(minutes / 60);
    if (hours < 24) return t('há {count} h', { count: hours });
    const days = Math.round(hours / 24);
    return days <= 1 ? t('ontem') : t('há {count} dias', { count: days });
  };
}

/** Data e hora curtas no idioma do app. */
export function useDateTime() {
  const { language } = useI18n();
  return (iso: string) => {
    const date = new Date(iso);
    return Number.isNaN(date.getTime()) ? iso : new Intl.DateTimeFormat(language, { dateStyle: 'short', timeStyle: 'short' }).format(date);
  };
}

/** Só a data, curta, no idioma do app. */
export function useShortDate() {
  const { language } = useI18n();
  return (iso: string) => {
    const date = new Date(iso);
    return Number.isNaN(date.getTime()) ? iso : new Intl.DateTimeFormat(language, { dateStyle: 'short' }).format(date);
  };
}
