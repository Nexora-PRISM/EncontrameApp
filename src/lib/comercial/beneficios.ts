/**
 * Benefícios para as pessoas: cupons, descontos, ofertas, serviços gratuitos e condições especiais. Todo benefício tem
 * empresa responsável, validade e regras; benefício vencido, esgotado ou denunciado e retirado não aparece.
 */

export const BENEFIT_KINDS = ['cupom', 'desconto', 'oferta', 'servico_gratuito', 'condicao_especial', 'promocao_temporaria'] as const;
export type BenefitKind = (typeof BENEFIT_KINDS)[number];

export type Benefit = {
  kind: BenefitKind;
  title: string;
  terms: string;
  startsAt: string;
  endsAt: string;
  /** Desconto em % (1 a 100) quando `kind` é desconto; null nos outros. */
  discountPercent: number | null;
  /** Limite de usos informado pela empresa (null = sem limite). */
  quantity: number | null;
  used: number;
  removed: boolean;
};

export type BenefitStatus = 'agendado' | 'ativo' | 'esgotado' | 'expirado' | 'retirado';

export function benefitStatus(benefit: Benefit, now: Date): BenefitStatus {
  if (benefit.removed) return 'retirado';
  const time = now.getTime();
  if (time >= new Date(benefit.endsAt).getTime()) return 'expirado';
  if (time < new Date(benefit.startsAt).getTime()) return 'agendado';
  if (benefit.quantity != null && benefit.used >= benefit.quantity) return 'esgotado';
  return 'ativo';
}

/** Só benefício ativo aparece na lista; salvo mas vencido aparece em "Salvos" marcado como vencido. */
export const benefitVisible = (benefit: Benefit, now: Date) => benefitStatus(benefit, now) === 'ativo';

export type BenefitIssue = 'title_required' | 'terms_required' | 'dates_invalid' | 'too_long' | 'discount_invalid' | 'quantity_invalid';

/** "Não prometer descontos inexistentes": regras e validade são obrigatórias; desconto entre 1% e 100%. */
export function validateBenefit(benefit: Benefit): BenefitIssue[] {
  const issues: BenefitIssue[] = [];
  if (!benefit.title.trim()) issues.push('title_required');
  if (benefit.terms.trim().length < 20) issues.push('terms_required');
  const start = new Date(benefit.startsAt).getTime();
  const end = new Date(benefit.endsAt).getTime();
  if (!Number.isFinite(start) || !Number.isFinite(end) || end <= start) issues.push('dates_invalid');
  else if (end - start > 180 * 24 * 60 * 60 * 1000) issues.push('too_long');
  if (benefit.kind === 'desconto' && (benefit.discountPercent == null || benefit.discountPercent < 1 || benefit.discountPercent > 100)) {
    issues.push('discount_invalid');
  }
  if (benefit.quantity != null && (!Number.isInteger(benefit.quantity) || benefit.quantity < 1)) issues.push('quantity_invalid');
  return issues;
}

/** Benefício criado pela empresa passa pela equipe antes de aparecer (como os anúncios). */
export type BenefitReview = 'em_analise' | 'aprovado' | 'reprovado';

/** Aparece para as pessoas só aprovado pela equipe e dentro do período. */
export const benefitListed = (benefit: Benefit, review: BenefitReview, now: Date) => review === 'aprovado' && benefitVisible(benefit, now);

export const REPORT_REASONS = ['falso', 'expirado', 'enganoso', 'inadequado', 'golpe', 'outro'] as const;
export type ReportReason = (typeof REPORT_REASONS)[number];

/** Denúncias que tiram o benefício (ou anúncio) do ar na hora, até a equipe analisar. */
export const REPORT_REASONS_THAT_HIDE: readonly ReportReason[] = ['golpe'];

/** Quantas denúncias diferentes escondem o conteúdo até a análise (proteção contra golpe e promoção falsa). */
export const REPORTS_TO_HIDE = 3;

export function hiddenByReports(reports: { reason: ReportReason; reporterKey: string }[]): boolean {
  if (reports.some((report) => REPORT_REASONS_THAT_HIDE.includes(report.reason))) return true;
  return new Set(reports.map((report) => report.reporterKey)).size >= REPORTS_TO_HIDE;
}
