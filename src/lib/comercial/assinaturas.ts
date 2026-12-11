/**
 * Planos empresariais (configuráveis pela Nexora Prism, sem preço fixo) e assinaturas de pessoas (desligadas).
 * Segurança nunca é paga: alertas, receber alertas, informações essenciais, participação e "Pedir ajuda" ficam
 * sempre gratuitos, para ninguém ter mais segurança por poder pagar.
 */

export const BUSINESS_PLANS = ['basico', 'pro', 'premium'] as const;
export type BusinessPlan = (typeof BUSINESS_PLANS)[number];

export const PLAN_FEATURES = [
  'perfil_empresarial',
  'fotos',
  'contato',
  'presenca_mapa',
  'campanhas',
  'promocoes',
  'estatisticas',
  'campanhas_avancadas',
  'multiplas_unidades',
  'relatorios_completos',
  'gestao_equipe',
] as const;
export type PlanFeature = (typeof PLAN_FEATURES)[number];

export type PlanConfig = {
  plan: BusinessPlan;
  /** Preço mensal em centavos; `null` = a definir (nenhum preço é fixado por este código). */
  monthlyPriceCents: number | null;
  features: PlanFeature[];
  limits: { activeCampaigns: number; units: number; teamMembers: number };
};

/** Simulação inicial do documento. A Nexora Prism altera tudo no painel administrativo. */
export const DEFAULT_PLAN_CONFIG: Record<BusinessPlan, PlanConfig> = {
  basico: {
    plan: 'basico',
    monthlyPriceCents: null,
    features: ['perfil_empresarial', 'fotos', 'contato', 'presenca_mapa'],
    limits: { activeCampaigns: 0, units: 1, teamMembers: 1 },
  },
  pro: {
    plan: 'pro',
    monthlyPriceCents: null,
    features: ['perfil_empresarial', 'fotos', 'contato', 'presenca_mapa', 'campanhas', 'promocoes', 'estatisticas'],
    limits: { activeCampaigns: 3, units: 1, teamMembers: 3 },
  },
  premium: {
    plan: 'premium',
    monthlyPriceCents: null,
    features: [...PLAN_FEATURES],
    limits: { activeCampaigns: 10, units: 10, teamMembers: 10 },
  },
};

export const planAllows = (config: PlanConfig, feature: PlanFeature): boolean => config.features.includes(feature);

export type PlanIssue = 'price_negative' | 'limit_invalid' | 'missing_base_feature';

/** O que a Nexora Prism salva no painel precisa fazer sentido (preço não negativo, limites inteiros, perfil sempre). */
export function validatePlanConfig(config: PlanConfig): PlanIssue[] {
  const issues: PlanIssue[] = [];
  if (config.monthlyPriceCents != null && (!Number.isInteger(config.monthlyPriceCents) || config.monthlyPriceCents < 0)) issues.push('price_negative');
  const { activeCampaigns, units, teamMembers } = config.limits;
  if (![activeCampaigns, units, teamMembers].every((n) => Number.isInteger(n) && n >= 0) || units < 1 || teamMembers < 1) issues.push('limit_invalid');
  if (!config.features.includes('perfil_empresarial')) issues.push('missing_base_feature');
  return issues;
}

// ---------------------------------------------------------------- assinaturas de pessoas

/** Desligado até uma decisão comercial da Nexora Prism (o app não cobra nada de ninguém). */
export const USER_SUBSCRIPTIONS_ENABLED = false;

/** Nunca podem ser pagos. */
export const ALWAYS_FREE_FEATURES = [
  'ver_alertas',
  'receber_alertas',
  'informacoes_essenciais',
  'participacao_comunitaria',
  'pedir_ajuda',
  'alerta_emergencia',
  'compartilhar_localizacao',
  'trajeto_compartilhado',
  'avisos_seguranca',
  'cadastrar_desaparecimento',
  'relatar_avistamento',
] as const;

export const canBePaidFeature = (feature: string): boolean => !(ALWAYS_FREE_FEATURES as readonly string[]).includes(feature);
