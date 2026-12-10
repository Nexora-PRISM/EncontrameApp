import { type Href, useLocalSearchParams } from 'expo-router';
import { useMemo } from 'react';

import { alertActionError } from '@/lib/action-error';
import { confirmAction } from '@/lib/dialog';
import { assignableRoles, canModerate, canRemove } from '@/lib/group-rules';
import { useT } from '@/lib/i18n';
import { useSafeBack } from '@/lib/safe-back';
import {
  useApproveMemberMutation,
  useChangeMemberRoleMutation,
  useGroupActivityQuery,
  useGroupMembersQuery,
  useGroupQuery,
  useRejectMemberMutation,
  useRemoveMemberMutation,
} from '@/services/grupos/grupos.service';
import type { GroupMember, GroupRole } from '@/services/grupos/grupos.types';

/** Participantes, pedidos de entrada, papéis e histórico de um grupo. */
export function useGrupoMembrosController() {
  const t = useT();
  const params = useLocalSearchParams<{ id?: string | string[] }>();
  const id = (Array.isArray(params.id) ? params.id[0] : params.id) ?? '';
  const goBack = useSafeBack((id ? `/grupos/${id}` : '/grupos') as Href);

  const groupQuery = useGroupQuery(id);
  const role = groupQuery.data?.myRole ?? null;
  const isMember = groupQuery.data?.myStatus === 'active';
  const isModerator = canModerate(role);

  const membersQuery = useGroupMembersQuery(id, isMember);
  const activityQuery = useGroupActivityQuery(id, isModerator);
  const approveMutation = useApproveMemberMutation(id);
  const rejectMutation = useRejectMemberMutation(id);
  const roleMutation = useChangeMemberRoleMutation(id);
  const removeMutation = useRemoveMemberMutation(id);

  const { pending, active } = useMemo(() => {
    const list = membersQuery.data ?? [];
    return {
      pending: list.filter((member) => member.status === 'pending'),
      active: list.filter((member) => member.status === 'active'),
    };
  }, [membersQuery.data]);

  const run = async (title: string, action: () => Promise<unknown>) => {
    try {
      await action();
    } catch (error) {
      alertActionError(title, error);
    }
  };

  const approve = (member: GroupMember) =>
    run(t('Não foi possível aprovar'), () => approveMutation.mutateAsync(member.userId));

  const reject = async (member: GroupMember) => {
    const confirmed = await confirmAction({
      title: t('Recusar o pedido?'),
      message: t('A pessoa não é avisada e pode pedir de novo depois.'),
      confirmLabel: t('Recusar'),
    });
    if (!confirmed) return;
    await run(t('Não foi possível recusar'), () => rejectMutation.mutateAsync(member.userId));
  };

  const changeRole = (member: GroupMember, next: GroupRole) =>
    run(t('Não foi possível mudar o papel'), () =>
      roleMutation.mutateAsync({ userId: member.userId, role: next }),
    );

  const remove = async (member: GroupMember) => {
    const confirmed = await confirmAction({
      title: t('Remover {name} do grupo?', { name: member.name || t('Usuário') }),
      message: t('A pessoa deixa de ver as mensagens e não pode entrar de novo por conta própria.'),
      confirmLabel: t('Remover'),
    });
    if (!confirmed) return;
    await run(t('Não foi possível remover'), () => removeMutation.mutateAsync(member.userId));
  };

  return {
    group: groupQuery.data ?? null,
    loading: groupQuery.isLoading || (isMember && membersQuery.isLoading),
    isMember,
    isModerator,
    pending,
    active,
    activity: activityQuery.data ?? [],
    activityLoading: isModerator && activityQuery.isLoading,
    rolesFor: (member: GroupMember) => (member.isMe ? [] : assignableRoles(role, member.role)),
    canRemove: (member: GroupMember) => !member.isMe && canRemove(role, member.role),
    approve,
    reject,
    changeRole,
    remove,
    goBack,
  };
}

export type GrupoMembrosController = ReturnType<typeof useGrupoMembrosController>;
