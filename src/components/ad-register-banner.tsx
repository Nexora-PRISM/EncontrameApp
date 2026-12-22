import { AdDemoCard } from '@/components/ad-demo-card';
import { adsDemoAllowed } from '@/lib/ads-config';
import { useAdsRuntime } from '@/lib/ads-runtime';
import { env } from '@/lib/env';

/** Fallback. O nativo e o web têm arquivos próprios. */
export function AdRegisterBanner() {
  const runtime = useAdsRuntime();
  if (!env.adsEnabled || !runtime.ready || !runtime.canRequestAds) return null;
  if (adsDemoAllowed()) return <AdDemoCard variant="banner" />;
  return null;
}
