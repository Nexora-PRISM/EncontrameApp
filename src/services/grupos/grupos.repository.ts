import { env } from '@/lib/env';
import { gruposAxiosRepository } from '@/services/grupos/grupos.axios.repository';
import { gruposMockRepository } from '@/services/grupos/grupos.mock.repository';
import type {
  GroupActivityItem,
  GroupMember,
  GroupMembership,
  GroupPost,
  GroupRole,
  GroupSearchFilters,
  SaveGroupPayload,
  SendGroupPostPayload,
  SupportGroup,
} from '@/services/grupos/grupos.types';

/** Contrato comum aos repositórios dos grupos de apoio (axios e mock). */
export interface GruposRepository {
  /**
   * A API publicada já tem os grupos novos? (`GET /Group/mine` responde 200.) Enquanto não tiver,
   * o app continua no grupo "Apoio" de sempre, sem mostrar tela que não funciona.
   */
  available(): Promise<boolean>;
  search(filters: GroupSearchFilters): Promise<SupportGroup[]>;
  mine(): Promise<SupportGroup[]>;
  get(id: string): Promise<SupportGroup>;
  create(payload: SaveGroupPayload): Promise<SupportGroup>;
  update(id: string, payload: SaveGroupPayload): Promise<SupportGroup>;
  close(id: string): Promise<SupportGroup>;
  remove(id: string): Promise<void>;
  join(id: string): Promise<GroupMembership>;
  leave(id: string): Promise<void>;
  members(id: string): Promise<GroupMember[]>;
  approve(id: string, userId: string): Promise<void>;
  reject(id: string, userId: string): Promise<void>;
  changeRole(id: string, userId: string, role: GroupRole): Promise<void>;
  removeMember(id: string, userId: string): Promise<void>;
  posts(id: string): Promise<GroupPost[]>;
  send(id: string, payload: SendGroupPostPayload): Promise<GroupPost>;
  hidePost(id: string, postId: string): Promise<void>;
  activity(id: string): Promise<GroupActivityItem[]>;
}

export function getGruposRepository(): GruposRepository {
  return env.useMocks ? gruposMockRepository : gruposAxiosRepository;
}
