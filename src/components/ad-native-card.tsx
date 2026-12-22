import { AdDemoCard } from '@/components/ad-demo-card';
import { adsDemoAllowed } from '@/lib/ads-config';
import { useAdsRuntime } from '@/lib/ads-runtime';
import { env } from '@/lib/env';

type AdNativeCardProps = {
  variant: 'card' | 'avatar' | 'chat';
  wide?: boolean;
};

/** Fallback (web usa o arquivo `.web`). Sem SDK, só demonstração em desenvolvimento. */
export function AdNativeCard({ variant, wide = false }: AdNativeCardProps) {
  const runtime = useAdsRuntime();
  if (!env.adsEnabled || !runtime.ready || !runtime.canRequestAds) return null;
  if (adsDemoAllowed()) return <AdDemoCard variant={variant} wide={wide} />;
  return null;
}
