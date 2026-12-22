import { useEffect, useMemo, useRef } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { AdDemoCard } from '@/components/ad-demo-card';
import { Radius, type BrandColors } from '@/constants/brand';
import { adsDemoAllowed, adsenseClient, adsenseSlot, type AdPlacement } from '@/lib/ads-config';
import { useAdsRuntime } from '@/lib/ads-runtime';
import { useBrand } from '@/lib/brand-theme';
import { env } from '@/lib/env';
import { useT } from '@/lib/i18n';

type AdNativeCardProps = {
  variant: 'card' | 'avatar' | 'chat';
  wide?: boolean;
};

function placementOf(variant: AdNativeCardProps['variant']): AdPlacement {
  return variant === 'chat' ? 'chat' : 'carousel';
}

/** Anúncio in-feed do AdSense, no tamanho do cartão. Sem ID, demonstração só em desenvolvimento. */
export function AdNativeCard({ variant, wide = false }: AdNativeCardProps) {
  const t = useT();
  const brand = useBrand();
  const styles = useMemo(() => makeStyles(brand), [brand]);
  const runtime = useAdsRuntime();
  const pushed = useRef(false);
  const client = adsenseClient();
  const slot = adsenseSlot(placementOf(variant));

  useEffect(() => {
    if (!client || !slot || pushed.current) return;
    try {
      const adsbygoogle = (window as Window & { adsbygoogle?: unknown[] }).adsbygoogle ?? [];
      (window as Window & { adsbygoogle?: unknown[] }).adsbygoogle = adsbygoogle;
      adsbygoogle.push({});
      pushed.current = true;
    } catch {
      // Sem AdSense o espaço some; a lista de pessoas continua.
    }
  }, [client, slot]);

  if (!env.adsEnabled || !runtime.ready || !runtime.canRequestAds) return null;

  if (!client || !slot) {
    return adsDemoAllowed() ? <AdDemoCard variant={variant} wide={wide} /> : null;
  }

  if (variant === 'avatar') {
    return (
      <View style={styles.avatarItem} accessibilityLabel={t('Anúncio')}>
        <View style={styles.avatar}>
          <ins
            className="adsbygoogle"
            style={{ display: 'block', width: 64, height: 64 }}
            data-ad-client={client}
            data-ad-slot={slot}
            data-ad-format="rectangle"
          />
        </View>
        <Text style={styles.avatarName} numberOfLines={1}>
          {t('Anúncio')}
        </Text>
      </View>
    );
  }

  return (
    <View
      style={[styles.card, wide && styles.cardWide, variant === 'chat' && styles.chat]}
      accessibilityLabel={t('Anúncio')}
    >
      <Text style={styles.kicker}>{t('Anúncio')}</Text>
      <ins
        className="adsbygoogle"
        style={{ display: 'block', width: '100%', minHeight: variant === 'chat' ? 80 : 64 }}
        data-ad-client={client}
        data-ad-slot={slot}
        data-ad-format="fluid"
        data-ad-layout-key="-fb+5w+4e-db+86"
      />
    </View>
  );
}

function makeStyles(brand: BrandColors) {
  return StyleSheet.create({
    card: {
      width: 244,
      minHeight: 88,
      padding: 12,
      borderRadius: Radius.lg,
      backgroundColor: brand.surface,
      borderWidth: 1,
      borderColor: brand.divider,
      gap: 6,
    },
    cardWide: {
      width: '100%',
    },
    chat: {
      width: '100%',
    },
    kicker: {
      fontSize: 11,
      fontWeight: '800',
      letterSpacing: 0.4,
      textTransform: 'uppercase',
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
      overflow: 'hidden',
      backgroundColor: brand.surface,
      borderWidth: 1,
      borderColor: brand.divider,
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
  });
}
