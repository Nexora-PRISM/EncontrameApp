import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { type ReactNode, useMemo } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';

import { BrandButton } from '@/components/brand-button';
import { type BrandColors, Radius } from '@/constants/brand';
import { DEMO_NOTICE, SPONSORED_LABEL } from '@/lib/comercial/rotulos';
import { useBrand } from '@/lib/brand-theme';
import { useT } from '@/lib/i18n';
import type { AdMediaItem, CompanySummary } from '@/services/comercial/comercial.types';

/** Selo "DEMONSTRAÇÃO": aparece em todo dado fictício, para nunca ser confundido com dado real. */
export function DemoBadge({ style }: { style?: StyleProp<ViewStyle> }) {
  const t = useT();
  const brand = useBrand();
  const styles = useMemo(() => makeStyles(brand), [brand]);
  return (
    <View style={[styles.demoBadge, style]} accessibilityLabel={t('Dado de demonstração, fictício')}>
      <Text style={styles.demoBadgeText}>{t(DEMO_NOTICE)}</Text>
    </View>
  );
}

/** "Patrocinado": todo conteúdo comercial é identificado como publicidade. */
export function SponsoredTag() {
  const t = useT();
  const brand = useBrand();
  const styles = useMemo(() => makeStyles(brand), [brand]);
  return <Text style={styles.sponsored}>{t(SPONSORED_LABEL)}</Text>;
}

/** Logotipo da empresa, ou as iniciais quando não há logotipo (a demonstração não usa marcas reais). */
export function CompanyAvatar({ company, size = 40, ring = false }: { company: CompanySummary; size?: number; ring?: boolean }) {
  const brand = useBrand();
  const styles = useMemo(() => makeStyles(brand), [brand]);
  const inner = (
    <View style={[styles.avatar, { width: size, height: size, borderRadius: size / 2 }]}>
      {company.logoUri ? (
        <Image source={{ uri: company.logoUri }} style={{ width: size, height: size, borderRadius: size / 2 }} contentFit="cover" />
      ) : (
        <Text style={[styles.avatarText, { fontSize: Math.round(size * 0.36) }]}>{company.initials}</Text>
      )}
    </View>
  );
  if (!ring) return inner;
  return <View style={[styles.ring, { borderRadius: (size + 8) / 2 }]}>{inner}</View>;
}

/**
 * Imagem do anúncio. Sem imagem enviada (demonstração), mostra um espaço reservado com a legenda:
 * nenhuma foto é inventada.
 */
export function MediaFrame({ item, aspect, rounded = true }: { item: AdMediaItem; aspect: number; rounded?: boolean }) {
  const t = useT();
  const brand = useBrand();
  const styles = useMemo(() => makeStyles(brand), [brand]);
  const frame = [styles.media, { aspectRatio: aspect }, rounded ? styles.mediaRounded : null];
  if (item.uri) {
    return <Image source={{ uri: item.uri }} style={frame} contentFit="cover" accessibilityLabel={item.caption} />;
  }
  return (
    <View style={[frame, styles.placeholder]} accessibilityLabel={t('Espaço reservado para imagem: {caption}', { caption: item.caption })}>
      <MaterialCommunityIcons name={item.kind === 'video' ? 'play-circle-outline' : 'image-outline'} size={40} color={brand.textMuted} />
      <Text style={styles.placeholderCaption}>{item.caption}</Text>
      <Text style={styles.placeholderNote}>
        {item.kind === 'video'
          ? t('Vídeo de demonstração · {seconds} s · começa sem som', { seconds: item.durationSeconds ?? 0 })
          : t('Imagem de demonstração')}
      </Text>
    </View>
  );
}

