import { type Href, useRouter } from 'expo-router';

import { NEXT_MODULES } from '@/features/next/next-labels';
import { env } from '@/lib/env';
import { useSafeBack } from '@/lib/safe-back';
import { useSessionUser } from '@/lib/use-session-user';

/** "/novidades-next": entrada única das demonstrações do Encontra-me NEXT (desligada em produção). */
export function useNovidadesController() {
  const router = useRouter();
  const goBack = useSafeBack('/inicio' as Href);
  const loggedIn = useSessionUser() != null;
  return {
    enabled: env.nextEnabled,
    goBack,
    loggedIn,
    modules: NEXT_MODULES,
    open: (route: string) => router.push(route as Href),
  };
}

export type NovidadesController = ReturnType<typeof useNovidadesController>;
