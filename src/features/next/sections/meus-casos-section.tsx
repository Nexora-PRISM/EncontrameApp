import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useMemo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { BrandButton } from '@/components/brand-button';
import { BrandField } from '@/components/brand-field';
import { type BrandColors, Radius } from '@/constants/brand';
import { DemoBadge, DemoNotice, LoadState, makeNextStyles, NextOff, StatusPill } from '@/features/next/sections/next-ui';
import type { MeuCasoController, MeusCasosController } from '@/features/next/meus-casos.controller';
import {
  CASE_STATUS_LABEL,
  NEXT_DEMO_NOTICE,
  REQUEST_STATUS_LABEL,
  REQUEST_TYPE_LABEL,
  SIGHTING_STATUS_LABEL,
} from '@/features/next/next-labels';
import { useBrand } from '@/lib/brand-theme';
import { useT } from '@/lib/i18n';

export function MeusCasosSection({ controller: c }: { controller: MeusCasosController }) {
  const t = useT();
  const brand = useBrand();
  const shared = useMemo(() => makeNextStyles(brand), [brand]);
  const styles = useMemo(() => makeStyles(brand), [brand]);
  if (!c.enabled) return <NextOff />;
  return (
    <View style={shared.gap}>
      <DemoNotice text={t(NEXT_DEMO_NOTICE)} />
      <Text style={shared.muted}>{t('Casos que você cadastrou ou pelos quais é responsável.')}</Text>
      <LoadState
        loading={c.loading}
        error={c.error}
        empty={c.items.length === 0}
        errorText={t('Não foi possível carregar seus casos.')}
        emptyText={t('Você ainda não cadastrou nenhum caso.')}
        onRetry={c.retry}
      >
        {c.items.map((item) => (
          <Pressable
            key={item.id}
            onPress={() => c.open(item)}
            accessibilityRole="button"
            style={({ pressed }) => [shared.card, styles.caseRow, pressed && styles.pressed]}
          >
            <View style={styles.caseIcon}>
              <MaterialCommunityIcons name="account-search-outline" size={22} color={brand.onPrimary} />
            </View>
            <View style={[styles.flex, styles.caseTexts]}>
              <Text style={shared.title} numberOfLines={2}>
                {item.name}
              </Text>
              <Text style={shared.small}>
                {item.city} · {t('desde {date}', { date: c.formatDate(item.since) })}
              </Text>
              <StatusPill label={t(CASE_STATUS_LABEL[item.status])} tone={item.status === 'encontrado' ? 'ok' : 'wait'} />
            </View>
            <MaterialCommunityIcons name="chevron-right" size={22} color={brand.textMuted} />
          </Pressable>
        ))}
      </LoadState>
    </View>
  );
}

