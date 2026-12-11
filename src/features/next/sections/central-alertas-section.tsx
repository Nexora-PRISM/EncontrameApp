import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useMemo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { BrandButton } from '@/components/brand-button';
import { BrandField } from '@/components/brand-field';
import { SettingsGroup, SettingsRow, SettingsSegmented } from '@/components/settings-list';
import { type BrandColors, Radius } from '@/constants/brand';
import { ChoiceChips, DemoNotice, LoadState, NextOff } from '@/features/next/sections/next-ui';
import type { CentralAlertasController } from '@/features/next/central-alertas.controller';
import { ALERT_CATEGORY_LABEL, ALERT_TYPE_ICON, FREQUENCY_LABEL, NEXT_DEMO_NOTICE, SOUND_LABEL } from '@/features/next/next-labels';
import { useBrand } from '@/lib/brand-theme';
import { useT } from '@/lib/i18n';
import type { InboxItem } from '@/services/next/next.types';

const CATEGORY_ICON = {
  desaparecimentos: 'map-marker-alert-outline',
  casos_acompanhados: 'eye-outline',
  avisos_seguranca: 'shield-alert-outline',
  resumos: 'text-box-outline',
} as const;

export function CentralAlertasSection({ controller: c }: { controller: CentralAlertasController }) {
  const t = useT();
  if (!c.enabled) return <NextOff />;
  return (
    <View style={{ gap: 16 }}>
      <DemoNotice text={t(NEXT_DEMO_NOTICE)} />
      <ChoiceChips
        label={t('Seções da central')}
        options={[
          { value: 'avisos', label: c.unread > 0 ? t('Avisos ({count})', { count: c.unread }) : t('Avisos') },
          { value: 'preferencias', label: t('Preferências') },
        ]}
        selected={[c.tab]}
        onToggle={c.setTab}
      />
      {c.tab === 'avisos' ? <Inbox c={c} /> : <Preferences c={c} />}
    </View>
  );
}

function Inbox({ c }: { c: CentralAlertasController }) {
  const t = useT();
  const brand = useBrand();
  const styles = useMemo(() => makeStyles(brand), [brand]);
  return (
    <LoadState
      loading={c.loading}
      error={c.error}
      empty={c.items.length === 0}
      errorText={t('Não foi possível carregar os avisos.')}
      emptyText={t('Nenhum aviso por enquanto.')}
      onRetry={c.retry}
    >
      <View style={styles.list}>
        <View style={styles.listHeader}>
          <Text style={styles.hint}>{t('Desaparecimentos aparecem primeiro.')}</Text>
          {c.unread > 0 ? (
            <Pressable onPress={c.markAllRead} hitSlop={8} accessibilityRole="button">
              <Text style={styles.link}>{t('Marcar todos como lidos')}</Text>
            </Pressable>
          ) : null}
        </View>
        {c.items.map((item) => (
          <InboxRow key={item.id} item={item} c={c} styles={styles} brand={brand} />
        ))}
      </View>
    </LoadState>
  );
}

function InboxRow({
  item,
  c,
  styles,
  brand,
}: {
  item: InboxItem & { repeated?: number };
  c: CentralAlertasController;
  styles: ReturnType<typeof makeStyles>;
  brand: BrandColors;
}) {
  const t = useT();
  const urgent = c.isUrgent(item);
  return (
    <Pressable
      onPress={() => c.open(item)}
      accessibilityRole="button"
      accessibilityHint={item.personId ? t('Abre o caso') : undefined}
      style={({ pressed }) => [styles.row, !item.read && styles.rowUnread, pressed && styles.pressed]}
    >
      <View style={[styles.icon, urgent ? styles.iconUrgent : null]}>
        <MaterialCommunityIcons name={ALERT_TYPE_ICON[item.type]} size={20} color={urgent ? brand.onPrimary : brand.textDark} />
      </View>
      <View style={styles.texts}>
        <Text style={[styles.title, !item.read && styles.titleUnread]} numberOfLines={2}>
          {t(item.title)}
        </Text>
        <Text style={styles.body} numberOfLines={2}>
          {t(item.body)}
        </Text>
        <Text style={styles.meta}>
          {c.relative(item.createdAt)}
          {item.repeated ? ` · ${t('+{count} igual', { count: item.repeated })}` : ''}
        </Text>
      </View>
      {!item.read ? <View style={styles.dot} accessibilityLabel={t('Não lido')} /> : null}
    </Pressable>
  );
}

