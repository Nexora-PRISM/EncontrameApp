/**
 * Rótulos do ecossistema comercial (marcados com msg() e traduzidos na tela com t()).
 * Ficam separados das regras porque as regras são testadas sem dependências.
 */
import type { BusinessPlan, PlanFeature, PlanIssue } from '@/lib/comercial/assinaturas';
import type { BenefitKind, BenefitStatus, ReportReason } from '@/lib/comercial/beneficios';
import type { AdWizardStep, CampaignObjective, CampaignScheduleIssue, CampaignStatus } from '@/lib/comercial/campanhas';
import type { CompanyCategory, CompanyDocument, CompanyFieldError, CompanyStatus } from '@/lib/comercial/empresas';
import type { OrganizationKind, PartnerModality, PartnerStatus, ProposalType } from '@/lib/comercial/patrocinadores';
import type { CommercialRole } from '@/lib/comercial/permissoes';
import type { AdCta, AdDraftIssue, AdFormat } from '@/lib/comercial/publicidade';
import type { DeclaredInterest, TargetingIssue } from '@/lib/comercial/seguranca';
import { msg } from '@/lib/i18n-msg';

export const DEMO_NOTICE = msg('DEMONSTRAÇÃO');
export const SPONSORED_LABEL = msg('Patrocinado');

// ---------------------------------------------------------------- empresas

export const COMPANY_STATUS_LABEL: Record<CompanyStatus, string> = {
  incompleto: msg('Cadastro incompleto'),
  aguardando_verificacao: msg('Aguardando verificação'),
  verificado: msg('Verificado'),
  pendente_correcao: msg('Pendente de correção'),
  reprovado: msg('Reprovado'),
  suspenso: msg('Suspenso'),
};

export const COMPANY_CATEGORY_LABEL: Record<CompanyCategory, string> = {
  alimentacao: msg('Alimentação'),
  saude: msg('Saúde e bem-estar'),
  educacao: msg('Educação'),
  servicos: msg('Serviços'),
  comercio: msg('Comércio'),
  transporte: msg('Transporte'),
  tecnologia: msg('Tecnologia'),
  organizacao_social: msg('Organização social'),
};

export const COMPANY_DOCUMENT_LABEL: Record<CompanyDocument, string> = {
  cartao_cnpj: msg('Cartão CNPJ'),
  contrato_social: msg('Contrato social ou requerimento de empresário'),
  documento_responsavel: msg('Documento do responsável'),
  comprovante_endereco: msg('Comprovante de endereço da empresa'),
};

export const COMPANY_FIELD_ERROR_LABEL: Record<CompanyFieldError, string> = {
  required: msg('Campo obrigatório.'),
  invalid: msg('Confira este campo.'),
  too_long: msg('Texto muito longo.'),
  free_email: msg('E-mail gratuito: a equipe confere com mais cuidado.'),
};

export const COMMERCIAL_ROLE_LABEL: Record<CommercialRole, string> = {
  anunciante_dono: msg('Responsável pela empresa'),
  anunciante_editor: msg('Editor de anúncios'),
  anunciante_leitor: msg('Somente leitura'),
  equipe_comercial: msg('Equipe comercial'),
  equipe_moderacao: msg('Equipe de moderação'),
  equipe_financeiro: msg('Equipe financeira'),
  admin_nexora: msg('Administração Nexora Prism'),
};

// ---------------------------------------------------------------- anúncios e campanhas

export const AD_FORMAT_LABEL: Record<AdFormat, string> = {
  publicacao: msg('Publicação'),
  story: msg('Story'),
  carrossel: msg('Carrossel'),
  interativa: msg('Campanha interativa'),
  mapa: msg('Destaque em "Perto de você"'),
};

export const AD_FORMAT_HINT: Record<AdFormat, string> = {
  publicacao: msg('Uma imagem com texto, no feed de Empresas.'),
  story: msg('Até 5 imagens verticais em tela cheia, por 24 horas.'),
  carrossel: msg('De 2 a 10 imagens que a pessoa passa para o lado.'),
  interativa: msg('Publicação com uma enquete simples (sem dados pessoais).'),
  mapa: msg('O endereço aparece em destaque na lista de empresas perto (nunca no mapa de alertas).'),
};

export const AD_CTA_LABEL: Record<AdCta, string> = {
  conhecer_empresa: msg('Conhecer a empresa'),
  acessar_promocao: msg('Acessar promoção'),
  visitar_site: msg('Visitar o site'),
  conversar_whatsapp: msg('Conversar no WhatsApp'),
  ver_beneficio: msg('Ver benefício'),
  participar: msg('Participar'),
};

