import { useEffect } from 'react';

import { initializeAds } from '@/lib/ads-runtime';

/** Depois da abertura: consentimento e SDK de anúncio, sem travar o Início. */
export function useAdsBootstrap(enabled: boolean) {
  useEffect(() => {
    if (!enabled) return;
    void initializeAds();
  }, [enabled]);
}
