import { type Href, useRouter } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';

import type { GroupCategory } from '@/lib/group-rules';
import { useSafeBack } from '@/lib/safe-back';
import { useGroupSearchQuery, useMyGroupsQuery } from '@/services/grupos/grupos.service';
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

  const searchQuery = useGroupSearchQuery(filters, tab === 'discover');
  const mineQuery = useMyGroupsQuery(tab === 'mine');
  const active = tab === 'discover' ? searchQuery : mineQuery;

  const openGroup = (group: SupportGroup) => {
    // O grupo "Apoio" antigo continua na conversa única de sempre.
    router.push((group.isOpen ? '/grupo-chat' : `/grupos/${group.id}`) as Href);
  };

  return {
    tab,
    setTab,
    query,
    setQuery,
    city,
    setCity,
    category,
    toggleCategory: (value: GroupCategory) => setCategory((prev) => (prev === value ? null : value)),
    groups: active.data ?? [],
    loading: active.isLoading,
    failed: active.isError,
    refreshing: active.isRefetching,
    refresh: () => void active.refetch(),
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
