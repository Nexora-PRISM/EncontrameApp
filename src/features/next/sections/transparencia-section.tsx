import { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { type BrandColors, Radius } from '@/constants/brand';
import { DemoNotice, LoadState, makeNextStyles, NextOff, StatusPill } from '@/features/next/sections/next-ui';
import { INDICATOR_GROUP_LABEL, NEXT_DEMO_NOTICE } from '@/features/next/next-labels';
import type { TransparenciaController } from '@/features/next/transparencia.controller';
import { useBrand } from '@/lib/brand-theme';
import { useI18n, useT } from '@/lib/i18n';
import type { DisplayValue } from '@/lib/next/transparencia';

export function TransparenciaSection({ controller: c }: { controller: TransparenciaController }) {
  const t = useT();
  const { language } = useI18n();
  const brand = useBrand();
  const shared = useMemo(() => makeNextStyles(brand), [brand]);
  const styles = useMemo(() => makeStyles(brand), [brand]);
  const number = useMemo(() => new Intl.NumberFormat(language), [language]);
  if (!c.enabled) return <NextOff />;

  const show = (value: DisplayValue) =>
    value.kind === 'menos_de'
      ? t('menos de {count}', { count: value.value })
      : `${value.approximate ? '≈ ' : ''}${number.format(value.value)}`;

  return (
    <View style={shared.gap}>
      <DemoNotice text={t(NEXT_DEMO_NOTICE)} />
      <LoadState
        loading={c.loading}
        error={c.error}
        empty={c.empty}
        errorText={t('Não foi possível carregar os números.')}
        emptyText={t('Ainda não há números publicados.')}
        onRetry={c.retry}
      >
        <Text style={shared.muted}>
          {t(c.period)} · {t('atualizado em {date}', { date: c.updatedAt })}
        </Text>
        {c.groups.map((entry) => (
          <View key={entry.group} style={styles.group}>
            <Text style={shared.sectionTitle}>{t(INDICATOR_GROUP_LABEL[entry.group])}</Text>
            {entry.items.map((item) => (
              <View key={item.id} style={styles.item}>
                <View style={styles.top}>
                  <Text style={styles.label}>{t(item.label)}</Text>
                  <StatusPill label={item.kind === 'medido' ? t('Medido') : t('Estimado')} tone={item.kind === 'medido' ? 'ok' : 'neutral'} />
                </View>
                <Text style={styles.value}>{show(item.display)}</Text>
                <Text style={shared.small}>{t('Fonte: {source}', { source: t(item.source) })}</Text>
                {item.kind === 'estimado' && item.method ? (
                  <Text style={shared.small}>{t('Como estimamos: {method}', { method: t(item.method) })}</Text>
                ) : null}
              </View>
            ))}
          </View>
        ))}
        <View style={styles.rules}>
          <Text style={shared.sectionTitle}>{t('Como os números são publicados')}</Text>
          <Text style={shared.small}>{t('• Todo número diz se foi medido ou estimado, e de onde vem.')}</Text>
          <Text style={shared.small}>{t('• Estimativa sem método explicado não é publicada.')}</Text>
          <Text style={shared.small}>{t('• Abaixo de 10, aparece "menos de 10", para ninguém ser identificado.')}</Text>
          <Text style={shared.small}>{t('• Nenhum número traz nome, foto ou local de uma pessoa.')}</Text>
        </View>
      </LoadState>
    </View>
  );
}

function makeStyles(brand: BrandColors) {
  return StyleSheet.create({
    group: { gap: 8 },
    item: {
      gap: 4,
      padding: 14,
      borderRadius: Radius.lg,
      backgroundColor: brand.surface,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: brand.divider,
    },
    top: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10 },
    label: { flex: 1, fontSize: 15, fontWeight: '600', color: brand.textDark },
    value: { fontSize: 28, fontWeight: '800', color: brand.textDark },
    rules: { gap: 4, paddingTop: 4 },
  });
}
