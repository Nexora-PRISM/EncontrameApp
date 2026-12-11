/**
 * Campanhas: objetivo, região, orçamento, duração e o caminho até a publicação. Nada vai ao ar sem a análise da
 * equipe e sem a ativação comercial (decisão da Nexora Prism, fora do app).
 */

export const CAMPAIGN_OBJECTIVES = [
  'reconhecimento_marca',
  'visitas_estabelecimento',
  'acessos_site',
  'conversas_whatsapp',
  'divulgacao_servicos',
  'divulgacao_promocoes',
  'campanhas_sociais',
  'divulgacao_eventos',
] as const;
export type CampaignObjective = (typeof CAMPAIGN_OBJECTIVES)[number];

/** As 10 etapas do criador de anúncios, na ordem. */
export const AD_WIZARD_STEPS = [
  'formato',
  'midia',
  'conteudo',
  'objetivo',
  'regiao',
  'orcamento',
  'previa',
  'envio',
  'analise',
  'publicacao',
] as const;
export type AdWizardStep = (typeof AD_WIZARD_STEPS)[number];

export type CampaignStatus =
  | 'rascunho'
  | 'em_analise'
  | 'alteracoes_solicitadas'
  | 'aprovada'
  | 'reprovada'
  | 'agendada'
  | 'ativa'
  | 'pausada'
  | 'suspensa'
  | 'encerrada';

export type CampaignAction =
  | 'enviar'
  | 'aprovar'
  | 'pedir_alteracoes'
  | 'reprovar'
  | 'agendar'
  | 'ativar'
  | 'pausar'
  | 'retomar'
  | 'suspender'
  | 'encerrar';

/** Quem faz cada ação. `sistema` = a ativação comercial/agenda do servidor, nunca a empresa. */
export const CAMPAIGN_ACTION_ACTOR: Record<CampaignAction, 'empresa' | 'equipe' | 'sistema'> = {
  enviar: 'empresa',
  aprovar: 'equipe',
  pedir_alteracoes: 'equipe',
  reprovar: 'equipe',
  agendar: 'sistema',
  ativar: 'sistema',
  pausar: 'empresa',
  retomar: 'empresa',
  suspender: 'equipe',
  encerrar: 'empresa',
};

const CAMPAIGN_TRANSITIONS: Record<CampaignAction, { from: CampaignStatus[]; to: CampaignStatus }> = {
  enviar: { from: ['rascunho', 'alteracoes_solicitadas'], to: 'em_analise' },
  aprovar: { from: ['em_analise'], to: 'aprovada' },
  pedir_alteracoes: { from: ['em_analise'], to: 'alteracoes_solicitadas' },
  reprovar: { from: ['em_analise'], to: 'reprovada' },
  agendar: { from: ['aprovada'], to: 'agendada' },
  ativar: { from: ['agendada'], to: 'ativa' },
  pausar: { from: ['ativa'], to: 'pausada' },
  retomar: { from: ['pausada'], to: 'ativa' },
  suspender: { from: ['aprovada', 'agendada', 'ativa', 'pausada'], to: 'suspensa' },
  encerrar: { from: ['rascunho', 'alteracoes_solicitadas', 'aprovada', 'agendada', 'ativa', 'pausada'], to: 'encerrada' },
};

export function nextCampaignStatus(current: CampaignStatus, action: CampaignAction): CampaignStatus | null {
  const rule = CAMPAIGN_TRANSITIONS[action];
  return rule.from.includes(current) ? rule.to : null;
}

export const CAMPAIGN_ACTIONS_WITH_REASON: readonly CampaignAction[] = ['pedir_alteracoes', 'reprovar', 'suspender'];

/** A empresa só edita o conteúdo enquanto a campanha não foi aprovada. */
export const campaignEditable = (status: CampaignStatus): boolean => status === 'rascunho' || status === 'alteracoes_solicitadas';

// ---------------------------------------------------------------- orçamento e duração

export const CAMPAIGN_LIMITS = {
  minDays: 1,
  maxDays: 90,
  /** Orçamento em centavos. Os valores reais dependem da tabela de preços da Nexora Prism (ainda não definida). */
  minBudgetCents: 1000,
  maxBudgetCents: 10_000_000,
} as const;

export type CampaignSchedule = { startsAt: string; endsAt: string; budgetCents: number };
export type CampaignScheduleIssue = 'start_in_past' | 'end_before_start' | 'too_short' | 'too_long' | 'budget_low' | 'budget_high' | 'invalid_date';

const DAY = 24 * 60 * 60 * 1000;

export function validateSchedule(schedule: CampaignSchedule, now: Date): CampaignScheduleIssue[] {
  const issues: CampaignScheduleIssue[] = [];
  const start = new Date(schedule.startsAt).getTime();
  const end = new Date(schedule.endsAt).getTime();
  if (!Number.isFinite(start) || !Number.isFinite(end)) return ['invalid_date'];
  if (start < now.getTime() - 60 * 1000) issues.push('start_in_past');
  if (end <= start) issues.push('end_before_start');
  else {
    const days = (end - start) / DAY;
    if (days < CAMPAIGN_LIMITS.minDays) issues.push('too_short');
    if (days > CAMPAIGN_LIMITS.maxDays) issues.push('too_long');
  }
  if (!Number.isInteger(schedule.budgetCents) || schedule.budgetCents < CAMPAIGN_LIMITS.minBudgetCents) issues.push('budget_low');
  if (schedule.budgetCents > CAMPAIGN_LIMITS.maxBudgetCents) issues.push('budget_high');
  return issues;
}

/**
 * A campanha aparece para as pessoas? Só com tudo junto: ativa, dentro das datas, empresa verificada e a ativação
 * comercial ligada (enquanto a Nexora Prism não ativar, nada aparece, mesmo aprovado).
 */
export function campaignIsLive(
  campaign: { status: CampaignStatus; startsAt: string; endsAt: string },
  companyVerified: boolean,
  commercialActivated: boolean,
  now: Date,
): boolean {
  if (!commercialActivated || !companyVerified || campaign.status !== 'ativa') return false;
  const time = now.getTime();
  return time >= new Date(campaign.startsAt).getTime() && time < new Date(campaign.endsAt).getTime();
}