export const AD_DRAFT_ISSUE_LABEL: Record<AdDraftIssue, string> = {
  title_required: msg('Escreva o título.'),
  title_too_long: msg('Título com até 60 letras.'),
  text_required: msg('Escreva o texto do anúncio.'),
  text_too_long: msg('Texto com até 280 letras.'),
  description_too_long: msg('Descrição com até 600 letras.'),
  media_required: msg('Adicione pelo menos uma imagem.'),
  carousel_count: msg('O carrossel precisa de 2 a 10 imagens.'),
  story_count: msg('O story aceita até 5 imagens.'),
  story_not_vertical: msg('Imagens do story precisam ser verticais.'),
  video_too_long: msg('Vídeo com até 30 segundos.'),
  cta_required: msg('Escolha o botão de ação.'),
  link_invalid: msg('Use um endereço que comece com https://.'),
  whatsapp_invalid: msg('Informe o WhatsApp com DDD.'),
  missing_person_marketing: msg('Anúncios não podem usar desaparecimentos, alertas ou casos.'),
  imitates_safety_notice: msg('Anúncios não podem imitar avisos de segurança do app.'),
  needs_proof: msg('Promessas como "grátis", "garantido" ou "100%" serão conferidas pela equipe.'),
};

export const CAMPAIGN_STATUS_LABEL: Record<CampaignStatus, string> = {
  rascunho: msg('Rascunho'),
  em_analise: msg('Em análise'),
  alteracoes_solicitadas: msg('Alterações solicitadas'),
  aprovada: msg('Aprovada'),
  reprovada: msg('Reprovada'),
  agendada: msg('Agendada'),
  ativa: msg('Ativa'),
  pausada: msg('Pausada'),
  suspensa: msg('Suspensa'),
  encerrada: msg('Encerrada'),
};

export const CAMPAIGN_OBJECTIVE_LABEL: Record<CampaignObjective, string> = {
  reconhecimento_marca: msg('Tornar a marca conhecida'),
  visitas_estabelecimento: msg('Visitas ao estabelecimento'),
  acessos_site: msg('Acessos ao site'),
  conversas_whatsapp: msg('Conversas no WhatsApp'),
  divulgacao_servicos: msg('Divulgar serviços'),
  divulgacao_promocoes: msg('Divulgar promoções'),
  campanhas_sociais: msg('Campanha social'),
  divulgacao_eventos: msg('Divulgar eventos'),
};

export const AD_WIZARD_STEP_LABEL: Record<AdWizardStep, string> = {
  formato: msg('Formato'),
  midia: msg('Imagens'),
  conteudo: msg('Conteúdo'),
  objetivo: msg('Objetivo'),
  regiao: msg('Região'),
  orcamento: msg('Período e orçamento'),
  previa: msg('Prévia'),
  envio: msg('Envio'),
  analise: msg('Análise'),
  publicacao: msg('Publicação'),
};

export const SCHEDULE_ISSUE_LABEL: Record<CampaignScheduleIssue, string> = {
  start_in_past: msg('O início não pode ser no passado.'),
  end_before_start: msg('O fim precisa ser depois do início.'),
  too_short: msg('A campanha precisa de pelo menos 1 dia.'),
  too_long: msg('A campanha pode durar até 90 dias.'),
  budget_low: msg('Orçamento mínimo de R$ 10,00.'),
  budget_high: msg('Orçamento acima do limite.'),
  invalid_date: msg('Use datas no formato DD/MM/AAAA.'),
};

export const TARGETING_ISSUE_LABEL: Record<TargetingIssue, string> = {
  forbidden_field: msg('Esta segmentação não é permitida.'),
  unknown_field: msg('Esta segmentação não é permitida.'),
  no_area: msg('Informe o estado, a cidade, a região ou um raio.'),
  radius_out_of_range: msg('O raio vai de 1 a 50 km.'),
  radius_without_center: msg('Para usar raio, escolha o ponto central.'),
  invalid_interest: msg('Interesse inválido.'),
};

export const DECLARED_INTEREST_LABEL: Record<DeclaredInterest, string> = {
  alimentacao: msg('Alimentação'),
  esporte: msg('Esporte'),
  cultura: msg('Cultura'),
  educacao: msg('Educação'),
  saude: msg('Saúde e bem-estar'),
  servicos: msg('Serviços'),
  compras: msg('Compras'),
  voluntariado: msg('Voluntariado'),
};

// ---------------------------------------------------------------- benefícios e denúncias

export const BENEFIT_KIND_LABEL: Record<BenefitKind, string> = {
  cupom: msg('Cupom'),
  desconto: msg('Desconto'),
  oferta: msg('Oferta'),
  servico_gratuito: msg('Serviço gratuito'),
  condicao_especial: msg('Condição especial'),
  promocao_temporaria: msg('Promoção por tempo limitado'),
};

export const BENEFIT_STATUS_LABEL: Record<BenefitStatus, string> = {
  agendado: msg('Ainda não começou'),
  ativo: msg('Disponível'),
  esgotado: msg('Esgotado'),
  expirado: msg('Expirado'),
  retirado: msg('Retirado'),
};

