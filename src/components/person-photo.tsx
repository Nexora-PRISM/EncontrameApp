import { Image } from 'expo-image';
import type { StyleProp, ImageStyle } from 'react-native';

type Props = {
  uri: string;
  style?: StyleProp<ImageStyle>;
  accessibilityLabel?: string;
};

/**
 * Foto de uma pessoa (cartões, listas, pré-visualização do mapa).
 * Fica guardada em memória e no aparelho e é reaproveitada pela lista: a foto não pisca nem
 * recarrega quando a tela redesenha. Sem filtros: a imagem aparece como foi enviada, para não
 * atrapalhar o reconhecimento da pessoa.
 */
export function PersonPhoto({ uri, style, accessibilityLabel }: Props) {
  return (
    <Image
      source={{ uri }}
      style={style}
      contentFit="cover"
      transition={160}
      cachePolicy="memory-disk"
      recyclingKey={uri}
      accessibilityLabel={accessibilityLabel}
      accessible={Boolean(accessibilityLabel)}
    />
  );
}
