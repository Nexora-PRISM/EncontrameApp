import { canChangeRole, canManage, canModerate, canRemove, foldText } from '@/lib/group-rules';
import type { GruposRepository } from '@/services/grupos/grupos.repository';
import type {
  GroupActivityItem,
  GroupMember,
  GroupPost,
  GroupRole,
  GroupMemberStatus,
  SaveGroupPayload,
  SupportGroup,
} from '@/services/grupos/grupos.types';

/**
 * Grupos fictícios em memória (modo demonstração). Segue as mesmas regras da API: participação,
 * aprovação, papéis e encerramento. Nada sai do aparelho e tudo some ao recarregar o app.
 */

const ME = 'me';
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

interface MockMember {
  userId: string;
  name: string;
  role: GroupRole;
  status: GroupMemberStatus;
}

interface MockGroup {
  group: Omit<SupportGroup, 'memberCount' | 'myRole' | 'myStatus'>;
  members: MockMember[];
  posts: GroupPost[];
  activity: GroupActivityItem[];
}

const hoursAgo = (hours: number) => new Date(Date.now() - hours * 3_600_000).toISOString();
let sequence = 100;
const nextId = () => String(++sequence);

const store: MockGroup[] = [
  {
    group: {
      id: '1',
      name: 'Apoio',
      description: 'Grupo aberto a todas as pessoas com conta.',
      category: null,
      city: null,
      state: null,
      neighborhood: null,
      isOpen: true,
      requiresApproval: false,
      photoUrl: null,
      closed: false,
    },
    members: [],
    posts: [],
    activity: [],
  },
  {
    group: {
      id: '2',
      name: 'Mães que procuram (exemplo)',
      description: 'Encontro semanal para trocar força, informação e ajudar na divulgação.',
      category: 'families',
      city: 'Belo Horizonte',
      state: 'MG',
      neighborhood: 'Barreiro',
      isOpen: false,
      requiresApproval: true,
      photoUrl: null,
      closed: false,
    },
    members: [
      { userId: 'u1', name: 'Fulana (exemplo)', role: 'owner', status: 'active' },
      { userId: 'u2', name: 'Beltrano (exemplo)', role: 'moderator', status: 'active' },
      { userId: 'u3', name: 'Ciclana (exemplo)', role: 'member', status: 'active' },
    ],
    posts: [
      {
        id: 'p1',
        authorId: 'u1',
        authorName: 'Fulana (exemplo)',
        text: 'Sábado vamos colar cartazes na estação. Quem puder ajudar, comente aqui.',
        createdAt: hoursAgo(20),
        isMine: false,
        parentId: null,
        commentCount: 1,
      },
      {
        id: 'p2',
        authorId: 'u3',
        authorName: 'Ciclana (exemplo)',
        text: 'Conte comigo. Levo fita e cola.',
        createdAt: hoursAgo(18),
        isMine: false,
        parentId: 'p1',
        commentCount: 0,
      },
    ],
    activity: [],
  },
  {
    group: {
      id: '3',
      name: 'Voluntários da Região Norte (exemplo)',
      description: 'Rede de voluntários para divulgação e apoio às famílias.',
      category: 'volunteers',
      city: 'São Paulo',
      state: 'SP',
      neighborhood: 'Santana',
      isOpen: false,
      requiresApproval: false,
      photoUrl: null,
      closed: false,
    },
    members: [{ userId: 'u4', name: 'Pessoa voluntária (exemplo)', role: 'owner', status: 'active' }],
    posts: [],
    activity: [],
  },
];

function view(entry: MockGroup): SupportGroup {
  const me = entry.members.find((member) => member.userId === ME);
  return {
    ...entry.group,
    memberCount: entry.members.filter((member) => member.status === 'active').length,
    myRole: me?.status === 'active' ? me.role : null,
    myStatus: me?.status ?? null,
  };
}

function find(id: string): MockGroup {
  const entry = store.find((item) => item.group.id === id);
  if (!entry) throw new Error('Grupo não encontrado.');
  return entry;
}

function myRole(entry: MockGroup): GroupRole | null {
  const me = entry.members.find((member) => member.userId === ME);
  return me?.status === 'active' ? me.role : null;
}

function requireRole(entry: MockGroup, check: (role: GroupRole | null) => boolean) {
  if (!check(myRole(entry))) throw new Error('Você não tem permissão para isso.');
}

function log(entry: MockGroup, action: string) {
  entry.activity.unshift({ id: nextId(), action, actorName: 'Você', createdAt: new Date().toISOString() });
}

function apply(entry: MockGroup, payload: SaveGroupPayload) {
  entry.group = {
    ...entry.group,
    name: payload.name.trim(),
    description: payload.description.trim() || null,
    category: payload.category,
    city: payload.city.trim(),
    state: payload.state.trim() || null,
    neighborhood: payload.neighborhood.trim() || null,
    requiresApproval: payload.requiresApproval,
    photoUrl: payload.photoBase64
      ? `data:image/jpeg;base64,${payload.photoBase64}`
      : payload.removePhoto
        ? null
        : entry.group.photoUrl,
  };
}

