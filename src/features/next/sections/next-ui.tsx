import { MaterialCommunityIcons } from '@expo/vector-icons';
import { type ReactNode, useMemo } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';

import { BrandButton } from '@/components/brand-button';
import { type BrandColors, Radius } from '@/constants/brand';
import { useBrand } from '@/lib/brand-theme';
import { useT } from '@/lib/i18n';

/*
 * Peças visuais das demonstrações do Encontra-me NEXT. Ficam dentro do próprio módulo (não usam o módulo
 * comercial), para cada atualização futura poder ser ligada, desligada ou retirada sem mexer na outra.
 */

/** Selo "DEMONSTRAÇÃO": todo dado fictício é marcado, para nunca ser confundido com dado real. */
export function DemoBadge({ style }: { style?: StyleProp<ViewStyle> }) {
  const t = useT();
  const brand = useBrand();
  const styles = useMemo(() => makeStyles(brand), [brand]);
  return (
    <View style={[styles.demoBadge, style]} accessibilityLabel={t('Dado de demonstração, fictício')}>
      <Text style={styles.demoBadgeText}>{t('DEMONSTRAÇÃO')}</Text>
    </View>
  );
}

/** Aviso fixo no topo das telas de demonstração. */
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

/** Demonstrações desligadas neste ambiente (EXPO_PUBLIC_ENABLE_NEXT). */
export function NextOff() {
  const t = useT();
  const brand = useBrand();
  const styles = useMemo(() => makeStyles(brand), [brand]);
  return (
    <View style={styles.center}>
      <MaterialCommunityIcons name="flask-outline" size={36} color={brand.textMuted} />
      <Text style={styles.muted}>{t('Esta área ainda não está disponível.')}</Text>
    </View>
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

/** Abas e filtros numa linha só, que rola para o lado. */
export function ChoiceChips<T extends string>({
  options,
  selected,
  onToggle,
  label,
}: {
  options: { value: T; label: string }[];
  selected: readonly T[];
  onToggle: (value: T) => void;
  label: string;
}) {
  const brand = useBrand();
  const styles = useMemo(() => makeStyles(brand), [brand]);
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
      <View style={styles.chips} accessibilityRole="radiogroup" accessibilityLabel={label}>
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
    </ScrollView>
  );
}

/** Situação curta (caso, pedido, número medido ou estimado). */
export function StatusPill({ label, tone }: { label: string; tone: 'ok' | 'wait' | 'neutral' }) {
  const brand = useBrand();
  const styles = useMemo(() => makeStyles(brand), [brand]);
  const color = tone === 'ok' ? brand.statusEncontrado : tone === 'wait' ? brand.orangeText : brand.textMuted;
  return (
    <View style={[styles.pill, { borderColor: color }]}>
      <Text style={[styles.pillText, { color }]}>{label}</Text>
    </View>
  );
}

/** Estilos de texto e cartão comuns às telas do NEXT. */
export function makeNextStyles(brand: BrandColors) {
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
    wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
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
    notice: {
      gap: 8,
      borderRadius: Radius.md,
      borderWidth: 1,
      borderColor: brand.attentionBorder,
      backgroundColor: brand.surface,
      padding: 12,
    },
    noticeText: { fontSize: 13, lineHeight: 18, color: brand.textDark },
    center: { alignItems: 'center', gap: 12, paddingVertical: 16 },
    muted: { fontSize: 15, lineHeight: 21, textAlign: 'center', color: brand.textMuted },
    loading: { marginVertical: 24 },
    chips: { flexDirection: 'row', gap: 8, paddingRight: 8 },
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
    pill: { alignSelf: 'flex-start', borderWidth: 1, borderRadius: Radius.pill, paddingHorizontal: 10, paddingVertical: 3 },
    pillText: { fontSize: 12, fontWeight: '700' },
  });
}
