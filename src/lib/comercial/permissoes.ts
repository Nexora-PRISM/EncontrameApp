/**
 * Administração e controle de acesso. Dois mundos separados:
 * - anunciante (dono, editor, leitor): só a própria empresa, nunca o painel da Nexora Prism;
 * - equipe da Nexora Prism (comercial, moderação, financeiro, administração): cada papel só o que precisa.
 * A API decide de verdade; o app usa a mesma regra só para esconder o que a pessoa não pode fazer.
 */

export type CommercialRole =
  | 'anunciante_dono'
  | 'anunciante_editor'
  | 'anunciante_leitor'
  | 'equipe_comercial'
  | 'equipe_moderacao'
  | 'equipe_financeiro'
  | 'admin_nexora';

export type CommercialAction =
  | 'empresa.ver'
  | 'empresa.editar'
  | 'empresa.enviar_verificacao'
  | 'empresa.gerir_equipe'
  | 'campanha.criar'
  | 'campanha.editar'
  | 'campanha.enviar'
  | 'campanha.pausar'
  | 'beneficio.criar'
  | 'estatisticas.ver'
  | 'faturamento.ver'
  | 'admin.acessar'
  | 'admin.empresas.decidir'
  | 'admin.campanhas.decidir'
  | 'admin.beneficios.decidir'
  | 'admin.financeiro.ver'
  | 'admin.planos.configurar'
  | 'admin.parceiros.gerir'
  | 'admin.denuncias.decidir'
  | 'admin.auditoria.ver';

const ADVERTISER_ACTIONS: Record<'anunciante_dono' | 'anunciante_editor' | 'anunciante_leitor', CommercialAction[]> = {
  anunciante_dono: [
    'empresa.ver',
    'empresa.editar',
    'empresa.enviar_verificacao',
    'empresa.gerir_equipe',
    'campanha.criar',
    'campanha.editar',
    'campanha.enviar',
    'campanha.pausar',
    'beneficio.criar',
    'estatisticas.ver',
    'faturamento.ver',
  ],
  anunciante_editor: ['empresa.ver', 'campanha.criar', 'campanha.editar', 'campanha.enviar', 'beneficio.criar', 'estatisticas.ver'],
  anunciante_leitor: ['empresa.ver', 'estatisticas.ver'],
};

const STAFF_ACTIONS: Record<'equipe_comercial' | 'equipe_moderacao' | 'equipe_financeiro' | 'admin_nexora', CommercialAction[]> = {
  equipe_comercial: ['admin.acessar', 'admin.empresas.decidir', 'admin.parceiros.gerir', 'estatisticas.ver'],
  equipe_moderacao: ['admin.acessar', 'admin.campanhas.decidir', 'admin.beneficios.decidir', 'admin.denuncias.decidir', 'admin.empresas.decidir'],
  equipe_financeiro: ['admin.acessar', 'admin.financeiro.ver', 'faturamento.ver'],
  admin_nexora: [
    'admin.acessar',
    'admin.empresas.decidir',
    'admin.campanhas.decidir',
    'admin.beneficios.decidir',
    'admin.financeiro.ver',
    'admin.planos.configurar',
    'admin.parceiros.gerir',
    'admin.denuncias.decidir',
    'admin.auditoria.ver',
    'estatisticas.ver',
    'faturamento.ver',
  ],
};

export const isAdvertiserRole = (role: CommercialRole): role is keyof typeof ADVERTISER_ACTIONS => role.startsWith('anunciante_');

export type Actor = { role: CommercialRole; companyId: string | null };

/**
 * Pode? Anunciante só age na própria empresa (`targetCompanyId` igual ao dele) e nunca em `admin.*`.
 * Equipe age em qualquer empresa, só nas ações do papel. Ações de empresa feitas pela equipe passam pelas decisões
 * administrativas (`admin.*`), nunca por `empresa.editar`: a equipe não edita o anúncio de ninguém.
 */
export function can(actor: Actor, action: CommercialAction, targetCompanyId: string | null = null): boolean {
  if (isAdvertiserRole(actor.role)) {
    if (action.startsWith('admin.')) return false;
    if (!actor.companyId || (targetCompanyId != null && targetCompanyId !== actor.companyId)) return false;
    return ADVERTISER_ACTIONS[actor.role].includes(action);
  }
  return STAFF_ACTIONS[actor.role].includes(action);
}

// ---------------------------------------------------------------- auditoria

/** Papéis que o responsável pode dar a quem convida (ninguém vira dono por convite). */
export const INVITABLE_ROLES = ['anunciante_editor', 'anunciante_leitor'] as const;
export type InvitableRole = (typeof INVITABLE_ROLES)[number];
export type InviteIssue = 'email_invalid' | 'role_invalid' | 'duplicate' | 'limit_reached';

/** Convite para a equipe da empresa. `teamSize` conta o dono e quem já foi convidado; `limit` vem do plano. */
export function validateInvite(email: string, role: string, existingEmails: readonly string[], teamSize: number, limit: number): InviteIssue[] {
  const issues: InviteIssue[] = [];
  const clean = email.trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(clean)) issues.push('email_invalid');
  if (!(INVITABLE_ROLES as readonly string[]).includes(role)) issues.push('role_invalid');
  if (existingEmails.some((item) => item.trim().toLowerCase() === clean)) issues.push('duplicate');
  if (teamSize >= limit) issues.push('limit_reached');
  return issues;
}

export type AuditEntry = { at: string; actorId: string; actorRole: CommercialRole; action: string; target: string; reason: string | null };

/** Toda decisão administrativa fica no histórico com quem, quando, o quê e por quê (justificativa obrigatória). */
export function auditEntryValid(entry: AuditEntry): boolean {
  const needsReason = /reprovar|suspender|pedir_|retirar|cancelar/.test(entry.action);
  return Boolean(entry.actorId && entry.action && entry.target && Number.isFinite(new Date(entry.at).getTime())) &&
    (!needsReason || (entry.reason != null && entry.reason.trim().length >= 10));
}

/** O que um anunciante pode receber sobre quem viu o anúncio: nada individual. */
export const ADVERTISER_FORBIDDEN_DATA = ['nome', 'email', 'telefone', 'localizacao_exata', 'id_conta', 'familiares', 'denunciantes', 'casos'] as const;
