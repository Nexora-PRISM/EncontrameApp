import { useMemo, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { AdDemoCard } from '@/components/ad-demo-card';
import { type BrandColors } from '@/constants/brand';
import { adsDemoAllowed, bannerAdUnitId } from '@/lib/ads-config';
import { useAdsRuntime } from '@/lib/ads-runtime';
import { useBrand } from '@/lib/brand-theme';
import { env } from '@/lib/env';
import { useT } from '@/lib/i18n';

type GoogleAdsModule = typeof import('react-native-google-mobile-ads');

function loadAds(): GoogleAdsModule | null {
  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    return require('react-native-google-mobile-ads') as GoogleAdsModule;
  } catch {
    return null;
  }
}

const ads = loadAds();

/** Banner horizontal no fim do cadastro. Sem preenchimento, o espaço some. */
export function AdRegisterBanner() {
  if (!ads) return <AdRegisterBannerFallback />;
  return <AdRegisterBannerLoaded ads={ads} />;
}

function AdRegisterBannerFallback() {
  const runtime = useAdsRuntime();
  if (!env.adsEnabled || !runtime.ready || !runtime.canRequestAds) return null;
  return adsDemoAllowed() ? <AdDemoCard variant="banner" /> : null;
}

function AdRegisterBannerLoaded({ ads: googleAds }: { ads: GoogleAdsModule }) {
  const t = useT();
  const brand = useBrand();
  const styles = useMemo(() => makeStyles(brand), [brand]);
  const runtime = useAdsRuntime();
  const unitId = bannerAdUnitId();
  const [failed, setFailed] = useState(false);

  if (!env.adsEnabled || !runtime.ready || !runtime.canRequestAds || failed) return null;

  if (!runtime.nativeSdk) {
    return adsDemoAllowed() ? <AdDemoCard variant="banner" /> : null;
  }

  if (!unitId) return null;

  const { BannerAd, BannerAdSize } = googleAds;

  return (
    <View style={styles.wrap} accessibilityLabel={t('Anúncio')}>
      <Text style={styles.kicker}>{t('Anúncio')}</Text>
      <BannerAd
        unitId={unitId}
        size={BannerAdSize.ANCHORED_ADAPTIVE_BANNER}
        requestOptions={{ requestNonPersonalizedAdsOnly: false }}
        onAdFailedToLoad={() => setFailed(true)}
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
