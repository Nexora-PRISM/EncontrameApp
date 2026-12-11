import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useMemo } from 'react';
import { Text, View } from 'react-native';

import { BrandButton } from '@/components/brand-button';
import type { LocaisController } from '@/features/comercial/locais.controller';
import { CommercialOff, DemoBadge, DemoNotice, LoadState, makeCommercialStyles, SponsoredTag } from '@/features/comercial/sections/comercial-ui';
import { COMPANY_CATEGORY_LABEL } from '@/lib/comercial/rotulos';
import { useBrand } from '@/lib/brand-theme';
import { useT } from '@/lib/i18n';

export function LocaisSection({ controller: c }: { controller: LocaisController }) {
  const t = useT();
  const brand = useBrand();
  const shared = useMemo(() => makeCommercialStyles(brand), [brand]);
  if (!c.enabled) return <CommercialOff />;
  return (
    <View style={shared.gap}>
      <Text style={shared.muted}>{t('Empresas verificadas e serviços úteis da região. Esta lista é separada do mapa de alertas.')}</Text>
      {c.demo ? <DemoNotice text={t('Locais e endereços fictícios.')} /> : null}
      <LoadState
        loading={c.loading}
        error={c.error}
        empty={c.places.length === 0}
        errorText={t('Não foi possível carregar os locais.')}
        emptyText={t('Nenhuma empresa cadastrada na região.')}
        onRetry={c.retry}
      >
        {c.places.map((place) => (
          <View key={place.id} style={shared.card}>
            <View style={shared.row}>
              <MaterialCommunityIcons
                name={place.kind === 'servico_util' ? 'information-outline' : 'storefront-outline'}
                size={22}
                color={brand.blue}
              />
              <Text style={[shared.title, { flex: 1 }]}>{place.name}</Text>
              {place.demo ? <DemoBadge /> : null}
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
        ))}
      </LoadState>
    </View>
  );
}
