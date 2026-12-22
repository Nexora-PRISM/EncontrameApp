type NativeAdsModule = {
  AdsConsent: {
    gatherConsent: () => Promise<{ canRequestAds?: boolean }>;
    showPrivacyOptionsForm: () => Promise<unknown>;
    getConsentInfo: () => Promise<{ canRequestAds?: boolean }>;
  };
  default: () => { initialize: () => Promise<unknown> };
};

/** Carrega o AdMob. No Expo Go o módulo nativo não existe e o app segue sem SDK. */
export function loadNativeAds(): NativeAdsModule | null {
  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    return require('react-native-google-mobile-ads') as NativeAdsModule;
  } catch {
    return null;
  }
}
