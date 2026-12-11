import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useMemo } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

import { BrandButton } from '@/components/brand-button';
import { BrandCheckbox } from '@/components/brand-checkbox';
import { BrandField } from '@/components/brand-field';
import { SettingsSegmented } from '@/components/settings-list';
import { Radius, type BrandColors } from '@/constants/brand';
import type { LiveShareController } from '@/features/compartilhar-localizacao/use-live-share';
import { useBrand } from '@/lib/brand-theme';
import { useT } from '@/lib/i18n';

/** "Acompanhar até eu chegar": a mensagem leva também o link em tempo real (sem conta para quem recebe). */
export function LiveShareSection({ live }: { live: LiveShareController }) {
  const t = useT();
  const brand = useBrand();
  const styles = useMemo(() => makeStyles(brand), [brand]);

  if (!live.available) return null;

  return (
    <View style={styles.card}>
      <BrandCheckbox checked={live.on} onToggle={live.toggle} accessibilityLabel={t('Mandar também o link para acompanharem até eu chegar')}>
        <View style={styles.texts}>
          <Text style={styles.title}>{t('Mandar também o link para acompanharem até eu chegar')}</Text>
          <Text style={styles.body}>
            {t('Quem receber toca no link e vê seu deslocamento no mapa, em tempo real, sem precisar de conta. Para quando você chega, encerra ou depois de 12 horas.')}
          </Text>
        </View>
      </BrandCheckbox>

      {live.on ? (
        live.active ? (
          <View style={styles.activeRow}>
            <MaterialCommunityIcons name="map-marker-path" size={20} color={brand.blue} />
            <Text style={styles.activeText}>
              {t('Você já está compartilhando o trajeto para {place}. A mensagem vai com o link desse trajeto.', { place: live.active.destinationLabel })}
            </Text>
          </View>
        ) : live.signedIn ? (
          <>
            <BrandField
              label={t('Para onde você está indo?')}
              value={live.destination}
              onChangeText={live.setDestination}
              placeholder={t('Ex.: casa, faculdade, trabalho')}
              error={live.error}
              maxLength={120}
            />
            <Text style={styles.label}>{t('Em quanto tempo você espera chegar?')}</Text>
            <SettingsSegmented
              label={t('Em quanto tempo você espera chegar?')}
              options={live.arrivalOptions}
              value={live.arrivalMinutes}
              onChange={live.setArrivalMinutes}
            />
            <Text style={styles.note}>
              {t('Ao enviar, o trajeto começa e sua localização vai sendo atualizada enquanto o app estiver aberto. Quando chegar, abra "Ver meu trajeto" e toque em "Sim, cheguei em segurança".')}
            </Text>
          </>
        ) : (
          <Text style={styles.note}>{t('Para mandar o link em tempo real, entre na sua conta. Sem conta, a mensagem vai só com a localização de agora.')}</Text>
        )
      ) : null}

      {live.preparing ? (
        <View style={styles.activeRow} accessibilityLiveRegion="polite">
          <ActivityIndicator color={brand.blue} />
          <Text style={styles.activeText}>{t('Preparando o link…')}</Text>
        </View>
      ) : null}
      {live.active ? <BrandButton label={t('Ver meu trajeto')} variant="outline" trailingIcon="chevron-right" onPress={live.openTrip} /> : null}
    </View>
  );
}

function makeStyles(brand: BrandColors) {
  return StyleSheet.create({
    card: {
      gap: 12,
      padding: 16,
      borderRadius: Radius.lg,
      backgroundColor: brand.surface,
      borderWidth: 1,
      borderColor: brand.divider,
    },
    texts: { flex: 1, gap: 4 },
    title: { fontSize: 16, fontWeight: '700', color: brand.textDark },
    body: { fontSize: 14, lineHeight: 20, color: brand.textMuted },
    label: { fontSize: 14, fontWeight: '700', color: brand.textDark },
    note: { fontSize: 13, lineHeight: 19, color: brand.textMuted },
    activeRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 8 },
    activeText: { flex: 1, fontSize: 14, lineHeight: 20, color: brand.textDark },
  });
}
