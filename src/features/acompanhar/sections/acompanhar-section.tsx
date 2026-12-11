import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useMemo } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

import { BrandButton } from '@/components/brand-button';
import { BrandMap } from '@/components/brand-map';
import { Radius, type BrandColors } from '@/constants/brand';
import type { AcompanharController } from '@/features/acompanhar/acompanhar.controller';
import { useBrand } from '@/lib/brand-theme';
import { useT } from '@/lib/i18n';

/** Acompanhamento pelo link: a caminho (mapa), chegou, encerrado ou indisponível. */
export function AcompanharSection({ controller: c }: { controller: AcompanharController }) {
  const t = useT();
  const brand = useBrand();
  const styles = useMemo(() => makeStyles(brand), [brand]);

  if (!c.enabled) {
    return <Notice styles={styles} icon="clock-outline" color={brand.textMuted} title={t('Este recurso ainda não está disponível.')} />;
  }
  if (c.loading) {
    return (
      <View style={styles.center} accessibilityLiveRegion="polite">
        <ActivityIndicator color={brand.blue} />
        <Text style={styles.muted}>{t('Carregando o acompanhamento…')}</Text>
      </View>
    );
  }
  if (c.notFound) {
    return (
      <Notice
        styles={styles}
        icon="map-marker-check-outline"
        color={brand.blue}
        title={t('Este acompanhamento terminou')}
        body={t('O link não mostra mais a localização: a pessoa chegou, encerrou o compartilhamento ou o prazo acabou.')}
      />
    );
  }
  if (c.failed || !c.trip) {
    return (
      <View style={styles.block}>
        <Notice
          styles={styles}
          icon="wifi-off"
          color={brand.textMuted}
          title={t('Não foi possível carregar agora')}
          body={t('Confira sua internet e tente de novo.')}
        />
        <BrandButton label={t('Tentar de novo')} variant="outline" onPress={c.retry} />
      </View>
    );
  }

  const trip = c.trip;
  return (
    <View style={styles.block}>
      <View style={styles.card}>
        <View style={styles.overlineRow}>
          <View style={[styles.dot, { backgroundColor: c.live ? brand.statusProcurando : brand.statusEncontrado }]} />
          <Text style={styles.overline}>{c.live ? t('Acompanhamento em tempo real') : t('Chegada confirmada')}</Text>
        </View>
        <Text style={styles.headline} accessibilityRole="header">
          {c.headline}
        </Text>
        <View style={styles.row}>
          <MaterialCommunityIcons name="map-marker-outline" size={18} color={brand.textMuted} />
          <Text style={styles.rowText}>{trip.destinationLabel}</Text>
        </View>
        <View style={styles.row}>
          <MaterialCommunityIcons name="clock-outline" size={18} color={brand.textMuted} />
          <Text style={styles.rowText}>{c.timing}</Text>
        </View>
      </View>

      {c.live ? (
        <>
          {c.pins.length > 0 ? <BrandMap pins={c.pins} polylines={c.polylines} rounded style={styles.map} /> : null}
          {c.signal ? (
            <View style={[styles.signal, c.signal.stale && styles.signalStale]} accessibilityLiveRegion="polite">
              <MaterialCommunityIcons
                name={c.signal.stale ? 'signal-off' : 'crosshairs-gps'}
                size={20}
                color={c.signal.stale ? brand.safetyNoteText : brand.blue}
              />
              <Text style={styles.signalText}>{c.signal.text}</Text>
            </View>
          ) : null}
          <Text style={styles.muted}>{t('A página se atualiza sozinha a cada 30 segundos.')}</Text>
          {trip.lastPoint ? (
            <BrandButton label={t('Abrir a última localização no mapa')} variant="outline" trailingIcon="map-outline" onPress={c.openInMaps} />
          ) : null}
        </>
      ) : null}

      <View style={styles.safety}>
        <Text style={styles.safetyText}>
          {t('Se algo parecer errado, tente falar com {name}. Em perigo, ligue 190.', { name: trip.ownerFirstName })}
        </Text>
        <BrandButton label={t('Ligar 190')} variant="outline" trailingIcon="phone-outline" onPress={c.call190} />
      </View>
      <Text style={styles.footnote}>
        {t('Este link para de mostrar a localização quando a pessoa chega, encerra o compartilhamento ou o prazo acaba. O Encontra-me não avisa a polícia sozinho.')}
      </Text>
    </View>
  );
}

function Notice({
  styles,
  icon,
  color,
  title,
  body,
}: {
  styles: ReturnType<typeof makeStyles>;
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
  color: string;
  title: string;
  body?: string;
}) {
  return (
    <View style={styles.notice} accessibilityLiveRegion="polite">
      <MaterialCommunityIcons name={icon} size={34} color={color} />
      <Text style={styles.noticeTitle} accessibilityRole="header">
        {title}
      </Text>
      {body ? <Text style={styles.noticeBody}>{body}</Text> : null}
    </View>
  );
}

function makeStyles(brand: BrandColors) {
  return StyleSheet.create({
    block: { gap: 14 },
    center: { alignItems: 'center', gap: 10, paddingVertical: 40 },
    card: {
      gap: 8,
      padding: 18,
      borderRadius: Radius.lg,
      backgroundColor: brand.surface,
      borderWidth: 1,
      borderColor: brand.divider,
    },
    overlineRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
    dot: { width: 8, height: 8, borderRadius: 4 },
    overline: {
      fontSize: 12,
      fontWeight: '700',
      letterSpacing: 0.8,
      textTransform: 'uppercase',
      color: brand.textMuted,
    },
    headline: { fontSize: 22, lineHeight: 28, fontWeight: '700', letterSpacing: -0.3, color: brand.textDark },
    row: { flexDirection: 'row', alignItems: 'flex-start', gap: 8 },
    rowText: { flex: 1, fontSize: 15, lineHeight: 21, color: brand.textDark },
    map: { height: 300 },
    signal: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: 10,
      padding: 14,
      borderRadius: Radius.md,
      backgroundColor: brand.surface,
      borderWidth: 1,
      borderColor: brand.divider,
    },
    signalStale: { backgroundColor: brand.attentionSoft, borderColor: brand.attentionBorder },
    signalText: { flex: 1, fontSize: 14, lineHeight: 20, color: brand.textDark },
    muted: { fontSize: 13, lineHeight: 18, color: brand.textMuted },
    safety: {
      gap: 10,
      padding: 16,
      borderRadius: Radius.lg,
      backgroundColor: brand.surface,
      borderWidth: 1,
      borderColor: brand.divider,
    },
    safetyText: { fontSize: 15, lineHeight: 21, color: brand.textDark },
    footnote: { fontSize: 13, lineHeight: 19, color: brand.textMuted },
    notice: {
      alignItems: 'center',
      gap: 10,
      paddingVertical: 32,
      paddingHorizontal: 20,
      borderRadius: Radius.lg,
      backgroundColor: brand.surface,
      borderWidth: 1,
      borderColor: brand.divider,
    },
    noticeTitle: { fontSize: 18, fontWeight: '700', color: brand.textDark, textAlign: 'center' },
    noticeBody: { fontSize: 15, lineHeight: 21, color: brand.textMuted, textAlign: 'center' },
  });
}
