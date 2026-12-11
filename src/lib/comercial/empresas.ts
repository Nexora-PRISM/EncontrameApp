/**
 * Empresas do ecossistema comercial: CNPJ, dados do cadastro e situação da verificação.
 * Nenhuma empresa é aprovada só por ter preenchido o formulário: a equipe da Nexora Prism decide.
 */

// ---------------------------------------------------------------- CNPJ

const onlyDigits = (value: string) => value.replace(/\D/g, '');

/** CNPJ com 14 dígitos e os dois dígitos verificadores corretos (regra da Receita Federal). */
export function isValidCnpj(raw: string): boolean {
  const cnpj = onlyDigits(raw);
  if (cnpj.length !== 14 || /^(\d)\1{13}$/.test(cnpj)) return false;
  const digit = (base: string) => {
    const weights = base.length === 12 ? [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2] : [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
    const sum = weights.reduce((total, weight, index) => total + Number(base[index]) * weight, 0);
    const rest = sum % 11;
    return rest < 2 ? 0 : 11 - rest;
  };
  const first = digit(cnpj.slice(0, 12));
  const second = digit(cnpj.slice(0, 12) + String(first));
  return cnpj.endsWith(`${first}${second}`);
}

export function formatCnpj(raw: string): string {
  const d = onlyDigits(raw).slice(0, 14);
  return d
    .replace(/^(\d{2})(\d)/, '$1.$2')
    .replace(/^(\d{2})\.(\d{3})(\d)/, '$1.$2.$3')
    .replace(/\.(\d{3})(\d)/, '.$1/$2')
    .replace(/(\d{4})(\d)/, '$1-$2');
}

// ---------------------------------------------------------------- situação da verificação

export type CompanyStatus = 'incompleto' | 'aguardando_verificacao' | 'verificado' | 'pendente_correcao' | 'reprovado' | 'suspenso';


export type CompanyAction = 'enviar_para_verificacao' | 'aprovar' | 'pedir_correcao' | 'reprovar' | 'suspender' | 'reativar';

/** Quem pode fazer cada mudança: a própria empresa só envia (ou reenvia) para verificação; o resto é da equipe. */
export const COMPANY_ACTION_ACTOR: Record<CompanyAction, 'empresa' | 'equipe'> = {
  enviar_para_verificacao: 'empresa',
  aprovar: 'equipe',
  pedir_correcao: 'equipe',
  reprovar: 'equipe',
  suspender: 'equipe',
  reativar: 'equipe',
};

const COMPANY_TRANSITIONS: Record<CompanyAction, { from: CompanyStatus[]; to: CompanyStatus }> = {
  enviar_para_verificacao: { from: ['incompleto', 'pendente_correcao'], to: 'aguardando_verificacao' },
  aprovar: { from: ['aguardando_verificacao'], to: 'verificado' },
  pedir_correcao: { from: ['aguardando_verificacao', 'verificado'], to: 'pendente_correcao' },
  reprovar: { from: ['aguardando_verificacao', 'pendente_correcao'], to: 'reprovado' },
  suspender: { from: ['verificado', 'aguardando_verificacao', 'pendente_correcao'], to: 'suspenso' },
  reativar: { from: ['suspenso'], to: 'verificado' },
};

/** Próxima situação, ou `null` se a mudança não é permitida a partir da situação atual. */
export function nextCompanyStatus(current: CompanyStatus, action: CompanyAction): CompanyStatus | null {
  const rule = COMPANY_TRANSITIONS[action];
  return rule.from.includes(current) ? rule.to : null;
}

/** Decisões da equipe exigem justificativa (fica no histórico e é mostrada à empresa). */
export const COMPANY_ACTIONS_WITH_REASON: readonly CompanyAction[] = ['pedir_correcao', 'reprovar', 'suspender'];

/** Só empresa verificada anuncia, aparece no mapa e oferece benefícios. */
export const companyCanPublish = (status: CompanyStatus): boolean => status === 'verificado';

// ---------------------------------------------------------------- cadastro

export const COMPANY_CATEGORIES = [
  'alimentacao',
  'saude',
  'educacao',
  'servicos',
  'comercio',
  'transporte',
  'tecnologia',
  'organizacao_social',
] as const;
export type CompanyCategory = (typeof COMPANY_CATEGORIES)[number];


/** Documentos pedidos para verificar a empresa (o envio real depende da API e do armazenamento de arquivos). */
export const COMPANY_DOCUMENTS = ['cartao_cnpj', 'contrato_social', 'documento_responsavel', 'comprovante_endereco'] as const;
export type CompanyDocument = (typeof COMPANY_DOCUMENTS)[number];

/** Sem estes dois, o cadastro não vai para a verificação (os outros ajudam, mas são opcionais). */
export const REQUIRED_DOCUMENTS: readonly CompanyDocument[] = ['cartao_cnpj', 'documento_responsavel'];

/** Tamanho máximo de cada documento enviado (imagem ou foto do documento). */
export const DOCUMENT_MAX_BYTES = 2 * 1024 * 1024;

export function missingDocuments(sent: readonly CompanyDocument[]): CompanyDocument[] {
  return REQUIRED_DOCUMENTS.filter((doc) => !sent.includes(doc));
}


export type CompanyForm = {
  tradeName: string;
  legalName: string;
  cnpj: string;
  responsibleName: string;
  email: string;
  phone: string;
  address: string;
  site: string;
  category: CompanyCategory | '';
  description: string;
  logoUri: string | null;
};

export type CompanyFieldError = 'required' | 'invalid' | 'too_long' | 'free_email';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
/** E-mail empresarial: provedores gratuitos são aceitos só com análise (muitos pequenos negócios usam). */
const FREE_EMAIL_DOMAINS = ['gmail.com', 'hotmail.com', 'outlook.com', 'yahoo.com', 'yahoo.com.br', 'bol.com.br', 'uol.com.br'];

export function isFreeEmail(email: string): boolean {
  const domain = email.trim().toLowerCase().split('@')[1] ?? '';
  return FREE_EMAIL_DOMAINS.includes(domain);
}

/** Endereço de site aceito: só https e sem usuário/senha embutidos. */
export function isSafeHttpsUrl(raw: string): boolean {
  try {
    const url = new URL(raw.trim());
    return url.protocol === 'https:' && !url.username && !url.password && url.hostname.includes('.');
  } catch {
    return false;
  }
}

/**
 * Erros do cadastro, por campo. Vazio = pode enviar para verificação.
 * E-mail gratuito não bloqueia: vira aviso (`free_email`) para a equipe conferir com mais cuidado.
 */
export function validateCompanyForm(form: CompanyForm): Partial<Record<keyof CompanyForm, CompanyFieldError>> {
  const errors: Partial<Record<keyof CompanyForm, CompanyFieldError>> = {};
  const required: (keyof CompanyForm)[] = ['tradeName', 'legalName', 'cnpj', 'responsibleName', 'email', 'phone', 'address', 'category', 'description'];
  for (const field of required) {
    const value = form[field];
    if (typeof value !== 'string' || !value.trim()) errors[field] = 'required';
  }
  if (!errors.cnpj && !isValidCnpj(form.cnpj)) errors.cnpj = 'invalid';
  if (!errors.email && !EMAIL.test(form.email.trim())) errors.email = 'invalid';
  if (!errors.phone && onlyDigits(form.phone).length < 10) errors.phone = 'invalid';
  if (form.site.trim() && !isSafeHttpsUrl(form.site)) errors.site = 'invalid';
  if (form.tradeName.trim().length > 80) errors.tradeName = 'too_long';
  if (form.description.trim().length > 600) errors.description = 'too_long';
  return errors;
}

/** O cadastro está completo (todos os campos obrigatórios válidos e logotipo enviado)? */
export function companyFormComplete(form: CompanyForm): boolean {
  return Object.keys(validateCompanyForm(form)).length === 0 && form.logoUri != null;
}
