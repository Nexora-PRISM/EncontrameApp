import { useSyncExternalStore } from 'react';
import { Platform } from 'react-native';

import { loadNativeAds } from '@/lib/ads-native-module';
import { env } from '@/lib/env';

export type AdsRuntimeState = {
  ready: boolean;
  canRequestAds: boolean;
  nativeSdk: boolean;
};

const listeners = new Set<() => void>();

let state: AdsRuntimeState = {
  ready: false,
  canRequestAds: false,
  nativeSdk: false,
};

function emit() {
  listeners.forEach((listener) => listener());
}

function setState(next: AdsRuntimeState) {
  state = next;
  emit();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot() {
  return state;
}

export function useAdsRuntime(): AdsRuntimeState {
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}

export function getAdsRuntime(): AdsRuntimeState {
  return state;
}

/**
 * Pede consentimento, inicia o SDK e libera os pedidos de anúncio.
 * Falha ou recusa não bloqueia o restante do app.
 */
export async function initializeAds(): Promise<void> {
  if (!env.adsEnabled) {
    setState({ ready: true, canRequestAds: false, nativeSdk: false });
    return;
  }

  if (Platform.OS === 'web') {
    const adsenseReady = Boolean(env.adsenseClient);
    setState({
      ready: true,
      canRequestAds: adsenseReady || __DEV__,
      nativeSdk: false,
    });
    return;
  }

  const ads = loadNativeAds();
  if (!ads) {
    setState({ ready: true, canRequestAds: __DEV__, nativeSdk: false });
    return;
  }

  try {
    if (Platform.OS === 'ios') {
      const tracking = await import('expo-tracking-transparency');
      await tracking.requestTrackingPermissionsAsync();
    }

    const consent = await ads.AdsConsent.gatherConsent();
    const canRequestAds = consent.canRequestAds === true;

    if (canRequestAds) {
      await ads.default().initialize();
    }

    setState({ ready: true, canRequestAds, nativeSdk: true });
  } catch {
    setState({ ready: true, canRequestAds: false, nativeSdk: false });
  }
}

/** Reabre o formulário de preferências de anúncio, quando o Google exigir. */
export async function showAdsPrivacyOptions(): Promise<boolean> {
  const ads = loadNativeAds();
  if (!ads) return false;
  try {
    await ads.AdsConsent.showPrivacyOptionsForm();
    const info = await ads.AdsConsent.getConsentInfo();
    setState({
      ready: true,
      canRequestAds: info.canRequestAds === true,
      nativeSdk: true,
    });
    return true;
  } catch {
    return false;
  }
}
