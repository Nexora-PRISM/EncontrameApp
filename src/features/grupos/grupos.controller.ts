import { type Href, useRouter } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';

import type { GroupCategory } from '@/lib/group-rules';
import { useSafeBack } from '@/lib/safe-back';
import { useSessionUser } from '@/lib/use-session-user';
import {
  useGroupSearchQuery,
  useMyGroupsQuery,
  useSupportGroupsAvailabilityQuery,
} from '@/services/grupos/grupos.service';
import type { SupportGroup } from '@/services/grupos/grupos.types';

export type GruposTab = 'discover' | 'mine';

/** Lista de grupos: descobrir (por cidade, categoria e texto) e "Meus grupos". */
export function useGruposController() {
  const router = useRouter();
  const goBack = useSafeBack('/inicio');
  const [tab, setTab] = useState<GruposTab>('discover');
  const [query, setQuery] = useState('');
  const [city, setCity] = useState('');
  const [category, setCategory] = useState<GroupCategory | null>(null);

  // Digitação não dispara uma busca por tecla.
  const deferredQuery = useDebounced(query.trim());
  const deferredCity = useDebounced(city.trim());
  const filters = useMemo(
    () => ({ q: deferredQuery, city: deferredCity, category }),
    [category, deferredCity, deferredQuery],
  );

  const availability = useSupportGroupsAvailabilityQuery(useSessionUser() != null);
  const available = availability.data;
  const searchQuery = useGroupSearchQuery(filters, tab === 'discover' && available === true);
  const mineQuery = useMyGroupsQuery(tab === 'mine' && available === true);
  const active = tab === 'discover' ? searchQuery : mineQuery;

  const openGroup = (group: SupportGroup) => {
    // O grupo "Apoio" antigo continua na conversa única de sempre.
    router.push((group.isOpen ? '/grupo-chat' : `/grupos/${group.id}`) as Href);
  };

  return {
    /** `false`: a API publicada ainda não tem os grupos novos (só o "Apoio"). */
    available,
    openSupportChat: () => router.push('/grupo-chat' as Href),
    tab,
    setTab,
    query,
    setQuery,
    city,
    setCity,
    category,
    toggleCategory: (value: GroupCategory) => setCategory((prev) => (prev === value ? null : value)),
    groups: active.data ?? [],
    loading: availability.isLoading || active.isLoading,
    failed: availability.isError || active.isError,
    refreshing: active.isRefetching,
    refresh: () => void (availability.isError ? availability.refetch() : active.refetch()),
    openGroup,
    createGroup: () => router.push('/grupos/novo' as Href),
    goBack,
  };
}

export type GruposController = ReturnType<typeof useGruposController>;

function useDebounced(value: string, ms = 350) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), ms);
    return () => clearTimeout(timer);
  }, [ms, value]);
  return debounced;
}