export const REPORT_REASON_LABEL: Record<ReportReason, string> = {
  falso: msg('Informação falsa'),
  expirado: msg('Oferta vencida ou indisponível'),
  enganoso: msg('Propaganda enganosa'),
  inadequado: msg('Conteúdo inadequado'),
  golpe: msg('Suspeita de golpe'),
  outro: msg('Outro motivo'),
};

// ---------------------------------------------------------------- parceiros

export const PARTNER_MODALITY_LABEL: Record<PartnerModality, string> = {
  patrocinador_institucional: msg('Patrocinador institucional'),
  parceiro_estrategico: msg('Parceiro estratégico'),
  apoiador_social: msg('Apoiador social'),
  parceiro_tecnologico: msg('Parceiro tecnológico'),
  parceiro_divulgacao: msg('Parceiro de divulgação'),
  apoiador_campanhas: msg('Apoiador de campanhas'),
  parceiro_regional: msg('Parceiro regional'),
};

export const PARTNER_MODALITY_HINT: Record<PartnerModality, string> = {
  patrocinador_institucional: msg('Apoia a manutenção do Encontra-me como um todo.'),
  parceiro_estrategico: msg('Constrói junto ações de longo prazo.'),
  apoiador_social: msg('Apoia a causa com recursos ou voluntariado.'),
  parceiro_tecnologico: msg('Cede tecnologia, infraestrutura ou conhecimento técnico.'),
  parceiro_divulgacao: msg('Ajuda a levar o app e as campanhas a mais pessoas.'),
  apoiador_campanhas: msg('Apoia campanhas específicas de prevenção e conscientização.'),
  parceiro_regional: msg('Apoia a presença do Encontra-me numa cidade ou região.'),
};

export const PARTNER_STATUS_LABEL: Record<PartnerStatus, string> = {
  prospeccao: msg('Prospecção'),
  negociacao: msg('Em negociação'),
  contrato_assinado: msg('Contrato assinado'),
  ativo: msg('Ativo'),
  encerrado: msg('Encerrado'),
};

export const PROPOSAL_TYPE_LABEL: Record<ProposalType, string> = {
  patrocinio_anual: msg('Patrocínio anual'),
  patrocinio_campanhas: msg('Patrocínio de campanhas'),
  apoio_tecnologico: msg('Apoio tecnológico'),
  financiamento_infraestrutura: msg('Financiamento de infraestrutura'),
  expansao_regional: msg('Expansão regional'),
  programas_impacto_social: msg('Programas de impacto social'),
};

export const ORGANIZATION_KIND_LABEL: Record<OrganizationKind, string> = {
  empresa_privada: msg('Empresa privada'),
  instituicao_financeira: msg('Instituição financeira'),
  fundacao: msg('Fundação'),
  organizacao_social: msg('Organização social'),
  instituicao_publica: msg('Instituição pública'),
  organizacao_protecao: msg('Organização de proteção'),
  empresa_tecnologia: msg('Empresa de tecnologia'),
  telecomunicacoes: msg('Operadora de telecomunicações'),
  instituicao_pesquisa: msg('Instituição de pesquisa'),
  responsabilidade_social: msg('Organização de responsabilidade social'),
};

export const COUNTERPART_LABEL: Record<string, string> = {
  logotipo_parceiros: msg('Logotipo na página de parceiros'),
  relatorio_impacto: msg('Relatório de impacto'),
  mencao_campanha: msg('Menção em campanha'),
  evento: msg('Participação em evento'),
  selo_apoiador: msg('Selo de apoiador'),
};

// ---------------------------------------------------------------- planos

export const BUSINESS_PLAN_LABEL: Record<BusinessPlan, string> = {
  basico: msg('Básico'),
  pro: msg('Pro'),
  premium: msg('Premium'),
};

export const PLAN_FEATURE_LABEL: Record<PlanFeature, string> = {
  perfil_empresarial: msg('Perfil da empresa'),
  fotos: msg('Fotos'),
  contato: msg('Contato'),
  presenca_mapa: msg('Presença em "Perto de você"'),
  campanhas: msg('Campanhas'),
  promocoes: msg('Promoções e benefícios'),
  estatisticas: msg('Estatísticas'),
  campanhas_avancadas: msg('Campanhas avançadas'),
  multiplas_unidades: msg('Várias unidades'),
  relatorios_completos: msg('Relatórios completos'),
  gestao_equipe: msg('Gestão da equipe'),
};

export const PLAN_ISSUE_LABEL: Record<PlanIssue, string> = {
  price_negative: msg('O preço não pode ser negativo.'),
  limit_invalid: msg('Os limites precisam ser números inteiros (unidades e equipe a partir de 1).'),
  missing_base_feature: msg('Todo plano inclui o perfil da empresa.'),
};
