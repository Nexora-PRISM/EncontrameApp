import { useMemo } from 'react';

import type { BrandColors, ColorSchemeName } from '@/constants/brand';
import { useBrand, useBrandColorScheme } from '@/lib/brand-theme';
import { hexToRgba } from '@/lib/map-style';

export type HomeChrome = {
  /** Fundo da faixa acima do mapa. */
  background: string;
  /** Texto e ícones sobre essa faixa. */
  ink: string;
  muted: string;
  /** Fundo dos botões redondos da faixa (busca). */
  glass: string;
  status: 'light' | 'dark';
};

/**
 * Faixa acima do mapa sempre nas cores institucionais: claro no canvas, escuro no marinho.
 * A cor escolhida para a Sofia vale só dentro da área da Sofia.
 */
export function homeChrome(brand: BrandColors, scheme: ColorSchemeName): HomeChrome {
  const dark = scheme === 'dark';
  return {
    background: dark ? brand.navy : brand.white,
    ink: dark ? brand.onPrimary : brand.textDark,
    muted: dark ? hexToRgba(brand.cream, 0.85) : brand.textMuted,
    glass: dark ? hexToRgba(brand.onPrimary, 0.12) : hexToRgba(brand.textDark, 0.06),
    status: dark ? 'light' : 'dark',
  };
}

export function useHomeChrome(): HomeChrome {
  const brand = useBrand();
  const scheme = useBrandColorScheme();
  return useMemo(() => homeChrome(brand, scheme), [brand, scheme]);
}
