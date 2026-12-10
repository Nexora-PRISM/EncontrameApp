import type { GroupRole, SupportGroup } from '@/services/grupos/grupos.types';

/**
 * Regras puras dos grupos de apoio (sem React, sem textos), espelho de
 * `EncontrameApi.Domain/Groups/GroupRules.cs` na API. A API é a palavra final; aqui as regras só
 * decidem o que a tela mostra. Testadas em `tests/group-rules.test.mjs`.
 */

export const GROUP_NAME_MIN = 3;
export const GROUP_NAME_MAX = 60;
export const GROUP_DESCRIPTION_MAX = 500;
export const GROUP_PLACE_MAX = 80;
export const GROUP_MESSAGE_MAX = 2000;
export const GROUP_PHOTO_MAX_BYTES = 1024 * 1024;
export const GROUP_MAX_OWNED_OPEN = 5;

export const GROUP_CATEGORIES = [
  'missing_person',
  'families',
  'grief',
  'volunteers',
  'region',
  'other',
] as const;

export type GroupCategory = (typeof GROUP_CATEGORIES)[number];

export function isGroupCategory(value: unknown): value is GroupCategory {
  return typeof value === 'string' && (GROUP_CATEGORIES as readonly string[]).includes(value);
}

/** Peso do papel: dono 3, administrador 2, moderador 1, participante 0. */
export function roleRank(role: GroupRole | null | undefined): number {
  switch (role) {
    case 'owner':
      return 3;
    case 'admin':
      return 2;
    case 'moderator':
      return 1;
    default:
      return 0;
  }
}

/** Aprova pedidos, oculta mensagens e remove participantes. */
export function canModerate(role: GroupRole | null | undefined): boolean {
  return roleRank(role) >= 1;
}

/** Edita o grupo, troca papéis (até moderador) e encerra. */
export function canManage(role: GroupRole | null | undefined): boolean {
  return roleRank(role) >= 2;
}

/** Só o dono nomeia administradores; ninguém vira dono por aqui. */
export function canChangeRole(
  actor: GroupRole | null | undefined,
  current: GroupRole | null | undefined,
  next: GroupRole,
): boolean {
  if (!canManage(actor) || next === 'owner') return false;
  const rank = roleRank(actor);
  return rank > roleRank(current) && rank > roleRank(next);
}

/** Papéis que a pessoa pode dar a alguém que hoje tem `current`. */
export function assignableRoles(
  actor: GroupRole | null | undefined,
  current: GroupRole | null | undefined,
): GroupRole[] {
  return (['admin', 'moderator', 'member'] as const).filter(
    (role) => role !== current && canChangeRole(actor, current, role),
  );
}

export function canRemove(
  actor: GroupRole | null | undefined,
  target: GroupRole | null | undefined,
): boolean {
  return canModerate(actor) && roleRank(actor) > roleRank(target);
}

/** Lê e publica: grupo "Apoio" antigo (aberto) ou participação ativa. */
export function canReadGroup(group: Pick<SupportGroup, 'isOpen' | 'myStatus'>): boolean {
  return group.isOpen || group.myStatus === 'active';
}

/** O que a tela mostra no botão principal do grupo. */
export type GroupJoinState = 'open' | 'member' | 'pending' | 'join' | 'request' | 'closed';

export function groupJoinState(
  group: Pick<SupportGroup, 'isOpen' | 'myStatus' | 'requiresApproval' | 'closed'>,
): GroupJoinState {
  if (group.isOpen) return 'open';
  if (group.myStatus === 'active') return 'member';
  if (group.closed) return 'closed';
  if (group.myStatus === 'pending') return 'pending';
  return group.requiresApproval ? 'request' : 'join';
}

/** Minúsculas e sem acento, para filtrar por cidade e texto no próprio aparelho. */
export function foldText(value: string | null | undefined): string {
  return (value ?? '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}
