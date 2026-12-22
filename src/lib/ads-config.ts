import { Platform } from 'react-native';

import { env } from '@/lib/env';

/** IDs de teste oficiais do Google. Só desenvolvimento; produção usa os blocos reais. */
const TEST_NATIVE = Platform.select({
  ios: 'ca-app-pub-3940256099942544/3986624511',
  default: 'ca-app-pub-3940256099942544/2247696110',
}) as string;

const TEST_BANNER = Platform.select({
  ios: 'ca-app-pub-3940256099942544/2934735716',
  default: 'ca-app-pub-3940256099942544/6300978111',
}) as string;

export type AdPlacement = 'carousel' | 'register' | 'chat';

export function nativeAdUnitId(placement: AdPlacement): string | null {
  if (!env.adsEnabled) return null;
  if (__DEV__) return TEST_NATIVE;
  if (placement === 'register') return null;
  const unit =
    placement === 'chat' ? env.admobNativeChat : env.admobNativeCarousel;
  return unit || null;
}

export function bannerAdUnitId(): string | null {
  if (!env.adsEnabled) return null;
  if (__DEV__) return TEST_BANNER;
  return env.admobBannerRegister || null;
}

export function adsenseClient(): string {
  return env.adsenseClient;
}

export function adsenseSlot(placement: AdPlacement): string {
  if (placement === 'register') return env.adsenseSlotRegister;
  if (placement === 'chat') return env.adsenseSlotChat;
  return env.adsenseSlotCarousel;
}

/** Sem SDK nativo (Expo Go) ou sem AdSense, o desenvolvimento mostra um card de demonstração. */
export function adsDemoAllowed(): boolean {
  return env.adsEnabled && __DEV__;
}
