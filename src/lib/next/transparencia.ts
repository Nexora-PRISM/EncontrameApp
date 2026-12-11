/**
 * Painel de transparência (Encontra-me NEXT, demonstração). Regras puras e testadas.
 * Todo número diz se é medido ou estimado; estimativa sem método não é publicada; grupos pequenos ficam escondidos.
 */

export type IndicatorKind = 'medido' | 'estimado';

export type Indicator = {
  id: string;
  group: 'alertas' | 'comunidade' | 'divulgacao' | 'apoio' | 'campanhas';
  label: string;
  value: number;
  kind: IndicatorKind;
  /** De onde vem o número (obrigatório). */
  source: string;
  /** Como a estimativa foi feita (obrigatório quando é estimado). */
  method: string | null;
  updatedAt: string;
};

/** Abaixo disso o número aparece como "menos de 10" (evita identificar pessoas em regiões pequenas). */
export const MIN_PUBLIC_COUNT = 10;

export type IndicatorIssue = 'source_required' | 'method_required' | 'value_invalid';

export function validateIndicator(indicator: Indicator): IndicatorIssue[] {
  const issues: IndicatorIssue[] = [];
  if (!indicator.source.trim()) issues.push('source_required');
  if (indicator.kind === 'estimado' && !indicator.method?.trim()) issues.push('method_required');
  if (!Number.isFinite(indicator.value) || indicator.value < 0) issues.push('value_invalid');
  return issues;
}

/** Só publica o que passa na validação. */
export const publishable = (items: readonly Indicator[]) => items.filter((item) => validateIndicator(item).length === 0);

export type DisplayValue = { kind: 'numero'; value: number; approximate: boolean } | { kind: 'menos_de'; value: number };

export function displayValue(indicator: Indicator): DisplayValue {
  if (indicator.value > 0 && indicator.value < MIN_PUBLIC_COUNT) return { kind: 'menos_de', value: MIN_PUBLIC_COUNT };
  return { kind: 'numero', value: indicator.value, approximate: indicator.kind === 'estimado' };
}
