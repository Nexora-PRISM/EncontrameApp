import { MaterialCommunityIcons } from '@expo/vector-icons';
import { type ReactNode, useMemo } from 'react';
import { KeyboardAvoidingView, Modal, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { BrandButton } from '@/components/brand-button';
import { BrandField } from '@/components/brand-field';
import { type BrandColors, Radius } from '@/constants/brand';
import { ChoiceChips } from '@/features/comercial/sections/comercial-ui';
import type { ReportController } from '@/features/comercial/use-report';
import { REPORT_REASONS } from '@/lib/comercial/beneficios';
import { REPORT_REASON_LABEL } from '@/lib/comercial/rotulos';
import { useBrand } from '@/lib/brand-theme';
import { useT } from '@/lib/i18n';
import type { SponsoredAd } from '@/services/comercial/comercial.types';

/** Painel que sobe de baixo (fecha tocando fora ou no "Fechar"). */
export function Sheet({ visible, title, onClose, children }: { visible: boolean; title: string; onClose: () => void; children: ReactNode }) {
  const t = useT();
  const brand = useBrand();
  const styles = useMemo(() => makeStyles(brand), [brand]);
  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <Pressable style={styles.overlay} onPress={onClose} accessibilityRole="button" accessibilityLabel={t('Fechar')} />
        <View style={styles.panel}>
          <View style={styles.head}>
            <Text style={styles.title} accessibilityRole="header">
              {title}
            </Text>
            <Pressable onPress={onClose} hitSlop={10} accessibilityRole="button" accessibilityLabel={t('Fechar')}>
              <MaterialCommunityIcons name="close" size={24} color={brand.textMuted} />
            </Pressable>
          </View>
          <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
            {children}
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

/** Opções do "…" de um anúncio. */
export function AdOptionsSheet({
  ad,
  onClose,
  onWhy,
  onReport,
}: {
  ad: SponsoredAd | null;
  onClose: () => void;
  onWhy: (ad: SponsoredAd) => void;
  onReport: (ad: SponsoredAd) => void;
}) {
  const t = useT();
  const brand = useBrand();
  const styles = useMemo(() => makeStyles(brand), [brand]);
  return (
    <Sheet visible={ad != null} title={t('Opções do anúncio')} onClose={onClose}>
      {ad ? (
        <>
          <OptionRow icon="information-outline" label={t('Por que estou vendo este anúncio?')} onPress={() => onWhy(ad)} styles={styles} brand={brand} />
          <OptionRow icon="flag-outline" label={t('Denunciar anúncio')} onPress={() => onReport(ad)} styles={styles} brand={brand} />
        </>
      ) : null}
    </Sheet>
  );
}

function OptionRow({
  icon,
  label,
  onPress,
  styles,
  brand,
}: {
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
  label: string;
  onPress: () => void;
  styles: ReturnType<typeof makeStyles>;
  brand: BrandColors;
}) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.option, pressed && styles.pressed]} accessibilityRole="button">
      <MaterialCommunityIcons name={icon} size={22} color={brand.textDark} />
      <Text style={styles.optionText}>{label}</Text>
    </Pressable>
  );
}

/** Explicação honesta de por que o anúncio aparece (sem dados de casos, alertas ou localização exata). */
export function WhyAdSheet({ ad, onClose }: { ad: SponsoredAd | null; onClose: () => void }) {
  const t = useT();
  const brand = useBrand();
  const styles = useMemo(() => makeStyles(brand), [brand]);
  return (
    <Sheet visible={ad != null} title={t('Por que estou vendo este anúncio?')} onClose={onClose}>
      <Text style={styles.body}>
        {t('{name} escolheu mostrar este anúncio para a região onde você está ou que você escolheu.', { name: ad?.company.tradeName ?? '' })}
      </Text>
      <Text style={styles.body}>
        {t(
          'Se você ligou "anúncios por interesses" em Configurações e atividades, os interesses que você marcou também contam. Fora isso, nada sobre você é usado.',
        )}
      </Text>
      <Text style={styles.muted}>
        {t(
          'Nunca usamos casos, alertas, avistamentos, pessoas que você procura, sua família, sua saúde ou sua localização em segundo plano para escolher anúncios. As empresas veem só números somados, nunca quem viu.',
        )}
      </Text>
    </Sheet>
  );
}

/** Denúncia de anúncio, benefício ou empresa. */
export function ReportSheet({ report }: { report: ReportController }) {
  const t = useT();
  const brand = useBrand();
  const styles = useMemo(() => makeStyles(brand), [brand]);
  return (
    <Sheet visible={report.target != null} title={t('Denunciar')} onClose={report.close}>
      <Text style={styles.body}>{report.target?.title ?? ''}</Text>
      <ChoiceChips
        label={t('Motivo da denúncia')}
        options={REPORT_REASONS.map((reason) => ({ value: reason, label: t(REPORT_REASON_LABEL[reason]) }))}
        selected={report.reason ? [report.reason] : []}
        onToggle={report.setReason}
      />
      {report.error ? <Text style={styles.error}>{report.error}</Text> : null}
      <BrandField
        label={t('Detalhes (opcional)')}
        value={report.details}
        onChangeText={report.setDetails}
        placeholder={t('Conte o que aconteceu, sem dados pessoais de ninguém.')}
        multiline
        maxLength={500}
      />
      <Text style={styles.muted}>{t('A empresa não fica sabendo quem denunciou.')}</Text>
      <BrandButton label={t('Enviar denúncia')} onPress={() => void report.submit()} loading={report.sending} />
    </Sheet>
  );
}

function makeStyles(brand: BrandColors) {
  return StyleSheet.create({
    flex: { flex: 1, justifyContent: 'flex-end' },
    overlay: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, backgroundColor: brand.overlay },
    panel: {
      maxHeight: '85%',
      backgroundColor: brand.surface,
      borderTopLeftRadius: Radius.xl,
      borderTopRightRadius: Radius.xl,
      paddingTop: 16,
      width: '100%',
      maxWidth: 640,
      alignSelf: 'center',
    },
    head: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, paddingBottom: 8 },
    title: { flex: 1, fontSize: 18, fontWeight: '800', color: brand.textDark },
    content: { gap: 14, paddingHorizontal: 20, paddingBottom: 32 },
    option: { flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 14 },
    optionText: { fontSize: 16, color: brand.textDark },
    pressed: { opacity: 0.7 },
    body: { fontSize: 15, lineHeight: 22, color: brand.textDark },
    muted: { fontSize: 13, lineHeight: 19, color: brand.textMuted },
    error: { fontSize: 13, color: brand.error },
  });
}
