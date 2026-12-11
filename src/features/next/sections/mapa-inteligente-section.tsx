import { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { BrandMap } from '@/components/brand-map';
import { SettingsGroup, SettingsRow, SettingsSegmented } from '@/components/settings-list';
import { type BrandColors } from '@/constants/brand';
import { ChoiceChips, DemoNotice, LoadState, makeNextStyles, NextOff } from '@/features/next/sections/next-ui';
import type { MapaInteligenteController } from '@/features/next/mapa-inteligente.controller';
import { MAP_LAYER_LABEL, MAP_STATUS_LABEL } from '@/features/next/next-labels';
import { useBrand } from '@/lib/brand-theme';
import { useT } from '@/lib/i18n';

export function MapaInteligenteSection({ controller: c }: { controller: MapaInteligenteController }) {
  const t = useT();
  const brand = useBrand();
  const shared = useMemo(() => makeNextStyles(brand), [brand]);
  const styles = useMemo(() => makeStyles(brand), [brand]);
  if (!c.enabled) return <NextOff />;
  return (
    <View style={shared.gap}>
      <DemoNotice text={t('Demonstração de uma atualização futura, numa área fixa de exemplo. O mapa do Início continua igual.')} />
      <ChoiceChips
        label={t('Situação')}
        options={c.statuses.map((value) => ({ value, label: t(MAP_STATUS_LABEL[value]) }))}
        selected={[c.status]}
        onToggle={c.setStatus}
      />
      <LoadState
        loading={c.loading}
        error={c.error}
        empty={false}
        errorText={t('Não foi possível carregar o mapa.')}
        emptyText=""
        onRetry={c.retry}
      >
        <View style={styles.mapWrap}>
          <BrandMap pins={c.pins} rounded satellite={c.layer === 'satelite'} terrain={c.layer === 'relevo'} showLocationFab={false} style={styles.map} />
        </View>
        <Text style={shared.small}>
          {c.total === 0
            ? t('Nenhum caso com essa situação nesta área.')
            : c.grouped && c.groups > 0
              ? t('{count} casos no mapa · {groups} grupos (toque num grupo para separar)', { count: c.total, groups: c.groups })
              : t('{count} casos no mapa', { count: c.total })}
        </Text>
        <SettingsGroup title={t('Camadas')}>
          <View style={styles.pad}>
            <SettingsSegmented
              label={t('Tipo de mapa')}
              options={c.layers.map((value) => ({ value, label: t(MAP_LAYER_LABEL[value]) }))}
              value={c.layer}
              onChange={c.setLayer}
            />
          </View>
          <SettingsRow
            icon="dots-circle"
            label={t('Agrupar pins próximos')}
            description={t('Junta casos muito perto um do outro num círculo com o número.')}
            switchValue={c.grouped}
            onSwitchChange={c.toggleGrouped}
          />
        </SettingsGroup>
        {c.regions.length > 0 ? (
          <SettingsGroup title={t('Regiões com mais casos')} footer={t('Só a contagem por bairro; nenhum endereço.')}>
            {c.regions.map((region) => (
              <SettingsRow key={region.region} icon="map-marker-radius-outline" label={region.region} value={String(region.count)} />
            ))}
          </SettingsGroup>
        ) : null}
      </LoadState>
    </View>
  );
}

function makeStyles(brand: BrandColors) {
  return StyleSheet.create({
    mapWrap: { borderRadius: 18, overflow: 'hidden', backgroundColor: brand.mapBackground },
    map: { height: 420 },
    pad: { padding: 12 },
  });
}
