import { type Href, useLocalSearchParams, useRouter } from 'expo-router';
import { useMemo, useState } from 'react';

import { alertActionError } from '@/lib/action-error';
import { confirmAction, showAlert } from '@/lib/dialog';
import { canManage, canModerate, canReadGroup, groupJoinState } from '@/lib/group-rules';
import { useT } from '@/lib/i18n';
import { reviewBeforePublishing } from '@/lib/moderation-messages';
import { useSafeBack } from '@/lib/safe-back';
import {
  useCloseGroupMutation,
  useDeleteGroupMutation,
  useGroupPostsQuery,
  useGroupQuery,
  useHideGroupPostMutation,
  useJoinGroupMutation,
  useLeaveGroupMutation,
  useSendGroupPostMutation,
} from '@/services/grupos/grupos.service';
import type { GroupPost } from '@/services/grupos/grupos.types';
import { useBlockUserMutation, useReportContentMutation } from '@/services/moderation/moderation.service';

export interface GroupThread {
  post: GroupPost;
  comments: GroupPost[];
}

/** Página de um grupo: entrar/sair, publicações, comentários e ações de quem administra. */
export function useGrupoDetalheController() {
  const t = useT();
  const router = useRouter();
  const goBack = useSafeBack('/grupos' as Href);
  const params = useLocalSearchParams<{ id?: string | string[] }>();
  const id = (Array.isArray(params.id) ? params.id[0] : params.id) ?? '';

  const groupQuery = useGroupQuery(id);
  const group = groupQuery.data ?? null;
  const readable = group ? canReadGroup(group) : false;
  const postsQuery = useGroupPostsQuery(id, readable);

  const joinMutation = useJoinGroupMutation(id);
  const leaveMutation = useLeaveGroupMutation(id);
  const closeMutation = useCloseGroupMutation(id);
  const deleteMutation = useDeleteGroupMutation(id);
  const sendMutation = useSendGroupPostMutation(id);
  const hideMutation = useHideGroupPostMutation(id);
  const reportMutation = useReportContentMutation();
  const blockMutation = useBlockUserMutation();

  const [replyTo, setReplyTo] = useState<GroupPost | null>(null);
  const [blockedAuthors, setBlockedAuthors] = useState<string[]>([]);

  const threads = useMemo<GroupThread[]>(() => {
    const visible = (postsQuery.data ?? []).filter(
      (post) => post.isMine || !blockedAuthors.includes(post.authorId),
    );
    const byTime = (a: GroupPost, b: GroupPost) => a.createdAt.localeCompare(b.createdAt);
    return visible
      .filter((post) => post.parentId == null)
      .sort((a, b) => byTime(b, a))
      .map((post) => ({
        post,
        comments: visible.filter((item) => item.parentId === post.id).sort(byTime),
      }));
  }, [blockedAuthors, postsQuery.data]);

  const fail = alertActionError;

  const join = async () => {
    try {
      const membership = await joinMutation.mutateAsync(undefined);
      if (membership.status === 'pending') {
        showAlert(
          t('Pedido enviado'),
          t('Quem administra o grupo vai analisar. Você recebe acesso às mensagens quando for aprovado.'),
        );
      }
    } catch (error) {
      fail(t('Não foi possível entrar no grupo'), error);
    }
  };

  const leave = async () => {
    const pending = group?.myStatus === 'pending';
    const confirmed = await confirmAction({
      title: pending ? t('Cancelar o pedido?') : t('Sair do grupo?'),
      message: pending ? undefined : t('Você deixa de ver as mensagens. Pode pedir para entrar de novo depois.'),
      confirmLabel: pending ? t('Cancelar pedido') : t('Sair'),
      cancelLabel: t('Voltar'),
    });
    if (!confirmed) return;
    try {
      await leaveMutation.mutateAsync(undefined);
    } catch (error) {
      fail(t('Não foi possível sair do grupo'), error);
    }
  };

  const send = async (raw: string) => {
    const text = raw.trim();
    if (!text) return;
    // Ofensa, ameaça e conteúdo sexual não entram; dados pessoais pedem revisão; quem fala do
    // próprio sofrimento recebe acolhimento (CVV 188). A API confere de novo.
    if (!(await reviewBeforePublishing(text, 'community'))) {
      throw new Error('moderation');
    }
    try {
      await sendMutation.mutateAsync({ text, parentId: replyTo?.id ?? null });
      setReplyTo(null);
    } catch (error) {
      fail(t('Não foi possível enviar'), error);
      throw error;
    }
  };

  const hidePost = async (post: GroupPost) => {
    const confirmed = await confirmAction({
      title: post.isMine ? t('Apagar sua mensagem?') : t('Ocultar esta mensagem?'),
      message: post.isMine ? undefined : t('A mensagem some para todos e fica registrada no histórico do grupo.'),
      confirmLabel: post.isMine ? t('Apagar') : t('Ocultar'),
    });
    if (!confirmed) return;
    try {
      await hideMutation.mutateAsync(post.id);
    } catch (error) {
      fail(t('Não foi possível ocultar'), error);
    }
  };

  const reportPost = async (post: GroupPost) => {
    const confirmed = await confirmAction({
      title: t('Denunciar esta mensagem?'),
      message: t('A denúncia vai para a equipe do Encontra-me analisar.'),
      confirmLabel: t('Denunciar'),
    });
    if (!confirmed) return;
    try {
      await reportMutation.mutateAsync({ targetType: 'GroupMessage', targetId: post.id, reason: 'abuse' });
      showAlert(t('Denúncia registrada'), t('A equipe pode analisar esta denúncia.'));
    } catch (error) {
      fail(t('Não foi possível registrar'), error);
    }
  };

  const blockAuthor = async (post: GroupPost) => {
    const confirmed = await confirmAction({
      title: t('Bloquear esta pessoa?'),
      message: t('Você deixa de ver as mensagens e os cadastros publicados por esta conta.'),
      confirmLabel: t('Bloquear'),
    });
    if (!confirmed) return;
    try {
      await blockMutation.mutateAsync(post.authorId);
      setBlockedAuthors((prev) => (prev.includes(post.authorId) ? prev : [...prev, post.authorId]));
      showAlert(t('Pessoa bloqueada'), t('O conteúdo desta conta saiu da sua lista.'));
    } catch (error) {
      fail(t('Não foi possível bloquear'), error);
    }
  };

  const reportGroup = async () => {
    const confirmed = await confirmAction({
      title: t('Denunciar este grupo?'),
      message: t('Use para golpe, assédio, conteúdo impróprio ou grupo falso. A equipe do Encontra-me analisa.'),
      confirmLabel: t('Denunciar'),
    });
    if (!confirmed) return;
    try {
      await reportMutation.mutateAsync({ targetType: 'Group', targetId: id, reason: 'abuse' });
      showAlert(t('Denúncia registrada'), t('A equipe pode analisar esta denúncia.'));
    } catch (error) {
      fail(t('Não foi possível registrar'), error);
    }
  };

  const closeGroup = async () => {
    const confirmed = await confirmAction({
      title: t('Encerrar o grupo?'),
      message: t('O grupo sai da busca e ninguém mais publica. As mensagens continuam visíveis para quem participa.'),
      confirmLabel: t('Encerrar'),
    });
    if (!confirmed) return;
    try {
      await closeMutation.mutateAsync(undefined);
    } catch (error) {
      fail(t('Não foi possível encerrar'), error);
    }
  };

  const deleteGroup = async () => {
    const confirmed = await confirmAction({
      title: t('Excluir o grupo?'),
      message: t('O grupo some para todas as pessoas. Esta ação não pode ser desfeita pelo app.'),
      confirmLabel: t('Excluir'),
    });
    if (!confirmed) return;
    try {
      await deleteMutation.mutateAsync(undefined);
      router.replace('/grupos' as Href);
    } catch (error) {
      fail(t('Não foi possível excluir'), error);
    }
  };

  const role = group?.myRole ?? null;

  return {
    id,
    group,
    loading: groupQuery.isLoading,
    notFound: groupQuery.isError && !groupQuery.data,
    joinState: group ? groupJoinState(group) : null,
    readable,
    threads,
    postsLoading: readable && postsQuery.isLoading,
    postsFailed: readable && postsQuery.isError,
    refreshPosts: () => void postsQuery.refetch(),
    role,
    isModerator: canModerate(role),
    isManager: canManage(role),
    isOwner: role === 'owner',
    joining: joinMutation.isPending,
    leaving: leaveMutation.isPending,
    sending: sendMutation.isPending,
    replyTo,
    startReply: (post: GroupPost) => setReplyTo(post),
    cancelReply: () => setReplyTo(null),
    join,
    leave,
    send,
    hidePost,
    reportPost,
    blockAuthor,
    reportGroup,
    closeGroup,
    deleteGroup,
    openMembers: () => router.push(`/grupos/${id}/membros` as Href),
    editGroup: () => router.push({ pathname: '/grupos/novo', params: { editar: id } } as Href),
    goBack,
  };
}

export type GrupoDetalheController = ReturnType<typeof useGrupoDetalheController>;
