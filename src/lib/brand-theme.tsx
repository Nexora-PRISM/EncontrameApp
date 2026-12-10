import { StatusBar } from 'expo-status-bar';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { Platform, useColorScheme } from 'react-native';

import {
  Brand,
  BrandPalettes,
  type BrandColors,
  type ColorSchemeName,
} from '@/constants/brand';
import {
  applySofiaPaletteToBrand,
  getSofiaPalette,
  type SofiaPaletteId,
} from '@/constants/sofia-palettes';
import { msg } from '@/lib/i18n-msg';
import {
  clearThemeScheme,
  loadThemePrefs,
  saveSofiaScheme,
  saveThemePalette,
  saveThemeScheme,
} from '@/lib/sofia-prefs';

type BrandThemeValue = {
  /** Cores do lugar onde o componente está: institucionais fora da Sofia, da Sofia dentro dela. */
  brand: BrandColors;
  colorScheme: ColorSchemeName;
  /** Cor escolhida para a Sofia. Só vale dentro da área da Sofia (`SofiaThemeScope`). */
  paletteId: SofiaPaletteId | null;
  setPalette: (id: SofiaPaletteId) => void;
  /** Claro/escuro do lugar atual: no app, a aparência global; na Sofia, só a da Sofia. */
  setScheme: (scheme: ColorSchemeName) => void;
  /** Claro/escuro escolhido só para a Sofia (`null` = segue o app). */
  sofiaScheme: ColorSchemeName | null;
  setSofiaScheme: (scheme: ColorSchemeName) => void;
  /** Preferência de aparência das Configurações: não altera a paleta da Sofia. */
  appearance: AppearancePreference;
  setAppearance: (value: AppearancePreference) => void;
  hydrated: boolean;
};

export type AppearancePreference = 'system' | ColorSchemeName;

/** Opções de tema mostradas no menu do Início e em Configurações. */
export const APPEARANCE_OPTIONS: { value: AppearancePreference; label: string }[] = [
  { value: 'system', label: msg('Automático') },
  { value: 'light', label: msg('Claro') },
  { value: 'dark', label: msg('Escuro') },
];

const BrandThemeContext = createContext<BrandThemeValue>({
  brand: Brand,
  colorScheme: 'light',
  paletteId: null,
  setPalette: () => {},
  setScheme: () => {},
  sofiaScheme: null,
  setSofiaScheme: () => {},
  appearance: 'system',
  setAppearance: () => {},
  hydrated: false,
});

function applyWebCssVars(
  brand: BrandColors,
  colorScheme: ColorSchemeName,
  paletteId: SofiaPaletteId | null,
) {
  if (Platform.OS !== 'web' || typeof document === 'undefined') return;

  const root = document.documentElement;
  root.dataset.theme = colorScheme;
  root.dataset.palette = paletteId ?? 'brand';
  root.style.setProperty('--background', brand.white);
  root.style.setProperty('--surface', brand.surface);
  root.style.setProperty('--input', brand.fieldBackground);
  root.style.setProperty('--border', brand.fieldBorder);
  root.style.setProperty('--text-primary', brand.textDark);
  root.style.setProperty('--text-secondary', brand.textMuted);
  root.style.setProperty('--text-placeholder', brand.placeholder);
  root.style.setProperty('--text-label', brand.label);
  root.style.setProperty('--primary', brand.orange);
  root.style.setProperty('--primary-hover', brand.orangeDark);
  root.style.setProperty('--divider', brand.divider);
  root.style.setProperty('--error', brand.error);
  root.style.setProperty('--avatar-background', brand.avatarBackground);
  root.style.setProperty('--avatar-icon', brand.avatarIcon);
  root.style.setProperty('--card-info', brand.cardInfo);
  root.style.setProperty('--status-cadastro-pendente', brand.statusCadastroPendente);
  root.style.setProperty('--status-pendente', brand.statusPendente);
  root.style.setProperty('--status-procurando', brand.statusProcurando);
  root.style.setProperty('--status-alerta', brand.statusAlerta);
  root.style.setProperty('--status-encontrado', brand.statusEncontrado);
  root.style.setProperty('--status-cancelado', brand.statusCancelado);
  root.style.setProperty('--on-status-badge', brand.onStatusBadge);
  root.style.setProperty('--chat-bubble-ai', brand.chatBubbleAI);
  root.style.setProperty('--chat-bubble-user', brand.chatBubbleUser);
  root.style.setProperty('--on-chat-bubble-user', brand.onChatBubbleUser);
  root.style.setProperty('--on-primary', brand.onPrimary);
  root.style.setProperty('--scrim', brand.scrim);
}

