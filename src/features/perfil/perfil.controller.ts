import { type Href, useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';

import { initialsOf } from '@/lib/initials';
import { useSafeBack } from '@/lib/safe-back';
import { isSofiaWelcomeComplete } from '@/lib/sofia-prefs';
import { useSessionUser } from '@/lib/use-session-user';
import { useSupportGroupsAvailable } from '@/services/grupos/grupos.service';
import { listLocalPending } from '@/services/people/people.local.store';

/** Cadastro feito sem conta neste aparelho, aguardando revisão e envio. */
export interface LocalDraftSummary {
  id: string;
  name: string;
}

/**
 * Perfil do usuário. Só mostra números que o app consegue apurar de verdade;
 * o histórico de alertas e avistamentos depende de um endpoint da API ("meus casos").
 */
export function usePerfilController() {
  const router = useRouter();
  const user = useSessionUser();
  const groupsAvailable = useSupportGroupsAvailable(user != null);
  const goBack = useSafeBack('/inicio');
  const [localDrafts, setLocalDrafts] = useState<LocalDraftSummary[] | null>(null);

  useFocusEffect(
    useCallback(() => {
      let cancelled = false;
      void listLocalPending()
        .then((items) => {
          if (cancelled) return;
          setLocalDrafts(
            items.map((item) => ({
              id: item.id,
              name: item.person.fullName.trim(),
            })),
          );
        })
        .catch(() => {
          if (!cancelled) setLocalDrafts(null);
        });
      return () => {
        cancelled = true;
      };
    }, []),
  );

  return {
    goBack,
    user,
    initials: initialsOf(user?.name ?? ''),
    localPendingCount: localDrafts?.length ?? null,
    localDrafts: localDrafts ?? [],
    /** Abre o formulário preenchido para revisar e enviar pela conta logada. */
    reviewDraft: (id: string) =>
      router.push({ pathname: '/cadastrar-pessoa', params: { rascunho: id } } as Href),
    goToSettings: () => router.push('/configuracoes' as Href),
    goToTrustedContacts: () => router.push('/contatos-confianca' as Href),
    goToShareLocation: () => router.push('/compartilhar-localizacao' as Href),
    goToHelp: () => router.push('/ajuda' as Href),
    goToRegister: () => router.push('/cadastrar-pessoa'),
    goToAllPeople: () => router.push('/pessoas-desaparecidas' as Href),
    goToGroupChat: () => router.push((groupsAvailable ? '/grupos' : '/grupo-chat') as Href),
    goToChat: () => {
      void isSofiaWelcomeComplete().then((done) => {
        router.push((done ? '/chat' : '/sofia-welcome') as Href);
      });
    },
  };
}

export type PerfilController = ReturnType<typeof usePerfilController>;
