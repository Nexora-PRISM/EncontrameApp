import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useMemo, useState } from 'react';
import { type LayoutChangeEvent, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { BrandButton } from '@/components/brand-button';
import { type BrandColors, Radius } from '@/constants/brand';
import { CompanyAvatar, DemoBadge, MediaFrame, SponsoredTag } from '@/features/comercial/sections/comercial-ui';
import { AD_CTA_LABEL } from '@/lib/comercial/rotulos';
import { useBrand } from '@/lib/brand-theme';
import { useT } from '@/lib/i18n';
import type { SponsoredAd } from '@/services/comercial/comercial.types';

type Handlers = {
  like: (ad: SponsoredAd) => void;
  save: (ad: SponsoredAd) => void;
  share: (ad: SponsoredAd) => void;
  vote: (ad: SponsoredAd, optionId: string) => void;
  cta: (ad: SponsoredAd) => void;
  openCompany: (ad: SponsoredAd) => void;
  more: (ad: SponsoredAd) => void;
};

/**
 * Publicação patrocinada (imagem única, carrossel ou enquete). Sempre identificada como "Patrocinado".
 * Sem `handlers` vira prévia (no criador de anúncios): nada é tocável.
 */
export function AdPostCard({ ad, handlers }: { ad: SponsoredAd; handlers?: Handlers }) {
  const t = useT();
  const brand = useBrand();
  const styles = useMemo(() => makeStyles(brand), [brand]);
  const [width, setWidth] = useState(0);
  const [page, setPage] = useState(0);
  const onLayout = (event: LayoutChangeEvent) => setWidth(event.nativeEvent.layout.width);
  const preview = handlers == null;
  const totalVotes = ad.poll?.options.reduce((sum, option) => sum + option.votes, 0) ?? 0;

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Pressable
          style={styles.companyRow}
          onPress={() => handlers?.openCompany(ad)}
          disabled={preview}
          accessibilityRole="button"
          accessibilityLabel={t('Abrir a página de {name}', { name: ad.company.tradeName })}
        >
          <CompanyAvatar company={ad.company} size={38} />
          <View style={styles.companyText}>
            <View style={styles.nameRow}>
              <Text style={styles.name} numberOfLines={1}>
                {ad.company.tradeName}
              </Text>
              {ad.company.verified ? (
                <MaterialCommunityIcons name="check-decagram" size={16} color={brand.blue} accessibilityLabel={t('Empresa verificada')} />
              ) : null}
            </View>
            <View style={styles.metaRow}>
              <SponsoredTag />
              {ad.demo ? <DemoBadge /> : null}
            </View>
          </View>
        </Pressable>
        {!preview ? (
          <Pressable
            onPress={() => handlers?.more(ad)}
            hitSlop={10}
            accessibilityRole="button"
            accessibilityLabel={t('Mais opções do anúncio')}
            style={styles.more}
          >
            <MaterialCommunityIcons name="dots-horizontal" size={22} color={brand.textMuted} />
          </Pressable>
        ) : null}
      </View>

      {ad.media.length === 1 && ad.media[0] ? <MediaFrame item={ad.media[0]} aspect={1} rounded={false} /> : null}
      {ad.media.length > 1 ? (
        <View onLayout={onLayout}>
          <ScrollView
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onMomentumScrollEnd={(event) => {
              if (width > 0) setPage(Math.round(event.nativeEvent.contentOffset.x / width));
            }}
            accessibilityLabel={t('Carrossel com {count} imagens', { count: ad.media.length })}
          >
            {ad.media.map((item, index) => (
              <View key={`${ad.id}-${index}`} style={{ width: width || 1 }}>
                <MediaFrame item={item} aspect={1} rounded={false} />
              </View>
            ))}
          </ScrollView>
          <View style={styles.dots}>
            {ad.media.map((item, index) => (
              <View key={`dot-${item.caption}-${index}`} style={[styles.dot, index === page && styles.dotActive]} />
            ))}
          </View>
        </View>
      ) : null}

      <View style={styles.actions}>
        <IconAction
          icon={ad.liked ? 'heart' : 'heart-outline'}
          color={ad.liked ? brand.orange : brand.textDark}
          label={ad.liked ? t('Descurtir') : t('Curtir')}
          onPress={() => handlers?.like(ad)}
          disabled={preview}
        />
        <Text style={styles.count}>{ad.likes}</Text>
        <IconAction icon="share-variant-outline" color={brand.textDark} label={t('Compartilhar')} onPress={() => handlers?.share(ad)} disabled={preview} />
        <View style={styles.spacer} />
        <IconAction
          icon={ad.saved ? 'bookmark' : 'bookmark-outline'}
          color={brand.textDark}
          label={ad.saved ? t('Remover dos salvos') : t('Salvar')}
          onPress={() => handlers?.save(ad)}
          disabled={preview}
        />
      </View>

      <View style={styles.body}>
        <Text style={styles.title}>{ad.title}</Text>
        <Text style={styles.text}>{ad.text}</Text>
        {ad.description ? <Text style={styles.description}>{ad.description}</Text> : null}

        {ad.poll ? (
          <View style={styles.poll} accessibilityLabel={t('Enquete: {question}', { question: ad.poll.question })}>
            {ad.poll.options.map((option) => {
              const voted = ad.poll?.votedOptionId != null;
              const mine = ad.poll?.votedOptionId === option.id;
              const percent = totalVotes > 0 ? Math.round((option.votes / totalVotes) * 100) : 0;
              return (
                <Pressable
                  key={option.id}
                  onPress={() => handlers?.vote(ad, option.id)}
                  disabled={preview}
                  accessibilityRole="button"
                  accessibilityState={{ selected: mine }}
                  style={[styles.pollOption, mine && styles.pollOptionMine]}
                >
                  {voted ? <View style={[styles.pollBar, { width: `${percent}%` }]} /> : null}
                  <Text style={styles.pollLabel}>{option.label}</Text>
                  {voted ? <Text style={styles.pollPercent}>{percent}%</Text> : null}
                </Pressable>
              );
            })}
            <Text style={styles.pollNote}>
              {t('{count} respostas · a empresa vê só o total, nunca quem respondeu', { count: totalVotes })}
            </Text>
          </View>
        ) : null}

        <BrandButton label={t(AD_CTA_LABEL[ad.cta])} variant="blue" onPress={() => handlers?.cta(ad)} disabled={preview} />
      </View>
    </View>
  );
}

