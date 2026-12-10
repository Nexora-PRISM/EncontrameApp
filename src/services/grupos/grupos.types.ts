import type { GroupCategory } from '@/lib/group-rules';

export type GroupRole = 'owner' | 'admin' | 'moderator' | 'member';
export type GroupMemberStatus = 'pending' | 'active';

/** Grupo de apoio como a tela usa. */
export interface SupportGroup {
  id: string;
  name: string;
  description: string | null;
  /** Nula só no grupo "Apoio" antigo. */
  category: GroupCategory | null;
  city: string | null;
  state: string | null;
  neighborhood: string | null;
  /** Grupo "Apoio" antigo: aberto a quem tem conta, conversa em `/grupo-chat`. */
  isOpen: boolean;
  requiresApproval: boolean;
  /** Endereço da imagem (já com a versão, para o cache), ou nulo. */
  photoUrl: string | null;
  memberCount: number;
  myRole: GroupRole | null;
  myStatus: GroupMemberStatus | null;
  closed: boolean;
}

export interface GroupSearchFilters {
  city?: string;
  category?: GroupCategory | null;
  q?: string;
}

export interface SaveGroupPayload {
  name: string;
  description: string;
  category: GroupCategory;
  city: string;
  state: string;
  neighborhood: string;
  requiresApproval: boolean;
  /** Imagem nova em base64 (sem o prefixo data:). */
  photoBase64?: string | null;
  removePhoto?: boolean;
}

/** Publicação (sem `parentId`) ou comentário de uma publicação. */
export interface GroupPost {
  id: string;
  authorId: string;
  authorName: string;
  text: string;
  /** ISO, para ordenar e formatar. */
  createdAt: string;
  isMine: boolean;
  parentId: string | null;
  commentCount: number;
}

export interface SendGroupPostPayload {
  text: string;
  parentId?: string | null;
}

export interface GroupMember {
  userId: string;
  name: string;
  role: GroupRole;
  status: GroupMemberStatus;
  isMe: boolean;
}

export type GroupActivityAction =
  | 'created'
  | 'updated'
  | 'joined'
  | 'requested'
  | 'approved'
  | 'rejected'
  | 'left'
  | 'removed'
  | 'role_changed'
  | 'message_hidden'
  | 'closed'
  | 'deleted';

export interface GroupActivityItem {
  id: string;
  action: GroupActivityAction | string;
  actorName: string;
  createdAt: string;
}

export interface GroupMembership {
  role: GroupRole | null;
  status: GroupMemberStatus;
}
