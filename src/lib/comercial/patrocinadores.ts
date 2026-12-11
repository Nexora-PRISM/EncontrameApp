/**
 * Encontra-me Parceiros: patrocinadores e apoiadores institucionais. Amplia o "Nossos apoiadores" que já existe
 * (src/lib/supporter-rules.ts): as três categorias de lá passam a ser três das sete modalidades daqui.
 * Nenhuma organização aparece como parceira sem autorização da marca e parceria formal (contrato assinado).
 */

export const PARTNER_MODALITIES = [
  'patrocinador_institucional',
  'parceiro_estrategico',
  'apoiador_social',
  'parceiro_tecnologico',
  'parceiro_divulgacao',
  'apoiador_campanhas',
  'parceiro_regional',
] as const;
export type PartnerModality = (typeof PARTNER_MODALITIES)[number];

/** Categoria do "Nossos apoiadores" → modalidade do Encontra-me Parceiros. */
export const SUPPORTER_CATEGORY_TO_MODALITY: Record<'patrocinador' | 'parceiro' | 'apoiador', PartnerModality> = {
  patrocinador: 'patrocinador_institucional',
  parceiro: 'parceiro_estrategico',
  apoiador: 'apoiador_social',
};

export const PROPOSAL_TYPES = [
  'patrocinio_anual',
  'patrocinio_campanhas',
  'apoio_tecnologico',
  'financiamento_infraestrutura',
  'expansao_regional',
  'programas_impacto_social',
] as const;
export type ProposalType = (typeof PROPOSAL_TYPES)[number];

/** Tipos de organização que podem propor parceria (nenhuma é parceira sem contrato e autorização). */
export const ORGANIZATION_KINDS = [
  'empresa_privada',
  'instituicao_financeira',
  'fundacao',
  'organizacao_social',
  'instituicao_publica',
  'organizacao_protecao',
  'empresa_tecnologia',
  'telecomunicacoes',
  'instituicao_pesquisa',
  'responsabilidade_social',
] as const;
export type OrganizationKind = (typeof ORGANIZATION_KINDS)[number];

export type PartnerStatus = 'prospeccao' | 'negociacao' | 'contrato_assinado' | 'ativo' | 'encerrado';

export type Partnership = {
  status: PartnerStatus;
  /** Autorização por escrito para usar o nome e o logotipo. */
  brandAuthorization: boolean;
  contractSigned: boolean;
  startsAt: string | null;
  endsAt: string | null;
};

/**
 * Pode aparecer na página pública? Só com parceria ativa, contrato assinado, autorização de marca e dentro do
 * período. Prospecção (ex.: lista de empresas a procurar) nunca aparece.
 */
export function partnerPubliclyVisible(partner: Partnership, now: Date): boolean {
  if (partner.status !== 'ativo' || !partner.contractSigned || !partner.brandAuthorization) return false;
  const time = now.getTime();
  if (!partner.startsAt || time < new Date(partner.startsAt).getTime()) return false;
  return partner.endsAt == null || time < new Date(partner.endsAt).getTime();
}

/** Contrapartidas que a Nexora Prism pode oferecer (nenhuma envolve dados de pessoas). */
export const COUNTERPARTS = ['logotipo_parceiros', 'relatorio_impacto', 'mencao_campanha', 'evento', 'selo_apoiador'] as const;

/** Contrapartidas que nunca são oferecidas. */
export const FORBIDDEN_COUNTERPARTS = ['dados_usuarios', 'lista_contatos', 'segmentacao_casos', 'espaco_em_alertas', 'notificacao_push_comercial'] as const;

export const isCounterpartAllowed = (item: string): boolean =>
  (COUNTERPARTS as readonly string[]).includes(item) && !(FORBIDDEN_COUNTERPARTS as readonly string[]).includes(item);
