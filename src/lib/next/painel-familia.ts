/**
 * Painel da família ou responsável (Encontra-me NEXT, demonstração). Regras puras e testadas.
 * A família acompanha o caso sem acesso a quem relatou: nada de nome, contato, conta ou local exato.
 */

export type RawSighting = {
  id: string;
  createdAt: string;
  status: 'em_analise' | 'confirmado' | 'descartado';
  neighborhood: string;
  city: string;
  latitude: number;
  longitude: number;
  description: string;
  reporterName?: string;
  reporterPhone?: string;
  reporterEmail?: string;
  reporterId?: string;
};

export type GuardianSighting = {
  id: string;
  createdAt: string;
  status: RawSighting['status'];
  /** Só bairro e cidade (nunca coordenada). */
  area: string;
  /** Descrição só depois de confirmada pela equipe. */
  description: string | null;
};

/** O que a família vê de um relato. */
export function guardianSightingView(report: RawSighting): GuardianSighting {
  return {
    id: report.id,
    createdAt: report.createdAt,
    status: report.status,
    area: [report.neighborhood, report.city].filter((part) => part.trim()).join(', '),
    description: report.status === 'confirmado' ? report.description : null,
  };
}

export function sightingCounts(reports: readonly { status: RawSighting['status'] }[]) {
  return {
    total: reports.length,
    emAnalise: reports.filter((r) => r.status === 'em_analise').length,
    confirmados: reports.filter((r) => r.status === 'confirmado').length,
    descartados: reports.filter((r) => r.status === 'descartado').length,
  };
}

export const REQUEST_TYPES = ['correcao', 'encerramento_encontrado', 'pausar_divulgacao'] as const;
export type GuardianRequestType = (typeof REQUEST_TYPES)[number];
export type GuardianCaseStatus = 'procurado' | 'alerta' | 'encontrado' | 'pausado';
export type GuardianRequestStatus = 'aberto' | 'atendido' | 'recusado';

/** Um pedido por tipo em aberto; caso encerrado só aceita correção. */
export function canRequest(type: GuardianRequestType, caseStatus: GuardianCaseStatus, openTypes: readonly GuardianRequestType[]): boolean {
  if (openTypes.includes(type)) return false;
  if (caseStatus === 'encontrado') return type === 'correcao';
  if (type === 'pausar_divulgacao') return caseStatus !== 'pausado';
  return true;
}

export type GuardianRequestIssue = 'text_short' | 'text_long' | 'not_allowed';

export function validateGuardianRequest(
  type: GuardianRequestType,
  text: string,
  caseStatus: GuardianCaseStatus,
  openTypes: readonly GuardianRequestType[],
): GuardianRequestIssue[] {
  const issues: GuardianRequestIssue[] = [];
  if (!canRequest(type, caseStatus, openTypes)) issues.push('not_allowed');
  if (text.trim().length < 10) issues.push('text_short');
  if (text.trim().length > 1000) issues.push('text_long');
  return issues;
}

/** Protocolo legível: EM-AAAAMMDD-XXXX (o servidor gera o número de verdade). */
export function formatProtocol(id: string, createdAt: string): string {
  const date = new Date(createdAt);
  const day = Number.isNaN(date.getTime()) ? '00000000' : date.toISOString().slice(0, 10).replaceAll('-', '');
  const tail = id.replace(/[^a-zA-Z0-9]/g, '').slice(-4).toUpperCase().padStart(4, '0');
  return `EM-${day}-${tail}`;
}