function IconAction({
  icon,
  color,
  label,
  onPress,
  disabled,
}: {
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
  color: string;
  label: string;
  onPress: () => void;
  disabled: boolean;
}) {
  return (
    <Pressable onPress={onPress} disabled={disabled} hitSlop={8} accessibilityRole="button" accessibilityLabel={label} style={{ padding: 4 }}>
      <MaterialCommunityIcons name={icon} size={26} color={color} />
    </Pressable>
  );
}

function makeStyles(brand: BrandColors) {
  return StyleSheet.create({
    card: {
      backgroundColor: brand.surface,
      borderRadius: Radius.lg,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: brand.divider,
      overflow: 'hidden',
    },
    header: { flexDirection: 'row', alignItems: 'center', gap: 8, padding: 12 },
    companyRow: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 10 },
    companyText: { flex: 1, gap: 3 },
    metaRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
    nameRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
    name: { flexShrink: 1, fontSize: 15, fontWeight: '700', color: brand.textDark },
    more: { padding: 2 },
    dots: { flexDirection: 'row', justifyContent: 'center', gap: 5, paddingTop: 8 },
    dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: brand.divider },
    dotActive: { backgroundColor: brand.blue },
    actions: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 8, paddingTop: 6 },
    count: { fontSize: 14, fontWeight: '700', color: brand.textDark, marginRight: 6 },
    spacer: { flex: 1 },
    body: { gap: 8, paddingHorizontal: 14, paddingBottom: 14, paddingTop: 4 },
    title: { fontSize: 16, fontWeight: '800', color: brand.textDark },
    text: { fontSize: 15, lineHeight: 21, color: brand.textDark },
    description: { fontSize: 14, lineHeight: 20, color: brand.textMuted },
    poll: { gap: 8, marginVertical: 4 },
    pollOption: {
      minHeight: 44,
      borderRadius: Radius.md,
      borderWidth: 1,
      borderColor: brand.fieldBorder,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: 14,
      overflow: 'hidden',
    },
    pollOptionMine: { borderColor: brand.blue, borderWidth: 2 },
    pollBar: { position: 'absolute', left: 0, top: 0, bottom: 0, backgroundColor: brand.attentionSoft },
    pollLabel: { fontSize: 15, fontWeight: '600', color: brand.textDark },
    pollPercent: { fontSize: 14, fontWeight: '700', color: brand.textDark },
    pollNote: { fontSize: 12, color: brand.textMuted },
  });
}