function Preferences({ c }: { c: CentralAlertasController }) {
  const t = useT();
  const brand = useBrand();
  const styles = useMemo(() => makeStyles(brand), [brand]);
  return (
    <LoadState
      loading={c.loading}
      error={c.error}
      empty={false}
      errorText={t('Não foi possível carregar as preferências.')}
      emptyText=""
      onRetry={c.retry}
    >
      <View style={styles.prefs}>
        <SettingsGroup title={t('Onde')}>
          <View style={styles.pad}>
            <SettingsSegmented
              label={t('Região dos avisos')}
              options={[
                { value: 'minha_localizacao', label: t('Onde eu estiver') },
                { value: 'regiao', label: t('Cidade e bairro') },
              ]}
              value={c.prefs.regionMode}
              onChange={c.setRegionMode}
            />
            {c.prefs.regionMode === 'regiao' ? (
              <View style={styles.fields}>
                <BrandField
                  label={t('Cidade')}
                  value={c.prefs.city}
                  onChangeText={c.setCity}
                  required
                  error={c.cityError ? t('Informe a cidade.') : undefined}
                />
                <BrandField label={t('Bairro (opcional)')} value={c.prefs.neighborhood} onChangeText={c.setNeighborhood} />
              </View>
            ) : null}
            <SettingsSegmented
              label={t('Distância')}
              options={c.radii.map((km) => ({ value: String(km), label: `${km} km` }))}
              value={String(c.prefs.radiusKm)}
              onChange={(value) => c.setRadius(Number(value) as typeof c.prefs.radiusKm)}
            />
          </View>
        </SettingsGroup>

        <SettingsGroup
          title={t('O quê')}
          footer={c.categoryError ? t('Escolha pelo menos um tipo de aviso.') : t('Nunca há publicidade entre os avisos.')}
        >
          {c.categories.map((category) => (
            <SettingsRow
              key={category}
              icon={CATEGORY_ICON[category]}
              label={t(ALERT_CATEGORY_LABEL[category])}
              switchValue={c.prefs.categories.includes(category)}
              onSwitchChange={() => c.toggleCategory(category)}
            />
          ))}
        </SettingsGroup>

        <SettingsGroup title={t('Quando e como')} footer={t('Desaparecimentos chegam sempre na hora e, no silencioso, ainda vibram.')}>
          <View style={styles.pad}>
            <SettingsSegmented
              label={t('Frequência')}
              options={c.frequencies.map((value) => ({ value, label: t(FREQUENCY_LABEL[value]) }))}
              value={c.prefs.frequency}
              onChange={c.setFrequency}
            />
            <SettingsSegmented
              label={t('Som')}
              options={c.sounds.map((value) => ({ value, label: t(SOUND_LABEL[value]) }))}
              value={c.prefs.sound}
              onChange={c.setSound}
            />
          </View>
        </SettingsGroup>

        {c.dirty ? (
          <View style={styles.actions}>
            <BrandButton label={t('Salvar preferências')} onPress={() => void c.save()} loading={c.saving} />
            <BrandButton label={t('Desfazer')} variant="outline" onPress={c.discard} />
          </View>
        ) : null}
      </View>
    </LoadState>
  );
}

function makeStyles(brand: BrandColors) {
  return StyleSheet.create({
    list: { gap: 8 },
    listHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12, paddingHorizontal: 2 },
    hint: { flex: 1, fontSize: 13, color: brand.textMuted },
    link: { fontSize: 14, fontWeight: '700', color: brand.blue },
    row: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: 12,
      padding: 14,
      borderRadius: Radius.lg,
      backgroundColor: brand.surface,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: brand.divider,
    },
    rowUnread: { borderColor: brand.fieldBorder },
    pressed: { opacity: 0.85 },
    icon: {
      width: 36,
      height: 36,
      borderRadius: 18,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: brand.mapBackground,
    },
    iconUrgent: { backgroundColor: brand.orange },
    texts: { flex: 1, gap: 2 },
    title: { fontSize: 15, fontWeight: '600', color: brand.textDark },
    titleUnread: { fontWeight: '800' },
    body: { fontSize: 14, lineHeight: 19, color: brand.textMuted },
    meta: { fontSize: 12, color: brand.textMuted, marginTop: 2 },
    dot: { width: 9, height: 9, borderRadius: 5, backgroundColor: brand.blue, marginTop: 6 },
    prefs: { gap: 4 },
    pad: { padding: 12, gap: 12 },
    fields: { gap: 10 },
    actions: { gap: 10, marginTop: 8 },
  });
}
