import { isAxiosError } from 'axios';

import { api } from '@/lib/axios';
import { env } from '@/lib/env';
import { isGroupCategory } from '@/lib/group-rules';
import { getSessionUser } from '@/lib/session';
import type { GruposRepository } from '@/services/grupos/grupos.repository';
import type {
  GroupActivityItem,
  GroupMember,
  GroupMemberStatus,
  GroupPost,
  GroupRole,
  SaveGroupPayload,
  SupportGroup,
} from '@/services/grupos/grupos.types';

/**
 * Implementação real (autenticada) — `api/Group` na EncontrameApi (branch
 * `feature/grupos-e-moderacao`). Erros chegam como `{ message, errors: [{ field, error }] }`:
 * `403 not_member` (precisa participar), `400 content_blocked` (texto proibido),
 * `400 limit_reached` (antispam ou limite de grupos) e `400 closed` (grupo encerrado).
 */

interface ApiGroup {
  groupId: number;
  name: string;
  description?: string | null;
  city?: string | null;
  state?: string | null;
  neighborhood?: string | null;
  category?: string | null;
  isOpen?: boolean;
  requiresApproval?: boolean;
  hasPhoto?: boolean;
  photoVersion?: number | null;
  memberCount?: number;
  myRole?: string | null;
  myStatus?: string | null;
  closedAt?: string | null;
}

interface ApiGroupMessage {
  id: number;
  userId: number;
  userName: string;
  message: string;
  dtRegistration: string;
  parentMessageId?: number | null;
  commentCount?: number;
}

interface ApiGroupMember {
  userId: number;
  name: string;
  role: string;
  status: string;
}

interface ApiGroupActivity {
  id: number;
  action: string;
  actorName: string;
  dtRegistration: string;
}

export const gruposAxiosRepository: GruposRepository = {
  async available() {
    try {
      await api.get('/Group/mine');
      return true;
    } catch (error) {
      // API antiga: "mine" não é rota (400/404/405). Sem resposta, o React Query tenta de novo.
      const status = isAxiosError(error) ? error.response?.status : undefined;
      if (status != null && status >= 400 && status < 500 && status !== 401 && status !== 408 && status !== 429) {
        return false;
      }
      throw error;
    }
  },

  async search(filters) {
    const params: Record<string, string> = {};
    if (filters.city?.trim()) params.city = filters.city.trim();
    if (filters.category) params.category = filters.category;
    if (filters.q?.trim()) params.q = filters.q.trim();
    const { data } = await api.get<ApiGroup[]>('/Group', { params });
    return data.map(mapGroup);
  },

  async mine() {
    const { data } = await api.get<ApiGroup[]>('/Group/mine');
    return data.map(mapGroup);
  },

  async get(id) {
    const { data } = await api.get<ApiGroup>(`/Group/${encodeURIComponent(id)}`);
    return mapGroup(data);
  },

  async create(payload) {
    const { data } = await api.post<ApiGroup>('/Group', toBody(payload));
    return mapGroup(data);
  },

  async update(id, payload) {
    const { data } = await api.put<ApiGroup>(`/Group/${encodeURIComponent(id)}`, toBody(payload));
    return mapGroup(data);
  },

  async close(id) {
    const { data } = await api.post<ApiGroup>(`/Group/${encodeURIComponent(id)}/close`);
    return mapGroup(data);
  },

  async remove(id) {
    await api.delete(`/Group/${encodeURIComponent(id)}`);
  },

  async join(id) {
    const { data } = await api.post<{ role?: string | null; status?: string | null }>(
      `/Group/${encodeURIComponent(id)}/join`,
    );
    return { role: asRole(data.role), status: asStatus(data.status) ?? 'pending' };
  },

  async leave(id) {
    await api.post(`/Group/${encodeURIComponent(id)}/leave`);
  },

  async members(id) {
    const { data } = await api.get<ApiGroupMember[]>(`/Group/${encodeURIComponent(id)}/members`);
    const me = getSessionUser()?.id;
    return data
      .map((row): GroupMember | null => {
        const role = asRole(row.role);
        const status = asStatus(row.status);
        if (!role || !status) return null;
        return { userId: String(row.userId), name: row.name, role, status, isMe: String(row.userId) === me };
      })
      .filter((row): row is GroupMember => row != null);
  },

  async approve(id, userId) {
    await api.post(`/Group/${encodeURIComponent(id)}/members/${encodeURIComponent(userId)}/approve`);
  },

  async reject(id, userId) {
    await api.post(`/Group/${encodeURIComponent(id)}/members/${encodeURIComponent(userId)}/reject`);
  },

  async changeRole(id, userId, role) {
    await api.post(`/Group/${encodeURIComponent(id)}/members/${encodeURIComponent(userId)}/role`, { role });
  },

  async removeMember(id, userId) {
    await api.delete(`/Group/${encodeURIComponent(id)}/members/${encodeURIComponent(userId)}`);
  },

  async posts(id) {
    const { data } = await api.get<ApiGroupMessage[]>(`/Group/${encodeURIComponent(id)}/messages`);
    return data.map(mapPost);
  },

  async send(id, payload) {
    const { data } = await api.post<ApiGroupMessage>(`/Group/${encodeURIComponent(id)}/messages`, {
      message: payload.text,
      parentMessageId: payload.parentId ? Number(payload.parentId) : null,
    });
    return mapPost(data);
  },

  async hidePost(id, postId) {
    await api.delete(`/Group/${encodeURIComponent(id)}/messages/${encodeURIComponent(postId)}`);
  },

  async activity(id) {
    const { data } = await api.get<ApiGroupActivity[]>(`/Group/${encodeURIComponent(id)}/activity`);
    return data.map(
      (row): GroupActivityItem => ({
        id: String(row.id),
        action: row.action,
        actorName: row.actorName,
        createdAt: row.dtRegistration,
      }),
    );
  },
};

