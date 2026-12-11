/**
 * Duas chaves, de propósito:
 * - `EXPO_PUBLIC_ENABLE_COMMERCIAL` mostra a área (em desenvolvimento, ligada com dados de DEMONSTRAÇÃO; em produção,
 *   desligada até a decisão da Nexora Prism);
 * - a ativação comercial (servidor) decide se algum anúncio vai ao ar. Sem ela, nada patrocinado aparece, mesmo aprovado.
 */
export function commercialAreaEnabled(value: string | undefined, isDev: boolean): boolean {
  return value === 'true' || (isDev && value !== 'false');
}

/** Rótulo que acompanha todo dado fictício da demonstração. */
export const DEMO_LABEL = 'DEMONSTRAÇÃO';
