import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useMemo, useRef } from 'react';
import { FlatList, Pressable, RefreshControl, ScrollView, StyleSheet, Text, View, type ViewToken } from 'react-native';

import { ContentShell } from '@/components/content-shell';
import { ScreenHeader } from '@/components/screen-header';
import { type BrandColors, Radius } from '@/constants/brand';
import type { EmpresasController } from '@/features/comercial/empresas.controller';
import { AdPostCard } from '@/features/comercial/sections/ad-post-card';
import { CommercialOff, CompanyAvatar, DemoNotice, LoadState } from '@/features/comercial/sections/comercial-ui';
import { AdOptionsSheet, ReportSheet, WhyAdSheet } from '@/features/comercial/sections/sheets';
import { StoryViewer } from '@/features/comercial/sections/story-viewer';
import { useBrand } from '@/lib/brand-theme';
import { useT } from '@/lib/i18n';
import type { SponsoredAd } from '@/services/comercial/comercial.types';

type Props = { controller: EmpresasController };

/** Impressão: metade do anúncio na tela por pelo menos 1 segundo. */
const VIEWABILITY = { itemVisiblePercentThreshold: 50, minimumViewTime: 1000 };

export function EmpresasFeedSection({ controller: c }: Props) {
  const t = useT();
  const brand = useBrand();
  const styles = useMemo(() => makeStyles(brand), [brand]);
  // A FlatList exige a mesma função de visibilidade durante toda a vida da lista.
  const seenRef = useRef(c.ads.seen);
  const onViewable = useRef(({ changed }: { changed: ViewToken[] }) => {
    for (const token of changed) {
      if (token.isViewable && token.item) seenRef.current(token.item as SponsoredAd);
    }
  }).current;

  // Só dois atalhos na tela; o resto (impacto, parceiros, atividade, portal) fica em "Configurações e atividades".
  const shortcuts: { key: string; icon: keyof typeof MaterialCommunityIcons.glyphMap; label: string; onPress: () => void }[] = [
    { key: 'benefits', icon: 'ticket-percent-outline', label: t('Benefícios'), onPress: c.go.benefits },
    { key: 'places', icon: 'map-marker-outline', label: t('Perto de você'), onPress: c.go.places },
  ];

  const header = (
    <ContentShell style={styles.header}>
      <ScreenHeader
        title={t('Empresas')}
        onBack={c.goBack}
        accessory={
          <Pressable onPress={c.go.activity} hitSlop={10} accessibilityRole="button" accessibilityLabel={t('Configurações e atividades')}>
            <MaterialCommunityIcons name="menu" size={26} color={brand.textDark} />
          </Pressable>
        }
      />
      <Text style={styles.intro}>
        {t('Publicidade de empresas verificadas, separada do resto do app. Alertas, casos e o "Pedir ajuda" nunca têm anúncios.')}
      </Text>
      {c.enabled && c.demo ? (
        <DemoNotice text={t('Empresas, anúncios e números desta área são fictícios, só para demonstrar como vai funcionar.')} />
      ) : null}
      <View style={styles.shortcuts}>
        {shortcuts.map((item) => (
          <Pressable key={item.key} onPress={item.onPress} style={({ pressed }) => [styles.shortcut, pressed && styles.pressed]} accessibilityRole="button">
            <MaterialCommunityIcons name={item.icon} size={18} color={brand.blue} />
            <Text style={styles.shortcutText}>{item.label}</Text>
          </Pressable>
        ))}
      </View>
      {c.stories.length > 0 ? (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.stories} accessibilityLabel={t('Stories patrocinados')}>
          {c.stories.map((ad, index) => (
            <Pressable
              key={ad.id}
              onPress={() => c.openStory(index)}
              style={styles.story}
              accessibilityRole="button"
              accessibilityLabel={t('Abrir story de {name}', { name: ad.company.tradeName })}
            >
              <CompanyAvatar company={ad.company} size={60} ring />
              <Text style={styles.storyName} numberOfLines={1}>
                {ad.company.tradeName.replace(' (DEMONSTRAÇÃO)', '')}
              </Text>
            </Pressable>
          ))}
        </ScrollView>
      ) : null}
      {!c.enabled ? (
        <CommercialOff />
      ) : (
        <LoadState
          loading={c.loading}
          error={c.error}
          empty={c.empty}
          errorText={t('Não foi possível carregar as empresas.')}
          emptyText={t('Ainda não há anúncios na sua região.')}
          onRetry={c.retry}
        >
          {null}
        </LoadState>
      )}
    </ContentShell>
  );

  return (
    <>
      <FlatList
        data={c.enabled && !c.loading && !c.error ? c.posts : []}
        keyExtractor={(ad) => ad.id}
        ListHeaderComponent={header}
        renderItem={({ item }) => (
          <ContentShell style={styles.item}>
            <AdPostCard
              ad={item}
              handlers={{
                like: c.ads.like,
                save: c.ads.save,
                share: (ad) => void c.ads.share(ad),
                vote: c.ads.vote,
                cta: c.ads.cta,
                openCompany: c.ads.openCompany,
                more: c.more,
              }}
            />
          </ContentShell>
        )}
        viewabilityConfig={VIEWABILITY}
        onViewableItemsChanged={onViewable}
        refreshControl={<RefreshControl refreshing={c.refreshing} onRefresh={c.retry} tintColor={brand.orange} />}
        contentContainerStyle={styles.list}
      />
      <StoryViewer
        ad={c.storyIndex == null ? null : (c.stories[c.storyIndex] ?? null)}
        onNext={c.nextStory}
        onPrevious={c.previousStory}
        onClose={c.closeStory}
        onCta={(ad) => {
          c.closeStory();
          c.ads.cta(ad);
        }}
        onReport={c.reportAd}
      />
      <AdOptionsSheet ad={c.optionsAd} onClose={c.closeOptions} onWhy={c.explain} onReport={c.reportAd} />
      <WhyAdSheet ad={c.whyAd} onClose={c.closeWhy} />
      <ReportSheet report={c.report} />
    </>
  );
}

function makeStyles(brand: BrandColors) {
  return StyleSheet.create({
    list: { paddingBottom: 40 },
    header: { gap: 16, paddingBottom: 8 },
    intro: { fontSize: 15, lineHeight: 21, color: brand.textMuted },
    shortcuts: { flexDirection: 'row', gap: 8 },
    shortcut: {
      flex: 1,
      justifyContent: 'center',
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
      borderRadius: Radius.pill,
      borderWidth: 1,
      borderColor: brand.fieldBorder,
      backgroundColor: brand.surface,
      paddingHorizontal: 12,
      paddingVertical: 8,
    },
    shortcutText: { fontSize: 14, fontWeight: '600', color: brand.textDark },
    pressed: { opacity: 0.8 },
    stories: { gap: 14, paddingVertical: 4, paddingRight: 8 },
    story: { width: 72, alignItems: 'center', gap: 6 },
    storyName: { fontSize: 12, color: brand.textDark, textAlign: 'center' },
    item: { paddingVertical: 8 },
  });
}