export function MeuCasoSection({ controller: c }: { controller: MeuCasoController }) {
  const t = useT();
  const brand = useBrand();
  const shared = useMemo(() => makeNextStyles(brand), [brand]);
  const styles = useMemo(() => makeStyles(brand), [brand]);
  if (!c.enabled) return <NextOff />;
  const d = c.detail;
  return (
    <LoadState
      loading={c.loading}
      error={c.error}
      empty={d == null}
      errorText={t('Não foi possível abrir o caso.')}
      emptyText={t('Caso não encontrado.')}
      onRetry={c.retry}
    >
      {d ? (
        <View style={shared.gap}>
          <View style={shared.card}>
            <View style={shared.wrap}>
              <StatusPill label={t(CASE_STATUS_LABEL[d.status])} tone={d.status === 'encontrado' ? 'ok' : 'wait'} />
              {d.demo ? <DemoBadge /> : null}
            </View>
            <Text style={styles.name}>{d.name}</Text>
            <Text style={shared.small}>
              {d.city} · {t('desde {date}', { date: c.formatDay(d.since) })}
            </Text>
            <View style={styles.buttons}>
              <BrandButton label={t('Ver o caso')} variant="blue" onPress={c.openCase} containerStyle={styles.flex} />
              <BrandButton label={t('Cartaz')} variant="outline" onPress={c.openPoster} containerStyle={styles.flex} />
            </View>
          </View>

          <View style={styles.stats}>
            <Stat label={t('Relatos')} value={c.counts.total} styles={styles} />
            <Stat label={t('Em análise')} value={c.counts.emAnalise} styles={styles} />
            <Stat label={t('Confirmados')} value={c.counts.confirmados} styles={styles} />
          </View>

          <View style={styles.block}>
            <Text style={shared.sectionTitle}>{t('Avistamentos')}</Text>
            <Text style={shared.small}>{t('Quem relatou e o local exato não aparecem aqui. A descrição aparece depois que a equipe confirma.')}</Text>
            {d.sightings.map((sighting) => (
              <View key={sighting.id} style={styles.line}>
                <MaterialCommunityIcons
                  name={sighting.status === 'confirmado' ? 'check-circle-outline' : sighting.status === 'descartado' ? 'close-circle-outline' : 'clock-outline'}
                  size={20}
                  color={sighting.status === 'confirmado' ? brand.statusEncontrado : brand.textMuted}
                />
                <View style={styles.flex}>
                  <Text style={shared.body}>{sighting.area}</Text>
                  {sighting.description ? <Text style={shared.muted}>{sighting.description}</Text> : null}
                  <Text style={shared.small}>
                    {t(SIGHTING_STATUS_LABEL[sighting.status])} · {c.relative(sighting.createdAt)}
                  </Text>
                </View>
              </View>
            ))}
          </View>

          <View style={styles.block}>
            <Text style={shared.sectionTitle}>{t('Linha do tempo')}</Text>
            {d.updates.map((update, index) => (
              <View key={`${update.at}-${index}`} style={styles.timeline}>
                <View style={styles.timelineDot} />
                <View style={styles.flex}>
                  <Text style={shared.body}>{t(update.text)}</Text>
                  <Text style={shared.small}>{c.formatDate(update.at)}</Text>
                </View>
              </View>
            ))}
          </View>

          <View style={styles.block}>
            <Text style={shared.sectionTitle}>{t('Pedidos à equipe')}</Text>
            {d.requests.map((request) => (
              <View key={request.id} style={styles.line}>
                <MaterialCommunityIcons name="file-document-outline" size={20} color={brand.textMuted} />
                <View style={styles.flex}>
                  <Text style={shared.body}>{t(REQUEST_TYPE_LABEL[request.type])}</Text>
                  <Text style={shared.small}>
                    {request.protocol} · {t(REQUEST_STATUS_LABEL[request.status])}
                  </Text>
                </View>
              </View>
            ))}
            <Text style={shared.small}>{t('O que você precisa?')}</Text>
            <View style={styles.choices}>
              {c.requestTypes.map((option) => {
                const active = c.type === option.value;
                return (
                  <Pressable
                    key={option.value}
                    onPress={() => c.selectType(option.value)}
                    disabled={!option.allowed}
                    accessibilityRole="radio"
                    accessibilityState={{ selected: active, disabled: !option.allowed }}
                    style={({ pressed }) => [styles.choice, active && styles.choiceActive, !option.allowed && styles.choiceOff, pressed && styles.pressed]}
                  >
                    <MaterialCommunityIcons
                      name={active ? 'radiobox-marked' : 'radiobox-blank'}
                      size={20}
                      color={active ? brand.orange : brand.textMuted}
                    />
                    <Text style={[shared.body, styles.flex]}>{t(REQUEST_TYPE_LABEL[option.value])}</Text>
                    {!option.allowed ? <Text style={shared.small}>{option.pending ? t('Pedido em análise') : t('Indisponível')}</Text> : null}
                  </Pressable>
                );
              })}
            </View>
            {c.type ? (
              <View style={styles.form}>
                <BrandField
                  label={t('Conte para a equipe')}
                  value={c.text}
                  onChangeText={c.setText}
                  multiline
                  maxLength={1000}
                  error={c.textShort ? t('Conte em pelo menos 10 caracteres.') : undefined}
                />
                {c.type === 'encerramento_encontrado' ? (
                  <Text style={shared.small}>{t('O caso só é encerrado depois que a equipe confirma com você.')}</Text>
                ) : null}
                <BrandButton label={t('Enviar pedido')} onPress={() => void c.send()} loading={c.sending} />
              </View>
            ) : null}
          </View>
        </View>
      ) : null}
    </LoadState>
  );
}

function Stat({ label, value, styles }: { label: string; value: number; styles: ReturnType<typeof makeStyles> }) {
  return (
    <View style={styles.stat}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

function makeStyles(brand: BrandColors) {
  return StyleSheet.create({
    flex: { flex: 1 },
    pressed: { opacity: 0.85 },
    caseRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
    caseTexts: { gap: 4 },
    caseIcon: { width: 42, height: 42, borderRadius: 21, alignItems: 'center', justifyContent: 'center', backgroundColor: brand.navy },
    name: { fontSize: 22, fontWeight: '800', color: brand.textDark },
    buttons: { flexDirection: 'row', gap: 10, marginTop: 4 },
    stats: { flexDirection: 'row', gap: 10 },
    stat: {
      flex: 1,
      alignItems: 'center',
      gap: 2,
      paddingVertical: 14,
      borderRadius: Radius.lg,
      backgroundColor: brand.surface,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: brand.divider,
    },
    statValue: { fontSize: 24, fontWeight: '800', color: brand.textDark },
    statLabel: { fontSize: 13, color: brand.textMuted },
    block: { gap: 10 },
    line: { flexDirection: 'row', alignItems: 'flex-start', gap: 10, paddingVertical: 4 },
    timeline: { flexDirection: 'row', alignItems: 'flex-start', gap: 12, paddingLeft: 4 },
    timelineDot: { width: 10, height: 10, borderRadius: 5, marginTop: 6, backgroundColor: brand.blue },
    choices: { gap: 8 },
    choice: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 10,
      padding: 12,
      borderRadius: Radius.md,
      borderWidth: 1,
      borderColor: brand.fieldBorder,
      backgroundColor: brand.surface,
    },
    choiceActive: { borderColor: brand.orange },
    choiceOff: { opacity: 0.5 },
    form: { gap: 10 },
  });
}