/** Opções tocáveis (filtros, interesses, motivos). */
export function ChoiceChips<T extends string>({
  options,
  selected,
  onToggle,
  label,
  inline = false,
}: {
  options: { value: T; label: string }[];
  selected: readonly T[];
  onToggle: (value: T) => void;
  label: string;
  /** Uma linha só, que rola para o lado (abas e filtros), em vez de quebrar em várias linhas. */
  inline?: boolean;
}) {
  const brand = useBrand();
  const styles = useMemo(() => makeStyles(brand), [brand]);
  const chips = (
    <View style={[styles.chips, inline && styles.chipsInline]} accessibilityRole="radiogroup" accessibilityLabel={label}>
      {options.map((option) => {
        const active = selected.includes(option.value);
        return (
          <Pressable
            key={option.value}
            onPress={() => onToggle(option.value)}
            accessibilityRole="button"
            accessibilityState={{ selected: active }}
            style={({ pressed }) => [styles.chip, active && styles.chipActive, pressed && styles.pressed]}
          >
            <Text style={[styles.chipText, active && styles.chipTextActive]}>{option.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
  if (!inline) return chips;
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
      {chips}
    </ScrollView>
  );
}

/** Carregando / falhou / vazio / conteúdo. Toda lista diferencia "falhou" de "vazia". */
export function LoadState({
  loading,
  error,
  empty,
  errorText,
  emptyText,
  onRetry,
  children,
}: {
  loading: boolean;
  error: boolean;
  empty: boolean;
  errorText: string;
  emptyText: string;
  onRetry: () => void;
  children: ReactNode;
}) {
  const t = useT();
  const brand = useBrand();
  const styles = useMemo(() => makeStyles(brand), [brand]);
  if (loading) return <ActivityIndicator size="large" color={brand.orange} style={styles.loading} />;
  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.muted}>{errorText}</Text>
        <BrandButton label={t('Tentar de novo')} variant="outline" onPress={onRetry} />
      </View>
    );
  }
  if (empty) return <Text style={styles.muted}>{emptyText}</Text>;
  return <>{children}</>;
}

/** Área comercial desligada neste ambiente (EXPO_PUBLIC_ENABLE_COMMERCIAL). */
export function CommercialOff() {
  const t = useT();
  const brand = useBrand();
  const styles = useMemo(() => makeStyles(brand), [brand]);
  return (
    <View style={styles.center}>
      <MaterialCommunityIcons name="storefront-outline" size={36} color={brand.textMuted} />
      <Text style={styles.muted}>{t('Esta área ainda não está disponível.')}</Text>
    </View>
  );
}

/** Aviso fixo das telas de demonstração. */
export function DemoNotice({ text }: { text: string }) {
  const brand = useBrand();
  const styles = useMemo(() => makeStyles(brand), [brand]);
  return (
    <View style={styles.notice}>
      <DemoBadge />
      <Text style={styles.noticeText}>{text}</Text>
    </View>
  );
}

/** Linha de estado (empresa, campanha, benefício). */
export function StatusPill({ label, tone }: { label: string; tone: 'ok' | 'wait' | 'stop' | 'neutral' }) {
  const brand = useBrand();
  const styles = useMemo(() => makeStyles(brand), [brand]);
  const color = tone === 'ok' ? brand.statusEncontrado : tone === 'wait' ? brand.orangeText : tone === 'stop' ? brand.error : brand.textMuted;
  return (
    <View style={[styles.pill, { borderColor: color }]}>
      <Text style={[styles.pillText, { color }]}>{label}</Text>
    </View>
  );
}

export function makeCommercialStyles(brand: BrandColors) {
  return StyleSheet.create({
    card: {
      backgroundColor: brand.surface,
      borderRadius: Radius.lg,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: brand.divider,
      padding: 16,
      gap: 10,
    },
    title: { fontSize: 17, fontWeight: '800', color: brand.textDark },
    body: { fontSize: 15, lineHeight: 21, color: brand.textDark },
    muted: { fontSize: 14, lineHeight: 20, color: brand.textMuted },
    small: { fontSize: 13, lineHeight: 18, color: brand.textMuted },
    sectionTitle: { fontSize: 13, fontWeight: '800', letterSpacing: 1.2, textTransform: 'uppercase', color: brand.textMuted },
    row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
    wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
    error: { fontSize: 13, lineHeight: 18, color: brand.error },
    gap: { gap: 16 },
  });
}

function makeStyles(brand: BrandColors) {
  return StyleSheet.create({
    demoBadge: {
      alignSelf: 'flex-start',
      borderRadius: Radius.sm,
      borderWidth: 1,
      borderColor: brand.attentionBorder,
      backgroundColor: brand.attentionSoft,
      paddingHorizontal: 8,
      paddingVertical: 2,
    },
    demoBadgeText: { fontSize: 11, fontWeight: '800', letterSpacing: 0.8, color: brand.orangeText },
    sponsored: { fontSize: 12, fontWeight: '600', color: brand.textMuted },
    avatar: { alignItems: 'center', justifyContent: 'center', backgroundColor: brand.navy, overflow: 'hidden' },
    avatarText: { fontWeight: '800', color: brand.onPrimary },
    ring: { padding: 2, borderWidth: 2, borderColor: brand.orange },
    media: { width: '100%', backgroundColor: brand.mapBackground },
    mediaRounded: { borderRadius: Radius.md, overflow: 'hidden' },
    placeholder: { alignItems: 'center', justifyContent: 'center', gap: 6, padding: 16 },
    placeholderCaption: { fontSize: 15, fontWeight: '700', color: brand.textDark, textAlign: 'center' },
    placeholderNote: { fontSize: 12, color: brand.textMuted, textAlign: 'center' },
    chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
    chipsInline: { flexWrap: 'nowrap', paddingRight: 8 },
    chip: {
      borderRadius: Radius.pill,
      borderWidth: 1,
      borderColor: brand.fieldBorder,
      backgroundColor: brand.surface,
      paddingHorizontal: 14,
      paddingVertical: 8,
    },
    chipActive: { backgroundColor: brand.orange, borderColor: brand.orange },
    chipText: { fontSize: 14, fontWeight: '600', color: brand.textDark },
    chipTextActive: { color: brand.onPrimary },
    pressed: { opacity: 0.8 },
    loading: { marginVertical: 24 },
    center: { alignItems: 'center', gap: 12, paddingVertical: 16 },
    muted: { fontSize: 15, lineHeight: 21, textAlign: 'center', color: brand.textMuted },
    notice: {
      gap: 8,
      borderRadius: Radius.md,
      borderWidth: 1,
      borderColor: brand.attentionBorder,
      backgroundColor: brand.surface,
      padding: 12,
    },
    noticeText: { fontSize: 13, lineHeight: 18, color: brand.textDark },
    pill: { alignSelf: 'flex-start', borderWidth: 1, borderRadius: Radius.pill, paddingHorizontal: 10, paddingVertical: 3 },
    pillText: { fontSize: 12, fontWeight: '700' },
  });
}
