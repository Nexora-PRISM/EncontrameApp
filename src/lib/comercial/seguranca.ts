/**
 * Segurança do ecossistema comercial: segmentação permitida, conteúdo proibido em anúncios e lugares do app onde
 * publicidade nunca aparece. A API confere as mesmas regras de novo.
 */

// ---------------------------------------------------------------- segmentação

/** Únicos critérios aceitos. Qualquer outro campo recebido é recusado (lista fechada, não lista negra). */
export const TARGETING_ALLOWED_FIELDS = ['state', 'city', 'region', 'radiusKm', 'center', 'interests'] as const;

/**
 * Nunca aceitos, mesmo que um dia apareçam no formulário: desaparecimentos, familiares, crianças, alertas,
 * avistamentos, dados sensíveis, saúde, vulnerabilidade, emergência e localização em segundo plano.
 */
export const TARGETING_FORBIDDEN_FIELDS = [
  'missingPerson',
  'missingPersonId',
  'family',
  'relatives',
  'children',
  'minors',
  'age',
  'alerts',
  'alertHistory',
  'sightings',
  'sightingLocation',
  'health',
  'religion',
  'ethnicity',
  'sexualOrientation',
  'politics',
  'vulnerability',
  'emergency',
  'backgroundLocation',
  'tripHistory',
] as const;

export const TARGETING_RADIUS_MIN_KM = 1;
export const TARGETING_RADIUS_MAX_KM = 50;

/** Interesses que a pessoa declara por vontade própria (só usados com o consentimento dela). */
export const DECLARED_INTERESTS = ['alimentacao', 'esporte', 'cultura', 'educacao', 'saude', 'servicos', 'compras', 'voluntariado'] as const;
export type DeclaredInterest = (typeof DECLARED_INTERESTS)[number];

export type Targeting = {
  state?: string;
  city?: string;
  region?: string;
  radiusKm?: number;
  center?: { latitude: number; longitude: number };
  interests?: DeclaredInterest[];
};

export type TargetingIssue = 'forbidden_field' | 'unknown_field' | 'no_area' | 'radius_out_of_range' | 'radius_without_center' | 'invalid_interest';

/** Problemas da segmentação. Vazio = aceita. Exige ao menos uma área (estado, cidade, região ou raio). */
export function validateTargeting(input: Record<string, unknown>): TargetingIssue[] {
  const issues = new Set<TargetingIssue>();
  for (const key of Object.keys(input)) {
    if ((TARGETING_FORBIDDEN_FIELDS as readonly string[]).includes(key)) issues.add('forbidden_field');
    else if (!(TARGETING_ALLOWED_FIELDS as readonly string[]).includes(key)) issues.add('unknown_field');
  }
  const t = input as Targeting;
  const hasArea = Boolean(t.state?.trim() || t.city?.trim() || t.region?.trim() || t.radiusKm != null);
  if (!hasArea) issues.add('no_area');
  if (t.radiusKm != null) {
    if (!Number.isFinite(t.radiusKm) || t.radiusKm < TARGETING_RADIUS_MIN_KM || t.radiusKm > TARGETING_RADIUS_MAX_KM) issues.add('radius_out_of_range');
    if (!t.center) issues.add('radius_without_center');
  }
  if (t.interests?.some((item) => !(DECLARED_INTERESTS as readonly string[]).includes(item))) issues.add('invalid_interest');
  return [...issues];
}

// ---------------------------------------------------------------- onde publicidade pode aparecer

/** Lugares com publicidade, todos escolhidos pela pessoa (ela entra lá); nenhum interrompe nada. */
export const AD_PLACEMENTS = ['empresas_destaques', 'empresas_stories', 'mapa_empresas', 'beneficios', 'perfil_empresa'] as const;
export type AdPlacement = (typeof AD_PLACEMENTS)[number];

/** Nunca recebem publicidade nem conteúdo patrocinado. */
export const AD_FORBIDDEN_PLACEMENTS = [
  'inicio_alertas',
  'mapa_alertas',
  'pedir_ajuda',
  'alerta_emergencia',
  'detalhe_pessoa',
  'cadastro_pessoa',
  'avistamento',
  'notificacoes',
  'trajeto',
  'sofia',
  'grupos_apoio',
  'central_apoio',
] as const;

export const isPlacementAllowed = (placement: string): boolean =>
  (AD_PLACEMENTS as readonly string[]).includes(placement) && !(AD_FORBIDDEN_PLACEMENTS as readonly string[]).includes(placement);
