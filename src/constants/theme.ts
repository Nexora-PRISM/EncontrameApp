/**
 * Tokens de layout/tipografia (não cores de marca — essas ficam em brand.ts).
 */

import '@/global.css';

import { Platform, type ViewStyle } from 'react-native';

import type { BrandColors } from '@/constants/brand';

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: 'system-ui',
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: 'ui-serif',
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: 'ui-rounded',
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: 'var(--font-display)',
    serif: 'var(--font-serif)',
    rounded: 'var(--font-rounded)',
    mono: 'var(--font-mono)',
  },
});

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
/** Margem horizontal padrão das telas (alinha shell, top bar, forms, etc.). */
export const PageGutter = Spacing.four;
/** Telas a partir deste width usam layout em 2 colunas (web/tablet). */
export const WideLayoutBreakpoint = 768;
/** Teto da margem no desktop. No celular a margem continua em PageGutter. */
const DesktopGutterMax = 64;

/**
 * Margem horizontal das telas.
 * No celular (e em janelas estreitas) fica em PageGutter. No desktop abre um pouco mais,
 * para o conteúdo não encostar nas laterais, e para em DesktopGutterMax.
 */
export function contentGutter(width: number): number {
  if (width < WideLayoutBreakpoint) return PageGutter;
  const scaled = Math.round(width * 0.04);
  return Math.min(DesktopGutterMax, Math.max(PageGutter, scaled));
}

/** Altura dos botões em pílula do rodapé do mapa no desktop. */
export const WideDockHeight = 52;
/** Diâmetro dos botões circulares (Sofia, minha localização) alinhados a essa fileira. */
export const WideFabSize = 56;

/** Distância da fileira de botões até a borda inferior da tela. */
export function wideDockBottom(bottomInset: number): number {
  return bottomInset + 16;
}

/** `bottom` do FAB circular para o centro coincidir com o da fileira. */
export function wideFabBottom(bottomInset: number): number {
  return wideDockBottom(bottomInset) + (WideDockHeight - WideFabSize) / 2;
}
/** Largura do painel esquerdo da home no desktop (lista estilo Maps). */
export const InicioSidebarWidth = 400;

/** Métricas de botão/campo: conforto no mobile, compacto no desktop. */
export const ComfortControl = {
  buttonHeight: 54,
  buttonFont: 17,
  buttonPadH: 24,
  fieldMinHeight: 52,
  fieldFont: 16,
  fieldPadH: 18,
  fieldPadV: 12,
  labelFont: 14,
  headerTitle: 22,
  icon: 22,
} as const;

export const CompactControl = {
  buttonHeight: 40,
  buttonFont: 14,
  buttonPadH: 16,
  fieldMinHeight: 40,
  fieldFont: 14,
  fieldPadH: 14,
  fieldPadV: 8,
  labelFont: 12,
  headerTitle: 18,
  icon: 18,
} as const;

export type ControlMetrics = {
  buttonHeight: number;
  buttonFont: number;
  buttonPadH: number;
  fieldMinHeight: number;
  fieldFont: number;
  fieldPadH: number;
  fieldPadV: number;
  labelFont: number;
  headerTitle: number;
  icon: number;
};

export function controlMetrics(compact: boolean): ControlMetrics {
  return compact ? CompactControl : ComfortControl;
}

/** Cor com transparência a partir de um token hex da marca (`#RRGGBB`). */
function withAlpha(hex: string, alpha: number): string {
  const raw = hex.replace('#', '');
  if (raw.length !== 6) return hex;
  const r = Number.parseInt(raw.slice(0, 2), 16);
  const g = Number.parseInt(raw.slice(2, 4), 16);
  const b = Number.parseInt(raw.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

/**
 * Sombras da marca em três níveis, sempre discretas (sombra em camadas, tom marinho).
 * `card`: cartões e grupos de lista · `raised`: botões cheios · `floating`: folhas, menus e cartões sobre o mapa.
 * Usa `boxShadow` (iOS, Android e web na nova arquitetura).
 */
export const Elevation = {
  card(brand: BrandColors): ViewStyle {
    return {
      boxShadow: `0px 1px 2px ${withAlpha(brand.navyDeep, 0.05)}, 0px 6px 16px ${withAlpha(brand.navyDeep, 0.06)}`,
    };
  },
  raised(brand: BrandColors): ViewStyle {
    return {
      boxShadow: `0px 1px 2px ${withAlpha(brand.navyDeep, 0.12)}, 0px 4px 12px ${withAlpha(brand.navyDeep, 0.12)}`,
    };
  },
  floating(brand: BrandColors): ViewStyle {
    return {
      boxShadow: `0px 2px 6px ${withAlpha(brand.navyDeep, 0.12)}, 0px 14px 32px ${withAlpha(brand.navyDeep, 0.18)}`,
    };
  },
} as const;
