import type { MaterialCommunityIcons } from '@expo/vector-icons';

import type { GroupCategory } from '@/lib/group-rules';
import { msg } from '@/lib/i18n-msg';
import type { GroupRole } from '@/services/grupos/grupos.types';

type IconName = keyof typeof MaterialCommunityIcons.glyphMap;

/** Categorias dos grupos (rótulo marcado para tradução + ícone). Valores iguais aos da API. */
export const GROUP_CATEGORY_OPTIONS: { value: GroupCategory; label: string; icon: IconName }[] = [
  { value: 'missing_person', label: msg('Busca por uma pessoa'), icon: 'account-search-outline' },
  { value: 'families', label: msg('Famílias'), icon: 'home-heart' },
  { value: 'grief', label: msg('Luto e acolhimento'), icon: 'hand-heart-outline' },
  { value: 'volunteers', label: msg('Voluntários'), icon: 'account-group-outline' },
  { value: 'region', label: msg('Bairro ou região'), icon: 'map-marker-radius-outline' },
  { value: 'other', label: msg('Outro assunto'), icon: 'dots-horizontal-circle-outline' },
];

export function categoryOption(category: GroupCategory | null) {
  return GROUP_CATEGORY_OPTIONS.find((option) => option.value === category) ?? null;
}

export const GROUP_ROLE_LABELS: Record<GroupRole, string> = {
  owner: msg('Dono'),
  admin: msg('Administrador'),
  moderator: msg('Moderador'),
  member: msg('Participante'),
};

/** Texto do histórico do grupo ("{name} entrou no grupo"). */
export const GROUP_ACTIVITY_LABELS: Record<string, string> = {
  created: msg('{name} criou o grupo'),
  updated: msg('{name} editou o grupo'),
  joined: msg('{name} entrou no grupo'),
  requested: msg('{name} pediu para entrar'),
  approved: msg('{name} aprovou um pedido'),
  rejected: msg('{name} recusou um pedido'),
  left: msg('{name} saiu do grupo'),
  removed: msg('{name} removeu um participante'),
  role_changed: msg('{name} mudou um papel'),
  message_hidden: msg('{name} ocultou uma mensagem'),
  closed: msg('{name} encerrou o grupo'),
  deleted: msg('{name} excluiu o grupo'),
};

export const GROUP_ACTIVITY_FALLBACK = msg('{name} fez uma alteração');

/** "10/12 14:05" no fuso do aparelho. */
export function formatGroupDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  const pad = (value: number) => String(value).padStart(2, '0');
  return `${pad(date.getDate())}/${pad(date.getMonth() + 1)} ${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

/** Cidade, bairro e estado em uma linha ("Barreiro · Belo Horizonte, MG"). */
export function groupPlace(group: { city: string | null; state: string | null; neighborhood: string | null }) {
  const cityState = [group.city, group.state].filter(Boolean).join(', ');
  return [group.neighborhood, cityState].filter(Boolean).join(' · ');
}
