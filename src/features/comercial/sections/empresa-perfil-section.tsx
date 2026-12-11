import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useMemo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { BrandButton } from '@/components/brand-button';
import { type BrandColors } from '@/constants/brand';
import type { EmpresaController } from '@/features/comercial/empresa.controller';
import { AdPostCard } from '@/features/comercial/sections/ad-post-card';
import { BenefitCard, BenefitTermsSheet } from '@/features/comercial/sections/beneficios-section';
import { CommercialOff, CompanyAvatar, DemoBadge, LoadState, makeCommercialStyles } from '@/features/comercial/sections/comercial-ui';
import { AdOptionsSheet, WhyAdSheet } from '@/features/comercial/sections/sheets';
import { COMPANY_CATEGORY_LABEL } from '@/lib/comercial/rotulos';
import { useBrand } from '@/lib/brand-theme';
import { useT } from '@/lib/i18n';

type Props = { controller: EmpresaController };

export function EmpresaPerfilSection({ controller: c }: Props) {
  const t = useT();
  const brand = useBrand();
  const shared = useMemo(() => makeCommercialStyles(brand), [brand]);
  const styles = useMemo(() => makeStyles(brand), [brand]);
  if (!c.enabled) return <CommercialOff />;
  const page = c.company;

  return (
    <LoadState
      loading={c.loading}
      error={c.error}
      empty={page == null}
      errorText={t('Não foi possível carregar esta empresa.')}
      emptyText={t('Empresa não encontrada.')}
      onRetry={c.retry}
    >
      {page ? (
        <View style={shared.gap}>
          <View style={styles.hero}>
            <CompanyAvatar company={page} size={84} />
            <View style={styles.nameRow}>
              <Text style={styles.name}>{page.tradeName}</Text>
              {page.verified ? <MaterialCommunityIcons name="check-decagram" size={20} color={brand.blue} accessibilityLabel={t('Empresa verificada')} /> : null}
            </View>
            <Text style={shared.muted}>
              {t(COMPANY_CATEGORY_LABEL[page.category])} · {page.city}
            </Text>
            {page.demo ? <DemoBadge style={styles.center} /> : null}
            <BrandButton
              label={c.following ? t('Seguindo') : t('Seguir')}
              variant={c.following ? 'outline' : 'blue'}
              onPress={c.toggleFollow}
              containerStyle={styles.follow}
            />
          </View>

          <View style={shared.card}>
            <Text style={shared.body}>{page.description}</Text>
            <InfoLine icon="map-marker-outline" text={page.address} styles={styles} brand={brand} />
            <InfoLine icon="clock-outline" text={page.hours} styles={styles} brand={brand} />
            <View style={shared.wrap}>
              {page.location ? <BrandButton label={t('Como chegar')} variant="outline" onPress={() => void c.openMap(page)} /> : null}
              {page.site || page.demo ? <BrandButton label={t('Site')} variant="outline" onPress={() => void c.openSite(page)} /> : null}
              {page.whatsapp || page.demo ? <BrandButton label={t('WhatsApp')} variant="outline" onPress={() => void c.openWhatsApp(page)} /> : null}
            </View>
          </View>

          {page.benefits.length > 0 ? (
            <View style={styles.block}>
              <Text style={shared.sectionTitle}>{t('Benefícios')}</Text>
              {page.benefits.map((benefit) => (
                <BenefitCard
                  key={benefit.id}
                  benefit={benefit}
                  formatDate={c.formatDate}
                  onSave={c.benefitActions.toggleSave}
                  onTerms={c.benefitActions.showTerms}
                />
              ))}
            </View>
          ) : null}

          <View style={styles.block}>
            <Text style={shared.sectionTitle}>{t('Publicações')}</Text>
            {page.ads.length === 0 ? <Text style={shared.muted}>{t('Nenhuma publicação no ar agora.')}</Text> : null}
            {page.ads.map((ad) => (
              <AdPostCard
                key={ad.id}
                ad={ad}
                handlers={{
                  like: c.ads.like,
                  save: c.ads.save,
                  share: (item) => void c.ads.share(item),
                  vote: c.ads.vote,
                  cta: c.ads.cta,
                  openCompany: () => undefined,
                  more: c.more,
                }}
              />
            ))}
          </View>

          <Pressable onPress={() => c.reportCompany(page)} accessibilityRole="button" style={styles.report}>
            <MaterialCommunityIcons name="flag-outline" size={18} color={brand.textMuted} />
            <Text style={shared.small}>{t('Denunciar esta empresa')}</Text>
          </Pressable>

          <AdOptionsSheet ad={c.optionsAd} onClose={c.closeOptions} onWhy={c.explain} onReport={c.reportAd} />
          <WhyAdSheet ad={c.whyAd} onClose={c.closeWhy} />
          <BenefitTermsSheet actions={c.benefitActions} formatDate={c.formatDate} />
        </View>
      ) : null}
    </LoadState>
  );
}

function InfoLine({
  icon,
  text,
  styles,
  brand,
}: {
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
  text: string;
  styles: ReturnType<typeof makeStyles>;
  brand: BrandColors;
}) {
  return (
    <View style={styles.info}>
      <MaterialCommunityIcons name={icon} size={18} color={brand.textMuted} />
      <Text style={styles.infoText}>{text}</Text>
    </View>
  );
}

function makeStyles(brand: BrandColors) {
  return StyleSheet.create({
    hero: { alignItems: 'center', gap: 8 },
    nameRow: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 12 },
    name: { fontSize: 21, fontWeight: '800', color: brand.textDark, textAlign: 'center', flexShrink: 1 },
    center: { alignSelf: 'center' },
    follow: { minWidth: 160 },
    info: { flexDirection: 'row', alignItems: 'flex-start', gap: 8 },
    infoText: { flex: 1, fontSize: 14, lineHeight: 20, color: brand.textMuted },
    block: { gap: 12 },
    report: { flexDirection: 'row', alignItems: 'center', gap: 6, alignSelf: 'center', paddingVertical: 8 },
  });
}
