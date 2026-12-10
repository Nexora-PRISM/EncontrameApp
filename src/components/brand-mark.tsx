import { Image, type ImageStyle, type StyleProp } from 'react-native';

import { useBrandColorScheme } from '@/lib/brand-theme';

const MARK_ORIGINAL = require('@/assets/images/encontrame-mark.png');
/**
 * Mesma logo, para fundo claro: contorno e centro em azul-marinho (como no ícone do app).
 * Gerada a partir de `encontrame-mark.png`, sem redesenho; tem uma pequena margem em volta.
 */
const MARK_ON_LIGHT = require('@/assets/images/encontrame-mark-light.png');
/** Compensa a margem do arquivo para fundo claro, para a logo ocupar o mesmo espaço. */
const ON_LIGHT_SCALE = 1.08;

type BrandMarkProps = {
  style?: StyleProp<ImageStyle>;
  /** Fundo atrás da logo. `auto` segue o tema (claro → versão com contorno). */
  surface?: 'auto' | 'light' | 'dark';
};

/**
 * Logo (pino) do Encontra-me. Em fundo escuro, o arquivo original; em fundo claro, a versão
 * com contorno e centro azul-marinho, para a logo não sumir no branco.
 */
export function BrandMark({ style, surface = 'auto' }: BrandMarkProps) {
  const scheme = useBrandColorScheme();
  const onLight = surface === 'light' || (surface === 'auto' && scheme === 'light');
  return (
    <Image
      source={onLight ? MARK_ON_LIGHT : MARK_ORIGINAL}
      style={[style, onLight && { transform: [{ scale: ON_LIGHT_SCALE }] }]}
      resizeMode="contain"
      accessibilityIgnoresInvertColors
    />
  );
}
