import { useEffect, useMemo, useRef } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { AdDemoCard } from '@/components/ad-demo-card';
import { type BrandColors } from '@/constants/brand';
import { adsDemoAllowed, adsenseClient, adsenseSlot } from '@/lib/ads-config';
import { useAdsRuntime } from '@/lib/ads-runtime';
import { useBrand } from '@/lib/brand-theme';
import { env } from '@/lib/env';
import { useT } from '@/lib/i18n';

/** Banner horizontal do AdSense no fim do cadastro. */
export function AdRegisterBanner() {
  const t = useT();
  const brand = useBrand();
  const styles = useMemo(() => makeStyles(brand), [brand]);
  const runtime = useAdsRuntime();
  const pushed = useRef(false);
  const client = adsenseClient();
  const slot = adsenseSlot('register');

  useEffect(() => {
    if (!client || !slot || pushed.current) return;
    try {
      const adsbygoogle = (window as Window & { adsbygoogle?: unknown[] }).adsbygoogle ?? [];
      (window as Window & { adsbygoogle?: unknown[] }).adsbygoogle = adsbygoogle;
      adsbygoogle.push({});
      pushed.current = true;
    } catch {
      // Sem AdSense o fim do formulário permanece como antes.
    }
  }, [client, slot]);

  if (!env.adsEnabled || !runtime.ready || !runtime.canRequestAds) return null;

  if (!client || !slot) {
    return adsDemoAllowed() ? <AdDemoCard variant="banner" /> : null;
  }

  return (
    <View style={styles.wrap} accessibilityLabel={t('Anúncio')}>
      <Text style={styles.kicker}>{t('Anúncio')}</Text>
      <ins
        className="adsbygoogle"
        style={{ display: 'block', width: '100%', minHeight: 60 }}
        data-ad-client={client}
        data-ad-slot={slot}
        data-ad-format="horizontal"
        data-full-width-responsive="true"
      />
    </View>
  );
}

function makeStyles(brand: BrandColors) {
  return StyleSheet.create({
    wrap: {
      marginTop: 8,
      gap: 6,
    },
    kicker: {
      fontSize: 11,
      fontWeight: '800',
      letterSpacing: 0.4,
      textTransform: 'uppercase',
      color: brand.textMuted,
    },
  });
}
