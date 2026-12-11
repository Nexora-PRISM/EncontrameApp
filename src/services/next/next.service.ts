import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import type { AlertPreferences } from '@/lib/next/central-alertas';
import type { GuardianRequestType } from '@/lib/next/painel-familia';
import { env } from '@/lib/env';
import { useSessionUser } from '@/lib/use-session-user';
import { getNextRepository } from '@/services/next/next.repository';

const on = env.nextEnabled;

export const nextKeys = {
  all: ['next'] as const,
  alerts: (user: string) => ['next', 'alerts', user] as const,
  cases: (user: string) => ['next', 'cases', user] as const,
  caseDetail: (user: string, id: string) => ['next', 'cases', user, id] as const,
  transparency: ['next', 'transparency'] as const,
};

export function useAlertCenterQuery() {
  const user = useSessionUser()?.id;
  return useQuery({ queryKey: nextKeys.alerts(user ?? 'anon'), queryFn: () => getNextRepository().alertCenter(), enabled: on && user != null });
}

export function useGuardianCasesQuery() {
  const user = useSessionUser()?.id;
  return useQuery({ queryKey: nextKeys.cases(user ?? 'anon'), queryFn: () => getNextRepository().guardianCases(), enabled: on && user != null });
}

export function useGuardianCaseQuery(id: string) {
  const user = useSessionUser()?.id;
  return useQuery({
    queryKey: nextKeys.caseDetail(user ?? 'anon', id),
    queryFn: () => getNextRepository().guardianCase(id),
    enabled: on && user != null && id !== '',
  });
}

export function useTransparencyQuery() {
  return useQuery({ queryKey: nextKeys.transparency, queryFn: () => getNextRepository().transparency(), enabled: on, staleTime: 60 * 60 * 1000 });
}

export function useNextActions() {
  const queryClient = useQueryClient();
  const refresh = () => queryClient.invalidateQueries({ queryKey: nextKeys.all });
  const repo = () => getNextRepository();
  return {
    markRead: useMutation({ mutationFn: (ids: string[]) => repo().markRead(ids), onSuccess: refresh }),
    savePreferences: useMutation({ mutationFn: (prefs: AlertPreferences) => repo().savePreferences(prefs), onSuccess: refresh }),
    request: useMutation({
      mutationFn: ({ caseId, type, text }: { caseId: string; type: GuardianRequestType; text: string }) => repo().guardianRequest(caseId, type, text),
      onSuccess: refresh,
    }),
    /** Assistente: nada é guardado; cada pergunta é uma chamada. */
    ask: useMutation({ mutationFn: (text: string) => repo().assistant(text) }),
  };
}