function toBody(payload: SaveGroupPayload) {
  return {
    name: payload.name,
    description: payload.description,
    category: payload.category,
    city: payload.city,
    state: payload.state,
    neighborhood: payload.neighborhood,
    requiresApproval: payload.requiresApproval,
    photo: payload.photoBase64 || null,
    removePhoto: payload.removePhoto ?? false,
  };
}

function mapGroup(row: ApiGroup): SupportGroup {
  const id = String(row.groupId);
  const base = env.apiUrl.replace(/\/+$/, '');
  return {
    id,
    name: row.name,
    description: row.description ?? null,
    category: isGroupCategory(row.category) ? row.category : null,
    city: row.city ?? null,
    state: row.state ?? null,
    neighborhood: row.neighborhood ?? null,
    isOpen: row.isOpen ?? row.category == null,
    requiresApproval: row.requiresApproval ?? false,
    photoUrl:
      row.hasPhoto && base
        ? `${base}/Group/${id}/photo?v=${encodeURIComponent(String(row.photoVersion ?? 0))}`
        : null,
    memberCount: row.memberCount ?? 0,
    myRole: asRole(row.myRole),
    myStatus: asStatus(row.myStatus),
    closed: Boolean(row.closedAt),
  };
}

function mapPost(row: ApiGroupMessage): GroupPost {
  const me = getSessionUser()?.id;
  return {
    id: String(row.id),
    authorId: String(row.userId),
    authorName: row.userName || '',
    text: row.message,
    createdAt: row.dtRegistration,
    isMine: me != null && String(row.userId) === me,
    parentId: row.parentMessageId != null ? String(row.parentMessageId) : null,
    commentCount: row.commentCount ?? 0,
  };
}

function asRole(value: string | null | undefined): GroupRole | null {
  return value === 'owner' || value === 'admin' || value === 'moderator' || value === 'member'
    ? value
    : null;
}

function asStatus(value: string | null | undefined): GroupMemberStatus | null {
  return value === 'pending' || value === 'active' ? value : null;
}
