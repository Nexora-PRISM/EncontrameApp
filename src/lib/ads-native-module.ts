/**
 * No site o AdMob não entra: o anúncio do navegador é o AdSense.
 * O arquivo `.native` carrega o SDK só no aplicativo.
 */
export type NativeAdsModule = {
  AdsConsent: {
    gatherConsent: () => Promise<{ canRequestAds?: boolean }>;
    showPrivacyOptionsForm: () => Promise<unknown>;
    getConsentInfo: () => Promise<{ canRequestAds?: boolean }>;
  };
  default: () => { initialize: () => Promise<unknown> };
};

export function loadNativeAds(): NativeAdsModule | null {
  return null;
}
