import { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Radius, type BrandColors } from '@/constants/brand';
import { useBrand } from '@/lib/brand-theme';
import { useT } from '@/lib/i18n';

type AdDemoCardProps = {
  variant: 'card' | 'avatar' | 'banner' | 'chat';
  wide?: boolean;
};

/**
 * Card de demonstração, só em desenvolvimento, quando o SDK real não está disponível
 * (Expo Go ou site sem AdSense). Sempre rotulado como anúncio.
 */
export function AdDemoCard({ variant, wide = false }: AdDemoCardProps) {
  const t = useT();
  const brand = useBrand();
  const styles = useMemo(() => makeStyles(brand), [brand]);

  if (variant === 'avatar') {
    return (
      <View style={styles.avatarItem} accessibilityLabel={t('Anúncio')}>
        <View style={styles.avatar}>
          <Text style={styles.avatarMark}>{t('Ad')}</Text>
        </View>
        <Text style={styles.avatarName} numberOfLines={1}>
          {t('Anúncio')}
        </Text>
      </View>
    );
  }

  if (variant === 'banner') {
    return (
      <View style={styles.banner} accessibilityLabel={t('Anúncio')}>
        <Text style={styles.kicker}>{t('Anúncio')}</Text>
        <Text style={styles.bannerText}>{t('Espaço reservado para anúncio.')}</Text>
      </View>
    );
  }

  return (
    <View
      style={[styles.card, (wide || variant === 'chat') && styles.chat]}
      accessibilityLabel={t('Anúncio')}
    >
      <View style={styles.thumb}>
        <Text style={styles.thumbMark}>{t('Ad')}</Text>
      </View>
      <View style={styles.info}>
        <Text style={styles.kicker}>{t('Anúncio')}</Text>
        <Text style={styles.title} numberOfLines={1}>
          {t('Anúncio de demonstração')}
        </Text>
        <Text style={styles.body} numberOfLines={2}>
          {t('No aplicativo publicado, este espaço mostra um anúncio do Google.')}
        </Text>
      </View>
    </View>
  );
}

function makeStyles(brand: BrandColors) {
  return StyleSheet.create({
    card: {
      width: 244,
      minHeight: 88,
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
      padding: 12,
      borderRadius: Radius.lg,
      backgroundColor: brand.surface,
      borderWidth: 1,
      borderColor: brand.divider,
    },
    chat: {
      width: '100%',
    },
    thumb: {
      width: 64,
      height: 64,
      borderRadius: Radius.md,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: brand.fieldBackground,
      borderWidth: 1,
      borderColor: brand.divider,
    },
    thumbMark: {
      fontSize: 13,
      fontWeight: '800',
      color: brand.textMuted,
    },
    info: {
      flex: 1,
      minWidth: 0,
      gap: 2,
    },
    kicker: {
      fontSize: 11,
      fontWeight: '800',
      letterSpacing: 0.4,
      textTransform: 'uppercase',
      color: brand.textMuted,
    },
    title: {
      fontSize: 16,
      fontWeight: '800',
      color: brand.textDark,
    },
    body: {
      fontSize: 13,
      fontWeight: '500',
      color: brand.textMuted,
    },
    avatarItem: {
      width: 76,
      alignItems: 'center',
    },
    avatar: {
      width: 64,
      height: 64,
      borderRadius: 12,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: brand.surface,
      borderWidth: 1,
      borderColor: brand.divider,
    },
    avatarMark: {
      fontSize: 13,
      fontWeight: '800',
      color: brand.textMuted,
    },
    avatarName: {
      marginTop: 6,
      width: '100%',
      fontSize: 12,
      lineHeight: 16,
      fontWeight: '600',
      textAlign: 'center',
      color: brand.textMuted,
    },
    banner: {
      minHeight: 60,
      paddingHorizontal: 12,
      paddingVertical: 10,
      borderRadius: Radius.md,
      borderWidth: 1,
      borderColor: brand.divider,
      backgroundColor: brand.surface,
      gap: 2,
    },
    bannerText: {
      fontSize: 14,
      fontWeight: '600',
      color: brand.textDark,
    },
  });
}