export const gruposMockRepository: GruposRepository = {
  async available() {
    return true;
  },

  async search(filters) {
    await delay(250);
    const city = foldText(filters.city);
    const q = foldText(filters.q);
    return store
      .filter((entry) => !entry.group.closed)
      .filter((entry) => entry.group.isOpen || !city || foldText(entry.group.city) === city)
      .filter((entry) => !filters.category || entry.group.category === filters.category)
      .filter(
        (entry) =>
          !q ||
          [entry.group.name, entry.group.description, entry.group.city, entry.group.neighborhood]
            .some((value) => foldText(value).includes(q)),
      )
      .map(view);
  },

  async mine() {
    await delay(200);
    return store.filter((entry) => entry.members.some((member) => member.userId === ME)).map(view);
  },

  async get(id) {
    await delay(150);
    return view(find(id));
  },

  async create(payload) {
    await delay(400);
    const owned = store.filter((entry) =>
      entry.members.some((member) => member.userId === ME && member.role === 'owner') && !entry.group.closed,
    ).length;
    if (owned >= 5) throw new Error('Você já tem 5 grupos abertos. Encerre um para criar outro.');
    const entry: MockGroup = {
      group: {
        id: nextId(),
        name: '',
        description: null,
        category: payload.category,
        city: null,
        state: null,
        neighborhood: null,
        isOpen: false,
        requiresApproval: false,
        photoUrl: null,
        closed: false,
      },
      members: [{ userId: ME, name: 'Você', role: 'owner', status: 'active' }],
      posts: [],
      activity: [],
    };
    apply(entry, payload);
    log(entry, 'created');
    store.push(entry);
    return view(entry);
  },

  async update(id, payload) {
    await delay(300);
    const entry = find(id);
    requireRole(entry, canManage);
    apply(entry, payload);
    log(entry, 'updated');
    return view(entry);
  },

  async close(id) {
    await delay(300);
    const entry = find(id);
    requireRole(entry, canManage);
    entry.group = { ...entry.group, closed: true };
    log(entry, 'closed');
    return view(entry);
  },

  async remove(id) {
    await delay(300);
    const entry = find(id);
    requireRole(entry, (role) => role === 'owner');
    store.splice(store.indexOf(entry), 1);
  },

  async join(id) {
    await delay(300);
    const entry = find(id);
    if (entry.group.isOpen) return { role: null, status: 'active' };
    if (entry.group.closed) throw new Error('Este grupo foi encerrado.');
    const existing = entry.members.find((member) => member.userId === ME);
    if (existing) return { role: existing.status === 'active' ? existing.role : null, status: existing.status };
    const status: GroupMemberStatus = entry.group.requiresApproval ? 'pending' : 'active';
    entry.members.push({ userId: ME, name: 'Você', role: 'member', status });
    log(entry, status === 'pending' ? 'requested' : 'joined');
    return { role: status === 'active' ? 'member' : null, status };
  },

  async leave(id) {
    await delay(250);
    const entry = find(id);
    const me = entry.members.find((member) => member.userId === ME);
    if (!me) return;
    if (me.role === 'owner') throw new Error('Você não tem permissão para isso.');
    entry.members = entry.members.filter((member) => member.userId !== ME);
    log(entry, 'left');
  },

  async members(id) {
    await delay(200);
    const entry = find(id);
    const role = myRole(entry);
    if (!role) throw new Error('Entre no grupo para ver e publicar.');
    return entry.members
      .filter((member) => member.status === 'active' || canModerate(role))
      .map((member): GroupMember => ({ ...member, isMe: member.userId === ME }));
  },

  async approve(id, userId) {
    await delay(250);
    const entry = find(id);
    requireRole(entry, canModerate);
    const member = entry.members.find((item) => item.userId === userId);
    if (member) member.status = 'active';
    log(entry, 'approved');
  },

  async reject(id, userId) {
    await delay(250);
    const entry = find(id);
    requireRole(entry, canModerate);
    entry.members = entry.members.filter((item) => !(item.userId === userId && item.status === 'pending'));
    log(entry, 'rejected');
  },

  async changeRole(id, userId, role) {
    await delay(250);
    const entry = find(id);
    const member = entry.members.find((item) => item.userId === userId);
    if (!member || !canChangeRole(myRole(entry), member.role, role)) {
      throw new Error('Você não tem permissão para isso.');
    }
    member.role = role;
    log(entry, 'role_changed');
  },

  async removeMember(id, userId) {
    await delay(250);
    const entry = find(id);
    const member = entry.members.find((item) => item.userId === userId);
    if (!member || !canRemove(myRole(entry), member.role)) {
      throw new Error('Você não tem permissão para isso.');
    }
    entry.members = entry.members.filter((item) => item.userId !== userId);
    log(entry, 'removed');
  },

  async posts(id) {
    await delay(250);
    const entry = find(id);
    if (!entry.group.isOpen && !myRole(entry)) throw new Error('Entre no grupo para ver e publicar.');
    return entry.posts.map((post) => ({
      ...post,
      commentCount: entry.posts.filter((item) => item.parentId === post.id).length,
    }));
  },

  async send(id, payload) {
    await delay(350);
    const entry = find(id);
    if (entry.group.closed) throw new Error('Este grupo foi encerrado.');
    if (!entry.group.isOpen && !myRole(entry)) throw new Error('Entre no grupo para ver e publicar.');
    const post: GroupPost = {
      id: nextId(),
      authorId: ME,
      authorName: 'Você',
      text: payload.text.trim(),
      createdAt: new Date().toISOString(),
      isMine: true,
      parentId: payload.parentId ?? null,
      commentCount: 0,
    };
    entry.posts.push(post);
    return post;
  },

  async hidePost(id, postId) {
    await delay(250);
    const entry = find(id);
    const post = entry.posts.find((item) => item.id === postId);
    if (!post) return;
    if (!post.isMine) requireRole(entry, canModerate);
    entry.posts = entry.posts.filter((item) => item.id !== postId && item.parentId !== postId);
    if (!post.isMine) log(entry, 'message_hidden');
  },

  async activity(id) {
    await delay(200);
    const entry = find(id);
    requireRole(entry, canModerate);
    return entry.activity;
  },
};