export function BrandThemeProvider({ children }: { children: ReactNode }) {
  const systemScheme = useColorScheme();
  const systemColorScheme: ColorSchemeName = systemScheme === 'dark' ? 'dark' : 'light';

  const [hydrated, setHydrated] = useState(false);
  const [paletteId, setPaletteId] = useState<SofiaPaletteId | null>(null);
  const [schemePreference, setSchemePreference] = useState<ColorSchemeName | null>(null);
  const [sofiaScheme, setSofiaSchemeState] = useState<ColorSchemeName | null>(null);

  useEffect(() => {
    let cancelled = false;
    void (async () => {
      const prefs = await loadThemePrefs();
      if (cancelled) return;
      setPaletteId(prefs.paletteId);
      setSchemePreference(prefs.scheme);
      setSofiaSchemeState(prefs.sofiaScheme);
      setHydrated(true);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const colorScheme: ColorSchemeName = schemePreference ?? systemColorScheme;

  // As cores institucionais nunca recebem a cor da Sofia: ela só vale dentro de `SofiaThemeScope`.
  const brand = BrandPalettes[colorScheme];

  useEffect(() => {
    applyWebCssVars(brand, colorScheme, paletteId);
  }, [brand, colorScheme, paletteId]);

  const setPalette = useCallback((id: SofiaPaletteId) => {
    setPaletteId(id);
    void saveThemePalette(id);
  }, []);

  const setScheme = useCallback((scheme: ColorSchemeName) => {
    setSchemePreference(scheme);
    void saveThemeScheme(scheme);
  }, []);

  const setSofiaScheme = useCallback((scheme: ColorSchemeName) => {
    setSofiaSchemeState(scheme);
    void saveSofiaScheme(scheme);
  }, []);

  const setAppearance = useCallback((next: AppearancePreference) => {
    if (next === 'system') {
      setSchemePreference(null);
      void clearThemeScheme();
      return;
    }
    setSchemePreference(next);
    void saveThemeScheme(next);
  }, []);

  const appearance: AppearancePreference = schemePreference ?? 'system';

  const value = useMemo(
    () => ({
      brand,
      colorScheme,
      paletteId,
      setPalette,
      setScheme,
      sofiaScheme,
      setSofiaScheme,
      appearance,
      setAppearance,
      hydrated,
    }),
    [
      brand,
      colorScheme,
      paletteId,
      setPalette,
      setScheme,
      sofiaScheme,
      setSofiaScheme,
      appearance,
      setAppearance,
      hydrated,
    ],
  );

  return <BrandThemeContext.Provider value={value}>{children}</BrandThemeContext.Provider>;
}

/**
 * Área da Sofia (conversa, apresentação, perfil e personalização). Aqui dentro `useBrand()` devolve
 * as cores escolhidas para a Sofia e o claro/escuro dela; fora, tudo continua institucional.
 */
export function SofiaThemeScope({ children }: { children: ReactNode }) {
  const parent = useContext(BrandThemeContext);
  const scheme: ColorSchemeName = parent.sofiaScheme ?? parent.colorScheme;
  const paletteId: SofiaPaletteId = parent.paletteId ?? 'green';

  const brand = useMemo(
    () => applySofiaPaletteToBrand(BrandPalettes[scheme], getSofiaPalette(paletteId, scheme)),
    [paletteId, scheme],
  );

  const value = useMemo(
    () => ({
      ...parent,
      brand,
      colorScheme: scheme,
      paletteId,
      setScheme: parent.setSofiaScheme,
    }),
    [brand, paletteId, parent, scheme],
  );

  return (
    <BrandThemeContext.Provider value={value}>
      <StatusBar style={scheme === 'dark' ? 'light' : 'dark'} />
      {children}
    </BrandThemeContext.Provider>
  );
}

/** Paleta do lugar atual: institucional no app, a da Sofia dentro de `SofiaThemeScope`. */
export function useBrand(): BrandColors {
  return useContext(BrandThemeContext).brand;
}

/** `'light' | 'dark'` — preferência salva, ou sistema enquanto não houver escolha. */
export function useBrandColorScheme(): ColorSchemeName {
  return useContext(BrandThemeContext).colorScheme;
}

export function useBrandTheme(): BrandThemeValue {
  return useContext(BrandThemeContext);
}
