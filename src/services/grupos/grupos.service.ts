import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { getGruposRepository } from '@/services/grupos/grupos.repository';
import type {
  GroupRole,
  GroupSearchFilters,
  SaveGroupPayload,
  SendGroupPostPayload,
} from '@/services/grupos/grupos.types';

export const gruposKeys = {
  all: ['grupos'] as const,
  search: (filters: GroupSearchFilters) => ['grupos', 'search', filters] as const,
  mine: ['grupos', 'mine'] as const,
  detail: (id: string) => ['grupos', 'detail', id] as const,
  posts: (id: string) => ['grupos', 'posts', id] as const,
  members: (id: string) => ['grupos', 'members', id] as const,
  activity: (id: string) => ['grupos', 'activity', id] as const,
};

/**
 * Os grupos novos só aparecem quando a API publicada já os tem. `undefined` enquanto confere
 * (ou sem conta); `false` mantém o grupo "Apoio" de sempre.
 */
export function useSupportGroupsAvailable(loggedIn: boolean): boolean | undefined {
  return useSupportGroupsAvailabilityQuery(loggedIn).data;
}

export function useSupportGroupsAvailabilityQuery(loggedIn: boolean) {
  return useQuery({
    queryKey: ['grupos', 'available', loggedIn],
    queryFn: () => getGruposRepository().available(),
    enabled: loggedIn,
    staleTime: 10 * 60_000,
  });
}

export function useGroupSearchQuery(filters: GroupSearchFilters, enabled = true) {
  return useQuery({
    queryKey: gruposKeys.search(filters),
    queryFn: () => getGruposRepository().search(filters),
    enabled,
    staleTime: 30_000,
  });
}

export function useMyGroupsQuery(enabled = true) {
  return useQuery({
    queryKey: gruposKeys.mine,
    queryFn: () => getGruposRepository().mine(),
    enabled,
  });
}

export function useGroupQuery(id: string) {
  return useQuery({
    queryKey: gruposKeys.detail(id),
    queryFn: () => getGruposRepository().get(id),
    enabled: Boolean(id),
  });
}

export function useGroupPostsQuery(id: string, enabled: boolean) {
  return useQuery({
    queryKey: gruposKeys.posts(id),
    queryFn: () => getGruposRepository().posts(id),
    enabled: Boolean(id) && enabled,
    refetchInterval: enabled ? 30_000 : false,
  });
}

export function useGroupMembersQuery(id: string, enabled: boolean) {
  return useQuery({
    queryKey: gruposKeys.members(id),
    queryFn: () => getGruposRepository().members(id),
    enabled: Boolean(id) && enabled,
  });
}

export function useGroupActivityQuery(id: string, enabled: boolean) {
  return useQuery({
    queryKey: gruposKeys.activity(id),
    queryFn: () => getGruposRepository().activity(id),
    enabled: Boolean(id) && enabled,
  });
}

/** Tudo que muda o grupo invalida a lista, o detalhe e os participantes. */
function useGroupMutation<TArgs, TResult>(
  id: string,
  run: (args: TArgs) => Promise<TResult>,
) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: run,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: gruposKeys.all });
      if (id) void queryClient.invalidateQueries({ queryKey: gruposKeys.detail(id) });
    },
  });
}

export function useCreateGroupMutation() {
  return useGroupMutation('', (payload: SaveGroupPayload) => getGruposRepository().create(payload));
}

export function useUpdateGroupMutation(id: string) {
  return useGroupMutation(id, (payload: SaveGroupPayload) => getGruposRepository().update(id, payload));
}

export function useCloseGroupMutation(id: string) {
  return useGroupMutation(id, () => getGruposRepository().close(id));
}

export function useDeleteGroupMutation(id: string) {
  return useGroupMutation(id, () => getGruposRepository().remove(id));
}

export function useJoinGroupMutation(id: string) {
  return useGroupMutation(id, () => getGruposRepository().join(id));
}

export function useLeaveGroupMutation(id: string) {
  return useGroupMutation(id, () => getGruposRepository().leave(id));
}

export function useApproveMemberMutation(id: string) {
  return useGroupMutation(id, (userId: string) => getGruposRepository().approve(id, userId));
}

export function useRejectMemberMutation(id: string) {
  return useGroupMutation(id, (userId: string) => getGruposRepository().reject(id, userId));
}

export function useChangeMemberRoleMutation(id: string) {
  return useGroupMutation(id, ({ userId, role }: { userId: string; role: GroupRole }) =>
    getGruposRepository().changeRole(id, userId, role),
  );
}

export function useRemoveMemberMutation(id: string) {
  return useGroupMutation(id, (userId: string) => getGruposRepository().removeMember(id, userId));
}

export function useSendGroupPostMutation(id: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: SendGroupPostPayload) => getGruposRepository().send(id, payload),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: gruposKeys.posts(id) });
    },
  });
}

export function useHideGroupPostMutation(id: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (postId: string) => getGruposRepository().hidePost(id, postId),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: gruposKeys.posts(id) });
    },
  });
}
