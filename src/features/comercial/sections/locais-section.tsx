import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useMemo } from 'react';
import { Text, View } from 'react-native';

import { BrandButton } from '@/components/brand-button';
import { BrandMap, type MapPin } from '@/components/brand-map';
import type { LocaisController } from '@/features/comercial/locais.controller';
import { ChoiceChips, CommercialOff, DemoNotice, LoadState, makeCommercialStyles, SponsoredTag } from '@/features/comercial/sections/comercial-ui';
import { COMPANY_CATEGORY_LABEL } from '@/lib/comercial/rotulos';
import { useBrand } from '@/lib/brand-theme';
import { useT } from '@/lib/i18n';
import type { CommercialPlaceItem } from '@/services/comercial/comercial.types';

export function LocaisSection({ controller: c }: { controller: LocaisController }) {
  const t = useT();
  const brand = useBrand();
  const shared = useMemo(() => makeCommercialStyles(brand), [brand]);
  if (!c.enabled) return <CommercialOff />;
  const pins: MapPin[] = c.places.map((place) => ({
    id: place.id,
    latitude: place.latitude,
    longitude: place.longitude,
    variant: 'place',
    icon: place.kind === 'servico_util' ? 'information-outline' : 'storefront-outline',
    accentColor: place.kind === 'servico_util' ? brand.navy : brand.blue,
    emphasized: c.selected?.id === place.id,
    onPress: () => c.select(place.id),
  }));
  return (
    <View style={shared.gap}>
      <Text style={shared.muted}>{t('Empresas verificadas e serviços úteis da região. Esta lista é separada do mapa de alertas.')}</Text>
      {c.demo ? <DemoNotice text={t('Locais e endereços fictícios.')} /> : null}
      <ChoiceChips
        label={t('Ver como')}
        options={[
          { value: 'lista', label: t('Lista') },
          { value: 'mapa', label: t('Mapa') },
        ]}
        selected={[c.view]}
        onToggle={c.setView}
      />
      <LoadState
        loading={c.loading}
        error={c.error}
        empty={c.places.length === 0}
        errorText={t('Não foi possível carregar os locais.')}
        emptyText={t('Nenhuma empresa cadastrada na região.')}
        onRetry={c.retry}
      >
        {c.view === 'mapa' ? (
          <View style={shared.gap}>
            <BrandMap pins={pins} rounded style={{ height: 380 }} showLocationFab={false} />
            {c.selected ? <PlaceCard place={c.selected} c={c} /> : <Text style={shared.small}>{t('Toque num marcador para ver o local.')}</Text>}
          </View>
        ) : (
          c.places.map((place) => <PlaceCard key={place.id} place={place} c={c} />)
        )}
      </LoadState>
    </View>
  );
}

function PlaceCard({ place, c }: { place: CommercialPlaceItem; c: LocaisController }) {
  const t = useT();
  const brand = useBrand();
  const shared = useMemo(() => makeCommercialStyles(brand), [brand]);
  return (
    <View style={shared.card}>
      <View style={shared.row}>
        <MaterialCommunityIcons
          name={place.kind === 'servico_util' ? 'information-outline' : 'storefront-outline'}
          size={22}
          color={brand.blue}
        />
        <Text style={[shared.title, { flex: 1 }]}>{place.name}</Text>
      </View>
      <Text style={shared.small}>
        {place.kind === 'servico_util'
          ? t('Serviço útil (nunca é patrocinado)')
          : t(COMPANY_CATEGORY_LABEL[place.category as keyof typeof COMPANY_CATEGORY_LABEL] ?? 'Serviços')}
      </Text>
      {place.sponsored ? <SponsoredTag /> : null}
      <Text style={shared.body}>{place.address}</Text>
      <Text style={shared.small}>{place.hours}</Text>
      <View style={shared.row}>
        <BrandButton label={t('Como chegar')} variant="outline" onPress={() => void c.directions(place)} containerStyle={{ flex: 1 }} />
        {place.companyId ? (
          <BrandButton label={t('Ver empresa')} variant="outline" onPress={() => c.openCompany(place)} containerStyle={{ flex: 1 }} />
        ) : null}
      </View>
    </View>
  );
}
