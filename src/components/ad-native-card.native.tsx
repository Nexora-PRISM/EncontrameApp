import { useMemo } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';

import { AdDemoCard } from '@/components/ad-demo-card';
import { Radius, type BrandColors } from '@/constants/brand';
import { nativeAdUnitId, adsDemoAllowed, type AdPlacement } from '@/lib/ads-config';
import { useAdsRuntime } from '@/lib/ads-runtime';
import { useBrand } from '@/lib/brand-theme';
import { env } from '@/lib/env';
import { useT } from '@/lib/i18n';

type AdNativeCardProps = {
  variant: 'card' | 'avatar' | 'chat';
  wide?: boolean;
};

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

function placementOf(variant: AdNativeCardProps['variant']): AdPlacement {
  return variant === 'chat' ? 'chat' : 'carousel';
}

/** Card nativo do AdMob, no tamanho do cartão de pessoa, sempre com o rótulo Anúncio. */
export function AdNativeCard(props: AdNativeCardProps) {
  if (!ads) return <AdNativeCardFallback {...props} />;
  return <AdNativeCardLoaded {...props} ads={ads} />;
}

function AdNativeCardFallback({ variant, wide = false }: AdNativeCardProps) {
  const runtime = useAdsRuntime();
  if (!env.adsEnabled || !runtime.ready || !runtime.canRequestAds) return null;
  return adsDemoAllowed() ? <AdDemoCard variant={variant} wide={wide} /> : null;
}

function AdNativeCardLoaded({
  variant,
  wide = false,
  ads: googleAds,
}: AdNativeCardProps & { ads: GoogleAdsModule }) {
  const t = useT();
  const brand = useBrand();
  const styles = useMemo(() => makeStyles(brand), [brand]);
  const runtime = useAdsRuntime();
  const unitId = nativeAdUnitId(placementOf(variant));
  const canLoad = env.adsEnabled && runtime.ready && runtime.canRequestAds && runtime.nativeSdk;
  const { nativeAd } = googleAds.useNativeAd({
    adUnitId: canLoad ? unitId : null,
    autoLoad: canLoad && Boolean(unitId),
  });

  if (!env.adsEnabled || !runtime.ready) return null;

  if (!runtime.nativeSdk) {
    return adsDemoAllowed() && runtime.canRequestAds ? (
      <AdDemoCard variant={variant} wide={wide} />
    ) : null;
  }

  if (!nativeAd) return null;

  const { NativeAdView, NativeAsset, NativeAssetType, NativeMediaView } = googleAds;

  if (variant === 'avatar') {
    return (
      <NativeAdView nativeAd={nativeAd} style={styles.avatarItem}>
        <View style={styles.avatar} accessibilityLabel={t('Anúncio')}>
          {nativeAd.icon?.url ? (
            <NativeAsset assetType={NativeAssetType.ICON}>
              <Image source={{ uri: nativeAd.icon.url }} style={styles.avatarIcon} />
            </NativeAsset>
          ) : (
            <Text style={styles.avatarMark}>{t('Ad')}</Text>
          )}
        </View>
        <NativeAsset assetType={NativeAssetType.HEADLINE}>
          <Text style={styles.avatarName} numberOfLines={1}>
            {t('Anúncio')}
          </Text>
        </NativeAsset>
      </NativeAdView>
    );
  }

  return (
    <NativeAdView
      nativeAd={nativeAd}
      style={[styles.card, wide && styles.cardWide, variant === 'chat' && styles.chat]}
    >
      <View style={styles.thumb}>
        <NativeMediaView style={styles.media} resizeMode="cover" />
      </View>
      <View style={styles.info}>
        <Text style={styles.kicker}>{t('Anúncio')}</Text>
        <NativeAsset assetType={NativeAssetType.HEADLINE}>
          <Text style={styles.title} numberOfLines={1}>
            {nativeAd.headline}
          </Text>
        </NativeAsset>
        {nativeAd.body ? (
          <NativeAsset assetType={NativeAssetType.BODY}>
            <Text style={styles.body} numberOfLines={2}>
              {nativeAd.body}
            </Text>
          </NativeAsset>
        ) : null}
        {nativeAd.callToAction ? (
          <NativeAsset assetType={NativeAssetType.CALL_TO_ACTION}>
            <Text style={styles.cta} numberOfLines={1}>
              {nativeAd.callToAction}
            </Text>
          </NativeAsset>
        ) : null}
      </View>
    </NativeAdView>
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
    cardWide: {
      width: '100%',
    },
    chat: {
      width: '100%',
    },
    thumb: {
      width: 64,
      height: 64,
      borderRadius: Radius.md,
      overflow: 'hidden',
      backgroundColor: brand.fieldBackground,
    },
    media: {
      width: 64,
      height: 64,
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
    cta: {
      marginTop: 2,
      fontSize: 13,
      fontWeight: '700',
      color: brand.blue,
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
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: brand.surface,
      borderWidth: 1,
      borderColor: brand.divider,
    },
    avatarIcon: {
      width: 64,
      height: 64,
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
  });
}
